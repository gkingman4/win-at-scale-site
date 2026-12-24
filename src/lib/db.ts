import { mkdirSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { PGlite } from "@electric-sql/pglite";
import pg from "pg";

export type SqlValue = string | number | null;

const databaseUrl = process.env.DATABASE_URL?.trim() ?? "";
const published = (process.env.CURSOR_APP_ID?.trim() ?? "") !== "";

type SqliteStatement = {
  all: (...params: SqlValue[]) => unknown[];
  run: (...params: SqlValue[]) => unknown;
};
type SqliteDb = {
  pragma: (value: string) => unknown;
  exec: (value: string) => unknown;
  prepare: (value: string) => SqliteStatement;
};

const cache = globalThis as unknown as {
  sqliteDb?: Promise<SqliteDb>;
  dbPool?: pg.Pool;
  dbLocal?: Promise<PGlite>;
};

function sqlitePath(): string {
  const dir = path.join(process.cwd(), "data");
  mkdirSync(dir, { recursive: true });
  return path.join(dir, "winatscale-leads.sqlite");
}

async function getSqlite(): Promise<SqliteDb> {
  if (!cache.sqliteDb) {
    cache.sqliteDb = (async () => {
      const { default: Database } = await import("better-sqlite3");
      const db = new Database(sqlitePath()) as SqliteDb;
      db.pragma("journal_mode = WAL");
      db.exec(`
        create table if not exists playbook_leads (
          id integer primary key autoincrement,
          name text not null,
          email text not null,
          company text not null,
          store_count integer not null,
          created_at text not null default (datetime('now'))
        );
        create table if not exists walkthrough_leads (
          id integer primary key autoincrement,
          name text not null,
          email text not null,
          phone text not null,
          company text not null,
          store_count integer not null,
          primary_interest text not null,
          preferred_timeframe text not null,
          created_at text not null default (datetime('now'))
        );
        create table if not exists app_kv (
          key text primary key,
          value text not null
        );
      `);
      return db;
    })().catch((error: unknown) => {
      cache.sqliteDb = undefined;
      throw error;
    });
  }
  return cache.sqliteDb;
}

function toSqlite(text: string): string {
  return text.replace(/\$(\d+)/g, "?");
}

async function startPglite(): Promise<PGlite> {
  const db = new PGlite(process.env.NODE_ENV === "production" ? undefined : ".pglite");
  try {
    await db.exec("create table if not exists schema_migrations (name text primary key)");
    const done = new Set(
      (await db.query<{ name: string }>("select name from schema_migrations")).rows.map((r) => r.name),
    );
    const files = (await readdir("migrations").catch(() => [])).filter((f) => f.endsWith(".sql")).sort();
    for (const file of files.filter((f) => !done.has(f))) {
      const migration = await readFile(`migrations/${file}`, "utf8");
      await db.transaction(async (tx) => {
        await tx.exec(migration);
        await tx.query("insert into schema_migrations (name) values ($1)", [file]);
      });
    }
    return db;
  } catch (error) {
    await db.close().catch(() => undefined);
    throw error;
  }
}

export function usingSqlite(): boolean {
  return databaseUrl === "" && !published;
}

export async function sql<T = Record<string, unknown>>(
  text: string,
  params: SqlValue[] = [],
): Promise<T[]> {
  if (databaseUrl !== "") {
    cache.dbPool ??= new pg.Pool({ connectionString: databaseUrl, max: 5 });
    return (await cache.dbPool.query(text, params)).rows as T[];
  }

  const building =
    process.env.npm_lifecycle_event === "build" || process.env.NEXT_PHASE === "phase-production-build";
  if (published && !building) {
    throw new Error("DATABASE_URL is not set: declare the database in cursor-app.json and publish again");
  }

  if (usingSqlite()) {
    const stmt = (await getSqlite()).prepare(toSqlite(text));
    if (/^\s*select/i.test(text) || /returning/i.test(text)) {
      return stmt.all(...params) as T[];
    }
    stmt.run(...params);
    return [];
  }

  cache.dbLocal ??= startPglite().catch((error: unknown) => {
    cache.dbLocal = undefined;
    throw error;
  });
  return (await (await cache.dbLocal).query<T>(text, params)).rows;
}

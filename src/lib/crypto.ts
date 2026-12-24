import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { sql } from "@/lib/db";

const published = (process.env.CURSOR_APP_ID?.trim() ?? "") !== "";

function localSecretPath(): string {
  const dir = path.join(process.cwd(), "data");
  mkdirSync(dir, { recursive: true });
  return path.join(dir, ".app-secret");
}

async function persistedSecret(): Promise<string> {
  const rows = await sql<{ value: string }>("select value from app_kv where key = $1", [
    "cookie_signing_key",
  ]);
  if (rows[0]?.value) return rows[0].value;
  const value = randomBytes(32).toString("hex");
  await sql("insert into app_kv (key, value) values ($1, $2)", ["cookie_signing_key", value]);
  const again = await sql<{ value: string }>("select value from app_kv where key = $1", [
    "cookie_signing_key",
  ]);
  return again[0]?.value ?? value;
}

export async function signingKey(): Promise<string> {
  const fromEnv = process.env.ADMIN_LEADS_CODE?.trim() ?? "";
  if (published || (process.env.DATABASE_URL?.trim() ?? "") !== "") {
    return persistedSecret();
  }
  try {
    return readFileSync(localSecretPath(), "utf8").trim();
  } catch {
    const value = fromEnv || randomBytes(32).toString("hex");
    writeFileSync(localSecretPath(), value, { mode: 0o600 });
    return value;
  }
}

export async function signValue(value: string): Promise<string> {
  const key = await signingKey();
  const sig = createHmac("sha256", key).update(value).digest("hex");
  return `${value}.${sig}`;
}

export async function verifySignedValue(token: string | undefined, expected: string): Promise<boolean> {
  if (!token) return false;
  const signed = await signValue(expected);
  const a = Buffer.from(token);
  const b = Buffer.from(signed);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) {
    timingSafeEqual(left, left);
    return false;
  }
  return timingSafeEqual(left, right);
}

export async function adminAccessCode(): Promise<string | null> {
  const fromEnv = process.env.ADMIN_LEADS_CODE?.trim() ?? "";
  if (fromEnv) return fromEnv;
  if (published) return null;
  const file = path.join(process.cwd(), "data", ".admin-leads-code");
  mkdirSync(path.join(process.cwd(), "data"), { recursive: true });
  try {
    return readFileSync(file, "utf8").trim();
  } catch {
    const value = randomBytes(9).toString("base64url");
    writeFileSync(file, value, { mode: 0o600 });
    return value;
  }
}

import { cookies } from "next/headers";
import { signValue } from "@/lib/crypto";
import { insertPlaybookLead } from "@/lib/leads";
import { clientKey, isSameOriginWrite, rateLimit, readJson } from "@/lib/request-guard";
import { isHoneypotFilled, parsePlaybookLead } from "@/lib/validation";

export async function POST(request: Request) {
  if (!isSameOriginWrite(request)) {
    return Response.json({ error: "Request blocked." }, { status: 403 });
  }
  if (!rateLimit(`playbook:${clientKey(request)}`)) {
    return Response.json({ error: "Too many requests. Wait a few minutes." }, { status: 429 });
  }
  const body = await readJson(request);
  if (!body) return Response.json({ error: "Invalid request." }, { status: 400 });
  if (isHoneypotFilled(body)) return Response.json({ ok: true, redirect: "/playbook" });

  const parsed = parsePlaybookLead(body);
  if ("error" in parsed) return Response.json({ error: parsed.error }, { status: 400 });

  await insertPlaybookLead(parsed.data);
  const token = await signValue("playbook-unlocked");
  (await cookies()).set("was_playbook", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return Response.json({ ok: true, redirect: "/playbook" });
}

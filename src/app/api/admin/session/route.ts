import { cookies } from "next/headers";
import { adminAccessCode, safeEqual, signValue } from "@/lib/crypto";
import { clientKey, isSameOriginWrite, rateLimit, readJson } from "@/lib/request-guard";

export async function POST(request: Request) {
  if (!isSameOriginWrite(request)) {
    return Response.json({ error: "Request blocked." }, { status: 403 });
  }
  if (!rateLimit(`admin:${clientKey(request)}`, 10, 15 * 60 * 1000)) {
    return Response.json({ error: "Too many attempts." }, { status: 429 });
  }
  const expected = await adminAccessCode();
  if (!expected) {
    return Response.json({ error: "Lead admin is not configured." }, { status: 503 });
  }
  const body = await readJson(request);
  const code = String(body?.code ?? "");
  if (!safeEqual(code, expected)) {
    return Response.json({ error: "Access code is incorrect." }, { status: 401 });
  }
  const token = await signValue("admin-leads");
  (await cookies()).set("was_admin", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
  return Response.json({ ok: true });
}

export async function DELETE(request: Request) {
  if (!isSameOriginWrite(request)) {
    return Response.json({ error: "Request blocked." }, { status: 403 });
  }
  (await cookies()).delete("was_admin");
  return Response.json({ ok: true });
}

import { insertWalkthroughLead } from "@/lib/leads";
import { clientKey, isSameOriginWrite, rateLimit, readJson } from "@/lib/request-guard";
import { isHoneypotFilled, parseWalkthroughLead } from "@/lib/validation";

export async function POST(request: Request) {
  if (!isSameOriginWrite(request)) {
    return Response.json({ error: "Request blocked." }, { status: 403 });
  }
  if (!rateLimit(`walkthrough:${clientKey(request)}`)) {
    return Response.json({ error: "Too many requests. Wait a few minutes." }, { status: 429 });
  }
  const body = await readJson(request);
  if (!body) return Response.json({ error: "Invalid request." }, { status: 400 });
  if (isHoneypotFilled(body)) return Response.json({ ok: true });

  const parsed = parseWalkthroughLead(body);
  if ("error" in parsed) return Response.json({ error: parsed.error }, { status: 400 });

  await insertWalkthroughLead(parsed.data);
  return Response.json({
    ok: true,
    message: "Walkthrough request received.",
  });
}

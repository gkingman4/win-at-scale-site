import { cookies } from "next/headers";
import { verifySignedValue } from "@/lib/crypto";
import { playbookPlainText } from "@/lib/playbook";

export async function GET() {
  const token = (await cookies()).get("was_playbook")?.value;
  if (!(await verifySignedValue(token, "playbook-unlocked"))) {
    return Response.json({ error: "Unlock the playbook first." }, { status: 401 });
  }
  return new Response(playbookPlainText(), {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "content-disposition": 'attachment; filename="win-at-scale-50-point-audit-playbook.txt"',
      "cache-control": "private, no-store",
    },
  });
}

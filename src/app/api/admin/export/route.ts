import { cookies } from "next/headers";
import { verifySignedValue } from "@/lib/crypto";
import { leadsCsv } from "@/lib/leads";

export async function GET() {
  const token = (await cookies()).get("was_admin")?.value;
  if (!(await verifySignedValue(token, "admin-leads"))) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }
  const csv = await leadsCsv();
  return new Response(csv, {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": 'attachment; filename="win-at-scale-leads.csv"',
      "cache-control": "private, no-store",
    },
  });
}

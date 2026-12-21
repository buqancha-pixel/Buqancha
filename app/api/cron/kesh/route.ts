import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { CATALOG_TAG } from "@/lib/cache";

// Kechki narx yig'ishdan keyin (GitHub Actions) katalog keshini tozalash:
//   POST /api/cron/kesh  —  Authorization: Bearer <CRON_SECRET>
// Kesh 24 soat saqlanadi, shuning uchun yangi narxlar shu chaqiruvdan keyin darhol ko'rinadi.
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "ruxsat yo'q" }, { status: 401 });
  }
  revalidateTag(CATALOG_TAG);
  return NextResponse.json({ ok: true });
}

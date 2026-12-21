import type { MetadataRoute } from "next";

export const dynamic = "force-dynamic";
import { ALLOW_INDEXING, absoluteUrl } from "@/lib/site";

const BLOCKED_BOTS = [
  "AhrefsBot",
  "SemrushBot",
  "MJ12bot",
  "DotBot",
  "BLEXBot",
  "DataForSeoBot",
  "PetalBot",
  "Bytespider",
  "GPTBot",
  "CCBot",
  "ClaudeBot",
  "meta-externalagent",
  "Amazonbot",
];

export default function robots(): MetadataRoute.Robots {
  if (!ALLOW_INDEXING) {
    // Namunaviy narxlar bilan sayt hali indekslanmasin
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: [
      // SEO-tahlil va AI-o'qitish botlari: saytga foyda bermaydi, lekin har bir sahifani aylanib
      // Vercel bepul limitlarini (funksiya chaqiruvi, kesh o'qish) yeydi. Keraklisini ro'yxatdan olib tashlang.
      { userAgent: BLOCKED_BOTS, disallow: "/" },
      { userAgent: "*", allow: "/", disallow: ["/qidiruv", "/api/", "/admin", "/hamkor/"] },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}

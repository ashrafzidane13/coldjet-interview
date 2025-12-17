export const dynamic = "force-dynamic";
export const revalidate = 3600;

import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL ||
    "https://www.coldjet.com/our-equipment/dry-ice-blasting-equipment/aero-series/";

  const urls: string[] = [];

  // Add main page URL
  urls.push(baseUrl);

  // Get current date in ISO 8601 format
  const lastmod = new Date().toISOString();

  try {
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) => `    <url>
        <loc>${url}</loc>
        <lastmod>${lastmod}</lastmod>
        <priority>1.0</priority>
    </url>`
  )
  .join("\n")}
</urlset>`;

    return new Response(xml, {
      status: 200,
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
      },
    });
  } catch (error) {
    console.error("Error generating sitemap:", error);
    return new Response("Error generating sitemap", {
      status: 500,
    });
  }
}

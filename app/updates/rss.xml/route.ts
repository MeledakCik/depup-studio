import { updatesRssXml } from "@/lib/updates";

export const dynamic = "force-static";

export function GET() {
  return new Response(updatesRssXml("id"), {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}

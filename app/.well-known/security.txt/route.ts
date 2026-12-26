import { STUDIO } from "@/lib/products";

export const dynamic = "force-static";

const body = [
  `Contact: mailto:${STUDIO.email}`,
  "Expires: 2027-12-25T00:00:00.000Z",
  "Preferred-Languages: id, en",
  `Canonical: ${STUDIO.url}/.well-known/security.txt`,
  "",
].join("\n");

export function GET() {
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}

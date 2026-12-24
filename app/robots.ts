import type { MetadataRoute } from "next";
import { STUDIO } from "@/lib/products";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: "/api/",
      },
    ],
    sitemap: `${STUDIO.url}/sitemap.xml`,
    host: STUDIO.url,
  };
}

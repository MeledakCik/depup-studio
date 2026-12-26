import type { MetadataRoute } from "next";
import { STUDIO } from "@/lib/products";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: STUDIO.name,
    short_name: "Depup",
    description:
      "Independent software studio in Bandung, Indonesia. Makers of Depup Cloud, Depup Office and Sentinel ID.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#F6F8FC",
    theme_color: "#0057C3",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}

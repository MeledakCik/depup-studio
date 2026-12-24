import type { MetadataRoute } from "next";
import { LANGS, languageAlternates, localePath } from "@/lib/i18n";
import { CIKHARMES, PRODUCTS, STUDIO } from "@/lib/products";

type Entry = MetadataRoute.Sitemap[number];
const abs = (path: string) => `${STUDIO.url}${path}`;

/** Every language version of a page, each listing all versions as hreflang alternates. */
function localized(path: string, extra: Omit<Entry, "url">): Entry[] {
  const languages = Object.fromEntries(
    Object.entries(languageAlternates(path)).map(([k, v]) => [k, abs(v)])
  );
  return LANGS.map((lang) => ({
    url: abs(localePath(path, lang)),
    ...extra,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const products = Object.values(PRODUCTS);

  return [
    // The homepage exists at / in English; there is no /en homepage route.
    { url: STUDIO.url },
    ...localized("/skills", {}),
    ...products.flatMap((p) =>
      localized(p.path, {
        images: [
          abs(`/updates/${p.id}.webp`),
          ...(p.id === "office" ? [abs("/office-app-icon.png")] : []),
        ],
      })
    ),
    // Policies (Indonesian only)
    ...[
      "/privacy",
      ...products.filter((p) => p.privacyHostedHere).map((p) => p.privacy),
    ].map(
      (path): Entry => ({
        url: abs(path),
      })
    ),
    { url: abs(CIKHARMES.privacy) },
  ];
}

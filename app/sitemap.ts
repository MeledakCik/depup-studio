import type { MetadataRoute } from "next";
import { GUIDES } from "@/lib/guides";
import { LANGS, languageAlternates, localePath } from "@/lib/i18n";
import { CIKHARMES, PRODUCTS, STUDIO } from "@/lib/products";
import { SKILL_DETAILS } from "@/lib/skills";
import { UPDATES_LAST_MODIFIED } from "@/lib/updates";

type Entry = MetadataRoute.Sitemap[number];
const abs = (path: string) => `${STUDIO.url}${path}`;

/** Meaningful content review dates (YYYY-MM-DD) for sitemap lastmod values. */
const UPDATED = {
  home: "2026-12-26",
  skills: "2026-12-28",
  products: "2026-12-26",
  guides: "2026-12-26",
  about: "2026-12-26",
  contact: "2026-12-26",
  cikHermes: "2026-12-26",
  privacyHub: "2026-12-26",
  officePrivacy: "2026-12-24",
  sentinelPrivacy: "2026-11-25",
  cikHermesPrivacy: "2026-12-25",
} as const;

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
    {
      url: STUDIO.url,
      lastModified: UPDATED.home,
      changeFrequency: "weekly",
      priority: 1,
      alternates: { languages: { en: STUDIO.url, "x-default": STUDIO.url } },
    },
    ...localized("/skills", {
      lastModified: UPDATED.skills,
      changeFrequency: "monthly",
      priority: 0.8,
    }),
    ...SKILL_DETAILS.flatMap((skill) =>
      localized(`/skills/${skill.id}`, {
        lastModified: UPDATED.skills,
        changeFrequency: "monthly",
        priority: 0.7,
      })
    ),
    ...localized("/guides", {
      lastModified: UPDATED.guides,
      changeFrequency: "monthly",
      priority: 0.8,
    }),
    ...GUIDES.flatMap((guide) =>
      localized(`/guides/${guide.slug}`, {
        lastModified: guide.updated,
        changeFrequency: "monthly",
        priority: 0.7,
        images: [abs(guide.image)],
      })
    ),
    ...localized("/about", {
      lastModified: UPDATED.about,
      changeFrequency: "monthly",
      priority: 0.6,
    }),
    ...localized("/updates", {
      lastModified: UPDATES_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.6,
    }),
    ...localized("/contact", {
      lastModified: UPDATED.contact,
      changeFrequency: "yearly",
      priority: 0.5,
    }),
    ...localized("/cikharmes", {
      lastModified: UPDATED.cikHermes,
      changeFrequency: "monthly",
      priority: 0.7,
    }),
    ...products.flatMap((p) =>
      localized(p.path, {
        lastModified: p.id === "office" ? UPDATED.home : UPDATED.products,
        changeFrequency: "monthly",
        priority: p.id === "office" ? 0.9 : 0.8,
        images: [
          abs(`/updates/${p.id}.webp`),
          ...(p.id === "office" ? [abs("/office-app-icon.png")] : []),
        ],
      })
    ),
    // Policies (Indonesian only)
    ...[
      { path: "/privacy", updated: UPDATED.privacyHub },
      ...products
        .filter((p) => p.privacyHostedHere)
        .map((p) => ({
          path: p.privacy,
          updated: p.id === "office" ? UPDATED.officePrivacy : UPDATED.sentinelPrivacy,
        })),
    ].map(
      ({ path, updated }): Entry => ({
        url: abs(path),
        lastModified: updated,
        changeFrequency: "yearly",
        priority: 0.2,
      })
    ),
    {
      url: abs(CIKHARMES.privacy),
      lastModified: UPDATED.cikHermesPrivacy,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}

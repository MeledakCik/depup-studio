import type { Metadata } from "next";
import { LANG_META, languageAlternates, localePath, type Lang } from "@/lib/i18n";
import { PLATFORM_LABEL, PRODUCTS, STUDIO, type Product } from "@/lib/products";

type ProductId = Product["id"];

/**
 * Search copy per product and language: titles stay near <= 60 chars and descriptions <= 160 chars.
 */
export const PRODUCT_SEO: Record<
  ProductId,
  Record<Lang, { title: string; description: string; keywords: string[] }>
> = {
  office: {
    id: {
      title: "Depup Office — Scan Dokumen, PDF & Office Offline Android",
      description:
        "Scan dokumen, edit PDF, buat dokumen, spreadsheet, dan presentasi offline di Android. iOS, macOS & Windows segera hadir.",
      keywords: [
        "Depup Office",
        "aplikasi scan dokumen offline",
        "aplikasi office offline android",
        "scanner dokumen android",
        "edit PDF android",
        "pdf editor offline android",
        "aplikasi dokumen spreadsheet presentasi",
        "aplikasi produktivitas offline",
      ],
    },
    en: {
      title: "Depup Office — Offline Scanner, PDF & Office for Android",
      description:
        "Offline Android app: scan documents, edit PDFs, and create docs, sheets & slides without internet. iOS, macOS & Windows soon.",
      keywords: [
        "Depup Office",
        "offline document scanner app",
        "offline office app android",
        "document scanner android",
        "PDF editor android offline",
        "offline PDF editor",
        "documents spreadsheets presentations app",
        "offline productivity app",
      ],
    },
  },
  sentinel: {
    id: {
      title: "Sentinel ID — Audit Keamanan Website Pasif",
      description:
        "Cek header, TLS, DNS, file sensitif, SEO, dan performa domain Anda secara pasif. GET/HEAD, maks. 100 request, tanpa eksploit.",
      keywords: [
        "Sentinel ID",
        "Sentinel-ID",
        "audit keamanan website",
        "cek keamanan website gratis",
        "scan keamanan website pasif",
        "security header checker",
      ],
    },
    en: {
      title: "Sentinel ID — Passive Website Security Audit",
      description:
        "Audit headers, TLS, DNS, exposed files, SEO & speed passively on your domain. GET/HEAD only, max 100 requests, no exploits.",
      keywords: [
        "Sentinel ID",
        "Sentinel-ID",
        "passive website security audit",
        "website security checker",
        "security header checker",
        "free website security scan",
      ],
    },
  },
  cloud: {
    id: {
      title: "Depup Cloud — Deploy ke Vercel, Cloudflare & Railway",
      description:
        "Dashboard deploy buatan Indonesia: tempel link GitHub, cek repo, lalu deploy ke Vercel, Cloudflare Pages, atau Railway.",
      keywords: [
        "Depup Cloud",
        "depup.cloud",
        "Depup",
        "deploy dashboard Indonesia",
        "deploy ke Vercel Cloudflare Pages Railway",
        "cara deploy website gratis",
        "MCP connector deploy",
      ],
    },
    en: {
      title: "Depup Cloud — Deploy to Vercel, Cloudflare & Railway",
      description:
        "Paste a GitHub URL, inspect the repo, and deploy to Vercel, Cloudflare Pages, or Railway from one dashboard with MCP support.",
      keywords: [
        "Depup Cloud",
        "depup.cloud",
        "Depup",
        "deploy dashboard",
        "deploy to Vercel Cloudflare Pages Railway",
        "multi-platform deploy dashboard",
        "MCP deploy connector",
      ],
    },
  },
};

export const absUrl = (path: string) => `${STUDIO.url}${path.startsWith("/") ? path : `/${path}`}`;

type SocialImage = { path: string; alt: string };

const DEFAULT_SOCIAL_IMAGE: SocialImage = {
  path: "/opengraph-image",
  alt: "Depup Studio — independent software studio in Bandung, Indonesia",
};

/**
 * Metadata for a single-language page: canonical URL, Open Graph and Twitter.
 * Without this, pages that do not define `openGraph` inherit the homepage's social card and URL.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
  locale = LANG_META.id.ogLocale,
}: {
  title: string;
  description: string;
  path: string;
  image?: SocialImage;
  locale?: string;
}): Metadata {
  const canonicalUrl = absUrl(path);
  const socialTitle = title.includes(STUDIO.name) ? title : `${title} · ${STUDIO.name}`;
  const card = image ?? { ...DEFAULT_SOCIAL_IMAGE, alt: `${STUDIO.name} — ${title}` };
  const imageUrl = absUrl(card.path);

  return {
    title,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: socialTitle,
      description,
      url: canonicalUrl,
      siteName: STUDIO.name,
      locale,
      type: "website",
      images: [{ url: imageUrl, width: 1200, height: 630, alt: card.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [imageUrl],
    },
  };
}

/** Full Next.js metadata for a product page in one language: canonical, hreflang, Open Graph and Twitter. */
export function productMetadata(id: ProductId, lang: Lang): Metadata {
  const { title, description, keywords } = PRODUCT_SEO[id][lang];
  const basePath = PRODUCTS[id].path;
  const url = localePath(basePath, lang);
  const canonicalUrl = absUrl(url);
  const imageUrl = absUrl(`/updates/${id}.webp`);
  const otherLocales = Object.values(LANG_META)
    .map((m) => m.ogLocale)
    .filter((l) => l !== LANG_META[lang].ogLocale);

  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: canonicalUrl, languages: languageAlternates(basePath) },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      locale: LANG_META[lang].ogLocale,
      alternateLocale: otherLocales,
      type: "website",
      siteName: STUDIO.name,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${PRODUCTS[id].name} — ${STUDIO.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

const CATEGORY: Record<ProductId, string> = {
  office: "BusinessApplication",
  sentinel: "SecurityApplication",
  cloud: "DeveloperApplication",
};

/** JSON-LD for a product page: the app itself, WebPage node, and breadcrumb under the studio. */
export function productJsonLd(id: ProductId, lang: Lang) {
  const p = PRODUCTS[id];
  const { title, description } = PRODUCT_SEO[id][lang];
  const pageUrl = absUrl(localePath(p.path, lang));
  const homeUrl = absUrl(localePath("/", lang));
  const appId = `${absUrl(p.path)}#app`;
  const imageUrl = absUrl(`/updates/${id}.webp`);
  const available = p.platforms.filter((x) => x.status === "available");
  const installUrl = available.find((x) => x.href)?.href;
  const operatingSystem =
    available.length > 0 ? available.map((x) => PLATFORM_LABEL[x.id]).join(", ") : "Web";

  const softwareApp: Record<string, unknown> = {
    "@type": "SoftwareApplication",
    "@id": appId,
    name: p.name,
    description,
    url: p.site ?? pageUrl,
    mainEntityOfPage: pageUrl,
    applicationCategory: CATEGORY[id],
    operatingSystem,
    image: imageUrl,
    inLanguage: LANG_META[lang].hreflang,
    publisher: { "@id": `${STUDIO.url}/#organization` },
    creator: { "@id": `${STUDIO.url}/#organization` },
  };

  if (installUrl) {
    softwareApp.installUrl = installUrl;
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      softwareApp,
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        inLanguage: LANG_META[lang].hreflang,
        about: { "@id": appId },
        isPartOf: { "@id": `${STUDIO.url}/#website` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        primaryImageOfPage: { "@type": "ImageObject", url: imageUrl },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: STUDIO.name, item: homeUrl },
          { "@type": "ListItem", position: 2, name: p.name, item: pageUrl },
        ],
      },
    ],
  };
}

export const jsonLdString = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

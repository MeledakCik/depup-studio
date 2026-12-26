import type { Metadata } from "next";
import { LANG_META, languageAlternates, localePath, type Lang } from "@/lib/i18n";
import { PLATFORM_LABEL, PRODUCTS, STUDIO, type Product } from "@/lib/products";

type ProductId = Product["id"];

/**
 * Search copy per product and language: titles stay near <= 60 chars and descriptions <= 160 chars.
 */
export const PRODUCT_SEO: Record<
  ProductId,
  Record<Lang, { title: string; description: string; keywords: string[]; featureList: string[] }>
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
      featureList: [
        "Bekerja offline di Android",
        "Scan dokumen menjadi PDF",
        "Buka dan edit PDF",
        "Buat dokumen, spreadsheet, dan presentasi",
        "Dokumen diproses di perangkat",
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
      featureList: [
        "Works offline on Android",
        "Scan documents to PDF",
        "Open and edit PDFs",
        "Create documents, spreadsheets, and presentations",
        "Processes files on the device",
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
      featureList: [
        "Audit keamanan website pasif",
        "Memeriksa security header, TLS, DNS, file sensitif, SEO, dan performa",
        "Hanya memakai permintaan GET/HEAD",
        "Maksimal 100 request dan 50 halaman per scan",
        "Tanpa eksploit atau upaya bypass WAF",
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
      featureList: [
        "Passive website security audit",
        "Checks security headers, TLS, DNS, exposed files, SEO, and performance",
        "Uses GET/HEAD requests only",
        "Capped at 100 requests and 50 pages per scan",
        "No exploits or WAF bypass attempts",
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
      featureList: [
        "Deploy dari tautan repositori GitHub",
        "Target Vercel, Cloudflare Pages, dan Railway",
        "Link Instan di domain depup.web.id",
        "Konektor Claude (MCP) dengan OAuth 2.0 + PKCE",
        "Token platform terenkripsi AES-256-GCM",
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
      featureList: [
        "Deploy from a GitHub repository URL",
        "Targets Vercel, Cloudflare Pages, and Railway",
        "Instant Links on depup.web.id",
        "Claude connector (MCP) with OAuth 2.0 + PKCE",
        "Platform tokens encrypted with AES-256-GCM",
      ],
    },
  },
};

export const absUrl = (path: string) => `${STUDIO.url}${path.startsWith("/") ? path : `/${path}`}`;

/** Public founder identity. Only the GitHub handle is published on this site. */
export const FOUNDER = {
  name: "MeledakCik",
  id: `${STUDIO.url}/#founder`,
  description: `Founder of ${STUDIO.name}; public GitHub identity MeledakCik.`,
} as const;

export function founderPersonJsonLd() {
  return {
    "@type": "Person",
    "@id": FOUNDER.id,
    name: FOUNDER.name,
    url: STUDIO.github,
    sameAs: [STUDIO.github],
    jobTitle: "Founder",
    worksFor: { "@id": `${STUDIO.url}/#organization` },
    description: FOUNDER.description,
  };
}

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

/**
 * Metadata for a page that exists in both languages: localized canonical, hreflang alternates,
 * Open Graph and Twitter card. `path` is the Indonesian path shared by both versions.
 */
export function localizedPageMetadata({
  title,
  description,
  path,
  lang,
  image,
  keywords,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  lang: Lang;
  image?: SocialImage;
  keywords?: string[];
  type?: "website" | "article";
}): Metadata {
  const canonicalUrl = absUrl(localePath(path, lang));
  const socialTitle = title.includes(STUDIO.name) ? title : `${title} — ${STUDIO.name}`;
  const card = image ?? { ...DEFAULT_SOCIAL_IMAGE, alt: `${STUDIO.name} — ${title}` };
  const imageUrl = absUrl(card.path);
  const otherLocales = Object.values(LANG_META)
    .map((m) => m.ogLocale)
    .filter((l) => l !== LANG_META[lang].ogLocale);

  return {
    title: { absolute: socialTitle },
    description,
    keywords,
    alternates: { canonical: canonicalUrl, languages: languageAlternates(path) },
    openGraph: {
      title: socialTitle,
      description,
      url: canonicalUrl,
      siteName: STUDIO.name,
      locale: LANG_META[lang].ogLocale,
      alternateLocale: otherLocales,
      type,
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

/** Metadata for an article: localized canonical/hreflang plus article Open Graph timestamps. */
export function articleMetadata({
  title,
  description,
  path,
  lang,
  published,
  modified,
  section,
  image,
  keywords,
}: {
  title: string;
  description: string;
  path: string;
  lang: Lang;
  published: string;
  modified: string;
  section: string;
  image?: SocialImage;
  keywords?: string[];
}): Metadata {
  const base = localizedPageMetadata({ title, description, path, lang, image, keywords, type: "article" });
  const canonicalUrl = absUrl(localePath(path, lang));
  const socialTitle = title.includes(STUDIO.name) ? title : `${title} — ${STUDIO.name}`;
  const card = image ?? { ...DEFAULT_SOCIAL_IMAGE, alt: `${STUDIO.name} — ${title}` };

  return {
    ...base,
    openGraph: {
      title: socialTitle,
      description,
      url: canonicalUrl,
      siteName: STUDIO.name,
      locale: LANG_META[lang].ogLocale,
      type: "article",
      publishedTime: published,
      modifiedTime: modified,
      section,
      authors: [absUrl(localePath("/about", lang))],
      images: [{ url: absUrl(card.path), width: 1200, height: 630, alt: card.alt }],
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
  const { title, description, featureList } = PRODUCT_SEO[id][lang];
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
    screenshot: [
      {
        "@type": "ImageObject",
        url: imageUrl,
        caption: `${p.name} — ${STUDIO.name}`,
      },
    ],
    featureList,
    inLanguage: LANG_META[lang].hreflang,
    publisher: { "@id": `${STUDIO.url}/#organization` },
    creator: { "@id": `${STUDIO.url}/#organization` },
  };

  if (id === "office") {
    softwareApp.softwareVersion = "4.4.2";
  }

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

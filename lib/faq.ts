import { LANG_META, localePath, type Lang } from "@/lib/i18n";
import { PRODUCTS, STUDIO, type Product } from "@/lib/products";

/** Homepage FAQ content is displayed verbatim and reused by its structured data. */
export const FAQ: { q: string; a: string }[] = [
  {
    q: "What is Depup Studio?",
    a: `Depup Studio is an independent, founder-led software studio based in ${STUDIO.city}. We design, build and run our own products: Depup Cloud, Depup Office and Sentinel ID.`,
  },
  {
    q: "What is Depup Cloud?",
    a: "Depup Cloud is a deploy dashboard made in Indonesia. Paste a GitHub link, let it check the repo, then deploy to Vercel, Cloudflare Pages or Railway from one place. It also has an MCP connector so AI assistants can work with your projects.",
  },
  {
    q: "What is Depup Office?",
    a: "Depup Office is an offline productivity app for Android: scan documents, work with PDF, and create documents, spreadsheets and presentations on your phone without an internet connection. iOS, macOS and Windows versions are on the way.",
  },
  {
    q: "What is Sentinel ID?",
    a: "Sentinel ID is a passive website security audit for domains you own. It checks security headers, TLS, DNS, exposed files, SEO and performance using only GET/HEAD requests, capped at 100 per scan, with no exploits.",
  },
  {
    q: "How can I contact Depup Studio?",
    a: `Email ${STUDIO.email}. The founder replies to every message personally.`,
  },
];

type ProductId = Product["id"];

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * FAQ copy per product and language.
 * Keep answers aligned with visible UI copy on each product page to avoid rich-result penalties.
 */
export const PRODUCT_FAQ: Record<ProductId, Record<Lang, FaqItem[]>> = {
  office: {
    id: [
      {
        question: "Apakah Depup Office bisa dipakai tanpa koneksi internet?",
        answer:
          "Ya. Depup Office dirancang untuk bekerja secara offline di Android untuk memindai dokumen, mengedit PDF, serta membuat dokumen, spreadsheet, dan presentasi.",
      },
      {
        question: "Platform apa saja yang didukung Depup Office?",
        answer:
          "Fokus rilis saat ini ada di Android, sementara dukungan iOS, macOS, dan Windows sedang disiapkan.",
      },
      {
        question: "Apakah dokumen saya dikirim ke server pihak ketiga?",
        answer:
          "Tidak. Dokumen dan hasil scan disimpan di perangkat, dan Depup Office tidak mengumpulkan data pribadi. Aplikasi memakai internet hanya untuk tindakan tertentu seperti mengunduh berkas dari tautan yang Anda bagikan.",
      },
    ],
    en: [
      {
        question: "Can Depup Office work without an internet connection?",
        answer:
          "Yes. Depup Office is built for offline use on Android to scan documents, edit PDFs, and create documents, spreadsheets, and presentations.",
      },
      {
        question: "Which platforms does Depup Office support?",
        answer:
          "Android is the primary release target, with iOS, macOS, and Windows planned next.",
      },
      {
        question: "Are my files uploaded to external servers?",
        answer:
          "No. Documents and scans stay on your device, and Depup Office does not collect personal data. The app uses the internet only for specific actions, such as downloading a file from a link you share.",
      },
    ],
  },
  sentinel: {
    id: [
      {
        question: "Bagaimana cara kerja audit keamanan di Sentinel ID?",
        answer:
          "Sentinel ID memeriksa header keamanan, TLS, DNS, file sensitif, SEO, dan performa dengan permintaan GET saja, maksimal 100 request per scan dan hingga 50 halaman, tanpa eksploit.",
      },
      {
        question: "Apakah Sentinel ID aman digunakan untuk domain milik sendiri?",
        answer:
          "Ya, alat ini ditujukan untuk audit pasif pada domain yang Anda kelola sendiri sehingga dampaknya minimal terhadap lalu lintas produksi.",
      },
    ],
    en: [
      {
        question: "How does Sentinel ID audit a website?",
        answer:
          "Sentinel ID checks headers, TLS, DNS, exposed files, SEO, and performance using GET requests only, up to 100 requests and 50 pages per scan, with no exploits.",
      },
      {
        question: "Is Sentinel ID safe to run on my own domain?",
        answer:
          "Yes, it is intended for passive auditing of domains you own, keeping request volume bounded and non-intrusive.",
      },
    ],
  },
  cloud: {
    id: [
      {
        question: "Platform hosting apa yang didukung Depup Cloud?",
        answer:
          "Anda dapat menempelkan tautan repositori GitHub, memeriksa proyek, lalu men-deploy ke Vercel, Cloudflare Pages, atau Railway dari satu dashboard.",
      },
      {
        question: "Apakah Depup Cloud mendukung konektor MCP?",
        answer:
          "Ya. Anda dapat meminta Claude men-deploy atas nama Anda melalui konektor MCP Depup Cloud. Akses konektor menggunakan OAuth 2.0 + PKCE dan dapat dicabut kapan saja.",
      },
    ],
    en: [
      {
        question: "Which hosting targets does Depup Cloud support?",
        answer:
          "You can paste a GitHub repository URL, inspect the repo, and deploy to Vercel, Cloudflare Pages, or Railway from one dashboard.",
      },
      {
        question: "Does Depup Cloud support an MCP connector?",
        answer:
          "Yes. You can ask Claude to deploy on your behalf through the Depup Cloud MCP connector. Connector access uses OAuth 2.0 + PKCE and can be revoked at any time.",
      },
    ],
  },
};

const absUrl = (path: string) =>
  `${STUDIO.url}${path.startsWith("/") ? path : `/${path}`}`;

/** JSON-LD FAQPage linked to the product's WebPage and SoftwareApplication nodes. */
export function productFaqJsonLd(id: ProductId, lang: Lang) {
  const items = PRODUCT_FAQ[id][lang];
  if (!items.length) return null;

  const p = PRODUCTS[id];
  const pageUrl = absUrl(localePath(p.path, lang));
  const appId = `${absUrl(p.path)}#app`;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    url: pageUrl,
    inLanguage: LANG_META[lang].hreflang,
    about: { "@id": appId },
    isPartOf: { "@id": `${pageUrl}#webpage` },
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

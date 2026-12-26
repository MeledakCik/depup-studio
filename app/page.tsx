import { StudioHome } from "@/components/studio/StudioHome";
import { FAQ } from "@/lib/faq";
import { PRODUCTS, STUDIO } from "@/lib/products";
import { founderPersonJsonLd, jsonLdString } from "@/lib/seo";

const HOME_TITLE = "Depup Studio — Software Studio in Bandung, Indonesia";
const HOME_DESCRIPTION =
  "Official site of Depup Studio, an independent software studio in Bandung, Indonesia. We build Depup Cloud, Depup Office, and Sentinel ID.";

const PRODUCT_SUMMARY: Record<(typeof PRODUCTS)[keyof typeof PRODUCTS]["id"], { name: string; description: string; path: string }> = {
  cloud: {
    name: "Depup Cloud",
    description: "Deploy dashboard for GitHub repositories targeting Vercel, Cloudflare Pages and Railway, with an MCP connector for AI assistants.",
    path: "/en/cloud",
  },
  office: {
    name: "Depup Office",
    description: "Offline Android app for scanning documents, editing PDFs, and creating documents, spreadsheets and presentations.",
    path: "/en/office",
  },
  sentinel: {
    name: "Sentinel ID",
    description: "Passive website security audit for domains you own, using GET/HEAD requests only and capped at 100 requests per scan.",
    path: "/en/sentinel",
  },
};

const products = Object.values(PRODUCTS);

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${STUDIO.url}/#organization`,
      name: STUDIO.name,
      alternateName: ["Depup", "depupstudio"],
      url: STUDIO.url,
      logo: {
        "@type": "ImageObject",
        url: `${STUDIO.url}/apple-icon.png`,
        width: 180,
        height: 180,
      },
      sameAs: [STUDIO.github],
      email: STUDIO.email,
      slogan: "Independent by nature. Connected by design.",
      description:
        "Independent, founder-led software studio in Bandung, Indonesia. Makers of Depup Cloud, Depup Office and Sentinel ID.",
      address: {
        "@type": "PostalAddress",
        addressLocality: STUDIO.city.split(",")[0],
        addressCountry: "ID",
      },
      areaServed: ["ID", "Worldwide"],
      knowsLanguage: ["en", "id"],
      knowsAbout: [
        "Cloud deployment",
        "Offline Android productivity apps",
        "Passive website security auditing",
        "AI skills for research agents",
        "Model Context Protocol (MCP) connectors",
        "Privacy-first offline software",
        "Software engineering",
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: STUDIO.email,
          availableLanguage: ["English", "Indonesian"],
        },
      ],
      owns: products.map((p) => ({ "@id": `${STUDIO.url}${p.path}#app` })),
      founder: { "@id": `${STUDIO.url}/#founder` },
    },
    founderPersonJsonLd(),
    {
      "@type": "WebSite",
      "@id": `${STUDIO.url}/#website`,
      url: STUDIO.url,
      name: STUDIO.name,
      description: HOME_DESCRIPTION,
      inLanguage: ["en", "id"],
      publisher: { "@id": `${STUDIO.url}/#organization` },
    },
    {
      "@type": "WebPage",
      "@id": `${STUDIO.url}/#webpage`,
      url: STUDIO.url,
      name: HOME_TITLE,
      description: HOME_DESCRIPTION,
      inLanguage: "en",
      isPartOf: { "@id": `${STUDIO.url}/#website` },
      about: { "@id": `${STUDIO.url}/#organization` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${STUDIO.url}/opengraph-image`,
        width: 1200,
        height: 630,
      },
    },
    {
      "@type": "ItemList",
      "@id": `${STUDIO.url}/#products`,
      name: "Depup Studio products",
      numberOfItems: products.length,
      itemListElement: products.map((product, index) => {
        const summary = PRODUCT_SUMMARY[product.id];
        const productUrl = `${STUDIO.url}${summary.path}`;
        return {
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "WebPage",
            "@id": `${productUrl}#webpage`,
            url: productUrl,
            name: summary.name,
            description: summary.description,
          },
        };
      }),
    },
    {
      "@type": "FAQPage",
      "@id": `${STUDIO.url}/#faq`,
      isPartOf: { "@id": `${STUDIO.url}/#webpage` },
      about: { "@id": `${STUDIO.url}/#organization` },
      inLanguage: "en",
      mainEntity: FAQ.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <StudioHome />
    </>
  );
}

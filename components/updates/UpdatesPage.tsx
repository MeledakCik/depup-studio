import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays, Rss } from "lucide-react";
import { ProductFooter, ProductHeader } from "@/components/ProductChrome";
import { StudioBreadcrumbs } from "@/components/studio/StudioBreadcrumbs";
import { LANG_META, localePath, type Lang } from "@/lib/i18n";
import { STUDIO } from "@/lib/products";
import { absUrl, jsonLdString } from "@/lib/seo";
import { UPDATES, UPDATES_LAST_MODIFIED, updateLinkHref } from "@/lib/updates";

const COPY = {
  id: {
    home: "Beranda",
    updates: "Pembaruan",
    eyebrow: "Catatan rilis & pembaruan situs",
    title: "Pembaruan Depup Studio",
    lead: "Catatan rilis produk, kebijakan privasi, dan pembaruan situs yang bisa diverifikasi di halaman ini. Isinya mengikuti fakta yang tersedia di situs dan kebijakan resmi.",
    updatedLabel: "Diperbarui",
    rss: "Ikuti lewat RSS",
    rssHint: "Format RSS 2.0 untuk pembaca feed.",
    linksLabel: "Tautan terkait",
  },
  en: {
    home: "Home",
    updates: "Updates",
    eyebrow: "Release notes & site updates",
    title: "Depup Studio Updates",
    lead: "Release notes for products, privacy policies, and site updates that can be verified on this site. Entries stick to facts available on the site and in its official policies.",
    updatedLabel: "Updated",
    rss: "Subscribe via RSS",
    rssHint: "RSS 2.0 feed for feed readers.",
    linksLabel: "Related links",
  },
} as const;

const dateFormatter: Record<Lang, Intl.DateTimeFormat> = {
  id: new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }),
  en: new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }),
};

function formatDate(iso: string, lang: Lang) {
  return dateFormatter[lang].format(new Date(`${iso}T00:00:00Z`));
}

export function updatesJsonLd(lang: Lang) {
  const t = COPY[lang];
  const pageUrl = absUrl(localePath("/updates", lang));
  const homeUrl = absUrl(localePath("/", lang));
  const feedUrl = absUrl(localePath("/updates/rss.xml", lang));

  const articles = UPDATES.map((update) => ({
    "@type": "Article",
    "@id": `${pageUrl}#${update.slug}#article`,
    url: `${pageUrl}#${update.slug}`,
    headline: update.title[lang],
    description: update.summary[lang],
    datePublished: update.date,
    dateModified: update.date,
    inLanguage: LANG_META[lang].hreflang,
    articleSection: t.updates,
    author: { "@id": `${STUDIO.url}/#organization` },
    publisher: { "@id": `${STUDIO.url}/#organization` },
    isPartOf: { "@id": `${pageUrl}#webpage` },
    mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: t.title,
        description: t.lead,
        inLanguage: LANG_META[lang].hreflang,
        dateModified: UPDATES_LAST_MODIFIED,
        isPartOf: { "@id": `${STUDIO.url}/#website` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        mainEntity: { "@id": `${pageUrl}#updates` },
        significantLink: [feedUrl],
      },
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#updates`,
        name: t.title,
        numberOfItems: UPDATES.length,
        itemListOrder: "https://schema.org/ItemListOrderDescending",
        itemListElement: UPDATES.map((update, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${pageUrl}#${update.slug}`,
          name: update.title[lang],
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: STUDIO.name, item: homeUrl },
          { "@type": "ListItem", position: 2, name: t.updates, item: pageUrl },
        ],
      },
      ...articles,
    ],
  };
}

export function UpdatesPage({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  const feedHref = localePath("/updates/rss.xml", lang);

  return (
    <main lang={lang} className="min-h-screen bg-surface text-text-primary">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(updatesJsonLd(lang)) }} />
      <ProductHeader backHref="/" backLabel={t.home} lang={lang} path="/updates" />

      <section className="mx-auto max-w-5xl px-5 py-10 md:px-10 md:py-16">
        <StudioBreadcrumbs
          className="mb-8"
          items={[{ label: t.home, href: "/" }, { label: t.updates }]}
        />

        <header className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{t.eyebrow}</p>
          <h1 className="font-editorial-display mt-3 text-4xl leading-tight tracking-tight sm:text-5xl">{t.title}</h1>
          <p className="mt-5 text-base leading-7 text-text-secondary sm:text-lg">{t.lead}</p>
          <p className="mt-4 text-xs text-text-tertiary">
            {t.updatedLabel}: <time dateTime={UPDATES_LAST_MODIFIED}>{formatDate(UPDATES_LAST_MODIFIED, lang)}</time>
          </p>
        </header>

        <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
          <a
            href={feedHref}
            type="application/rss+xml"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border-subtle bg-surface-canvas px-5 text-sm font-semibold text-text-primary transition-colors hover:bg-surface-subtle"
          >
            <Rss className="h-4 w-4 text-primary" aria-hidden="true" /> {t.rss}
          </a>
          <span className="text-xs text-text-tertiary">{t.rssHint}</span>
        </div>

        <div className="mt-12 space-y-6">
          {UPDATES.map((update) => (
            <article
              key={update.slug}
              id={update.slug}
              className="scroll-mt-24 rounded-3xl border border-border-subtle bg-surface-canvas p-6 shadow-sm sm:p-8"
            >
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-text-tertiary">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                  <time dateTime={update.date}>{formatDate(update.date, lang)}</time>
                </span>
                <span className="flex flex-wrap gap-1.5">
                  {update.tags[lang].map((tag) => (
                    <span key={tag} className="rounded-full bg-surface-subtle px-2.5 py-1 font-medium text-text-secondary">
                      {tag}
                    </span>
                  ))}
                </span>
              </div>

              <h2 className="mt-4 font-editorial-xl text-2xl tracking-tight sm:text-3xl">{update.title[lang]}</h2>
              <p className="mt-3 text-base leading-7 text-text-secondary">{update.summary[lang]}</p>
              <div className="mt-4 space-y-3 text-sm leading-7 text-text-secondary sm:text-base">
                {update.body[lang].map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 border-t border-border-subtle pt-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-text-tertiary">{t.linksLabel}</p>
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                  {update.links.map((link) => {
                    const external = link.href.startsWith("http");
                    const href = updateLinkHref(link, lang);
                    const label = link.label[lang];
                    return (
                      <li key={`${href}-${label}`}>
                        {external ? (
                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-primary hover:underline"
                          >
                            {label} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </a>
                        ) : (
                          <Link href={href} className="inline-flex items-center gap-1 text-primary hover:underline">
                            {label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ProductFooter lang={lang} />
    </main>
  );
}

import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, CalendarDays, Clock, Lightbulb } from "lucide-react";
import { ProductFooter, ProductHeader } from "@/components/ProductChrome";
import { StudioBreadcrumbs } from "@/components/studio/StudioBreadcrumbs";
import type { Guide, GuideBlock } from "@/lib/guides";
import type { Lang } from "@/lib/i18n";
import { LANG_META, localePath } from "@/lib/i18n";
import { STUDIO } from "@/lib/products";
import { absUrl, jsonLdString } from "@/lib/seo";

const COPY = {
  id: {
    home: "Beranda",
    guides: "Panduan",
    back: "Semua panduan",
    updated: "Terakhir diperbarui",
    read: "menit baca",
    toc: "Di panduan ini",
    faq: "Pertanyaan umum",
    productCta: "Buka halaman produk",
    otherGuides: "Panduan lainnya",
    readGuide: "Baca panduan",
    allGuides: "Lihat semua panduan",
    hubEyebrow: "Panduan praktis",
    hubTitle: "Cara memakai produk Depup Studio untuk pekerjaan nyata.",
    hubLead:
      "Panduan langkah demi langkah tentang scan dokumen offline, deploy dari GitHub, dan audit keamanan website yang hanya memakai data publik.",
  },
  en: {
    home: "Home",
    guides: "Guides",
    back: "All guides",
    updated: "Last updated",
    read: "min read",
    toc: "In this guide",
    faq: "Frequently asked questions",
    productCta: "Open the product page",
    otherGuides: "More guides",
    readGuide: "Read guide",
    allGuides: "See all guides",
    hubEyebrow: "Practical guides",
    hubTitle: "How to use Depup Studio products for real work.",
    hubLead:
      "Step-by-step guides on offline document scanning, deploying from GitHub, and passive website security audits using public data only.",
  },
} as const;

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function formatDate(iso: string) {
  return dateFormatter.format(new Date(`${iso}T00:00:00Z`));
}

function Block({ block }: { block: GuideBlock }) {
  if (block.type === "ul") {
    return (
      <ul className="my-4 list-disc space-y-2 pl-5 text-sm leading-7 text-text-secondary sm:text-base">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }

  if (block.type === "ol") {
    return (
      <ol className="my-4 list-decimal space-y-2 pl-5 text-sm leading-7 text-text-secondary sm:text-base">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ol>
    );
  }

  if (block.type === "tip") {
    return (
      <aside className="my-5 flex gap-3 rounded-2xl border border-[#c7d7ff] bg-[#f1f5ff] p-4 text-sm leading-6 text-[#1f2a44]">
        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
        <p>{block.text}</p>
      </aside>
    );
  }

  return <p className="my-4 text-sm leading-7 text-text-secondary sm:text-base">{block.text}</p>;
}

export function guideJsonLd(guide: Guide, lang: Lang) {
  const path = `/guides/${guide.slug}`;
  const pageUrl = absUrl(localePath(path, lang));
  const hubUrl = absUrl(localePath("/guides", lang));
  const homeUrl = absUrl(localePath("/", lang));
  const productUrl = absUrl(localePath(guide.product.path, lang));
  const graph: Record<string, unknown>[] = [
    {
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      headline: guide.title[lang],
      description: guide.description[lang],
      image: absUrl(guide.image),
      datePublished: guide.published,
      dateModified: guide.updated,
      inLanguage: LANG_META[lang].hreflang,
      articleSection: guide.category[lang],
      keywords: guide.keywords[lang].join(", "),
      author: { "@id": `${STUDIO.url}/#organization` },
      publisher: { "@id": `${STUDIO.url}/#organization` },
      mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
      isPartOf: { "@id": `${STUDIO.url}/#website` },
      about: { "@id": `${absUrl(guide.product.path)}#app` },
      mentions: { "@id": `${productUrl}#webpage` },
    },
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: guide.title[lang],
      description: guide.description[lang],
      inLanguage: LANG_META[lang].hreflang,
      isPartOf: { "@id": `${STUDIO.url}/#website` },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      primaryImageOfPage: { "@type": "ImageObject", url: absUrl(guide.image) },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: STUDIO.name, item: homeUrl },
        { "@type": "ListItem", position: 2, name: COPY[lang].guides, item: hubUrl },
        { "@type": "ListItem", position: 3, name: guide.title[lang], item: pageUrl },
      ],
    },
  ];

  const faq = guide.faq[lang];
  if (faq.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      isPartOf: { "@id": `${pageUrl}#webpage` },
      inLanguage: LANG_META[lang].hreflang,
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

export function GuidePage({ guide, lang }: { guide: Guide; lang: Lang }) {
  const t = COPY[lang];
  const productHref = localePath(guide.product.path, lang);
  const hubHref = localePath("/guides", lang);

  return (
    <main lang={lang} className="min-h-screen bg-surface text-text-primary">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(guideJsonLd(guide, lang)) }} />
      <ProductHeader
        backHref={hubHref}
        backLabel={t.back}
        lang={lang}
        path={`/guides/${guide.slug}`}
        cta={{ label: guide.product.label[lang], href: productHref }}
      />

      <article className="mx-auto max-w-6xl px-5 py-10 md:px-10 md:py-16">
        <StudioBreadcrumbs
          className="mb-8"
          items={[
            { label: t.home, href: "/" },
            { label: t.guides, href: hubHref },
            { label: guide.title[lang] },
          ]}
        />

        <header className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{guide.category[lang]}</p>
          <h1 className="font-editorial-display mt-3 text-4xl leading-tight tracking-tight sm:text-5xl">{guide.title[lang]}</h1>
          <p className="mt-5 text-base leading-7 text-text-secondary sm:text-lg">{guide.intro[lang]}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-text-tertiary">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              {t.updated}: <time dateTime={guide.updated}>{formatDate(guide.updated)}</time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {guide.readMinutes} {t.read}
            </span>
          </div>
        </header>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div className="min-w-0">
            <div className="overflow-hidden rounded-3xl border border-border-subtle bg-surface-subtle">
              <img
                src={guide.image}
                alt={guide.imageAlt[lang]}
                width={1200}
                height={630}
                loading="eager"
                decoding="async"
                className="aspect-[1200/630] w-full object-cover"
              />
            </div>

            {guide.sections.map((section) => (
              <section key={section.id} id={section.id} className="mt-10 scroll-mt-24">
                <h2 className="font-editorial-xl text-2xl tracking-tight sm:text-3xl">{section.heading[lang]}</h2>
                {section.body[lang].map((block, index) => (
                  <Block key={`${section.id}-${index}`} block={block} />
                ))}
              </section>
            ))}

            {guide.faq[lang].length > 0 && (
              <section id="faq" className="mt-12 scroll-mt-24 border-t border-border-subtle pt-10">
                <h2 className="font-editorial-xl text-2xl tracking-tight sm:text-3xl">{t.faq}</h2>
                <div className="mt-5 divide-y divide-border-subtle border-y border-border-subtle">
                  {guide.faq[lang].map((item) => (
                    <div key={item.q} className="py-5">
                      <h3 className="text-base font-semibold">{item.q}</h3>
                      <p className="mt-2 text-sm leading-7 text-text-secondary sm:text-base">{item.a}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-border-subtle bg-surface-canvas p-5">
              <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-text-tertiary">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                {t.toc}
              </h2>
              <ol className="mt-3 space-y-2 text-[13px] leading-5 text-text-secondary">
                {guide.sections.map((section, index) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className="flex gap-2 hover:text-primary">
                      <span className="w-4 shrink-0 text-text-tertiary">{index + 1}.</span>
                      {section.heading[lang]}
                    </a>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-4 rounded-2xl border border-border-subtle bg-surface-canvas p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-text-tertiary">{t.productCta}</p>
              <p className="mt-2 font-editorial-sm text-lg">{guide.product.label[lang]}</p>
              <Link
                href={productHref}
                className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-full bg-text-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-container"
              >
                {t.productCta} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </article>

      <ProductFooter lang={lang} />
    </main>
  );
}

export function GuidesHub({ guides, lang }: { guides: Guide[]; lang: Lang }) {
  const t = COPY[lang];
  const hubHref = localePath("/guides", lang);
  const hreflang = LANG_META[lang].hreflang;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${absUrl(hubHref)}#webpage`,
        url: absUrl(hubHref),
        name: t.hubTitle,
        description: t.hubLead,
        inLanguage: hreflang,
        isPartOf: { "@id": `${STUDIO.url}/#website` },
        breadcrumb: { "@id": `${absUrl(hubHref)}#breadcrumb` },
        mainEntity: { "@id": `${absUrl(hubHref)}#guides` },
      },
      {
        "@type": "ItemList",
        "@id": `${absUrl(hubHref)}#guides`,
        numberOfItems: guides.length,
        itemListElement: guides.map((guide, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: absUrl(localePath(`/guides/${guide.slug}`, lang)),
          name: guide.title[lang],
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${absUrl(hubHref)}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: STUDIO.name, item: absUrl(localePath("/", lang)) },
          { "@type": "ListItem", position: 2, name: t.guides, item: absUrl(hubHref) },
        ],
      },
    ],
  };

  return (
    <main lang={lang} className="min-h-screen bg-surface text-text-primary">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <ProductHeader backHref="/" backLabel={t.home} lang={lang} path="/guides" />

      <section className="mx-auto max-w-6xl px-5 py-10 md:px-10 md:py-16">
        <StudioBreadcrumbs
          className="mb-8"
          items={[{ label: t.home, href: "/" }, { label: t.guides }]}
        />
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{t.hubEyebrow}</p>
        <h1 className="font-editorial-display mt-3 max-w-3xl text-4xl leading-tight tracking-tight sm:text-5xl">
          {t.hubTitle}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-text-secondary sm:text-lg">{t.hubLead}</p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {guides.map((guide) => (
            <article key={guide.slug} className="flex flex-col overflow-hidden rounded-3xl border border-border-subtle bg-surface-canvas shadow-sm">
              <img
                src={guide.image}
                alt={guide.imageAlt[lang]}
                width={1200}
                height={630}
                loading="lazy"
                decoding="async"
                className="aspect-[1200/630] w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">{guide.category[lang]}</p>
                <h2 className="mt-2 font-editorial-sm text-xl leading-snug">{guide.title[lang]}</h2>
                <p className="mt-3 flex-1 text-sm leading-6 text-text-secondary">{guide.excerpt[lang]}</p>
                <div className="mt-5 flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-1.5 text-xs text-text-tertiary">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {guide.readMinutes} {t.read}
                  </span>
                  <Link
                    href={localePath(`/guides/${guide.slug}`, lang)}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                  >
                    {t.readGuide} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ProductFooter lang={lang} />
    </main>
  );
}

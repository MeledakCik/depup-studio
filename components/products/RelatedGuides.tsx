import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { GUIDES } from "@/lib/guides";
import { localePath, type Lang } from "@/lib/i18n";
import { PRODUCTS, type Product } from "@/lib/products";

const COPY = {
  id: {
    eyebrow: "Panduan langkah demi langkah",
    title: (name: string) => `Cara memakai ${name}`,
    all: "Semua panduan",
    read: "Baca panduan",
    readUnit: "menit baca",
  },
  en: {
    eyebrow: "Step-by-step guides",
    title: (name: string) => `How to use ${name}`,
    all: "All guides",
    read: "Read guide",
    readUnit: "min read",
  },
} as const;

export function RelatedGuides({ id, lang }: { id: Product["id"]; lang: Lang }) {
  const guides = GUIDES.filter((guide) => guide.product.id === id);
  if (guides.length === 0) return null;

  const t = COPY[lang];
  const product = PRODUCTS[id];

  return (
    <section className="px-5 py-16 md:px-10 md:py-20 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal variant="left" className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-text-tertiary">{t.eyebrow}</span>
            <h2 className="font-editorial-xl mt-3 text-3xl sm:text-4xl">{t.title(product.name)}</h2>
          </div>
          <Link
            href={localePath("/guides", lang)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            {t.all} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </ScrollReveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {guides.map((guide) => (
            <ScrollReveal key={guide.slug} variant="rise">
              <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-border-subtle bg-surface-canvas shadow-sm">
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
                  <h3 className="mt-2 font-editorial-sm text-xl leading-snug">{guide.title[lang]}</h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-text-secondary">{guide.excerpt[lang]}</p>
                  <div className="mt-5 flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-1.5 text-xs text-text-tertiary">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {guide.readMinutes} {t.readUnit}
                    </span>
                    <Link
                      href={localePath(`/guides/${guide.slug}`, lang)}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                    >
                      {t.read} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

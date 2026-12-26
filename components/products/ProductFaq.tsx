import { ChevronDown } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { PRODUCT_FAQ, productFaqJsonLd } from "@/lib/faq";
import { jsonLdString } from "@/lib/seo";
import type { Product } from "@/lib/products";

type ProductId = Product["id"];

export function ProductFaq({ id, lang }: { id: ProductId; lang: Lang }) {
  const items = PRODUCT_FAQ[id][lang];
  const structuredData = productFaqJsonLd(id, lang);
  const heading = lang === "id" ? "Pertanyaan umum" : "Frequently asked questions";

  return (
    <section id="faq" className="scroll-mt-20 px-5 py-16 md:px-10 md:py-20 lg:px-16">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-editorial-xl mb-7 text-3xl sm:text-4xl">{heading}</h2>
        <div className="divide-y divide-border-subtle border-y border-border-subtle">
          {items.map((item, index) => (
            <details key={item.question} open={index === 0} className="group py-1">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-5 py-4 text-left font-semibold marker:hidden [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-text-tertiary transition-transform group-open:rotate-180" />
              </summary>
              <p className="max-w-3xl pb-5 pr-8 text-sm leading-7 text-text-secondary sm:text-base">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
      {structuredData && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(structuredData) }} />
      )}
    </section>
  );
}

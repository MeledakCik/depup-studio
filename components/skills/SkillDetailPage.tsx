import foundation from "./foundation.json";
import Link from "next/link";
import { FIELD_LABS } from "@/lib/skill-field-labs";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Download,
  Check,
  FileText,
  Folder,
  ListChecks,
  MessageSquare,
  Wrench,
} from "lucide-react";
import { ProductFooter } from "@/components/ProductChrome";
import { StudioBreadcrumbs } from "@/components/studio/StudioBreadcrumbs";
import { type SkillDetail } from "@/lib/skills";
import { LANG_META, localePath, type Lang } from "@/lib/i18n";
import { STUDIO } from "@/lib/products";
import { absUrl, jsonLdString } from "@/lib/seo";
import { SkillExample } from "./SkillExamples";
import { SkillLens, SkillDock } from "./SkillLens";
import { SkillHeader } from "./SkillHeader";
import { SkillIcon } from "./SkillIcon";
import { catalog, groups } from "./catalog";
import { CirclePlay } from "lucide-react";
import { SkillVideo } from "./SkillVideo";
import { SkillFacts } from "./SkillFacts";
import { DetailActions } from "./SkillLibrary";
import "./skills.css";

const REPO = "https://github.com/MeledakCik/skill-ai-deepresearch";
const REVIEWED = "2026-12-28";

const COPY = {
  id: {
    home: "Beranda",
    docs: "AI Skills",
    reviewed: "Ditinjau",
    quick: "Ringkasnya",
    useCases: "Cocok untuk",
    covers: "Yang dicakup",
    steps: "Cara memakai",
    prompt: "Contoh prompt",
    installTitle: "Pemasangan singkat",
    installBody: "Ekstrak ZIP dan salin folder skill beserta semua berkasnya ke lokasi yang sesuai di proyek Anda. Buka sesi baru dan coba contoh prompt di atas.",
    docsCta: "Panduan semua platform",
    fileCta: "Lihat SKILL.md di GitHub",
    folderCta: "Lihat folder skill di GitHub",
    repoCta: "Repositori sumber",
    detailCta: "Lihat detail skill",
    faq: "Pertanyaan umum",
    related: "Skill terkait lainnya",
    allDocs: "Kembali ke katalog",
    toc: "Di halaman ini",
    note: "Skill memandu agen memakai model dan alat yang tersedia di aplikasi AI Anda. Hasil akhir tetap perlu diperiksa.",
  },
  en: {
    home: "Home",
    docs: "AI Skills",
    reviewed: "Reviewed",
    quick: "In short",
    useCases: "Good for",
    covers: "What it covers",
    steps: "How to use it",
    prompt: "Example prompt",
    installTitle: "Quick installation",
    installBody: "Extract the ZIP and copy the skill folder with all its files to the matching location in your project. Open a new session and try the sample prompt above.",
    docsCta: "All platform guides",
    fileCta: "View SKILL.md on GitHub",
    folderCta: "View the skill folder on GitHub",
    repoCta: "Source repository",
    detailCta: "View skill details",
    faq: "Frequently asked questions",
    related: "Other selected skills",
    allDocs: "Back to the AI Skills documentation",
    toc: "On this page",
    note: "The skill guides an agent using the model and tools available in your AI application. Review the final output yourself.",
  },
} as const;

const skillFolderUrl = (id: string) => `${REPO}/tree/main/skills/${id}`;
const skillFileUrl = (id: string) => `${REPO}/blob/main/skills/${id}/SKILL.md`;

export function skillDetailJsonLd(skill: SkillDetail, lang: Lang) {
  const path = `/skills/${skill.id}`;
  const pageUrl = absUrl(localePath(path, lang));
  const hubUrl = absUrl(localePath("/skills", lang));
  const homeUrl = absUrl(localePath("/", lang));
  const imageUrl = absUrl("/opengraph-image");
  const t = COPY[lang];
  const graph: Record<string, unknown>[] = [
    {
      "@type": "TechArticle",
      "@id": `${pageUrl}#article`,
      headline: `${skill.name} — ${t.docs}`,
      description: skill.summary[lang],
      url: pageUrl,
      image: imageUrl,
      datePublished: REVIEWED,
      dateModified: REVIEWED,
      inLanguage: LANG_META[lang].hreflang,
      articleSection: skill.group[lang],
      keywords: [skill.name, skill.id, "AI skill", "AI agent skill", "Depup Studio"].join(", "),
      author: { "@id": `${STUDIO.url}/#organization` },
      publisher: { "@id": `${STUDIO.url}/#organization` },
      mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
      isPartOf: { "@id": `${STUDIO.url}/#website` },
      about: {
        "@type": "DefinedTerm",
        name: skill.name,
        termCode: skill.id,
        description: skill.summary[lang],
        inDefinedTermSet: { "@id": `${hubUrl}#catalog` },
      },
      sameAs: [skillFolderUrl(skill.id)],
    },
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: `${skill.name} — ${t.docs}`,
      description: skill.summary[lang],
      inLanguage: LANG_META[lang].hreflang,
      isPartOf: { "@id": `${STUDIO.url}/#website` },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      primaryImageOfPage: { "@type": "ImageObject", url: imageUrl },
      mainEntity: { "@id": `${pageUrl}#article` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: STUDIO.name, item: homeUrl },
        { "@type": "ListItem", position: 2, name: t.docs, item: hubUrl },
        { "@type": "ListItem", position: 3, name: skill.name, item: pageUrl },
      ],
    },
  ];

  if (skill.faq[lang].length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      isPartOf: { "@id": `${pageUrl}#webpage` },
      inLanguage: LANG_META[lang].hreflang,
      mainEntity: skill.faq[lang].map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

function formatDate(iso: string, lang: Lang) {
  return new Intl.DateTimeFormat(lang === "id" ? "id-ID" : "en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}

export function SkillDetailPage({ skill, lang }: { skill: SkillDetail; lang: Lang }) {
  const t = COPY[lang];
  const docsHref = localePath("/skills", lang);
  const pagePath = `/skills/${skill.id}`;
  const current = catalog.find(item => item.id === skill.id);
  const related = catalog.filter(item => item.group === current?.group && item.id !== skill.id).slice(0, 3);

  const sections = [
    { id: "video", label: lang === "id" ? "Video dan tutorial" : "Videos and tutorials" },
    { id: "prompt", label: t.prompt },
    { id: "example-result", label: lang === "id" ? "Contoh hasil dan nilai uji" : "Sample result and test" },
    { id: "use-cases", label: t.useCases },
    { id: "covers", label: t.covers },
    { id: "steps", label: t.steps },
    { id: "install", label: t.installTitle },
    ...(skill.faq[lang].length ? [{ id: "faq", label: t.faq }] : []),
  ];

  return (
    <main lang={lang} className="skill-detail min-h-screen bg-surface text-text-primary">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(skillDetailJsonLd(skill, lang)) }} />
      <SkillHeader lang={lang} path={pagePath} />

      <article className="mx-auto max-w-6xl px-5 py-7 md:px-10 md:py-10">
        <StudioBreadcrumbs
          className="mb-6"
          items={[
            { label: t.home, href: "/" },
            { label: t.docs, href: docsHref + "#catalog" },
            { label: skill.name },
          ]}
        />

        <header className="skill-detail-head">
          <div className="skill-kicker">
            <SkillIcon id={skill.id} />
            {current ? groups[current.group][lang] : skill.group[lang]}
          </div>
          <h1>{skill.name}</h1>
          <p>{skill.intro[lang]}</p>
          <div className="skill-actions">
            <a className="skill-btn primary" href={`/skill-downloads/${foundation.version}/${skill.id}.zip`} download>
              <Download size={17} aria-hidden="true" /> {lang === "id" ? "Unduh skill" : "Download skill"}
            </a>
            <a className="skill-btn" href="#install">
              <BookOpen size={17} aria-hidden="true" /> {lang === "id" ? "Cara pasang" : "How to install"}
            </a>
            {current && <a className="skill-btn" href="#video"><CirclePlay size={17} />{lang === "id" ? "Tonton video" : "Watch video"}</a>}
            {current && <DetailActions lang={lang} skill={current.id} />}
          </div>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-text-secondary">
            <a className="hover:underline" href={REPO + "/blob/main/CHANGELOG.md"}>v{foundation.version}</a>
            <a className="hover:underline" href={REPO + "/blob/main/LICENSE"}>MIT · Cikawan (Kasyaf) &amp; Ival Ramzi</a>
            <span className="inline-flex items-center gap-1.5 font-obs-mono">
              <Folder className="h-3.5 w-3.5" aria-hidden="true" /> {skill.id}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              {t.reviewed} <time dateTime={REVIEWED}>{formatDate(REVIEWED, lang)}</time>
            </span>
          </div>
        </header>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div className="min-w-0">
            {current && <SkillLens skill={current.id} lang={lang}/>}
            {current && <section id="video" className="skill-video-detail">
              <h2 className="font-editorial-xl text-2xl tracking-tight sm:text-3xl">{lang === "id" ? "Video dan tutorial" : "Videos and tutorials"}</h2>
              <SkillVideo skill={current.id} lang={lang} />
            </section>}
            <section id="prompt">
              <h2 className="flex items-center gap-2 font-editorial-xl text-2xl tracking-tight sm:text-3xl">
                <MessageSquare className="h-5 w-5 text-primary" aria-hidden="true" /> {t.prompt}
              </h2>
              <SkillExample lang={lang} title={skill.name} prompt={skill.prompt[lang]} />
            </section>

            {current && <SkillFacts skill={current.id} lang={lang} />}

            <section id="use-cases" className="mt-10 scroll-mt-24">
              <h2 className="font-editorial-xl text-2xl tracking-tight sm:text-3xl">{t.useCases}</h2>
              <ul className="mt-5 grid gap-3">
                {skill.useCases[lang].map((item) => (
                  <li key={item} className="flex gap-3 rounded-2xl border border-border-subtle bg-surface-canvas p-4 text-sm leading-6 text-text-secondary">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section id="covers" className="mt-10 scroll-mt-24">
              <h2 className="font-editorial-xl text-2xl tracking-tight sm:text-3xl">{t.covers}</h2>
              <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-7 text-text-secondary sm:text-base">
                {skill.covers[lang].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section id="steps" className="mt-10 scroll-mt-24">
              <h2 className="flex items-center gap-2 font-editorial-xl text-2xl tracking-tight sm:text-3xl">
                <ListChecks className="h-5 w-5 text-primary" aria-hidden="true" /> {t.steps}
              </h2>
              <ol className="mt-5 grid gap-3">
                {skill.steps[lang].map((item, stepIndex) => (
                  <li key={item} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-3 rounded-2xl border border-border-subtle bg-surface-canvas p-4 text-sm leading-6 text-text-secondary">
                    <span className="font-obs-mono text-xs font-semibold text-primary">{String(stepIndex + 1).padStart(2, "0")}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </section>

            {FIELD_LABS[skill.id] && <section className="mt-10 rounded-3xl border border-border-subtle bg-surface-canvas p-6 sm:p-7">
              <h2 className="font-editorial-xl text-2xl tracking-tight sm:text-3xl">{FIELD_LABS[skill.id].title[lang]}</h2>
              <p className="mt-3 text-sm leading-7 text-text-secondary">{FIELD_LABS[skill.id].task[lang]}</p>
              <p className="mt-3 text-sm leading-7 text-text-secondary">{FIELD_LABS[skill.id].evidence[lang]}</p>
              <a className="mt-3 inline-flex font-semibold text-primary hover:underline"
                 href="https://github.com/MeledakCik/skill-ai-deepresearch/blob/main/training/agent-capabilities/field-labs-v18.2.md">
                {lang === "id" ? "Buka materi latihan" : "Open training material"}
              </a>
            </section>}

            <section id="install" className="mt-10 scroll-mt-24 rounded-3xl border border-border-subtle bg-surface-canvas p-6 sm:p-7">
              <h2 className="flex items-center gap-2 font-editorial-xl text-2xl tracking-tight sm:text-3xl">
                <Wrench className="h-5 w-5 text-primary" aria-hidden="true" /> {t.installTitle}
              </h2>
              <p className="mt-3 text-sm leading-7 text-text-secondary sm:text-base">{t.installBody}</p>
              <dl className="skill-paths mt-3">
                {[["Codex", ".agents"], ["Claude Code", ".claude"], ["OpenCode", ".opencode"]].map(([name, root]) =>
                  <div key={name}><dt>{name}</dt><dd><code>{root}/skills/{skill.id}/</code></dd></div>
                )}
              </dl>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                <a href={skillFileUrl(skill.id)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-primary hover:underline">
                  <FileText className="h-4 w-4" aria-hidden="true" /> {t.fileCta} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a href={docsHref + "?skill=" + skill.id + "#installation"} className="inline-flex items-center gap-1.5 text-primary hover:underline">
                  {t.docsCta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={skillFolderUrl(skill.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-primary hover:underline"
                >
                  {t.folderCta} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={REPO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-primary hover:underline"
                >
                  {t.repoCta} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </section>

            {skill.faq[lang].length > 0 && (
              <section id="faq" className="mt-10 scroll-mt-24 border-t border-border-subtle pt-10">
                <h2 className="font-editorial-xl text-2xl tracking-tight sm:text-3xl">{t.faq}</h2>
                <div className="mt-5 divide-y divide-border-subtle border-y border-border-subtle">
                  {skill.faq[lang].map((item) => (
                    <div key={item.q} className="py-5">
                      <h3 className="text-base font-semibold">{item.q}</h3>
                      <p className="mt-2 text-sm leading-7 text-text-secondary sm:text-base">{item.a}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section className="mt-12">
              <h2 className="font-editorial-xl text-2xl tracking-tight sm:text-3xl">{t.related}</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {related.map((item) => (
                  <Link
                    key={item.id}
                    href={localePath(`/skills/${item.id}`, lang)}
                    className="group rounded-2xl border border-border-subtle bg-surface-canvas p-5 transition-colors hover:border-primary/40"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-text-tertiary">{groups[item.group][lang]}</p>
                    <h3 className="mt-2 font-editorial-sm text-lg group-hover:text-primary">{item.name}</h3>
                    <p className="mt-2 text-sm leading-6 text-text-secondary">{item.descriptions[lang]}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                      {t.detailCta} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="hidden rounded-2xl border border-border-subtle bg-surface-canvas p-5 lg:block">
              <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-text-tertiary">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" /> {t.toc}
              </h2>
              <ol className="mt-3 space-y-2 text-[13px] leading-5 text-text-secondary">
                {sections.map((section, sectionIndex) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className="flex gap-2 hover:text-primary">
                      <span className="w-4 shrink-0 text-text-tertiary">{sectionIndex + 1}.</span>
                      {section.label}
                    </a>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-4 rounded-2xl border border-border-subtle bg-surface-canvas p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-text-tertiary">{t.quick}</p>
              <p className="mt-2 text-sm leading-6">{current?.descriptions[lang] ?? skill.summary[lang]}</p>
              <p className="mt-2 text-sm leading-6 text-text-secondary">{t.note}</p>
              <Link
                href={docsHref + "#catalog"}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                {t.allDocs} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </article>

      {current && <SkillDock skill={current.id} detail lang={lang}/>}
      <ProductFooter lang={lang} />
    </main>
  );
}

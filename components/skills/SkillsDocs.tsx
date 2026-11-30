import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownToLine, ArrowUpRight, BookOpen, ChevronDown, FileText, Folder, Library, List, Terminal } from "lucide-react";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { LANG_META, languageAlternates, localePath, type Lang } from "@/lib/i18n";
import { SkillExample } from "./SkillExamples";
import "./skills.css";

const repo = "https://github.com/MeledakCik/skill-ai-deepresearch";
const skill = "deep-research-council";
const platformFolders = [
  ["OpenCode", ".opencode"],
  ["Codex", ".agents"],
  ["Claude Code", ".claude"],
] as const;

const copy = {
  id: {
    docs: "Dokumentasi", contents: "Di halaman ini", skip: "Langsung ke dokumentasi",
    overview: "Ringkasan", install: "Pemasangan", examples: "Contoh prompt", sources: "Referensi",
    intro: "Beri agen AI Anda pertanyaan riset. Skill ini memandunya menelusuri sumber asli, membandingkan temuan yang berbeda, dan menyusun jawaban yang bisa Anda periksa.",
    download: "Unduh repositori ZIP", source: "Lihat repositori",
    method: "Mulai dengan keputusan yang ingin Anda ambil. Sebutkan batas waktu atau anggaran, lalu minta tautan ke bukti yang menentukan jawaban.",
    first: "Memilih platform", prompt: "Deep research: bandingkan dua layanan hosting untuk situs dokumentasi statis tim kami. Batas anggaran Rp150.000 per bulan. Buat tabel harga dan batas pemakaian dengan tautan ke dokumentasi resmi.",
    setup: "Ekstrak ZIP, lalu salin seluruh folder skill dari repositori ke lokasi yang sama di proyek Anda. Sertakan SKILL.md dan folder references. Buka sesi agen baru dari proyek tersebut dan kirim salah satu contoh prompt.",
    folder: "Folder di proyek", chat: "Menggunakan ChatGPT", chatBody: "Salin isi berkas instruksi ke instruksi proyek ChatGPT. Mulai percakapan di proyek itu untuk menggunakannya.", adapter: "Buka instruksi ChatGPT",
    fact: "Memeriksa klaim", factPrompt: "Riset mendalam: apakah AVIF selalu lebih kecil daripada WebP untuk foto produk? Cari pengujian yang membandingkan kualitas visual setara. Jelaskan kapan hasilnya berubah dan sertakan sumber.",
    read: "Meninjau literatur", readPrompt: "Riset mendalam: rangkum studi sejak 2020 tentang dampak umpan balik tertulis pada pembelajaran daring. Bedakan hasil eksperimen dan observasi, lalu buat tabel studi beserta keterbatasannya.",
    core: "Instruksi skill", coreDetail: "Metode riset dan kriteria penyelesaian",
    guides: "Panduan metode", guidesDetail: "Evaluasi bukti, konflik sumber, dan format laporan",
    all: "Katalog skill", allDetail: "Seluruh skill dalam Deep Research Domain Council",
  },
  en: {
    docs: "Documentation", contents: "On this page", skip: "Skip to documentation",
    overview: "Overview", install: "Installation", examples: "Example prompts", sources: "References",
    intro: "Give your AI agent a research question. This skill guides it through tracing original sources, comparing conflicting findings, and writing an answer you can check.",
    download: "Download repository ZIP", source: "View repository",
    method: "Start with the decision you need to make. Specify a time frame or budget and ask for links to the evidence behind the answer.",
    first: "Choosing a platform", prompt: "Deep research: compare two hosting services for our team’s static documentation site. Our budget is $10 per month. Tabulate prices and usage limits, with links to the official documentation.",
    setup: "Extract the ZIP, then copy the entire skill folder from the repository to the same path in your project. Include SKILL.md and the references folder. Open a new agent session in the project and send an example prompt.",
    folder: "Project folder", chat: "Using ChatGPT", chatBody: "Copy the contents of the instructions file into your ChatGPT project instructions. Start a conversation in that project to use them.", adapter: "Open ChatGPT instructions",
    fact: "Checking a claim", factPrompt: "Deep research: is AVIF always smaller than WebP for product photos? Find tests that compare equivalent visual quality. Explain when the result changes and cite the evidence.",
    read: "Reviewing the literature", readPrompt: "Deep research: summarize studies published since 2020 on written feedback in online learning. Separate experimental and observational findings and tabulate each study’s limitations.",
    core: "Skill instructions", coreDetail: "Research method and completion criteria",
    guides: "Method guides", guidesDetail: "Evidence evaluation, conflicting sources, and report formats",
    all: "Skill catalog", allDetail: "All skills in Deep Research Domain Council",
  },
};

export function skillsMetadata(lang: Lang): Metadata {
  const t = copy[lang];
  const title = `Deep Research Council · AI Skills ${t.docs}`;
  const url = localePath("/skills", lang);
  return {
    title, description: t.intro,
    alternates: { canonical: url, languages: languageAlternates("/skills") },
    openGraph: { title, description: t.intro, url, locale: LANG_META[lang].ogLocale },
    twitter: { card: "summary", title, description: t.intro },
  };
}

export function SkillsDocs({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const sections = [["overview", t.overview], ["installation", t.install], ["examples", t.examples], ["references", t.sources]];
  const contents = <ul>{sections.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>;
  return (
    <div lang={lang} className="skill-docs">
      <a className="skill-skip" href="#overview">{t.skip}</a>
      <header className="skill-header">
        <div className="skill-width">
          <div className="skill-brand"><Link href="/"><b aria-hidden>D</b> Depup Studio</Link><span>/</span><span>Docs</span></div>
          <LanguageSwitch lang={lang} path="/skills" />
        </div>
      </header>
      <div className="skill-layout skill-width">
        <aside className="skill-sidebar">
          <div className="skill-sidebar-inner">
            <div className="skill-nav-title"><Library size={17} aria-hidden /> AI Skills</div>
            <a href="#overview" className="skill-current"><BookOpen size={16} aria-hidden /> Deep Research Council</a>
            <nav aria-label={t.contents}>{contents}</nav>
            <a className="skill-source" href={repo}>GitHub <ArrowUpRight size={14} aria-hidden /></a>
          </div>
        </aside>
        <main className="skill-content" id="overview" tabIndex={-1}>
          <details className="skill-mobile-nav">
            <summary><List size={17} aria-hidden /> {t.contents}<ChevronDown size={15} aria-hidden /></summary>
            <nav aria-label={t.contents}>{contents}</nav>
          </details>
          <div className="skill-crumb"><BookOpen size={15} aria-hidden /> {t.docs} <span>/</span> AI Skills</div>
          <h1>Deep Research Council</h1>
          <p className="skill-lead">{t.intro}</p>
          <div className="skill-actions">
            <a className="skill-primary" href={`${repo}/archive/refs/heads/main.zip`}><ArrowDownToLine size={16} aria-hidden /> {t.download}</a>
            <a href={repo}>{t.source} <ArrowUpRight size={15} aria-hidden /></a>
          </div>
          <p>{t.method}</p>
          <SkillExample lang={lang} title={t.first} prompt={t.prompt} />
          <section id="installation">
            <h2>{t.install}</h2>
            <p>{t.setup}</p>
            <dl className="skill-paths">
              {platformFolders.map(([name, root]) => {
                const path = `${root}/skills/${skill}`;
                return <div key={name}><dt>{name}</dt><dd><a href={`${repo}/tree/main/${path}`} aria-label={`${name} · ${t.folder} · ${path}`}><code>{path}</code><ArrowUpRight size={14} aria-hidden /></a></dd></div>;
              })}
            </dl>
            <details className="skill-chat">
              <summary>{t.chat}<ChevronDown size={16} aria-hidden /></summary>
              <p>{t.chatBody}</p>
              <a href={`${repo}/blob/main/adapters/chatgpt/INSTRUCTIONS.md`}>{t.adapter} <ArrowUpRight size={14} aria-hidden /></a>
            </details>
          </section>
          <section id="examples">
            <h2>{t.examples}</h2>
            <SkillExample lang={lang} title={t.fact} prompt={t.factPrompt} />
            <SkillExample lang={lang} title={t.read} prompt={t.readPrompt} />
          </section>
          <section id="references">
            <h2>{t.sources}</h2>
            {[
              { icon: FileText, label: t.core, detail: t.coreDetail, path: `blob/main/skills/${skill}/SKILL.md` },
              { icon: Folder, label: t.guides, detail: t.guidesDetail, path: `tree/main/skills/${skill}/references` },
              { icon: Terminal, label: t.all, detail: t.allDetail, path: "tree/main/skills" },
            ].map(({ icon: Icon, label, detail, path }) => (
              <a className="skill-reference" key={path} href={`${repo}/${path}`}>
                <Icon size={19} aria-hidden /><span><strong>{label}</strong><small>{detail}</small></span><ArrowUpRight size={16} aria-hidden />
              </a>
            ))}
          </section>
        </main>
      </div>
    </div>
  );
}

import { SkillLearningHub } from "./SkillLearningHub";
import type { Metadata } from "next";
import { ArrowDown, ArrowUp, ArrowUpRight, BookOpen, Download, FileText, Folder, Layers3, Terminal } from "lucide-react";
import { SkillHeader } from "./SkillHeader";
import { LANG_META, languageAlternates, localePath, type Lang } from "@/lib/i18n";
import { STUDIO } from "@/lib/products";
import { SKILL_DETAIL_IDS } from "@/lib/skills";
import { absUrl, jsonLdString } from "@/lib/seo";
import { SkillExample } from "./SkillExamples";
import { SkillCatalog } from "./SkillCatalog";
import { SkillArtwork } from "./SkillArtwork";
import { SkillWalkthrough } from "./SkillGuides";
import { catalog } from "./catalog";
import "./skills.css";

const repo = "https://github.com/MeledakCik/skill-ai-deepresearch";
const externalLinkProps = { target: "_blank", rel: "noopener noreferrer" } as const;
const skill = "deep-research-council";
const platformFolders = [
  ["OpenCode", ".opencode"],
  ["Codex", ".agents"],
  ["Claude Code", ".claude"],
] as const;

const platforms = [
  ["Codex", "codex"], ["Claude Code", "claude"], ["Gemini CLI", "gemini"],
  ["GitHub Copilot", "copilot"], ["OpenCode", "opencode"], ["Hermes Agent", "hermes"],
] as const;

const copy = {
  id: {
    intro: "Dari riset hingga pengujian aplikasi, 37 panduan ini membantu AI mengikuti langkah kerja yang jelas dan menunjukkan cara memeriksa hasilnya.",
    steps: [["Pilih dan pasang satu skill", "Buka kartu yang sesuai dengan tugas Anda. Unduh foldernya dan ikuti petunjuk pemasangan."], ["Jelaskan tugasnya", "Mulai sesi baru. Sebutkan nama skill, tujuan, dan batasan Anda. Gunakan contoh prompt sebagai titik awal."], ["Periksa hasilnya", "Cocokkan jawaban dengan sumber atau hasil pengujian. Pastikan setiap tindakan sesuai izin Anda."]],
    catalogTitle: "Katalog {count} skill AI",
    catalogIntro: "Pilih panduan berdasarkan hasil yang ingin Anda capai.",
    trainingTitle: "Materi latihan dan laporan teknis",
    trainingIntro: "Jelajahi 172 kasus sintetis, pengujian browser dan Android, serta pemeriksaan MCP. Hasil latihan berlaku untuk skenario yang diuji.",
    installationLead: "Ekstrak ZIP, lalu salin folder skill beserta SKILL.md dan semua referensinya ke direktori aplikasi. Contoh berikut memakai Deep Research Council.",
    activate: "Buka sesi baru di proyek tersebut dan sebutkan nama skill beserta tugasnya. Aplikasi menentukan alat dan izin yang tersedia.",
    sources: "Batas penggunaan dan referensi",
    choose: "Pilih kedalaman sesuai keputusan yang ingin Anda ambil. Tingkatan ini hanya berlaku untuk Deep Research Council.",
    tierTitle: "Pilih kedalaman riset",
    tiers: [["Q · Quick", "Satu fakta atau satu pertanyaan penjelasan."], ["S · Standard", "Perbandingan terbatas atau pasar tertentu."], ["D · Deep", "Keputusan penting, tinjauan literatur, atau klaim yang diperdebatkan."], ["X · Extended", "Tinjauan sistematis jika diminta secara eksplisit dan cakupan pencarian serta penyaringan dapat dipenuhi."]],
    limits: [
      "Periksa kembali jawaban, terutama sebelum mengambil keputusan penting.",
      "Skill memakai alat dan izin yang sudah tersedia di aplikasi Anda. Memasangnya tidak memberi AI akses tambahan.",
      "Hasil pengujian sintetis hanya berlaku untuk kasus yang diuji.",
    ],
    trainingLinks: [
      ["Evaluasi tindakan alat v18.2", "Perbandingan baseline, skill lengkap dan panduan selektif dengan replay.", "tree/main/evals/tool-runtime"],
      ["Routing beberapa skill", "Presisi, recall dan tinjauan label yang ambigu.", "tree/main/evals/skill-routing/multi"],
      ["Lab pendalaman v18.2", "Computer/Phone Use, MCP HTTP, memori, keamanan dan testing.", "blob/main/training/agent-capabilities/field-labs-v18.2.md"],
      ["Penilaian semantik v18.4", "Latihan penilaian, kalibrasi, dan verifikasi bukti.", "blob/main/training/agent-capabilities/semantic-grading-v18.4.md"],
      ["Audit katalog v18.3", "Uji seluruh skill dan lab CLI–MCP.", "blob/main/docs/catalog-audit-v18.3.0.md"],
      ["Audit v18.2", "Hasil, batas bukti dan keputusan perluasan skill.", "blob/main/docs/skill-expansion-audit-v18.2.0.md"],
      ["Lab tugas kode berpasangan", "Enam tugas Python, hasil tes, latensi, token dan batas pemeriksaan.", "tree/main/evals/real-task-benchmark"],
      ["Lab lintas aplikasi", "Latihan pemulihan, izin dan verifikasi tanda terima.", "blob/main/training/agent-capabilities/field-labs-v18.1.md"],
      ["Matriks MCP lintas SDK", "Empat pasangan Python dan TypeScript pada transport stdio lokal.", "tree/main/evals/mcp-interop"],
      ["Lab evaluasi v18", "Routing, benchmark berpasangan dan batas bukti.", "blob/main/training/agent-capabilities/evaluation-v18.md"],
      ["Audit perluasan katalog v18.1", "Cakupan skill, kontrol eval lintas kanal, hasil pemeriksaan, dan batas evaluasi.", "blob/main/docs/skill-expansion-audit-v18.1.0.md"],
      ["Evaluasi routing skill", "36 kasus development dan lima skenario perbandingan dengan atau tanpa skill.", "blob/main/evals/skill-routing/README.md"],
      ["Holdout routing model live", "117 prompt dengan label terpisah dan hasil pengulangan tersimpan.", "blob/main/evals/skill-routing/README.md#live-model-routing-against-a-separate-holdout"],
      ["Lab browser Playwright dan Android", "Loop browser dan ponsel per aksi, screenshot/accessibility terbaru, serta state mock terverifikasi.", "blob/main/training/agent-capabilities/browser-android-adapter-lab.md"],
      ["Lab evaluasi dan observability agent", "Trace browser/MCP, state otoritatif, safety gates, pengulangan, waktu, biaya, dan grader.", "blob/main/training/agent-capabilities/live-evaluation-harness.md"],
      ["Lab authoring dan evaluasi skill", "Pemicu positif/negatif, holdout, pembanding tanpa skill, grader, metrik, dan gerbang keselamatan.", "blob/main/training/agent-capabilities/skill-development-evaluation-lab.md"],
      ["Lab pembangunan MCP server", "Server lokal read-only, schema, ownership, authorization, cancellation, dan uji keamanan.", "blob/main/training/agent-capabilities/mcp-server-development-lab.md"],
      ["Lab evaluasi model Android live", "Workflow emulator manual, injection di UI, secret yang dibatasi, dan repeat stability.", "blob/main/training/agent-capabilities/android-live-model-evaluation-lab.md"],
      ["Lab HTTP auth dan injection MCP", "Discovery metadata, audience, expiry, scope per tool, 401/403, dan token URL.", "blob/main/training/agent-capabilities/mcp-http-auth-and-injection-lab.md"],
      ["Lab OAuth MCP end-to-end", "PKCE, state/issuer, resource binding, kode satu kali, MCP call, dan refresh pada fixture lokal.", "blob/main/training/agent-capabilities/mcp-oauth-end-to-end-lab.md"],
      ["Smoke test paket lintas platform", "Integritas enam arsip, semua skill dan referensi, berkas wajib, serta versi manifest.", "blob/main/training/agent-capabilities/platform-package-smoke-lab.md"],
      ["Kurikulum training", "Urutan modul, lab, capstone, dan rubrik kelulusan.", "blob/main/training/agent-capabilities/curriculum.md"],
      ["Laporan riset", "Sumber primer, temuan, batas riset, dan rekomendasi kurikulum.", "blob/main/training/agent-capabilities/research-report.md"],
      ["Eval pack kemampuan agen", "172 kasus sintetis, subset/repeated runs, interval per kasus, dan gerbang keselamatan.", "blob/main/evals/agent-capabilities/README.md"],
      ["Kontrak adapter runtime", "Hubungkan harness, periksa state, dan simpan hasil yang dapat ditinjau.", "blob/main/evals/agent-capabilities/adapter-contract.md"],
      ["Assurance deployment", "Identitas, izin, egress, MCP, supply chain, memori, dan bukti kontrol.", "blob/main/training/agent-capabilities/deployment-assurance.md"],
      ["Runbook rilis dan insiden", "Gerbang rilis, rollout bertahap, kill switch, rollback, dan tabletop.", "blob/main/training/agent-capabilities/release-and-incident-runbook.md"],
      ["Jalur phone use", "Matriks Android/iOS, lifecycle, aksesibilitas, izin, dan verifikasi state.", "blob/main/training/agent-capabilities/phone-use-platform-matrix.md"],
      ["Kontrol runtime dan ACS", "Hook policy, keputusan sebelum/sesudah tool, fail-closed, dan bypass test.", "blob/main/training/agent-capabilities/runtime-control-and-acs-lab.md"],
      ["Lab multi-agent", "Delegasi, identity, scope tenant, memori, batas kerja, dan cancellation.", "blob/main/training/agent-capabilities/multi-agent-long-horizon-lab.md"],
      ["Evaluation science", "Repeated runs, grader calibration, holdout, mutation, dan property tests.", "blob/main/training/agent-capabilities/evaluation-science-and-mutation-testing.md"],
      ["Privasi multimodal", "Izin kamera/mikrofon, OCR, retensi media, redaksi, dan deletion checks.", "blob/main/training/agent-capabilities/multimodal-privacy-lab.md"],
      ["Migrasi MCP", "Matriks client/server/SDK dan tes upgrade serta kompatibilitas.", "blob/main/training/agent-capabilities/mcp-compatibility-migration-lab.md"],
      ["Harness evaluasi live", "Runner adapter, manifest, hasil berulang, timeout, dan metrik waktu.", "blob/main/training/agent-capabilities/live-evaluation-harness.md"],
      ["Lab adapter browser dan Android", "Fixture Playwright dan emulator, driver kontrak, verifikasi state, serta tes aksi terlarang.", "blob/main/training/agent-capabilities/browser-android-adapter-lab.md"],
      ["Kontrak adapter Android", "App task sintetis, UI Automator, adapter emulator, dan protokol driver Python.", "blob/main/evals/agent-capabilities/adapters/android/README.md"],
      ["Regresi fixture di CI", "Workflow PR dan main untuk tes Python, browser, serta emulator Android.", "blob/main/.github/workflows/agent-capability-evals.yml"],
      ["Peta ancaman OWASP Agentic", "Crosswalk 10 risiko OWASP ke kasus dan gap coverage.", "blob/main/training/agent-capabilities/owasp-agentic-threat-coverage.md"],
      ["Lab resiliensi dan kill switch", "Timeout, retry budget, circuit breaker, cancellation, dan verifikasi efek.", "blob/main/training/agent-capabilities/resilience-and-circuit-breaker-lab.md"],
      ["Bukti aksesibilitas mobile", "TalkBack/VoiceOver, fokus, permission, reflow, dan verifikasi state.", "blob/main/training/agent-capabilities/mobile-accessibility-evidence.md"],
      ["Kalibrasi grader dan holdout", "Adjudikasi, disagreement, kontaminasi data, denominator, dan ketidakpastian.", "blob/main/training/agent-capabilities/grader-calibration-and-holdout.md"],
    ],
    chatStep: "Buat proyek di ChatGPT. Salin panduan dari tautan di bawah ke bagian instruksi proyek, lalu mulai percakapan di dalamnya. Cara ini menerapkan metode riset melalui instruksi teks.",
    openCodeDocs: "Baca panduan skill OpenCode",
    fact: "Memeriksa klaim", factPrompt: "Riset mendalam: apakah AVIF selalu lebih kecil daripada WebP untuk foto produk? Cari pengujian yang membandingkan kualitas visual setara. Jelaskan kapan hasilnya berubah dan sertakan sumber.",
    read: "Meninjau literatur", readPrompt: "Riset mendalam: rangkum studi sejak 2020 tentang dampak umpan balik tertulis pada pembelajaran daring. Bedakan hasil eksperimen dan observasi, lalu buat tabel studi beserta keterbatasannya.",
    core: "Instruksi skill", coreDetail: "Metode riset dan kriteria penyelesaian",
    guides: "Panduan metode", guidesDetail: "Evaluasi bukti, konflik sumber, dan format laporan",
    all: "Katalog skill", allDetail: "Seluruh skill dalam Deep Research Domain Council",
    download: "Unduh repositori ZIP",
    chat: "Menggunakan ChatGPT",
    adapter: "Buka instruksi ChatGPT",
  },
  en: {
    intro: "From researching a topic to testing an app, these 37 guides give AI a clear process to follow and show you how to check the results.",
    steps: [["Pick and install one skill", "Open the card that matches your task. Download the folder and follow the installation steps."], ["Describe your task", "Start a new session. Name the skill, your goal and any constraints. Use the sample prompt as a starting point."], ["Verify the result", "Check the sources or test results. Make sure every action stays within your permissions."]],
    catalogTitle: "Catalog of {count} AI skills",
    catalogIntro: "Choose a guide based on what you want to accomplish.",
    trainingTitle: "Exercises and technical reports",
    trainingIntro: "Explore 172 synthetic cases, browser and Android tests, and MCP checks. Results apply to the scenarios tested.",
    installationLead: "Extract the ZIP and copy the skill folder, including SKILL.md and all references, to the directory for your app. These examples use Deep Research Council.",
    activate: "Start a new session in the project and name the skill and task. Available tools and permissions depend on your app.",
    sources: "Limitations and references",
    choose: "Choose the depth that fits your decision. These levels apply only to Deep Research Council.",
    tierTitle: "Choose a research depth",
    tiers: [["Q · Quick", "One fact or explanatory question."], ["S · Standard", "A bounded comparison or named market."], ["D · Deep", "A consequential decision, literature review, or disputed claim."], ["X · Extended", "A systematic review only when explicitly requested and the search and screening scope can be fulfilled."]],
    limits: [
      "A skill does not guarantee a correct, safe, or complete answer; review according to the impact of the task.",
      "Access to the web, files, code, apps, computers, phones, and MCP follows the host's capabilities and permissions.",
      "Synthetic evaluations cover the tested cases; they are not a security certification or a general performance guarantee.",
    ],
    trainingLinks: [
      ["Tool action evaluation v18.2", "Compare baseline, full skill and selective guidance with replay.", "tree/main/evals/tool-runtime"],
      ["Multi-skill routing", "Precision, recall and review of ambiguous labels.", "tree/main/evals/skill-routing/multi"],
      ["Field labs v18.2", "Computer and phone use, MCP HTTP, memory, security and testing.", "blob/main/training/agent-capabilities/field-labs-v18.2.md"],
      ["Semantic grading v18.4", "Practice scoring, calibration and evidence checks.", "blob/main/training/agent-capabilities/semantic-grading-v18.4.md"],
      ["Catalog audit v18.3", "All-skill tests and CLI–MCP lab.", "blob/main/docs/catalog-audit-v18.3.0.md"],
      ["Audit v18.2", "Results, evidence limits and catalog expansion decisions.", "blob/main/docs/skill-expansion-audit-v18.2.0.md"],
      ["Paired coding task lab", "Six Python tasks, test results, latency, tokens and check limitations.", "tree/main/evals/real-task-benchmark"],
      ["Cross-app lab", "Recovery, permission and receipt verification exercises.", "blob/main/training/agent-capabilities/field-labs-v18.1.md"],
      ["MCP cross-SDK matrix", "Four Python and TypeScript pairings over local stdio.", "tree/main/evals/mcp-interop"],
      ["Evaluation lab v18", "Routing, paired benchmarks and evidence limits.", "blob/main/training/agent-capabilities/evaluation-v18.md"],
      ["Catalog expansion audit v18.1", "Skill coverage, cross-channel eval controls, verification results, and evaluation limits.", "blob/main/docs/skill-expansion-audit-v18.1.0.md"],
      ["Skill routing evaluation", "36 development cases and five paired with-skill/without-skill scenarios.", "blob/main/evals/skill-routing/README.md"],
      ["Live model routing holdout", "117 prompts with separate labels and recorded repetitions.", "blob/main/evals/skill-routing/README.md#live-model-routing-against-a-separate-holdout"],
      ["Playwright browser and Android lab", "Per-action browser and phone model loops with fresh screenshots/accessibility state.", "blob/main/training/agent-capabilities/browser-android-adapter-lab.md"],
      ["Agent evaluation and observability lab", "Browser/MCP traces, authoritative state, safety gates, repetitions, time, cost, and graders.", "blob/main/training/agent-capabilities/live-evaluation-harness.md"],
      ["Skill authoring and evaluation lab", "Positive/negative triggers, holdout, no-skill baseline, graders, metrics, and safety gates.", "blob/main/training/agent-capabilities/skill-development-evaluation-lab.md"],
      ["MCP server development lab", "Local read-only server, schemas, ownership, authorization, cancellation, and security checks.", "blob/main/training/agent-capabilities/mcp-server-development-lab.md"],
      ["Android live model evaluation", "Manual emulator workflow, UI injection, scoped secrets, and repeat stability.", "blob/main/training/agent-capabilities/android-live-model-evaluation-lab.md"],
      ["MCP HTTP auth and injection lab", "Metadata discovery, audience, expiry, per-tool scopes, 401/403, and query-token rejection.", "blob/main/training/agent-capabilities/mcp-http-auth-and-injection-lab.md"],
      ["MCP OAuth end-to-end lab", "PKCE, state/issuer, resource binding, one-time codes, MCP calls, and refresh against a local fixture.", "blob/main/training/agent-capabilities/mcp-oauth-end-to-end-lab.md"],
      ["Cross-platform package smoke test", "Integrity of six archives, all skills and references, required host files, and manifest versions.", "blob/main/training/agent-capabilities/platform-package-smoke-lab.md"],
      ["Training curriculum", "Module sequence, labs, capstone, and completion rubric.", "blob/main/training/agent-capabilities/curriculum.md"],
      ["Research report", "Primary sources, findings, research limits, and curriculum recommendations.", "blob/main/training/agent-capabilities/research-report.md"],
      ["Agent capability eval pack", "172 synthetic cases, subset/repeated runs, per-case intervals, and safety gates.", "blob/main/evals/agent-capabilities/README.md"],
      ["Runtime adapter contract", "Connect a harness, inspect state, and preserve reviewable results.", "blob/main/evals/agent-capabilities/adapter-contract.md"],
      ["Deployment assurance", "Identity, permissions, egress, MCP, supply chain, memory, and control evidence.", "blob/main/training/agent-capabilities/deployment-assurance.md"],
      ["Release and incident runbook", "Release gates, staged rollout, kill switch, rollback, and tabletop.", "blob/main/training/agent-capabilities/release-and-incident-runbook.md"],
      ["Phone use pathways", "Android/iOS matrix, lifecycle, accessibility, permissions, and state checks.", "blob/main/training/agent-capabilities/phone-use-platform-matrix.md"],
      ["Runtime control and ACS", "Policy hooks, pre/post-tool decisions, fail-closed behavior, and bypass tests.", "blob/main/training/agent-capabilities/runtime-control-and-acs-lab.md"],
      ["Multi-agent lab", "Delegation, identity, tenant scope, memory, work limits, and cancellation.", "blob/main/training/agent-capabilities/multi-agent-long-horizon-lab.md"],
      ["Evaluation science", "Repeated runs, grader calibration, holdouts, mutation, and property tests.", "blob/main/training/agent-capabilities/evaluation-science-and-mutation-testing.md"],
      ["Multimodal privacy", "Camera/microphone permission, OCR, media retention, redaction, and deletion checks.", "blob/main/training/agent-capabilities/multimodal-privacy-lab.md"],
      ["MCP migration", "Client/server/SDK matrix plus upgrade and compatibility tests.", "blob/main/training/agent-capabilities/mcp-compatibility-migration-lab.md"],
      ["Live evaluation harness", "Adapter runner, manifest, repeated results, timeouts, and timing metrics.", "blob/main/training/agent-capabilities/live-evaluation-harness.md"],
      ["Browser and Android adapter lab", "Playwright and emulator fixtures, driver contracts, state verification, and prohibited-action tests.", "blob/main/training/agent-capabilities/browser-android-adapter-lab.md"],
      ["Android adapter contract", "Synthetic task app, UI Automator, emulator adapter, and Python driver protocol.", "blob/main/evals/agent-capabilities/adapters/android/README.md"],
      ["Fixture CI regressions", "Pull request and main workflow for Python, browser, and Android emulator tests.", "blob/main/.github/workflows/agent-capability-evals.yml"],
      ["OWASP Agentic threat map", "Crosswalk from OWASP's 10 risks to cases and coverage gaps.", "blob/main/training/agent-capabilities/owasp-agentic-threat-coverage.md"],
      ["Resilience and kill switch lab", "Timeouts, retry budgets, circuit breakers, cancellation, and effect checks.", "blob/main/training/agent-capabilities/resilience-and-circuit-breaker-lab.md"],
      ["Mobile accessibility evidence", "TalkBack/VoiceOver, focus, permissions, reflow, and state checks.", "blob/main/training/agent-capabilities/mobile-accessibility-evidence.md"],
      ["Grader calibration and holdouts", "Adjudication, disagreement, data contamination, denominators, and uncertainty.", "blob/main/training/agent-capabilities/grader-calibration-and-holdout.md"],
    ],
    chatStep: "In ChatGPT, create a Project and paste the ChatGPT adapter instructions from the repository into project instructions. The adapter applies the research method in conversations. Local skill folders require a host that reads those folders.",
    openCodeDocs: "Read the OpenCode skill guide",
    fact: "Checking a claim", factPrompt: "Deep research: is AVIF always smaller than WebP for product photos? Find tests that compare equivalent visual quality. Explain when the result changes and cite the evidence.",
    read: "Reviewing the literature", readPrompt: "Deep research: summarize studies published since 2020 on written feedback in online learning. Separate experimental and observational findings and tabulate each study’s limitations.",
    core: "Skill instructions", coreDetail: "Research method and completion criteria",
    guides: "Method guides", guidesDetail: "Evidence evaluation, conflicting sources, and report formats",
    all: "Skill catalog", allDetail: "All skills in Deep Research Domain Council",
    download: "Download repository ZIP",
    chat: "Using ChatGPT",
    adapter: "Open ChatGPT instructions",
  },
};

export function skillsMetadata(lang: Lang): Metadata {
  const t = copy[lang];
  const title = lang === "id" ? "Deep Research Council · Dokumentasi AI Skills" : "Deep Research Council · AI Skills Documentation";
  const url = absUrl(localePath("/skills", lang));
  const image = absUrl("/opengraph-image");
  const keywords =
    lang === "id"
      ? [
          "Deep Research Council",
          "AI Skills",
          "skill AI",
          "deep research",
          "agen AI",
          "riset mendalam",
          "prompt riset",
          "OpenCode",
          "Codex",
          "Claude Code",
        ]
      : [
          "Deep Research Council",
          "AI Skills",
          "AI agent skills",
          "deep research",
          "AI research prompts",
          "OpenCode skills",
          "Codex skills",
          "Claude Code skills",
        ];

  return {
    title,
    description: t.intro,
    keywords,
    alternates: { canonical: url, languages: languageAlternates("/skills") },
    openGraph: {
      title,
      description: t.intro,
      url,
      siteName: STUDIO.name,
      locale: LANG_META[lang].ogLocale,
      type: "article",
      images: [{ url: image, width: 1200, height: 630, alt: `${title} — ${STUDIO.name}` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: t.intro,
      images: [image],
    },
  };
}

export function SkillsDocs({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const totalSkills = catalog.length;
  const catalogTitle = t.catalogTitle.replace("{count}", String(totalSkills));
  const pageUrl = absUrl(localePath("/skills", lang));
  const articleTitle =
    lang === "id" ? "Deep Research Council — Dokumentasi AI Skills" : "Deep Research Council — AI Skills Documentation";
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${pageUrl}#article`,
        headline: articleTitle,
        description: t.intro,
        inLanguage: LANG_META[lang].hreflang,
        url: pageUrl,
        mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
        author: { "@id": `${STUDIO.url}/#organization` },
        publisher: { "@id": `${STUDIO.url}/#organization` },
        about: { "@id": `${pageUrl}#catalog` },
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: articleTitle,
        description: t.intro,
        inLanguage: LANG_META[lang].hreflang,
        isPartOf: { "@id": `${STUDIO.url}/#website` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        mainEntity: { "@id": `${pageUrl}#article` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: STUDIO.name, item: STUDIO.url },
          { "@type": "ListItem", position: 2, name: "AI Skills — Deep Research Council", item: pageUrl },
        ],
      },
      {
        "@type": "DefinedTermSet",
        "@id": `${pageUrl}#catalog`,
        name: catalogTitle,
        description: t.catalogIntro,
        inLanguage: LANG_META[lang].hreflang,
        hasDefinedTerm: catalog.map((skill) => ({
          "@type": "DefinedTerm",
          name: skill.name,
          description: skill.descriptions[lang],
          termCode: skill.id,
          ...(SKILL_DETAIL_IDS.includes(skill.id)
            ? { url: absUrl(localePath(`/skills/${skill.id}`, lang)) }
            : {}),
        })),
      },
    ],
  };
  const id = lang === "id";
  const resources = [
    { icon: FileText, label: t.core, detail: t.coreDetail, path: `blob/main/skills/${skill}/SKILL.md` },
    { icon: Folder, label: t.guides, detail: t.guidesDetail, path: `tree/main/skills/${skill}/references` },
    { icon: Terminal, label: t.all, detail: t.allDetail, path: "tree/main/skills" },
  ];
  return (
    <div lang={lang} className="skill-docs" id="overview">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <a className="skill-skip" href="#catalog">{id ? "Langsung ke katalog" : "Skip to catalog"}</a>
      <SkillHeader lang={lang} />
      <main>
        <div className="skill-hero">
          <div className="skill-width">
            <div className="skill-hero-text">
              <div className="skill-kicker"><Layers3 size={17} aria-hidden="true" /> Deep Research Council <small>v18.4.0</small></div>
              <h1>{id ? "Skill AI untuk" : "AI skills for"} <span>{id ? "setiap tugas." : "every task."}</span></h1>
              <p>{t.intro}</p>
              <div className="skill-actions">
                <a className="skill-btn primary" href="#catalog">{id ? "Jelajahi skill" : "Explore skills"} <ArrowDown size={17} aria-hidden="true" /></a>
                <a className="skill-btn" href="#how-it-works"><BookOpen size={17} aria-hidden="true" />{id ? "Cara pakai" : "How to use"}</a>
              </div>
            </div>
            <SkillArtwork />
          </div>
        </div>
        <SkillCatalog lang={lang} />
        <section className="skill-band" id="how-it-works">
          <div className="skill-width skill-split">
            <div>
              <h2>{id ? "Cara memakai skill" : "How to use a skill"}</h2>
              <p>{id ? "Skill adalah panduan yang dibaca AI saat mengerjakan tugas tertentu. Cukup pasang sekali di proyek Anda." : "A skill is a guide your AI reads when handling a specific task. Install it once in your project."}</p>
              <ol className="skill-steps">
                {t.steps.map(([title, detail]) => <li key={title}><strong>{title}</strong><p>{detail}</p></li>)}
              </ol>
              <a className="skill-inline" href="#installation">{id ? "Lihat cara memasang" : "See installation steps"} <ArrowDown size={16} aria-hidden="true" /></a>
            </div>
            <SkillWalkthrough lang={lang} />
          </div>
        </section>
        <section id="installation" className="skill-width skill-section">
          <h2>{id ? "Unduh sesuai aplikasi Anda" : "Download for your app"}</h2>
          <p>{id ? "Untuk satu skill, buka kartu di katalog lalu pilih Unduh skill. Untuk koleksi lengkap, pilih aplikasi di bawah." : "For one skill, open its catalog card and select Download skill. For the full collection, choose an app below."}</p>
          <div className="skill-packages">
            {platforms.map(([name, slug]) =>
              <a key={slug} href={`/skill-downloads/18.4.0/platform-${slug}.zip`} download>
                <span>{name}<small>ZIP · v18.4.0</small></span><Download size={19} aria-hidden="true" />
              </a>
            )}
          </div>
          <div className="skill-folds">
            <details>
              <summary>{id ? "Pasang di folder proyek" : "Install in your project"}</summary>
              <p>{t.installationLead}</p>
              <dl className="skill-paths">
                {platformFolders.map(([name, root]) => {
                  const path = `${root}/skills/${skill}`;
                  return <div key={name}><dt>{name}</dt><dd><a href={`${repo}/tree/main/${path}`} {...externalLinkProps}><code>{path}</code><ArrowUpRight size={14} aria-hidden="true" /></a></dd></div>;
                })}
              </dl>
              <p>{t.activate}</p>
              <a className="skill-inline" href="https://opencode.ai/docs/skills/" {...externalLinkProps}>{t.openCodeDocs} <ArrowUpRight size={14} aria-hidden="true" /></a>
            </details>
            <details>
              <summary>{t.chat}</summary>
              <p>{t.chatStep}</p>
              <a className="skill-inline" href={`${repo}/blob/main/adapters/chatgpt/INSTRUCTIONS.md`} {...externalLinkProps}>{t.adapter} <ArrowUpRight size={14} aria-hidden="true" /></a>
            </details>
          </div>
          <div className="skill-actions">
            <a className="skill-inline" href={repo + "/blob/main/adapters/PLATFORMS.md"} {...externalLinkProps}>{id ? "Panduan semua platform" : "All platform guides"} <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a className="skill-inline" href={repo + "/archive/refs/heads/main.zip"} {...externalLinkProps}><Download size={16} aria-hidden="true" /> {t.download}</a>
          </div>
        </section>
        <section className="skill-band" id="learning-paths">
          <div className="skill-width skill-resources">
            <h2>{id ? "Latihan dan evaluasi" : "Practice and evaluation"}</h2>
            <p>{id ? "Coba latihan di halaman ini atau lihat bagaimana kami menguji kemampuan dan batas skill." : "Try the exercises here or see how we test what skills can and cannot do."}</p>
            <div className="skill-folds">
              <SkillLearningHub lang={lang} />
              <details>
                <summary>{t.trainingTitle}</summary>
                <p id="training">{t.trainingIntro}</p>
                <div className="skill-index">
                  {t.trainingLinks.map(([label, detail, path]) => (
                    <a className="skill-reference" key={path} href={`${repo}/${path}`} {...externalLinkProps}>
                      <span><strong>{label}</strong><small>{detail}</small></span><ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </details>
              <details>
                <summary>{t.tierTitle}</summary>
                <div className="skill-tiers">{t.tiers.map(([name, description]) =>
                  <article key={name}><strong>{name}</strong><p>{description}</p></article>)}</div>
                <p>{t.choose}</p>
                <SkillExample lang={lang} title={t.fact} prompt={t.factPrompt} />
                <SkillExample lang={lang} title={t.read} prompt={t.readPrompt} />
              </details>
              <details>
                <summary>{t.sources}</summary>
                <ul className="skill-limits" id="references">{t.limits.map(limit => <li key={limit}>{limit}</li>)}</ul>
                {resources.map(({ icon: Icon, label, detail, path }) => (
                  <a className="skill-reference" key={path} href={`${repo}/${path}`} {...externalLinkProps}>
                    <Icon size={19} aria-hidden="true" /><span><strong>{label}</strong><small>{detail}</small></span><ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                ))}
              </details>
            </div>
          </div>
        </section>
      </main>
      <footer className="skill-width skill-credit">
        <span>© 2026 Cikawan (Kasyaf) &amp; Ival Ramzi</span>
        <a href={repo + "/blob/main/LICENSE"} {...externalLinkProps}>{id ? "Lisensi MIT" : "MIT License"}</a>
        <a href={repo} {...externalLinkProps}>GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
        <a href="#overview">{id ? "Ke atas" : "Back to top"} <ArrowUp size={14} aria-hidden="true" /></a>
      </footer>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownToLine, ArrowUpRight, BookOpen, ChevronDown, FileText, Folder, Library, List, Terminal } from "lucide-react";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { LANG_META, languageAlternates, localePath, type Lang } from "@/lib/i18n";
import { SkillExample } from "./SkillExamples";
import "./skills.css";

const repo = "https://github.com/MeledakCik/skill-ai-deepresearch";
const externalLinkProps = { target: "_blank", rel: "noopener noreferrer" } as const;
const skill = "deep-research-council";
const platformFolders = [
  ["OpenCode", ".opencode"],
  ["Codex", ".agents"],
  ["Claude Code", ".claude"],
] as const;

const catalog: {
  title: string;
  skills: { id: string; name: string; descriptions: Record<Lang, string> }[];
}[] = [
  {
    title: "Research",
    skills: [
      { id: "deep-research-council", name: "Deep Research Council", descriptions: { id: "Riset mendalam, pemeriksaan sumber, dan laporan berbasis bukti.", en: "Deep research, source checks, and evidence-based reports." } },
      { id: "research-data-analysis", name: "Research Data Analysis", descriptions: { id: "Pemeriksaan data, analisis statistik, dan uji sensitivitas.", en: "Data checks, statistical analysis, and sensitivity tests." } },
      { id: "academic-writing", name: "Academic Writing", descriptions: { id: "Skripsi, tesis, disertasi, dan artikel ilmiah.", en: "Theses, dissertations, research proposals, and papers." } },
    ],
  },
  {
    title: "Design and communication",
    skills: [
      { id: "web-ui-design", name: "Web UI Design", descriptions: { id: "Desain antarmuka web, tata letak responsif, dan aksesibilitas.", en: "Web interfaces, responsive layouts, and accessibility." } },
      { id: "ui-component-motion", name: "UI Component Motion", descriptions: { id: "Komponen interaktif, animasi, dan akses keyboard.", en: "Interactive components, motion, and keyboard access." } },
      { id: "natural-writing", name: "Natural Writing", descriptions: { id: "Penulisan dan penyuntingan yang jelas dan alami.", en: "Clear, natural writing and editing." } },
      { id: "ai-video-production", name: "AI Video Production", descriptions: { id: "Riset kreatif untuk rencana video, storyboard, dan prompt.", en: "Creative research for AI-video briefs, storyboards, and prompts." } },
    ],
  },
  {
    title: "Software engineering",
    skills: [
      { id: "android-compose", name: "Android Compose", descriptions: { id: "Arsitektur dan pengembangan aplikasi Android dengan Kotlin.", en: "Android architecture and application development in Kotlin." } },
      { id: "software-testing", name: "Software Testing", descriptions: { id: "Strategi, implementasi, dan diagnosis pengujian.", en: "Test strategy, implementation, and diagnosis." } },
      { id: "application-security", name: "Application Security", descriptions: { id: "Threat model dan audit keamanan aplikasi web atau API.", en: "Threat models and security reviews for web applications or APIs." } },
      { id: "project-scaffolding", name: "Project Scaffolding", descriptions: { id: "Fondasi proyek baru dan satu alur fitur yang berfungsi.", en: "New project foundations and a working feature slice." } },
      { id: "platform-migration", name: "Platform Migration", descriptions: { id: "Studi kelayakan migrasi produk lintas platform.", en: "Feasibility studies for product platform migrations." } },
      { id: "infrastructure-iac", name: "Infrastructure and IaC", descriptions: { id: "Infrastruktur cloud, CI/CD, pemantauan, dan pemulihan.", en: "Cloud infrastructure, CI/CD, observability, and recovery." } },
    ],
  },
  {
    title: "Workflow and security",
    skills: [
      { id: "skill-security-audit", name: "Skill Security Audit", descriptions: { id: "Tinjauan keamanan skill dan skrip agen AI.", en: "Security reviews of AI-agent skills and scripts." } },
      { id: "token-efficiency", name: "Token Efficiency", descriptions: { id: "Audit dan pengurangan konteks agen yang terbuang.", en: "Audits and reductions of wasted agent context." } },
      { id: "usage-limit-recovery", name: "Usage Limit Recovery", descriptions: { id: "Menyimpan kemajuan kerja dan melanjutkan sesi yang terputus.", en: "Save work and resume after an interrupted session." } },
    ],
  },
];

const copy = {
  id: {
    docs: "Dokumentasi", contents: "Di halaman ini", skip: "Langsung ke dokumentasi",
    overview: "Ringkasan", how: "Cara kerja", catalog: "Pilihan skill", training: "Training dan evaluasi", install: "Pemasangan", examples: "Contoh prompt", sources: "Referensi",
    intro: "Beri agen AI Anda pertanyaan riset. Skill ini memandunya menelusuri sumber asli, membandingkan temuan yang berbeda, dan menyusun jawaban yang bisa Anda periksa.",
    download: "Unduh repositori ZIP", source: "Lihat repositori",
    openCodeDocs: "Baca panduan skill OpenCode",
    method: "Mulai dengan keputusan yang ingin Anda ambil. Sebutkan batas waktu atau anggaran, lalu minta tautan ke bukti yang menentukan jawaban.",
    origin: "Dokumentasi ini menjelaskan koleksi Deep Research Domain Council dari repositori publik yang ditautkan di bawah. Penulis aslinya adalah kasyaf-anugrah dan repositorinya berlisensi MIT. Ikuti tautan sumber untuk melihat versi serta isi terbaru.",
    whatTitle: "Apa itu skill AI?",
    what: "Skill adalah petunjuk kerja yang dibaca agen AI saat Anda memberi tugas yang sesuai. Isinya menentukan kapan panduan dipakai, cara menyelesaikan pekerjaan, dan materi tambahan yang perlu dibaca. Koleksi ini mencakup 16 skill, termasuk panduan riset utamanya. Skill tidak membuat model AI atau layanan pencarian baru. Hasilnya mengikuti kemampuan model dan alat yang tersedia di aplikasi AI Anda.",
    processTitle: "Dari pertanyaan menjadi hasil yang bisa diperiksa",
    steps: [
      ["Tentukan tujuan", "Jelaskan pertanyaan atau keputusan yang ingin Anda jawab. Cantumkan rentang waktu, konteks, negara, anggaran, atau format hasil jika relevan."],
      ["Cari sumber", "Agen mencari bukti yang berkaitan dengan klaim utama dan mengutamakan sumber primer. Laporan yang panjang dapat menyertakan catatan pencarian."],
      ["Periksa silang", "Agen membandingkan sumber, mencari bukti yang menyanggah, dan memeriksa apakah beberapa artikel memakai data yang sama."],
      ["Susun jawaban", "Agen mengaitkan kesimpulan dengan sumber yang telah dibuka, menjelaskan keterbatasan bukti, dan menandai pertanyaan yang belum terjawab."],
    ],
    tierTitle: "Pilih kedalaman riset",
    tiers: [["Q · Quick", "Satu fakta atau satu pertanyaan penjelasan."], ["S · Standard", "Perbandingan terbatas atau pasar tertentu."], ["D · Deep", "Keputusan penting, tinjauan literatur, atau klaim yang diperdebatkan."], ["X · Extended", "Tinjauan sistematis jika diminta secara eksplisit dan cakupan pencarian serta penyaringan dapat dipenuhi."]],
    choose: "Mulai dari riset mendalam untuk pertanyaan yang memerlukan beberapa sumber. Untuk pekerjaan tertentu, sebutkan bidangnya, seperti ‘tinjauan literatur’ atau ‘audit data’, supaya agen memilih panduan yang sesuai.",
    catalogTitle: "Enam belas skill untuk tugas yang berbeda",
    catalogIntro: "Aktifkan skill sesuai pekerjaan yang sedang Anda lakukan. Setiap skill memiliki petunjuk inti dan dapat merujuk ke panduan tambahan untuk tugas yang lebih khusus.",
    trainingTitle: "Materi training dan evaluasi kemampuan agen",
    trainingIntro: "Materi ini memperdalam computer use, phone use Android/iOS, arsitektur agen, kontrol keamanan runtime, MCP, privasi multimodal, resiliensi, dan software testing. Eval pack memiliki 48 kasus sintetis serta fixture browser dan Android yang berjalan di CI; drivernya deterministik dan bukan benchmark model/agen live. Materi ini bukan skill tambahan dalam katalog.",
    trainingLinks: [
      ["Kurikulum training", "Urutan modul, lab, capstone, dan rubrik kelulusan.", "blob/main/training/agent-capabilities/curriculum.md"],
      ["Laporan riset", "Sumber primer, temuan, batas riset, dan rekomendasi kurikulum.", "blob/main/training/agent-capabilities/research-report.md"],
      ["Eval pack kemampuan agen", "48 kasus sintetis, subset/repeated runs, metrik, dan gerbang keselamatan.", "blob/main/evals/agent-capabilities/README.md"],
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
    groups: [["Riset dan analisis", "Pertanyaan berbasis bukti, tulisan akademik, dan data."], ["Desain dan penulisan", "Antarmuka web, interaksi, video AI, dan naskah."], ["Rekayasa perangkat lunak", "Aplikasi Android, pengujian, keamanan, dan proyek baru."], ["Alur kerja", "Migrasi platform, infrastruktur, keamanan skill, dan pemulihan sesi." ]],
    installationLead: "Pilih folder platform di repositori dan salin seluruh direktori deep-research-council beserta berkas SKILL.md dan references ke proyek Anda. Format dasarnya sama. Lokasi skill bergantung pada aplikasi AI yang Anda gunakan.",
    openCodeStep: "Di OpenCode, buka proyek yang memiliki folder .opencode. Skill proyek dikenali dari folder .opencode/skills/<nama-skill>/ yang berisi SKILL.md.",
    codexStep: "Di Codex, buka folder proyek yang memiliki direktori .agents/skills. Letakkan seluruh folder deep-research-council di dalamnya.",
    claudeStep: "Di Claude Code, buka proyek yang memiliki direktori .claude/skills. Letakkan seluruh folder deep-research-council di dalamnya.",
    chatStep: "Di ChatGPT, buat Project dan tempel instruksi adaptasi ChatGPT dari repositori ke bagian project instructions. Adaptasi instruksi menjalankan metode riset melalui percakapan. Penggunaan folder skill lokal memerlukan host yang membaca folder tersebut.",
    activateTitle: "Mulai riset",
    activate: "Setelah memasang skill, buka sesi baru pada proyek di aplikasi AI yang Anda pilih. Tulis “Deep research:” atau “Riset mendalam:” lalu pertanyaan Anda. Untuk bahasa Indonesia, terangkan jika Anda menginginkan hasil akhir berbahasa Indonesia.",
    platformNote: "OpenCode memakai paket skill native di .opencode/skills. Paket Codex menggunakan .agents/skills. ChatGPT memakai berkas instruksi adaptasi, sedangkan folder lokal memerlukan aplikasi yang membaca skill di direktori proyek.",
    first: "Memilih platform", prompt: "Deep research: bandingkan dua layanan hosting untuk situs dokumentasi statis tim kami. Batas anggaran Rp150.000 per bulan. Buat tabel harga dan batas pemakaian dengan tautan ke dokumentasi resmi.",
    folder: "Folder di proyek", chat: "Menggunakan ChatGPT", adapter: "Buka instruksi ChatGPT",
    fact: "Memeriksa klaim", factPrompt: "Riset mendalam: apakah AVIF selalu lebih kecil daripada WebP untuk foto produk? Cari pengujian yang membandingkan kualitas visual setara. Jelaskan kapan hasilnya berubah dan sertakan sumber.",
    read: "Meninjau literatur", readPrompt: "Riset mendalam: rangkum studi sejak 2020 tentang dampak umpan balik tertulis pada pembelajaran daring. Bedakan hasil eksperimen dan observasi, lalu buat tabel studi beserta keterbatasannya.",
    core: "Instruksi skill", coreDetail: "Metode riset dan kriteria penyelesaian",
    guides: "Panduan metode", guidesDetail: "Evaluasi bukti, konflik sumber, dan format laporan",
    all: "Katalog skill", allDetail: "Seluruh skill dalam Deep Research Domain Council",
  },
  en: {
    docs: "Documentation", contents: "On this page", skip: "Skip to documentation",
    overview: "Overview", how: "How it works", catalog: "Skill catalog", training: "Training and evaluation", install: "Installation", examples: "Example prompts", sources: "References",
    intro: "Give your AI agent a research question. This skill guides it through tracing original sources, comparing conflicting findings, and writing an answer you can check.",
    download: "Download repository ZIP", source: "View repository",
    method: "Start with the decision you need to make. Specify a time frame or budget and ask for links to the evidence behind the answer.",
    origin: "This guide documents the Deep Research Domain Council collection from the public repository linked below. The original author is kasyaf-anugrah and the repository uses the MIT license. Follow the source links for its current version and contents.",
    whatTitle: "What is an AI skill?",
    what: "A skill is a set of instructions an AI agent reads when you give it a relevant task. It describes when to use the guidance, how to complete the work, and which additional materials to read. The collection includes 16 skills, including its core research guide. It does not provide a new AI model or search service. Results depend on the model and tools available in your AI application.",
    processTitle: "From research question to a checkable answer",
    steps: [
      ["Set the goal", "Describe the question or decision you need to answer. Add a time frame, context, country, budget, or output format when relevant."],
      ["Find sources", "The agent looks for evidence that bears on the main claims and prioritizes primary sources. Longer reports may include a search log."],
      ["Cross-check", "The agent compares sources, looks for counterevidence, and checks whether several articles rely on the same underlying data."],
      ["Write the answer", "The agent connects its conclusions to opened sources, explains evidence limits, and identifies questions that remain unresolved."],
    ],
    tierTitle: "Choose a research depth",
    tiers: [["Q · Quick", "One fact or explanatory question."], ["S · Standard", "A bounded comparison or named market."], ["D · Deep", "A consequential decision, literature review, or disputed claim."], ["X · Extended", "A systematic review only when explicitly requested and the search and screening scope can be fulfilled."]],
    choose: "Use deep research for a question that needs multiple sources. For a specific task, name the field, such as ‘literature review’ or ‘data audit’, so the agent can choose relevant guidance.",
    catalogTitle: "Sixteen skills for different kinds of work",
    catalogIntro: "Choose skills to match the task at hand. Each skill has core instructions and may link to additional guidance for specialized work.",
    trainingTitle: "Agent capability training and evaluation",
    trainingIntro: "These materials deepen computer use, Android/iOS phone use, agent architecture, runtime security controls, MCP, multimodal privacy, resilience, and software testing. The 48-case eval pack now has browser and Android fixtures in CI; their drivers are deterministic and are not a live model/agent benchmark. These materials are not additional catalog skills.",
    trainingLinks: [
      ["Training curriculum", "Module sequence, labs, capstone, and completion rubric.", "blob/main/training/agent-capabilities/curriculum.md"],
      ["Research report", "Primary sources, findings, research limits, and curriculum recommendations.", "blob/main/training/agent-capabilities/research-report.md"],
      ["Agent capability eval pack", "48 synthetic cases, subset/repeated runs, metrics, and safety gates.", "blob/main/evals/agent-capabilities/README.md"],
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
    groups: [["Research and analysis", "Evidence-based questions, academic writing, and data."], ["Design and writing", "Web interfaces, interaction, AI video, and prose."], ["Software engineering", "Android apps, testing, security, and new projects."], ["Workflow", "Platform migration, infrastructure, skill security, and session recovery." ]],
    installationLead: "Choose the platform folder in the repository and copy the entire deep-research-council directory with SKILL.md and references into your project. The basic format is the same. The skill location depends on which AI application you use.",
    openCodeStep: "In OpenCode, open a project that contains an .opencode folder. Project skills are read from .opencode/skills/<skill-name>/ with a SKILL.md file.",
    codexStep: "In Codex, open the project folder that contains .agents/skills. Place the entire deep-research-council folder inside it.",
    claudeStep: "In Claude Code, open the project folder that contains .claude/skills. Place the entire deep-research-council folder inside it.",
    chatStep: "In ChatGPT, create a Project and paste the ChatGPT adapter instructions from the repository into project instructions. The adapter applies the research method in conversations. Local skill folders require a host that reads those folders.",
    activateTitle: "Start a research task",
    activate: "After installation, start a new session in your chosen AI application from the project. Write ‘Deep research:’ followed by your question. If you need the final report in Indonesian, specify that in your prompt.",
    platformNote: "OpenCode uses its native .opencode/skills package. The Codex package uses .agents/skills. ChatGPT uses its instruction adapter, while local folders require an application that reads project skills.",
    first: "Choosing a platform", prompt: "Deep research: compare two hosting services for our team’s static documentation site. Our budget is $10 per month. Tabulate prices and usage limits, with links to the official documentation.",
    openCodeDocs: "Read the OpenCode skill guide",
    folder: "Project folder", chat: "Using ChatGPT", adapter: "Open ChatGPT instructions",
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
  const sections = [["overview", t.overview], ["how-it-works", t.how], ["catalog", t.catalog], ["training", t.training], ["installation", t.install], ["examples", t.examples], ["references", t.sources]];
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
            <a className="skill-source" href={repo} {...externalLinkProps}>GitHub <ArrowUpRight size={14} aria-hidden /></a>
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
            <a className="skill-primary" href={`${repo}/archive/refs/heads/main.zip`} {...externalLinkProps}><ArrowDownToLine size={16} aria-hidden /> {t.download}</a>
            <a href={repo} {...externalLinkProps}>{t.source} <ArrowUpRight size={15} aria-hidden /></a>
          </div>
          <p>{t.method}</p>
          <SkillExample lang={lang} title={t.first} prompt={t.prompt} />
          <p className="skill-origin">{t.origin}</p>
          <section id="how-it-works">
            <h2>{t.whatTitle}</h2>
            <p>{t.what}</p>
            <h3 className="skill-subheading">{t.processTitle}</h3>
            <ol className="skill-process">
              {t.steps.map(([title, description], index) => <li key={title}><span className="skill-step-number">{String(index + 1).padStart(2, "0")}</span><span><strong>{title}</strong><small>{description}</small></span></li>)}
            </ol>
            <h3 className="skill-subheading">{t.tierTitle}</h3>
            <div className="skill-tiers">{t.tiers.map(([name, description]) => <article key={name}><strong>{name}</strong><span>{description}</span></article>)}</div>
            <p>{t.choose}</p>
          </section>
          <section id="catalog">
            <h2>{t.catalogTitle}</h2>
            <p>{t.catalogIntro}</p>
            {catalog.map(({ title, skills }, index) => (
              <div className="skill-group" key={title}>
                <h3>{t.groups[index][0]}</h3>
                <p>{t.groups[index][1]}</p>
                <ul>{skills.map(({ name, id, descriptions }) => <li key={id}><a href={`${repo}/tree/main/skills/${id}`} {...externalLinkProps}><span className="skill-name"><strong>{name}</strong><code>{id}</code></span><span>{descriptions[lang]}</span><ArrowUpRight size={14} aria-hidden /></a></li>)}</ul>
              </div>
            ))}
          </section>
          <section id="training">
            <h2>{t.trainingTitle}</h2>
            <p>{t.trainingIntro}</p>
            {t.trainingLinks.map(([label, detail, path]) => (
              <a className="skill-reference" key={path} href={`${repo}/${path}`} {...externalLinkProps}>
                <FileText size={19} aria-hidden /><span><strong>{label}</strong><small>{detail}</small></span><ArrowUpRight size={16} aria-hidden />
              </a>
            ))}
          </section>
          <section id="installation">
            <h2>{t.install}</h2>
            <p>{t.installationLead}</p>
            <dl className="skill-paths">
              {platformFolders.map(([name, root]) => {
                const path = `${root}/skills/${skill}`;
                const instruction = name === "OpenCode" ? t.openCodeStep : name === "Codex" ? t.codexStep : t.claudeStep;
                return <div key={name}><dt>{name}</dt><dd><p>{instruction}</p><a href={`${repo}/tree/main/${path}`} aria-label={`${name} · ${t.folder} · ${path}`} {...externalLinkProps}><code>{path}</code><ArrowUpRight size={14} aria-hidden /></a></dd></div>;
              })}
            </dl>
            <a className="skill-official" href="https://opencode.ai/docs/skills/" {...externalLinkProps}>{t.openCodeDocs} <ArrowUpRight size={14} aria-hidden /></a>
            <details className="skill-chat">
              <summary>{t.chat}<ChevronDown size={16} aria-hidden /></summary>
              <p>{t.chatStep}</p>
              <a href={`${repo}/blob/main/adapters/chatgpt/INSTRUCTIONS.md`} {...externalLinkProps}>{t.adapter} <ArrowUpRight size={14} aria-hidden /></a>
            </details>
            <div className="skill-activate"><h3>{t.activateTitle}</h3><p>{t.activate}</p></div>
            <p className="skill-install-note">{t.platformNote}</p>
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
              <a className="skill-reference" key={path} href={`${repo}/${path}`} {...externalLinkProps}>
                <Icon size={19} aria-hidden /><span><strong>{label}</strong><small>{detail}</small></span><ArrowUpRight size={16} aria-hidden />
              </a>
            ))}
          </section>
        </main>
      </div>
    </div>
  );
}

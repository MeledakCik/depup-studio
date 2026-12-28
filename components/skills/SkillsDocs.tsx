import { SkillLearningHub } from "./SkillLearningHub";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownToLine, ArrowUpRight, BookOpen, ChevronDown, FileText, Folder, Library, List, Terminal } from "lucide-react";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { LANG_META, languageAlternates, localePath, type Lang } from "@/lib/i18n";
import { STUDIO } from "@/lib/products";
import { SKILL_DETAIL_IDS } from "@/lib/skills";
import { absUrl, jsonLdString } from "@/lib/seo";
import { SkillExample } from "./SkillExamples";
import { SkillCatalog } from "./SkillCatalog";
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
        { id: "product-discovery-and-specs", name: "Product Discovery and Specs", descriptions: { id: "PRD ringkas, prioritas fitur, metrik, dan kriteria penerimaan.", en: "Lean PRDs, feature priorities, success metrics, and acceptance criteria." } },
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
      { id: "project-scaffolding", name: "Project Scaffolding", descriptions: { id: "Fondasi proyek baru dan satu alur fitur yang berfungsi.", en: "New project foundations and a working feature slice." } },
      { id: "platform-migration", name: "Platform Migration", descriptions: { id: "Studi kelayakan migrasi produk lintas platform.", en: "Feasibility studies for product platform migrations." } },
        { id: "database-and-storage", name: "Database and Storage", descriptions: { id: "Model data, indeks, migrasi, cache, dan pemulihan data.", en: "Data models, indexes, migrations, caches, and recovery." } },
        { id: "api-backend-architecture", name: "API and Backend Architecture", descriptions: { id: "Kontrak API, pagination, idempotensi, dan evolusi layanan.", en: "API contracts, pagination, idempotency, and service evolution." } },
        { id: "debugging-and-observability", name: "Debugging and Observability", descriptions: { id: "Diagnosis akar masalah dengan log, trace, metrik, dan profiling.", en: "Root-cause diagnosis with logs, traces, metrics, and profiling." } },
        { id: "ai-llm-engineering", name: "AI and LLM Engineering", descriptions: { id: "Evaluasi prompt, RAG, validasi output, dan routing model.", en: "Prompt evaluation, RAG, output validation, and model routing." } },
        { id: "mcp-server-development", name: "MCP Server Development", descriptions: { id: "Desain, implementasi, autentikasi, dan pengujian MCP server.", en: "MCP server design, implementation, authorization, and testing." } },
        { id: "technical-docs-and-adr", name: "Technical Docs and ADR", descriptions: { id: "ADR, RFC, diagram arsitektur, runbook, dan onboarding.", en: "ADRs, RFCs, architecture diagrams, runbooks, and onboarding." } },
      ],
    },
    {
      title: "Security and operations",
      skills: [
        { id: "application-security", name: "Application Security", descriptions: { id: "Threat model dan audit keamanan aplikasi web atau API.", en: "Threat models and security reviews for web applications or APIs." } },
      { id: "infrastructure-iac", name: "Infrastructure and IaC", descriptions: { id: "Infrastruktur cloud, CI/CD, pemantauan, dan pemulihan.", en: "Cloud infrastructure, CI/CD, observability, and recovery." } },
        { id: "release-engineering", name: "Release Engineering", descriptions: { id: "Verifikasi artefak, versi, rollout, dan kesiapan rollback.", en: "Artifact, version, rollout, and rollback-readiness checks." } },
        { id: "performance-and-cost-engineering", name: "Performance and Cost Engineering", descriptions: { id: "Bottleneck runtime, latency ekor, dan biaya per unit.", en: "Runtime bottlenecks, tail latency, and cost per unit." } },
        { id: "incident-response-and-forensics", name: "Incident Response and Forensics", descriptions: { id: "Preservasi bukti, containment aman, dan pemulihan insiden.", en: "Evidence preservation, safe containment, and incident recovery." } },
        { id: "skill-security-audit", name: "Skill Security Audit", descriptions: { id: "Tinjauan keamanan skill, plugin, dan skrip agen AI.", en: "Security reviews of AI-agent skills, plugins, and scripts." } },
    ],
  },
  {
      title: "Agent tools and workflow",
    skills: [
        { id: "mcp-workspace", name: "MCP Workspace", descriptions: { id: "Memilih dan mengoperasikan MCP, browser, komputer, ponsel, dan file.", en: "Select and operate MCP, browser, computer, phone, and file tools." } },
        { id: "codebase-memory", name: "Codebase Memory", descriptions: { id: "Pengetahuan proyek berbasis sumber untuk lintas sesi dan worktree.", en: "Source-anchored project knowledge across sessions and worktrees." } },
        { id: "hermes-agent", name: "Hermes Agent", descriptions: { id: "Konfigurasi dan diagnosis skill, profile, memori, dan MCP Hermes.", en: "Configure and troubleshoot Hermes skills, profiles, memory, and MCP." } },
        { id: "skill-development-and-evaluation", name: "Skill Development and Evaluation", descriptions: { id: "Merancang pemicu skill dan menguji manfaatnya dengan kasus regresi.", en: "Design skill triggers and measure their value with regression cases." } },
        { id: "agent-evaluation-observability", name: "Agent Evaluation and Observability", descriptions: { id: "Benchmark konfigurasi agen lintas versi atau run berulang; ukur state akhir, trace, safety, latensi, dan biaya. Tes satu aplikasi tetap di Software Testing.", en: "Benchmark agent configurations across versions or repeated runs; measure final state, traces, safety, latency, and cost. Single-app tests belong to Software Testing." } },
      { id: "token-efficiency", name: "Token Efficiency", descriptions: { id: "Audit dan pengurangan konteks agen yang terbuang.", en: "Audits and reductions of wasted agent context." } },
      { id: "ios-development", name: "iOS Development", descriptions: { id: "Pengembangan SwiftUI dan pemulihan state iOS.", en: "SwiftUI development and iOS state recovery." } },
      { id: "desktop-development", name: "Desktop Development", descriptions: { id: "Siklus jendela, proses dan akses berkas desktop.", en: "Desktop windows, processes and file access." } },
      { id: "accessibility-engineering", name: "Accessibility Engineering", descriptions: { id: "Audit alur keyboard dan teknologi bantu.", en: "Keyboard and assistive technology journey audits." } },
      { id: "document-intelligence", name: "Document Intelligence", descriptions: { id: "Ekstraksi OCR dan verifikasi tabel dengan bukti halaman.", en: "OCR extraction and table verification with page evidence." } },
      { id: "business-intelligence", name: "Business Intelligence", descriptions: { id: "Definisi KPI dan rekonsiliasi dashboard.", en: "KPI definitions and dashboard reconciliation." } },
      { id: "localization-engineering", name: "Localization Engineering", descriptions: { id: "Katalog pesan, format lokal dan arah teks.", en: "Message catalogs, locale formatting and text direction." } },
      { id: "usage-limit-recovery", name: "Usage Limit Recovery", descriptions: { id: "Menyimpan kemajuan kerja dan melanjutkan sesi yang terputus.", en: "Save work and resume after an interrupted session." } },
    ],
  },
];

const copy = {
  id: {
    docs: "Dokumentasi", contents: "Di halaman ini", skip: "Langsung ke dokumentasi",
    overview: "Ringkasan", how: "Cara kerja", catalog: "Pilihan skill", training: "Training dan evaluasi", install: "Pemasangan", examples: "Contoh prompt", sources: "Referensi",
    intro: "Koleksi 37 skill ini membantu agen AI memilih metode kerja untuk riset, analisis, desain, rekayasa, keamanan, dan tugas agen. Setiap panduan menjelaskan cara kerja, bahan yang dibutuhkan, dan cara memeriksa hasilnya.",
    download: "Unduh repositori ZIP", source: "Lihat repositori",
    openCodeDocs: "Baca panduan skill OpenCode",
    method: "Pilih skill berdasarkan hasil yang Anda perlukan. Jelaskan tujuan, konteks, batasan, dan bentuk keluaran; untuk riset, sertakan periode, kriteria, dan bukti yang ingin diperiksa.",
    origin: "Dokumentasi ini menjelaskan koleksi Deep Research Domain Council dari repositori publik yang ditautkan di bawah.",
    licenseCredit: "Hak cipta © 2026 Cikawan (Kasyaf) dan Ival Ramzi. Lisensi MIT.",
    licenseLink: "Baca LICENSE",
    whatTitle: "Apa itu skill AI?",
    what: "Skill adalah panduan tugas yang dibaca agen saat permintaan Anda cocok. Panduan menentukan kapan dipakai, urutan kerja, batas cakupan, dan referensi tambahan yang dibutuhkan. Koleksi ini memiliki 37 skill fokus. Skill tidak menyediakan model AI, pencarian, API, data, atau izin baru; hasil bergantung pada model dan alat yang tersedia di aplikasi Anda.",
    featureTitle: "Fungsi dan fitur",
    features: [
      ["Panduan yang fokus", "Pilih metode sesuai pekerjaan, mulai dari analisis data sampai keamanan dan operasi."],
      ["Referensi bertahap", "Instruksi inti tetap ringkas dan mengarahkan agen ke materi khusus bila diperlukan."],
      ["Pemeriksaan hasil", "Panduan mendorong bukti, verifikasi, keterbatasan, dan langkah berikutnya yang jelas."],
      ["Training dan evaluasi", "Materi latihan serta 172 kasus sintetis membantu menguji perilaku agen pada cakupan tertentu."],
    ],
    processTitle: "Dari tugas menjadi hasil yang bisa diperiksa",
    steps: [
      ["Pilih panduan", "Cari skill berdasarkan hasil kerja yang diperlukan, bukan berdasarkan tools yang kebetulan tersedia."],
      ["Berikan konteks", "Sebutkan tujuan, bahan, batasan, kriteria selesai, dan format yang Anda harapkan."],
      ["Kerjakan dengan pemeriksaan", "Agen memakai instruksi inti, referensi yang relevan, serta tools yang tersedia di host."],
      ["Tinjau hasil", "Periksa bukti, state akhir, batasan, dan approval sebelum memakai hasil atau menjalankan tindakan."],
    ],
    tierTitle: "Pilih kedalaman riset",
    tiers: [["Q · Quick", "Satu fakta atau satu pertanyaan penjelasan."], ["S · Standard", "Perbandingan terbatas atau pasar tertentu."], ["D · Deep", "Keputusan penting, tinjauan literatur, atau klaim yang diperdebatkan."], ["X · Extended", "Tinjauan sistematis jika diminta secara eksplisit dan cakupan pencarian serta penyaringan dapat dipenuhi."]],
    choose: "Gunakan Q/S/D/X hanya untuk menentukan kedalaman tugas riset. Untuk pekerjaan lain, pilih skill yang sesuai dari katalog; sebut nama atau ID-nya jika host mendukung pemanggilan langsung.",
    limitsTitle: "Batasan yang perlu diketahui",
    limits: [
      "Skill tidak menjamin jawaban benar, aman, atau lengkap; evaluasi sesuai tingkat dampaknya.",
      "Akses web, file, kode, aplikasi, komputer, ponsel, dan MCP mengikuti kemampuan serta izin host.",
      "Eval sintetis mengukur kasus yang diuji dan bukan sertifikasi keamanan atau jaminan performa umum.",
    ],
    catalogTitle: "{count} skill untuk tugas yang berbeda",
    catalogIntro: "Aktifkan skill sesuai pekerjaan yang sedang Anda lakukan. Setiap skill memiliki petunjuk inti dan dapat merujuk ke panduan tambahan untuk tugas yang lebih khusus.",
    catalogControls: { search: "Cari berdasarkan nama, tugas, atau ID", filter: "Filter kategori", all: "Semua kategori", count: "{count} skill ditemukan", empty: "Tidak ada skill yang cocok." },
    trainingTitle: "Materi training dan evaluasi kemampuan agen",
    trainingIntro: "Paket training mencakup 172 kasus sintetis, uji HTTP auth MCP, alur OAuth MCP end-to-end dengan authorization server lokal sintetis, dan smoke test keenam paket distribusi. Tes paket memeriksa kelengkapan berkas dan versi manifest; tes OAuth memeriksa discovery, PKCE, state/issuer, resource binding, panggilan tool, dan refresh. Browser closed-loop dan MCP read-only masing-masing tercatat 3/3 pada satu kasus sintetis. Evaluasi model Android live tetap opt-in dan memerlukan secret API; tes emulator reguler hanya mengukur fixture dan instrumentasi.",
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
    groups: [["Riset dan produk", "Riset berbasis bukti, analisis data, tulisan akademik, dan spesifikasi produk."], ["Desain dan komunikasi", "Antarmuka web, interaksi, video AI, dan penulisan."], ["Rekayasa perangkat lunak", "Android, testing, scaffolding, migrasi, database, API, LLM, dan dokumentasi teknis."], ["Keamanan dan operasi", "Keamanan aplikasi, infrastruktur, rilis, performa, dan respons insiden."], ["Alat agen dan alur kerja", "Evaluasi agen, MCP, memori codebase, Hermes, efisiensi token, dan pemulihan sesi."]],
    installationLead: "Pasang satu skill dengan menyalin seluruh foldernya dari skills/, termasuk SKILL.md dan referensi yang dipakai. Salin seluruh folder hanya jika Anda memang ingin memakai katalog lengkap.",
    openCodeStep: "Di OpenCode, buka proyek yang memiliki folder .opencode. Salin skill ke .opencode/skills/<nama-skill>/; setiap folder harus berisi SKILL.md dan references yang dipakainya.",
    codexStep: "Di Codex, buka folder proyek yang memiliki direktori .agents/skills. Salin setiap folder skill yang diperlukan ke .agents/skills/<nama-skill>/.",
    claudeStep: "Di Claude Code, buka proyek yang memiliki direktori .claude/skills. Salin setiap folder skill yang diperlukan ke .claude/skills/<nama-skill>/.",
    chatStep: "Di ChatGPT, buat Project dan tempel instruksi adaptasi ChatGPT dari repositori ke bagian project instructions. Adaptasi instruksi menjalankan metode riset melalui percakapan. Penggunaan folder skill lokal memerlukan host yang membaca folder tersebut.",
    activateTitle: "Mulai tugas",
    activate: "Setelah memasang skill, buka sesi baru pada proyek di aplikasi AI yang Anda pilih. Jelaskan tujuan dan hasil yang dibutuhkan. Untuk riset, awali dengan “Deep research:” atau “Riset mendalam:”; untuk pekerjaan lain, sebutkan skill atau ID-nya jika host mendukung pemanggilan langsung.",
    platformNote: "Kemampuan dan cara memuat skill berbeda antar host. Gunakan panduan platform di repositori untuk Gemini CLI, GitHub Copilot, Cursor, Windsurf, Cline, Roo, dan adaptor chat.",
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
    intro: "This collection of 37 skills helps AI agents choose a workflow for research, analysis, design, engineering, security, and agent tasks. Each guide explains the method, required inputs, and ways to check the result.",
    download: "Download repository ZIP", source: "View repository",
    method: "Choose a skill by the outcome you need. State the goal, context, constraints, and expected format; for research, include the period, criteria, and evidence you want checked.",
    origin: "This guide documents the Deep Research Domain Council collection from the public repository linked below.",
    licenseCredit: "Copyright © 2026 Cikawan (Kasyaf) and Ival Ramzi. MIT License.",
    licenseLink: "Read LICENSE",
    whatTitle: "What is an AI skill?",
    what: "A skill is task guidance an agent reads when a request matches. It describes when to apply the method, the workflow, scope limits, and any references to load. This collection has 37 focused skills. It does not provide an AI model, search service, API, data, or new permissions; results depend on the model and tools available in your application.",
    featureTitle: "Functions and features",
    features: [
      ["Focused guidance", "Choose a workflow for the task, from data analysis to security and operations."],
      ["Layered references", "Core instructions stay concise and point to specialist material when needed."],
      ["Reviewable outcomes", "Guidance emphasizes evidence, verification, limitations, and clear next steps."],
      ["Training and evaluation", "Training material and 172 synthetic cases test agent behavior within defined scopes."],
    ],
    processTitle: "From task to a reviewable result",
    steps: [
      ["Choose guidance", "Select a skill by the required outcome, not by whichever tools happen to be available."],
      ["Provide context", "State the goal, inputs, constraints, completion criteria, and expected format."],
      ["Work with checks", "The agent uses the core instructions, relevant references, and tools available in its host."],
      ["Review the result", "Check the evidence, final state, limitations, and approval requirements before acting."],
    ],
    tierTitle: "Choose a research depth",
    tiers: [["Q · Quick", "One fact or explanatory question."], ["S · Standard", "A bounded comparison or named market."], ["D · Deep", "A consequential decision, literature review, or disputed claim."], ["X · Extended", "A systematic review only when explicitly requested and the search and screening scope can be fulfilled."]],
    choose: "Use Q/S/D/X only to set the depth of a research task. For other work, select the matching skill from the catalog; name its ID if your host supports direct skill invocation.",
    limitsTitle: "Know the limits",
    limits: [
      "A skill does not guarantee a correct, safe, or complete answer; review according to the impact of the task.",
      "Access to the web, files, code, apps, computers, phones, and MCP follows the host's capabilities and permissions.",
      "Synthetic evaluations cover the tested cases; they are not a security certification or a general performance guarantee.",
    ],
    catalogTitle: "{count} skills for different kinds of work",
    catalogIntro: "Choose skills to match the task at hand. Each skill has core instructions and may link to additional guidance for specialized work.",
    catalogControls: { search: "Search by name, task, or ID", filter: "Filter category", all: "All categories", count: "{count} skills found", empty: "No matching skills." },
    trainingTitle: "Agent capability training and evaluation",
    trainingIntro: "The training pack includes 172 synthetic cases, MCP HTTP auth tests, an end-to-end OAuth flow against a local synthetic authorization server, and smoke tests for all six distribution bundles. Package tests check file completeness and manifest versions; OAuth tests cover discovery, PKCE, state/issuer, resource binding, tool calls, and refresh. Closed-loop browser and read-only MCP each have 3/3 recorded repetitions for one synthetic case. Live Android model evaluation remains opt-in and needs an API secret; regular emulator tests cover only the fixture and instrumentation.",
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
    groups: [["Research and product", "Evidence-based research, data analysis, academic writing, and product specifications."], ["Design and communication", "Web interfaces, interactions, AI video, and writing."], ["Software engineering", "Android, testing, scaffolding, migration, databases, APIs, LLMs, and technical docs."], ["Security and operations", "Application security, infrastructure, releases, performance, and incident response."], ["Agent tools and workflow", "Agent evaluation, MCP, codebase memory, Hermes, token efficiency, and session recovery."]],
    installationLead: "Install one skill by copying its complete folder from skills/, including SKILL.md and its referenced materials. Copy all folders only if you want the full catalog.",
    openCodeStep: "In OpenCode, open a project with an .opencode folder. Copy each skill into .opencode/skills/<skill-name>/; the folder should include SKILL.md and its referenced materials.",
    codexStep: "In Codex, open the project folder containing .agents/skills. Copy each required skill folder into .agents/skills/<skill-name>/.",
    claudeStep: "In Claude Code, open the project folder containing .claude/skills. Copy each required skill folder into .claude/skills/<skill-name>/.",
    chatStep: "In ChatGPT, create a Project and paste the ChatGPT adapter instructions from the repository into project instructions. The adapter applies the research method in conversations. Local skill folders require a host that reads those folders.",
    activateTitle: "Start a task",
    activate: "After installation, start a new session in your chosen AI application from the project and state the outcome you need. For research, begin with ‘Deep research:’; for other work, name the skill or ID if your host supports direct invocation.",
    platformNote: "Skill loading differs across hosts. Use the repository platform guide for Gemini CLI, GitHub Copilot, Cursor, Windsurf, Cline, Roo, and chat adapters.",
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
  const totalSkills = catalog.reduce((sum, group) => sum + group.skills.length, 0);
  const catalogTitle = t.catalogTitle.replace("{count}", String(totalSkills));
  const pageUrl = absUrl(localePath("/skills", lang));
  const articleTitle =
    lang === "id" ? "Deep Research Council — Dokumentasi AI Skills" : "Deep Research Council — AI Skills Documentation";
  const isolatedSkills = catalog.flatMap((group) => group.skills);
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
        hasDefinedTerm: isolatedSkills.map((skill) => ({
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
  const sections = [["overview", t.overview], ["how-it-works", t.how], ["catalog", t.catalog], ["learning-paths", lang === "id" ? "Jalur belajar" : "Learning paths"], ["training", t.training], ["installation", t.install], ["examples", t.examples], ["references", t.sources]];
  const contents = <ul>{sections.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>;
  return (
    <div lang={lang} className="skill-docs">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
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
          <p className="skill-origin">
            {t.origin} <strong>{t.licenseCredit}</strong>{" "}
            <a href={`${repo}/blob/main/LICENSE`} {...externalLinkProps}>{t.licenseLink} <ArrowUpRight size={13} aria-hidden /></a>
          </p>
          <section id="how-it-works">
            <h2>{t.whatTitle}</h2>
            <p>{t.what}</p>
            <h3 className="skill-subheading">{t.featureTitle}</h3>
            <ul className="skill-feature-list">
              {t.features.map(([title, description]) => <li key={title}><strong>{title}</strong> — {description}</li>)}
            </ul>
            <h3 className="skill-subheading">{t.processTitle}</h3>
            <ol className="skill-process">
              {t.steps.map(([title, description], index) => <li key={title}><span className="skill-step-number">{String(index + 1).padStart(2, "0")}</span><span><strong>{title}</strong><small>{description}</small></span></li>)}
            </ol>
            <h3 className="skill-subheading">{t.tierTitle}</h3>
            <div className="skill-tiers">{t.tiers.map(([name, description]) => <article key={name}><strong>{name}</strong><span>{description}</span></article>)}</div>
            <p>{t.choose}</p>
            <h3 className="skill-subheading">{t.limitsTitle}</h3>
            <ul className="skill-feature-list">
              {t.limits.map((limit) => <li key={limit}>{limit}</li>)}
            </ul>
          </section>
          <section id="catalog">
            <h2>{catalogTitle}</h2>
            <p>{t.catalogIntro}</p>
            <SkillCatalog catalog={catalog} groups={t.groups} lang={lang} labels={t.catalogControls} detailIds={SKILL_DETAIL_IDS} />
          </section>
          <section id="learning-paths"><SkillLearningHub lang={lang} /></section>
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

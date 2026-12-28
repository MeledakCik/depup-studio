import { additionalSkillDetails } from "./additional-skill-details";
import type { Lang } from "@/lib/i18n";

export interface SkillDetail {
  id: string;
  name: string;
  group: Record<Lang, string>;
  summary: Record<Lang, string>;
  intro: Record<Lang, string>;
  useCases: Record<Lang, string[]>;
  covers: Record<Lang, string[]>;
  steps: Record<Lang, string[]>;
  prompt: Record<Lang, string>;
  faq: Record<Lang, { q: string; a: string }[]>;
}

/**
 * Detailed pages for a all skills in the 37-skill catalog.
 * The full catalog lives in the AI Skills documentation page; skills listed here
 * also get their own indexable URL and structured data.
 */
export const SKILL_DETAILS: SkillDetail[] = [
  {
    id: "deep-research-council",
    name: "Deep Research Council",
    group: { id: "Riset dan produk", en: "Research and product" },
    summary: {
      id: "Skill AI untuk riset mendalam: telusuri sumber asli, periksa bukti, dan susun laporan yang bisa diperiksa.",
      en: "AI skill for deep research: trace original sources, check evidence, and write a report you can verify.",
    },
    intro: {
      id: "Deep Research Council memandu agen AI menjawab pertanyaan yang butuh beberapa sumber. Alurnya menekankan sumber primer, perbandingan bukti yang berbeda, dan kesimpulan yang terhubung ke sumber yang benar-benar dibuka.",
      en: "Deep Research Council guides an AI agent through questions that need multiple sources. The workflow prioritises primary sources, compares conflicting evidence, and ties conclusions to sources that were actually opened.",
    },
    useCases: {
      id: [
        "Membandingkan layanan, alat, atau pustaka dengan kriteria dan anggaran yang jelas.",
        "Meninjau literatur atau klaim yang diperdebatkan sebelum mengambil keputusan.",
        "Menyusun ringkasan riset dengan tautan bukti, batasan, dan pertanyaan yang belum terjawab.",
      ],
      en: [
        "Comparing services, tools, or libraries against clear criteria and a budget.",
        "Reviewing literature or disputed claims before making a decision.",
        "Writing a research brief with evidence links, limits, and open questions.",
      ],
    },
    covers: {
      id: [
        "Pemilihan kedalaman riset Q, S, D, atau X sesuai jenis pertanyaan.",
        "Pencarian sumber primer dan pemeriksaan silang bukti yang bertentangan.",
        "Laporan yang membedakan temuan, keterbatasan bukti, dan hal yang belum terverifikasi.",
      ],
      en: [
        "Choosing research depth Q, S, D, or X to match the question.",
        "Finding primary sources and cross-checking conflicting evidence.",
        "Reports that separate findings, evidence limits, and unresolved points.",
      ],
    },
    steps: {
      id: [
        "Tulis pertanyaan atau keputusan yang ingin dijawab beserta batas waktu, konteks, dan format hasil.",
        "Minta agen menyebutkan sumber utama dan membuka bukti yang mendukung klaim kunci.",
        "Periksa apakah kesimpulan benar-benar merujuk ke sumber yang dibuka dan catat batasannya.",
      ],
      en: [
        "State the question or decision, with a time frame, context, and output format.",
        "Ask the agent to name primary sources and open the evidence behind key claims.",
        "Check that conclusions point to opened sources and record the limitations.",
      ],
    },
    prompt: {
      id: "Deep research: bandingkan dua layanan hosting untuk situs dokumentasi statis tim kami. Batas anggaran Rp150.000 per bulan. Buat tabel harga dan batas pemakaian dengan tautan ke dokumentasi resmi.",
      en: "Deep research: compare two hosting services for our team's static documentation site. Our budget is $10 per month. Tabulate prices and usage limits, with links to the official documentation.",
    },
    faq: {
      id: [
        {
          q: "Apakah Deep Research Council menyediakan mesin pencari sendiri?",
          a: "Tidak. Skill ini mengatur cara agen memakai model dan alat yang tersedia di aplikasi AI Anda untuk mencari, memeriksa, dan menulis.",
        },
        {
          q: "Di aplikasi apa skill ini bisa dipasang?",
          a: "Dokumentasi katalog menjelaskan pemasangan untuk OpenCode, Codex, Claude Code, dan adaptasi instruksi untuk ChatGPT.",
        },
      ],
      en: [
        {
          q: "Does Deep Research Council provide its own search engine?",
          a: "No. The skill shapes how an agent uses the model and tools available in your AI application to search, check, and write.",
        },
        {
          q: "Which applications support this skill?",
          a: "The catalog documentation covers installation in OpenCode, Codex, Claude Code, and an instruction adapter for ChatGPT.",
        },
      ],
    },
  },
  {
    id: "research-data-analysis",
    name: "Research Data Analysis",
    group: { id: "Riset dan produk", en: "Research and product" },
    summary: {
      id: "Skill AI untuk pemeriksaan data, analisis statistik, dan uji sensitivitas sebelum menyimpulkan hasil.",
      en: "AI skill for data checks, statistical analysis, and sensitivity tests before drawing conclusions.",
    },
    intro: {
      id: "Research Data Analysis membantu agen memeriksa kualitas data dan memilih analisis yang sesuai sebelum menulis kesimpulan. Fokusnya adalah memisahkan sinyal yang kuat dari klaim yang terlalu jauh dari data.",
      en: "Research Data Analysis helps an agent check data quality and choose an appropriate analysis before writing conclusions. It separates strong signals from claims that go beyond what the data supports.",
    },
    useCases: {
      id: [
        "Merapikan dan memeriksa dataset sebelum analisis atau pembuatan laporan.",
        "Membandingkan kelompok, tren, atau hasil eksperimen dengan ukuran yang jelas.",
        "Menguji apakah kesimpulan tetap stabil saat ada outlier atau asumsi yang berubah.",
      ],
      en: [
        "Profiling and checking a dataset before analysis or reporting.",
        "Comparing groups, trends, or experiment results with clear measures.",
        "Testing whether conclusions stay stable under outliers or changed assumptions.",
      ],
    },
    covers: {
      id: [
        "Pemeriksaan nilai hilang, duplikat, rentang, dan anomali data.",
        "Pemilihan ringkasan statistik dan visualisasi yang tidak menyesatkan.",
        "Uji sensitivitas dan penjelasan ketidakpastian hasil.",
      ],
      en: [
        "Checks for missing values, duplicates, ranges, and anomalies.",
        "Choosing summary statistics and charts that do not mislead.",
        "Sensitivity checks and clear explanation of uncertainty.",
      ],
    },
    steps: {
      id: [
        "Jelaskan sumber data, definisi kolom penting, dan pertanyaan yang ingin dijawab.",
        "Minta agen memeriksa kualitas data serta mencatat asumsi sebelum menghitung.",
        "Tinjau hasil, uji alternatif asumsi utama, lalu tulis batasan analisis.",
      ],
      en: [
        "Describe the data source, key column definitions, and the question to answer.",
        "Ask the agent to profile data quality and record assumptions before calculating.",
        "Review results, test alternative assumptions, then write down the analysis limits.",
      ],
    },
    prompt: {
      id: "Riset data: periksa dataset penjualan bulanan ini, identifikasi outlier, bandingkan dua metode peramalan sederhana, dan jelaskan asumsi yang memengaruhi kesimpulan.",
      en: "Data research: inspect this monthly sales dataset, identify outliers, compare two simple forecasting methods, and explain the assumptions behind the conclusion.",
    },
    faq: {
      id: [
        {
          q: "Apakah skill ini menjalankan kode analisis otomatis?",
          a: "Skill mengarahkan alur kerja agen. Eksekusi bergantung pada alat yang tersedia di aplikasi AI dan izin yang Anda berikan.",
        },
        {
          q: "Apakah hasil analisisnya bisa langsung dipakai tanpa diperiksa?",
          a: "Tetap periksa data, asumsi, dan perhitungan. Skill ini dirancang untuk membuat langkah pemeriksaan lebih eksplisit, bukan menggantikan verifikasi.",
        },
      ],
      en: [
        {
          q: "Does this skill run analysis code automatically?",
          a: "The skill guides the agent workflow. Execution depends on the tools and permissions available in your AI application.",
        },
        {
          q: "Can I use the analysis without reviewing it?",
          a: "Still check the data, assumptions, and calculations. The skill makes review steps explicit; it does not replace verification.",
        },
      ],
    },
  },
  {
    id: "mcp-server-development",
    name: "MCP Server Development",
    group: { id: "Rekayasa perangkat lunak", en: "Software engineering" },
    summary: {
      id: "Skill AI untuk merancang, membangun, mengamankan, dan menguji server Model Context Protocol (MCP).",
      en: "AI skill for designing, building, securing, and testing Model Context Protocol (MCP) servers.",
    },
    intro: {
      id: "MCP Server Development memandu agen membangun server MCP yang kontraknya jelas: apa yang diekspos, siapa yang boleh memanggil, dan bagaimana kegagalan ditangani. Skill ini cocok saat Anda menghubungkan alat atau data internal ke asisten AI.",
      en: "MCP Server Development guides an agent through building an MCP server with a clear contract: what is exposed, who may call it, and how failures are handled. It fits when connecting internal tools or data to AI assistants.",
    },
    useCases: {
      id: [
        "Membuat server MCP lokal untuk alat baca-saja atau data internal.",
        "Menambahkan autentikasi, scope izin, dan pencatatan aktivitas pada konektor AI.",
        "Meninjau server MCP yang sudah ada agar aman dipakai lintas proyek atau tim.",
      ],
      en: [
        "Building a local MCP server for read-only tools or internal data.",
        "Adding authentication, permission scopes, and activity logging to an AI connector.",
        "Reviewing an existing MCP server for safe use across projects or teams.",
      ],
    },
    covers: {
      id: [
        "Definisi tool, schema input, validasi, dan pesan error yang jelas.",
        "Autentikasi, otorisasi, batas izin, pembatalan, dan penanganan kegagalan.",
        "Pengujian keamanan dan pengujian kontrak sebelum server dipublikasikan.",
      ],
      en: [
        "Tool definitions, input schemas, validation, and clear errors.",
        "Authentication, authorization, scope limits, cancellation, and failure handling.",
        "Security and contract tests before publishing a server.",
      ],
    },
    steps: {
      id: [
        "Tentukan pengguna, sumber data, dan aksi yang benar-benar perlu diekspos.",
        "Pilih SDK MCP yang sesuai dan mulai dari server lokal baca-saja.",
        "Tambahkan validasi input, otorisasi, batas laju, dan pengujian sebelum dipakai luas.",
      ],
      en: [
        "Identify the user, data source, and the minimum actions that need exposing.",
        "Choose an appropriate MCP SDK and start with a local read-only server.",
        "Add input validation, authorization, rate limits, and tests before wider use.",
      ],
    },
    prompt: {
      id: "Riset mendalam: rancang server MCP lokal baca-saja untuk inventaris aset tim. Definisikan dua tool, schema inputnya, batas izin, dan daftar pengujian keamanan minimum beserta alasan setiap kontrol.",
      en: "Deep research: design a local read-only MCP server for a team asset inventory. Define two tools, their input schemas, permission boundaries, and a minimum security test list with a rationale for each control.",
    },
    faq: {
      id: [
        {
          q: "Apakah skill ini membuat server MCP siap produksi secara otomatis?",
          a: "Skill memandu desain, implementasi, dan pengujian. Anda tetap perlu meninjau kode, izin, dan konfigurasi deployment sebelum dipakai di produksi.",
        },
        {
          q: "Apakah OAuth dan autentikasi dibahas?",
          a: "Ya. Skill ini mencakup pembahasan autentikasi, otorisasi, batas izin, dan pengujian keamanan server MCP.",
        },
      ],
      en: [
        {
          q: "Does this skill produce a production-ready MCP server automatically?",
          a: "The skill guides design, implementation, and testing. You still need to review code, permissions, and deployment configuration before production use.",
        },
        {
          q: "Does it cover OAuth and authentication?",
          a: "Yes. It covers authentication, authorization, permission boundaries, and MCP server security testing.",
        },
      ],
    },
  },
  {
    id: "application-security",
    name: "Application Security",
    group: { id: "Keamanan dan operasi", en: "Security and operations" },
    summary: {
      id: "Skill AI untuk threat modeling dan tinjauan keamanan aplikasi web atau API secara terstruktur.",
      en: "AI skill for structured threat modeling and security reviews of web applications or APIs.",
    },
    intro: {
      id: "Application Security membantu agen meninjau aplikasi dan API dengan urutan yang disiplin: aset, alur data, permukaan serangan, kontrol, lalu pengujian. Hasilnya berupa temuan yang bisa ditindaklanjuti, bukan daftar istilah keamanan yang generik.",
      en: "Application Security helps an agent review applications and APIs in a disciplined order: assets, data flows, attack surface, controls, then tests. The output is actionable findings rather than a generic checklist of security terms.",
    },
    useCases: {
      id: [
        "Threat model awal sebelum membangun fitur autentikasi atau unggah file.",
        "Tinjauan keamanan endpoint API dan alur otorisasi.",
        "Menyusun prioritas perbaikan setelah audit atau insiden.",
      ],
      en: [
        "Initial threat modeling before building authentication or file upload features.",
        "Security review of API endpoints and authorization flows.",
        "Prioritising fixes after an audit or incident.",
      ],
    },
    covers: {
      id: [
        "Inventaris aset, trust boundary, dan alur data sensitif.",
        "Kontrol autentikasi, otorisasi, validasi input, dan manajemen rahasia.",
        "Temuan dengan bukti, tingkat risiko, dan skenario pengujian.",
      ],
      en: [
        "Asset inventory, trust boundaries, and sensitive data flows.",
        "Authentication, authorization, input validation, and secret management controls.",
        "Findings with evidence, risk level, and test scenarios.",
      ],
    },
    steps: {
      id: [
        "Jelaskan arsitektur singkat, pengguna, data yang disimpan, dan batasan bisnis.",
        "Minta agen memetakan trust boundary dan risiko utama sebelum menyebut perbaikan.",
        "Tinjau temuan, uji ulang perbaikan, dan prioritaskan berdasarkan dampak nyata.",
      ],
      en: [
        "Describe the architecture, users, stored data, and business constraints.",
        "Ask the agent to map trust boundaries and key risks before suggesting fixes.",
        "Review findings, retest fixes, and prioritise by real impact.",
      ],
    },
    prompt: {
      id: "Riset mendalam: buat threat model untuk API pemesanan dengan login Google dan unggah lampiran. Petakan trust boundary, tiga risiko utama, kontrol yang belum ada, dan cara mengujinya.",
      en: "Deep research: create a threat model for a booking API with Google sign-in and file attachments. Map trust boundaries, the top three risks, missing controls, and how to test them.",
    },
    faq: {
      id: [
        {
          q: "Apakah skill ini menggantikan audit keamanan profesional?",
          a: "Tidak. Skill ini membantu menata tinjauan dan pertanyaan keamanan. Untuk sistem kritis atau kepatuhan formal, tetap gunakan penilaian ahli.",
        },
        {
          q: "Apakah Application Security mencakup pengujian otomatis?",
          a: "Skill mengarahkan pengujian dan skenario verifikasi; pelaksanaannya bergantung pada alat serta izin di lingkungan Anda.",
        },
      ],
      en: [
        {
          q: "Does this skill replace a professional security audit?",
          a: "No. It structures security review and questions. For critical systems or formal compliance, keep expert assessment.",
        },
        {
          q: "Does Application Security include automated testing?",
          a: "The skill guides tests and verification scenarios; execution depends on the tools and permissions in your environment.",
        },
      ],
    },
  },
  {
    id: "android-compose",
    name: "Android Compose",
    group: { id: "Rekayasa perangkat lunak", en: "Software engineering" },
    summary: {
      id: "Skill AI untuk arsitektur dan pengembangan aplikasi Android modern dengan Kotlin dan Jetpack Compose.",
      en: "AI skill for Android architecture and app development with Kotlin and Jetpack Compose.",
    },
    intro: {
      id: "Android Compose membantu agen bekerja dalam batasan aplikasi Android nyata: struktur modul, state UI, siklus hidup, aksesibilitas, dan pengujian. Skill ini dapat dipakai untuk merancang layar baru maupun merapikan kode yang sudah berjalan.",
      en: "Android Compose helps an agent work within real Android app constraints: module structure, UI state, lifecycle, accessibility, and testing. Use it to design new screens or clean up existing code.",
    },
    useCases: {
      id: [
        "Merancang layar Compose baru dengan state dan event yang jelas.",
        "Memecah fitur besar menjadi komponen yang bisa diuji dan dipelihara.",
        "Meninjau masalah performa, aksesibilitas, atau siklus hidup pada aplikasi Android.",
      ],
      en: [
        "Designing a new Compose screen with clear state and events.",
        "Breaking a large feature into testable, maintainable components.",
        "Reviewing performance, accessibility, or lifecycle issues in an Android app.",
      ],
    },
    covers: {
      id: [
        "Struktur layar, state hoisting, navigasi, dan pemisahan data/UI.",
        "Pemakaian ulang komponen, dukungan aksesibilitas, dan pencitraan yang efisien.",
        "Strategi pengujian UI, state, dan regresi.",
      ],
      en: [
        "Screen structure, state hoisting, navigation, and data/UI separation.",
        "Reusable components, accessibility support, and efficient rendering.",
        "UI, state, and regression testing strategy.",
      ],
    },
    steps: {
      id: [
        "Sebutkan versi Android minimum, arsitektur yang dipakai, dan layar atau masalah yang ditangani.",
        "Minta agen merancang state, event, dan komponen sebelum menulis implementasi.",
        "Tinjau perubahan, uji di perangkat/emulator, dan tambahkan pengujian regresi.",
      ],
      en: [
        "State the minimum Android version, architecture, and the screen or issue to address.",
        "Ask the agent to design state, events, and components before implementation.",
        "Review changes, test on a device/emulator, and add regression tests.",
      ],
    },
    prompt: {
      id: "Riset mendalam: rancang ulang layar daftar dokumen di aplikasi Android Compose agar mendukung mode offline, state loading/error, dan aksesibilitas TalkBack. Jelaskan struktur state dan komponennya.",
      en: "Deep research: redesign a document list screen in an Android Compose app to support offline mode, loading/error states, and TalkBack accessibility. Explain its state and component structure.",
    },
    faq: {
      id: [
        {
          q: "Apakah skill ini hanya untuk proyek Kotlin baru?",
          a: "Tidak. Skill ini juga bisa dipakai untuk meninjau dan mengembangkan proyek Kotlin dan Jetpack Compose yang sudah ada.",
        },
        {
          q: "Apakah mencakup pengujian dan aksesibilitas?",
          a: "Ya. Panduan mencakup strategi pengujian UI/state serta dukungan aksesibilitas seperti pembaca layar.",
        },
      ],
      en: [
        {
          q: "Is this skill only for new Kotlin projects?",
          a: "No. It also supports reviewing and extending existing Kotlin and Jetpack Compose projects.",
        },
        {
          q: "Does it cover testing and accessibility?",
          a: "Yes. The guidance covers UI/state testing strategy and accessibility support such as screen readers.",
        },
      ],
    },
  },
  {
    id: "ai-llm-engineering",
    name: "AI and LLM Engineering",
    group: { id: "Rekayasa perangkat lunak", en: "Software engineering" },
    summary: {
      id: "Skill AI untuk evaluasi prompt, RAG, validasi output, dan routing model dalam aplikasi LLM.",
      en: "AI skill for prompt evaluation, RAG, output validation, and model routing in LLM applications.",
    },
    intro: {
      id: "AI and LLM Engineering membantu agen membangun fitur AI yang bisa diukur. Alurnya menekankan evaluasi, validasi output, penanganan kegagalan, dan pemilihan model berdasarkan kebutuhan nyata.",
      en: "AI and LLM Engineering helps an agent build measurable AI features. It emphasises evaluation, output validation, failure handling, and model selection based on real requirements.",
    },
    useCases: {
      id: [
        "Merancang pipeline RAG dengan sumber dan kutipan yang dapat diperiksa.",
        "Menguji perubahan prompt atau model tanpa regresi diam-diam.",
        "Menyusun validasi output terstruktur dan fallback saat model gagal.",
      ],
      en: [
        "Designing a RAG pipeline with checkable sources and citations.",
        "Testing prompt or model changes without silent regressions.",
        "Adding structured output validation and fallbacks when a model fails.",
      ],
    },
    covers: {
      id: [
        "Kontrak input/output, prompt, konteks, dan batas token.",
        "Evaluasi offline, kasus regresi, dan metrik kualitas.",
        "Validasi schema, penanganan error, observabilitas, dan routing model.",
      ],
      en: [
        "Input/output contracts, prompts, context, and token budgets.",
        "Offline evaluation, regression cases, and quality metrics.",
        "Schema validation, error handling, observability, and model routing.",
      ],
    },
    steps: {
      id: [
        "Tentukan tugas, pengguna, risiko kesalahan, dan bentuk output yang diharapkan.",
        "Buat kumpulan contoh evaluasi sebelum mengubah prompt atau model.",
        "Tambahkan validasi output, logging yang aman, dan jalur fallback.",
      ],
      en: [
        "Define the task, users, failure risks, and expected output shape.",
        "Build an evaluation set before changing prompts or models.",
        "Add output validation, safe logging, and fallback paths.",
      ],
    },
    prompt: {
      id: "Riset mendalam: rancang evaluasi untuk fitur ringkasan dokumen berbasis LLM. Tentukan metrik, 15 kasus uji termasuk input kosong dan dokumen panjang, validasi output, serta kriteria rilis.",
      en: "Deep research: design an evaluation for an LLM document summary feature. Define metrics, 15 test cases including empty input and long documents, output validation, and release criteria.",
    },
    faq: {
      id: [
        {
          q: "Apakah skill ini terikat pada model atau vendor tertentu?",
          a: "Tidak. Prinsipnya berlaku lintas model; pilihan model dan alat mengikuti lingkungan aplikasi Anda.",
        },
        {
          q: "Apakah RAG dibahas?",
          a: "Ya. Skill ini mencakup desain RAG, evaluasi konteks, dan validasi output.",
        },
      ],
      en: [
        {
          q: "Is this skill tied to a specific model or vendor?",
          a: "No. The principles apply across models; model and tool choices follow your application environment.",
        },
        {
          q: "Does it cover RAG?",
          a: "Yes. It covers RAG design, context evaluation, and output validation.",
        },
      ],
    },
  },
  {
    id: "skill-development-and-evaluation",
    name: "Skill Development and Evaluation",
    group: { id: "Alat agen dan alur kerja", en: "Agent tools and workflow" },
    summary: {
      id: "Skill AI untuk merancang pemicu skill agen dan mengukur manfaatnya dengan kasus regresi.",
      en: "AI skill for designing agent skill triggers and measuring their value with regression cases.",
    },
    intro: {
      id: "Skill Development and Evaluation membantu agen menyusun skill baru yang jelas kapan dipakai, apa isinya, dan bagaimana mengukur apakah skill itu benar-benar membantu dibanding tanpa skill.",
      en: "Skill Development and Evaluation helps an agent design a new skill with clear triggers, content, and a way to measure whether it actually helps compared with no skill.",
    },
    useCases: {
      id: [
        "Membuat skill baru dari prosedur tim yang sudah terbukti.",
        "Memperbaiki skill lama yang sering terpicu pada tugas yang salah.",
        "Menyiapkan holdout dan pembanding tanpa skill sebelum mempublikasikan perubahan.",
      ],
      en: [
        "Creating a new skill from a proven team procedure.",
        "Fixing an existing skill that triggers on the wrong tasks.",
        "Preparing a holdout and no-skill baseline before publishing changes.",
      ],
    },
    covers: {
      id: [
        "Pemicu positif dan negatif, deskripsi skill, dan batas cakupan.",
        "Referensi on-demand agar konteks tidak membengkak.",
        "Holdout, pembanding tanpa skill, grader, dan gerbang keselamatan.",
      ],
      en: [
        "Positive and negative triggers, skill descriptions, and scope limits.",
        "On-demand references to keep context from bloating.",
        "Holdouts, no-skill baselines, graders, and safety gates.",
      ],
    },
    steps: {
      id: [
        "Kumpulkan contoh tugas nyata yang berhasil dan gagal, termasuk tugas yang mirip tetapi tidak cocok.",
        "Rancang deskripsi pemicu dan isi skill seminimal mungkin yang cukup.",
        "Uji dengan holdout dan pembanding tanpa skill sebelum merilis perubahan.",
      ],
      en: [
        "Collect real successful and failed tasks, including similar tasks that should not trigger.",
        "Design the trigger description and the smallest sufficient skill content.",
        "Test with a holdout and no-skill baseline before releasing changes.",
      ],
    },
    prompt: {
      id: "Riset mendalam: rancang skill untuk alur review pull request tim kami. Tulis pemicu positif/negatif, isi inti, lima kasus development, holdout, dan cara mengukur manfaat dibanding tanpa skill.",
      en: "Deep research: design a skill for our team's pull request review workflow. Write positive/negative triggers, core content, five development cases, a holdout, and a way to measure value against no skill.",
    },
    faq: {
      id: [
        {
          q: "Apakah skill ini sama dengan Software Testing?",
          a: "Tidak. Skill ini fokus pada merancang dan mengevaluasi skill agen AI; pengujian aplikasi biasa tetap berada di Software Testing.",
        },
        {
          q: "Apakah perlu holdout?",
          a: "Sangat disarankan. Holdout membantu memeriksa apakah manfaat skill bertahan pada kasus yang tidak dipakai saat menulis skill.",
        },
      ],
      en: [
        {
          q: "Is this the same as Software Testing?",
          a: "No. This skill focuses on designing and evaluating AI agent skills; regular application testing belongs to Software Testing.",
        },
        {
          q: "Is a holdout necessary?",
          a: "It is strongly recommended. A holdout checks whether the benefit holds on cases not used while authoring the skill.",
        },
      ],
    },
  },
  {
    id: "agent-evaluation-observability",
    name: "Agent Evaluation and Observability",
    group: { id: "Alat agen dan alur kerja", en: "Agent tools and workflow" },
    summary: {
      id: "Skill AI untuk benchmark konfigurasi agen lintas versi atau run berulang: state akhir, trace, keselamatan, latensi, dan biaya.",
      en: "AI skill for benchmarking agent configurations across versions or repeated runs: final state, traces, safety, latency, and cost.",
    },
    intro: {
      id: "Agent Evaluation and Observability membantu agen merancang evaluasi yang bisa dibandingkan antarrun. Fokusnya adalah mengukur state akhir, jejak eksekusi, keselamatan, latensi, dan biaya, bukan hanya membaca jawaban akhir.",
      en: "Agent Evaluation and Observability helps an agent design evaluations that can be compared across runs. It measures final state, execution traces, safety, latency, and cost rather than only reading the final answer.",
    },
    useCases: {
      id: [
        "Membandingkan dua versi agen atau dua konfigurasi model pada tugas yang sama.",
        "Mengukur apakah agen benar-benar menyelesaikan tugas, bukan hanya terdengar meyakinkan.",
        "Menambahkan jejak dan gerbang keselamatan pada evaluasi berulang.",
      ],
      en: [
        "Comparing two agent versions or model configurations on the same tasks.",
        "Measuring whether an agent actually completes a task instead of sounding convincing.",
        "Adding traces and safety gates to repeated evaluations.",
      ],
    },
    covers: {
      id: [
        "Kontrak tugas, state akhir, dan bukti verifikasi.",
        "Trace langkah, keputusan, kegagalan alat, dan pembatalan.",
        "Pengulangan, kalibrasi grader, latensi, biaya, dan pelaporan ketidakpastian.",
      ],
      en: [
        "Task contracts, final state, and verification evidence.",
        "Step traces, decisions, tool failures, and cancellation.",
        "Repetitions, grader calibration, latency, cost, and uncertainty reporting.",
      ],
    },
    steps: {
      id: [
        "Tetapkan tugas dan kondisi akhir yang bisa diperiksa secara objektif.",
        "Siapkan runner dengan pengulangan, timeout, dan pencatatan trace.",
        "Bandingkan hasil antarkonfigurasi dan laporkan variasi serta batas pengujian.",
      ],
      en: [
        "Define tasks and end states that can be checked objectively.",
        "Prepare a runner with repetitions, timeouts, and trace capture.",
        "Compare results across configurations and report variance and limits.",
      ],
    },
    prompt: {
      id: "Riset mendalam: rancang benchmark untuk agen yang mengisi formulir internal. Tetapkan state akhir yang diverifikasi, metrik keselamatan, jumlah pengulangan, pencatatan trace, dan cara melaporkan ketidakpastian.",
      en: "Deep research: design a benchmark for an agent that fills internal forms. Define verified final state, safety metrics, repetitions, trace capture, and how to report uncertainty.",
    },
    faq: {
      id: [
        {
          q: "Apa bedanya dengan Software Testing?",
          a: "Skill ini untuk evaluasi perilaku agen lintas konfigurasi atau run berulang. Pengujian satu aplikasi biasa tetap di Software Testing.",
        },
        {
          q: "Mengapa state akhir penting?",
          a: "Karena jawaban yang terlihat benar bisa berasal dari aksi yang salah. State akhir yang diperiksa memastikan tugas benar-benar selesai.",
        },
      ],
      en: [
        {
          q: "How is it different from Software Testing?",
          a: "This skill evaluates agent behaviour across configurations or repeated runs. Testing a single application belongs to Software Testing.",
        },
        {
          q: "Why does final state matter?",
          a: "A plausible answer can come from wrong actions. Checking final state verifies that the task was actually completed.",
        },
      ],
    },
  },
  ...additionalSkillDetails,
];

export const SKILL_DETAIL_IDS = SKILL_DETAILS.map((skill) => skill.id);
export const getSkillDetail = (id: string) => SKILL_DETAILS.find((skill) => skill.id === id);

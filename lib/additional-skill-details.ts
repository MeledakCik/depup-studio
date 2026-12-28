import type { SkillDetail } from "./skills";
import { catalog } from "@/components/skills/catalog";
import { scenarios } from "./skill-scenarios";

const entries = [
  {
    "id": "platform-migration",
    "en": "Plan an offline editor migration",
    "ind": "Rencanakan migrasi editor offline",
    "step1": "Petakan fitur dan batas perangkat",
    "step2": "Uji kesetaraan draf dan rencana balik",
    "check1": "Map features and device limits",
    "check2": "Check draft compatibility and plan a rollback"
  },
  {
    "id": "web-ui-design",
    "en": "Review a responsive inventory page",
    "ind": "Tinjau halaman inventori responsif",
    "step1": "Periksa hierarki dan ukuran layar",
    "step2": "Tinjau fokus, kontras dan hasil render",
    "check1": "Check visual hierarchy at each screen width",
    "check2": "Review focus, contrast and the rendered page"
  },
  {
    "id": "ui-component-motion",
    "en": "Build a keyboard accessible drawer",
    "ind": "Buat panel geser yang mendukung keyboard",
    "step1": "Petakan state dan kontrol interaksi",
    "step2": "Uji fokus, pembatalan dan reduced motion",
    "check1": "List interaction states and controls",
    "check2": "Test focus, cancellation and reduced motion"
  },
  {
    "id": "natural-writing",
    "en": "Edit a studio announcement",
    "ind": "Sunting pengumuman studio",
    "step1": "Tandai tujuan dan fakta penting",
    "step2": "Periksa alur dan pertahankan makna",
    "check1": "Identify the purpose and key facts",
    "check2": "Check the flow and preserve the original meaning"
  },
  {
    "id": "academic-writing",
    "en": "Outline a thesis methods chapter",
    "ind": "Susun kerangka metode skripsi",
    "step1": "Petakan pertanyaan dan bukti",
    "step2": "Periksa metode serta sitasi sumber",
    "check1": "Connect research questions to evidence",
    "check2": "Verify the method and source citations"
  },
  {
    "id": "project-scaffolding",
    "en": "Bootstrap a ticket service",
    "ind": "Siapkan proyek layanan tiket baru",
    "step1": "Tentukan batas modul dan keputusan stack",
    "step2": "Bangun satu alur fitur dan periksa hasil",
    "check1": "Define module boundaries and technology choices",
    "check2": "Implement one feature and verify it end to end"
  },
  {
    "id": "infrastructure-iac",
    "en": "Plan a staging deployment",
    "ind": "Rencanakan deployment staging",
    "step1": "Petakan sumber daya dan state",
    "step2": "Tinjau rencana perubahan dan pemulihan",
    "check1": "Inventory resources and current state",
    "check2": "Review the proposed changes and recovery steps"
  },
  {
    "id": "database-and-storage",
    "en": "Design replay-safe order ingestion",
    "ind": "Rancang impor pesanan yang aman saat diulang",
    "step1": "Tentukan skema dan identitas data",
    "step2": "Uji duplikasi, urutan dan pemulihan",
    "check1": "Define the schema and record identifiers",
    "check2": "Test for duplicates, ordering and recovery"
  },
  {
    "id": "api-backend-architecture",
    "en": "Design a paginated ticket API",
    "ind": "Rancang API tiket dengan pagination",
    "step1": "Tetapkan kontrak dan otorisasi",
    "step2": "Periksa retry, batas beban dan perubahan versi",
    "check1": "Specify the contract and authorization rules",
    "check2": "Check retries, load limits and version changes"
  },
  {
    "id": "debugging-and-observability",
    "en": "Diagnose a slow checkout trace",
    "ind": "Diagnosis trace checkout yang lambat",
    "step1": "Susun hipotesis dari log dan metrik",
    "step2": "Verifikasi penyebab dengan bukti",
    "check1": "Build hypotheses from logs and metrics",
    "check2": "Verify the cause with independent evidence"
  },
  {
    "id": "release-engineering",
    "en": "Prepare a staged release",
    "ind": "Siapkan rilis bertahap",
    "step1": "Periksa versi dan checksum artefak",
    "step2": "Tetapkan gerbang rollout dan rollback",
    "check1": "Check versions and artifact checksums",
    "check2": "Define rollout and rollback criteria"
  },
  {
    "id": "performance-and-cost-engineering",
    "en": "Measure checkout latency and cost",
    "ind": "Ukur latensi dan biaya checkout",
    "step1": "Tetapkan beban dan baseline",
    "step2": "Bandingkan p95 dan biaya per tugas sukses",
    "check1": "Establish a representative workload and baseline",
    "check2": "Compare p95 latency and cost per successful task"
  },
  {
    "id": "incident-response-and-forensics",
    "en": "Prepare an evidence-preserving incident plan",
    "ind": "Siapkan respons insiden dengan preservasi bukti",
    "step1": "Susun kronologi dan ruang lingkup",
    "step2": "Verifikasi containment dan pemulihan",
    "check1": "Document the incident timeline and scope",
    "check2": "Verify containment and recovery"
  },
  {
    "id": "technical-docs-and-adr",
    "en": "Write an ADR for a queue service",
    "ind": "Tulis ADR layanan antrean",
    "step1": "Catat konteks dan alternatif",
    "step2": "Tinjau keputusan serta konsekuensi",
    "check1": "Record context and alternatives",
    "check2": "Review the decision and its consequences"
  },
  {
    "id": "product-discovery-and-specs",
    "en": "Define a shared inbox PRD",
    "ind": "Susun PRD kotak masuk bersama",
    "step1": "Petakan masalah dan pengguna",
    "step2": "Tetapkan metrik serta kriteria penerimaan",
    "check1": "Identify the problem and affected users",
    "check2": "Define success metrics and acceptance criteria"
  },
  {
    "id": "skill-security-audit",
    "en": "Review a local skill package",
    "ind": "Tinjau paket skill lokal",
    "step1": "Inventarisasi skrip dan izin",
    "step2": "Periksa sumber dependensi dan temuan",
    "check1": "List scripts and permissions",
    "check2": "Check dependency sources and document findings"
  },
  {
    "id": "software-testing",
    "en": "Test a retrying order handler",
    "ind": "Uji handler pesanan yang mencoba ulang",
    "step1": "Tentukan risiko dan state akhir",
    "step2": "Uji batas, kegagalan dan duplikasi",
    "check1": "Identify risks and expected final state",
    "check2": "Test boundaries, failures and duplicate actions"
  },
  {
    "id": "ai-video-production",
    "en": "Plan a product video from supplied photos",
    "ind": "Rencanakan video produk dari foto yang diberikan",
    "step1": "Susun brief dan daftar shot",
    "step2": "Periksa kontinuitas dan hak penggunaan",
    "check1": "Write a creative brief and shot list",
    "check2": "Check continuity and usage rights"
  },
  {
    "id": "token-efficiency",
    "en": "Reduce repeated reads in an agent workflow",
    "ind": "Kurangi pembacaan berulang pada alur agen",
    "step1": "Ukur konteks dan biaya yang tersedia",
    "step2": "Periksa bukti setelah pemangkasan",
    "check1": "Measure context size and available cost data",
    "check2": "Verify that trimmed prompts still preserve essential evidence"
  },
  {
    "id": "mcp-workspace",
    "en": "Read a synthetic ticket on the selected device",
    "ind": "Baca tiket demo pada perangkat terpilih",
    "step1": "Pastikan target dan izin tindakan",
    "step2": "Amati ulang tampilan dan verifikasi hasil",
    "check1": "Confirm the target and permissions",
    "check2": "Inspect the updated screen and verify the outcome"
  },
  {
    "id": "codebase-memory",
    "en": "Verify a saved architecture decision",
    "ind": "Verifikasi keputusan arsitektur tersimpan",
    "step1": "Cocokkan catatan dengan repo dan file",
    "step2": "Periksa perubahan sumber sebelum memakai ulang",
    "check1": "Match notes to the repository and files",
    "check2": "Check for changes before reusing a note"
  },
  {
    "id": "hermes-agent",
    "en": "Inspect the selected Hermes profile",
    "ind": "Periksa profil Hermes yang dipilih",
    "step1": "Identifikasi profil dan toolset",
    "step2": "Uji penemuan skill dan koneksi MCP",
    "check1": "Identify the active profile and tools",
    "check2": "Test skill discovery and the MCP connection"
  },
  {
    "id": "usage-limit-recovery",
    "en": "Checkpoint an interrupted migration",
    "ind": "Simpan kemajuan migrasi yang terputus",
    "step1": "Catat hasil terverifikasi dan tugas tersisa",
    "step2": "Periksa efek yang belum pasti sebelum lanjut",
    "check1": "Record verified work and outstanding tasks",
    "check2": "Check for unconfirmed actions before resuming"
  },
  {
    "id": "ios-development",
    "en": "Restore a SwiftUI draft after interruption",
    "ind": "Pulihkan draf SwiftUI setelah interupsi",
    "step1": "Petakan pemilik state dan siklus scene",
    "step2": "Uji pemulihan serta hasil async terlambat",
    "check1": "Identify who owns state across the scene lifecycle",
    "check2": "Test recovery and delayed responses"
  },
  {
    "id": "desktop-development",
    "en": "Resolve conflicting saves in two windows",
    "ind": "Tangani konflik simpan dua jendela",
    "step1": "Petakan proses dan akses berkas",
    "step2": "Uji konflik dan pemulihan draf",
    "check1": "Map processes and file access",
    "check2": "Test conflict handling and draft recovery"
  },
  {
    "id": "accessibility-engineering",
    "en": "Audit keyboard focus in checkout",
    "ind": "Audit fokus keyboard saat checkout",
    "step1": "Pilih alur dan kriteria aksesibilitas",
    "step2": "Uji fokus, pembaca layar dan perbaikan",
    "check1": "Choose a workflow and accessibility criteria",
    "check2": "Test focus, screen readers and corrections"
  },
  {
    "id": "document-intelligence",
    "en": "Extract invoice tables with page evidence",
    "ind": "Ekstrak tabel faktur beserta bukti halaman",
    "step1": "Tentukan skema dan kualitas scan",
    "step2": "Cocokkan total dan tandai sel meragukan",
    "check1": "Define fields and assess scan quality",
    "check2": "Reconcile totals and flag uncertain cells"
  },
  {
    "id": "business-intelligence",
    "en": "Reconcile a weekly retention dashboard",
    "ind": "Cocokkan dashboard retensi mingguan",
    "step1": "Tetapkan definisi KPI dan denominator",
    "step2": "Cocokkan agregat dengan sumber data",
    "check1": "Define each KPI and its denominator",
    "check2": "Reconcile totals against source data"
  },
  {
    "id": "localization-engineering",
    "en": "Check Arabic plurals and layout",
    "ind": "Periksa plural dan arah teks bahasa Arab",
    "step1": "Petakan katalog pesan dan placeholder",
    "step2": "Uji format lokal dan teks panjang",
    "check1": "Map messages and placeholders",
    "check2": "Test local formats and longer translations"
  }
] as const;

export const additionalSkillDetails: SkillDetail[] = entries.map(entry => {
  const guide = catalog.find(item => item.id === entry.id)!;
  const { id, en } = scenarios[entry.id];
  return {
    id: entry.id,
    name: guide.name,
    group: { id: "Panduan spesialis", en: "Specialist guides" },
    summary: guide.descriptions,
    intro: guide.descriptions,
    useCases: {
      id: [entry.ind + ".", id.task],
      en: [entry.en + ".", en.task],
    },
    covers: {
      id: [entry.step1 + ".", entry.step2 + "."],
      en: [entry.check1 + ".", entry.check2 + "."],
    },
    steps: {
      id: ["Jelaskan tujuan tugas dan berikan bahan yang boleh digunakan.", entry.step1 + ".", entry.step2 + "."],
      en: ["Describe the goal and provide authorized inputs.", entry.check1 + ".", entry.check2 + "."],
    },
    prompt: {
      id: entry.ind + ". " + entry.step1 + ", lalu " + entry.step2.toLowerCase() + ". Sertakan bukti dan batas hasil.",
      en: entry.en + ". " + entry.check1 + ". " + entry.check2 + ". Cite the evidence and flag remaining uncertainties.",
    },
    faq: {
      id: [{ q: "Apa yang perlu disiapkan?", a: id.inputs + "." }],
      en: [{ q: "What should I provide?", a: en.inputs + "." }],
    },
  };
});

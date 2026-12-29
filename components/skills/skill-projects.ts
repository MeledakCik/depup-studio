import type { SkillId } from "./catalog";

type Step = readonly [skill: SkillId, id: string, en: string];
type Project = {
  id: string;
  en: string;
  steps: readonly [Step, Step, Step];
};

// Each handoff describes a specific input for the following step.
export const projects: readonly Project[] = [
  {
    id: "Menulis tesis dari data survei", en: "Write a thesis from survey data",
    steps: [
      ["deep-research-council", "Petakan klaim dan sumber independen untuk pertanyaan riset.", "Map claims and independent sources to the research question."],
      ["research-data-analysis", "Uji klaim dengan data survei dan catat batas sampel.", "Test the claims against the survey and document sampling limits."],
      ["academic-writing", "Tulis bagian hasil dan diskusi dengan batasan serta sitasi.", "Write the results and discussion with limitations and citations."],
    ],
  },
  {
    id: "Merancang halaman pemesanan", en: "Design a checkout page",
    steps: [
      ["product-discovery-and-specs", "Tentukan apa yang harus bisa dilakukan pembeli sebelum membayar.", "Define what buyers must be able to do before checkout."],
      ["web-ui-design", "Rancang alur sesuai kebutuhan pembeli di layar kecil dan besar.", "Design the buyer journey for small and large screens."],
      ["software-testing", "Uji alur tersebut saat koneksi lambat dan pembayaran diulang.", "Test that journey with slow connections and repeated payment attempts."],
    ],
  },
  {
    id: "Meninjau keamanan aplikasi sebelum rilis", en: "Review app security before release",
    steps: [
      ["application-security", "Tentukan data yang perlu dilindungi dan siapa yang boleh mengaksesnya.", "Identify protected data and who may access it."],
      ["software-testing", "Periksa izin yang disepakati dengan akun dan data uji.", "Check the agreed permissions with test accounts and sample data."],
      ["release-engineering", "Gunakan hasil uji untuk menentukan kesiapan rilis dan rencana pemulihan.", "Use the results to assess release readiness and plan rollback."],
    ],
  },
  {
    id: "Menjalankan tugas lintas perangkat", en: "Run a task across devices",
    steps: [
      ["mcp-workspace", "Periksa izin dan simpan draf uji di perangkat yang dipilih.", "Check permissions and save a trial draft on the chosen device."],
      ["codebase-memory", "Catat lokasi draf, bukti penyimpanan, dan langkah tersisa tanpa data pribadi.", "Record the draft location, save confirmation and next step without personal data."],
      ["usage-limit-recovery", "Gunakan catatan itu untuk memeriksa status draf setelah sesi terputus.", "Use those notes to check the draft after a session interruption."],
    ],
  },
  {
    id: "Membuat dasbor dari laporan PDF", en: "Build a dashboard from PDF reports",
    steps: [
      ["document-intelligence", "Ambil tabel PDF dan tandai angka yang perlu dicek ke sumber.", "Extract PDF tables and flag figures that need a source check."],
      ["database-and-storage", "Simpan angka yang terkonfirmasi beserta asal dokumennya.", "Store confirmed figures with their document references."],
      ["business-intelligence", "Hitung indikator dari data tersebut dan cocokkan total dengan laporan.", "Calculate metrics from those records and reconcile totals with the reports."],
    ],
  },
  {
    id: "Membuat asisten AI dengan alat MCP", en: "Build an AI assistant with MCP tools",
    steps: [
      ["ai-llm-engineering", "Tentukan tugas asisten dan tindakan yang memerlukan persetujuan.", "Define assistant tasks and actions that require approval."],
      ["mcp-server-development", "Sediakan alat yang dibutuhkan dengan batas izin tersebut.", "Provide the required tools within those permission limits."],
      ["agent-evaluation-observability", "Periksa catatan tindakan untuk melihat apakah asisten mematuhi izin.", "Review action logs for compliance with those permissions."],
    ],
  },
  {
    id: "Menerbitkan video pengumuman", en: "Publish an announcement video",
    steps: [
      ["deep-research-council", "Periksa klaim utama dan kumpulkan tautan sumber.", "Verify key claims and collect source links."],
      ["natural-writing", "Ubah fakta yang terverifikasi menjadi naskah singkat.", "Turn the verified facts into a short script."],
      ["ai-video-production", "Buat daftar adegan dari naskah dan periksa hak penggunaan materi.", "Plan shots from the script and check rights for each asset."],
    ],
  },
  {
    id: "Membangun layanan pesanan", en: "Build an order service",
    steps: [
      ["project-scaffolding", "Siapkan proyek yang bisa dijalankan dan satu contoh pesanan.", "Set up a runnable project with one sample order."],
      ["api-backend-architecture", "Rancang permintaan dan respons agar pesanan yang diulang tidak tercatat dua kali.", "Specify requests and responses that prevent duplicate orders on retry."],
      ["technical-docs-and-adr", "Catat keputusan API, alasannya, dan contoh pemanggilan.", "Document the API decision, rationale and example calls."],
    ],
  },
  {
    id: "Memperbaiki aksesibilitas menu", en: "Make a menu accessible",
    steps: [
      ["ui-component-motion", "Atur perilaku buka, tutup, dan fokus menu.", "Define opening, closing and focus behavior."],
      ["accessibility-engineering", "Coba menu dengan keyboard dan pembaca layar, lalu catat kendalanya.", "Try the menu with a keyboard and screen reader and log barriers."],
      ["software-testing", "Jadikan kendala itu skenario uji untuk perubahan berikutnya.", "Turn those barriers into regression tests."],
    ],
  },
  {
    id: "Memindahkan aplikasi ke desktop", en: "Move an app to desktop",
    steps: [
      ["platform-migration", "Pilih satu alur penting dan tetapkan data yang harus tetap utuh.", "Choose one critical flow and identify the data it must preserve."],
      ["desktop-development", "Implementasikan alur itu untuk beberapa jendela dan berkas lokal.", "Implement that flow for multiple windows and local files."],
      ["software-testing", "Pastikan draf tetap utuh setelah jendela ditutup dan dibuka lagi.", "Verify drafts survive closing and reopening windows."],
    ],
  },
  {
    id: "Melokalkan aplikasi Android dan iOS", en: "Localize Android and iOS apps",
    steps: [
      ["localization-engineering", "Siapkan terjemahan dan contoh format angka per bahasa.", "Prepare translations and sample number formats for each language."],
      ["android-compose", "Terapkan contoh tersebut di Android dan uji teks panjang.", "Apply the samples on Android and test long text."],
      ["ios-development", "Cocokkan hasil di iOS dengan contoh dan perilaku Android.", "Check iOS against the same examples and Android behavior."],
    ],
  },
  {
    id: "Mengatasi aplikasi yang melambat", en: "Fix an app slowdown",
    steps: [
      ["debugging-and-observability", "Temukan langkah yang menambah waktu tunggu dari catatan permintaan.", "Use request traces to isolate the slow step."],
      ["performance-and-cost-engineering", "Ukur pengaruh perbaikan pada waktu respons dan biaya per transaksi.", "Measure how the fix affects latency and cost per transaction."],
      ["infrastructure-iac", "Susun rencana perubahan kapasitas dan pemulihan berdasarkan pengukuran.", "Plan capacity changes and rollback based on those measurements."],
    ],
  },
  {
    id: "Menangani insiden layanan", en: "Respond to a service incident",
    steps: [
      ["incident-response-and-forensics", "Amankan catatan insiden dan susun urutan kejadian.", "Preserve incident records and assemble a timeline."],
      ["infrastructure-iac", "Siapkan rencana pemulihan terisolasi sesuai garis waktu insiden.", "Plan isolated recovery using the incident timeline."],
      ["technical-docs-and-adr", "Catat langkah pemulihan dan pemeriksaan sebelum layanan dibuka kembali.", "Document recovery steps and checks before restoring service."],
    ],
  },
  {
    id: "Menyiapkan skill untuk Hermes", en: "Prepare a skill for Hermes",
    steps: [
      ["skill-development-and-evaluation", "Buat skill dan contoh kapan skill harus digunakan atau dilewati.", "Create a skill with examples of when it should run or stay idle."],
      ["skill-security-audit", "Tinjau izin dan skrip dalam paket sebelum pemasangan.", "Review permissions and scripts in the package before installation."],
      ["hermes-agent", "Setelah disetujui, uji skill di profil terpisah dengan contoh tadi.", "After approval, try the examples in a separate Hermes profile."],
    ],
  },
  {
    id: "Mengurangi biaya penggunaan AI", en: "Reduce AI usage costs",
    steps: [
      ["agent-evaluation-observability", "Catat kualitas, waktu, dan token untuk kumpulan tugas tetap.", "Record quality, duration and tokens on a fixed set of tasks."],
      ["token-efficiency", "Ringkas konteks berulang dan jalankan kembali tugas yang sama.", "Trim redundant context and repeat the same tasks."],
      ["performance-and-cost-engineering", "Bandingkan biaya per tugas yang berhasil dan perubahan kualitas.", "Compare cost per successful task and changes in quality."],
    ],
  },
];

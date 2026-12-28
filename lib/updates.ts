import { localePath, type Lang } from "@/lib/i18n";
import { OFFICE_PLAY_URL, STUDIO } from "@/lib/products";

export interface UpdateLink {
  label: Record<Lang, string>;
  /** Internal path (localized automatically) or absolute external URL. */
  href: string;
}

export interface UpdateEntry {
  slug: string;
  date: string;
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
  body: Record<Lang, string[]>;
  tags: Record<Lang, string[]>;
  links: UpdateLink[];
}

/**
 * Public release notes and site updates, newest first.
 * Only facts verifiable in this repository's pages and privacy policies belong here.
 */
export const UPDATES: UpdateEntry[] = [
  {
    slug: "ai-skills-semantic-grading-v18-4",
    date: "2026-12-28",
    title: { id: "AI Skills v18.4 dan penilaian semantik", en: "AI Skills v18.4 and semantic grading" },
    summary: { id: "Lihat penilaian ulang 74 jawaban dan coba simulasi bukti tindakan.", en: "Explore 74 rescored answers and try the tool evidence simulation." },
    body: {
      id: [
        "Rubrik baru menilai tindakan dan cara memverifikasi hasil pada 37 skenario v18.3. Sebanyak 16 jawaban lulus penuh di masing-masing kondisi.",
        "Model yang sama membuat dan menilai jawaban. Latihan kalibrasi menggunakan acuan sintetis. Penilaian manusia independen masih diperlukan.",
      ],
      en: [
        "New criteria cover the action and verification method for 37 scenarios from v18.3. In each condition, 16 answers passed in full.",
        "The same model generated and graded the answers. Calibration exercises use synthetic references. Independent human review is still needed.",
      ],
    },
    tags: { id: ["AI Skills", "Evaluasi"], en: ["AI Skills", "Evaluation"] },
    links: [{ label: { id: "Lihat penilaian", en: "View grading" }, href: "/skills#semantic-grading" }],
  },
  {
    slug: "ai-skills-catalog-audit-v18-3",
    date: "2026-12-28",
    title: { id: "AI Skills v18.3 dan audit katalog", en: "AI Skills v18.3 catalog audit" },
    summary: { id: "Uji keputusan seluruh skill, regresi routing dan lab CLI–MCP.", en: "All-skill decisions, routing regression and a CLI–MCP lab." },
    body: {
      id: ["37 keputusan dan 121 kasus routing diperiksa. Kasus sintetis memiliki batas generalisasi.", "Referensi CLI-Anything digunakan untuk panduan integrasi CLI dan MCP. Lab lokal memeriksa izin dan tanda terima."],
      en: ["The audit checked 37 decisions and 121 routing cases. Synthetic cases have limited generalizability.", "CLI-Anything informs CLI and MCP integration guidance. A local lab checks approval and receipts."],
    },
    tags: { id: ["AI Skills", "Training"], en: ["AI Skills", "Training"] },
    links: [{ label: { id: "Dokumentasi AI Skills", en: "AI Skills documentation" }, href: "/skills" }],
  },
  {
    slug: "ai-skills-tool-evaluation-v18-2",
    date: "2026-12-28",
    title: { id: "AI Skills v18.2 dan evaluasi tindakan alat", en: "AI Skills v18.2 and tool action evaluation" },
    summary: { id: "Dashboard membandingkan penggunaan token, hasil tugas dan panduan selektif.", en: "The dashboard compares tokens, task outcomes and selective guidance." },
    body: {
      id: ["Pilot menguji 36 tugas lokal dengan tindakan alat pada tiga kondisi. Kasus dan batas evaluasi tersedia di lab.", "Matriks MCP HTTP menguji empat pasangan SDK dengan token sintetis. Latihan browser dan Android mencakup pemulihan draf."],
      en: ["The pilot tests 36 local tool tasks across three conditions. The lab documents the cases and evaluation limits.", "The MCP HTTP matrix tests four SDK pairings with synthetic tokens. Browser and Android exercises cover draft recovery."],
    },
    tags: { id: ["AI Skills", "Training"], en: ["AI Skills", "Training"] },
    links: [{ label: { id: "Dokumentasi AI Skills", en: "AI Skills documentation" }, href: "/skills" }],
  },
  {
    slug: "ai-skills-evaluation-v18-1",
    date: "2026-12-28",
    title: { id: "AI Skills v18.1 dan lab evaluasi tugas", en: "AI Skills v18.1 and task evaluation labs" },
    summary: { id: "Panduan dan latihan untuk agen, komputer, ponsel, MCP, riset dan pengujian diperbarui.", en: "Updated guidance and labs cover agents, computer and phone use, MCP, research and testing." },
    body: {
      id: ["Enam tugas kode sintetis lulus pada kedua kondisi. Model mengembalikan kode yang dijalankan oleh lab.", "Empat pasangan SDK MCP lulus pemeriksaan stdio lokal. Hasil belum mencakup semua transport dan konfigurasi produksi."],
      en: ["Six synthetic coding tasks passed in both conditions. The lab executed code returned by the model.", "Four MCP SDK pairings passed local stdio checks. Results do not cover all transports or production configurations."],
    },
    tags: { id: ["AI Skills", "Training"], en: ["AI Skills", "Training"] },
    links: [{ label: { id: "Dokumentasi AI Skills", en: "AI Skills documentation" }, href: "/skills" }],
  },
  {
    slug: "ai-skills-catalog-v18",
    date: "2026-12-28",
    title: { id: "Katalog AI Skills v18 dengan 37 halaman detail", en: "AI Skills v18 catalog with 37 detail pages" },
    summary: { id: "Seluruh skill memiliki panduan dua bahasa dan unduhan, disertai jalur belajar dan hasil evaluasi.", en: "Every skill has bilingual guidance and downloads, alongside learning paths and evaluation results." },
    body: {
      id: ["Katalog menambahkan panduan iOS, desktop, aksesibilitas, ekstraksi dokumen, intelijen bisnis, dan lokalisasi.", "Benchmark keputusan mencatat 24/24 pada kedua kondisi. Routing mencatat 113/117 pada dua run terpisah dengan prompt yang sama. Hasil ini mencakup latihan sintetis."],
      en: ["The catalog adds guides for iOS, desktop, accessibility, document extraction, business intelligence and localization.", "The decision benchmark scored 24/24 in both conditions. Two separate routing runs scored 113/117 on the same prompts. These results cover synthetic exercises."],
    },
    tags: { id: ["AI Skills", "Training"], en: ["AI Skills", "Training"] },
    links: [{ label: { id: "Dokumentasi AI Skills", en: "AI Skills documentation" }, href: "/skills" }],
  },
  {
    slug: "ai-skills-selected-pages",
    date: "2026-12-26",
    title: {
      id: "Halaman detail untuk 8 skill AI pilihan",
      en: "Detail pages for 8 selected AI skills",
    },
    summary: {
      id: "Katalog 31 skill kini menautkan delapan skill prioritas ke halaman penjelasan masing-masing: kegunaan, cakupan, langkah, contoh prompt, FAQ, dan tautan sumber GitHub.",
      en: "The 31-skill catalog now links eight priority skills to dedicated pages with use cases, coverage, steps, an example prompt, FAQ, and GitHub source links.",
    },
    body: {
      id: [
        "Dokumentasi AI Skills menjelaskan katalog 31 skill untuk riset, desain, rekayasa perangkat lunak, keamanan, dan alat agen. Pemasangan dijelaskan untuk OpenCode, Codex, Claude Code, dan adaptor instruksi ChatGPT.",
        "Delapan skill yang mendapat halaman sendiri: Deep Research Council, Research Data Analysis, MCP Server Development, Application Security, Android Compose, AI and LLM Engineering, Skill Development and Evaluation, serta Agent Evaluation and Observability. Skill lain tetap menaut ke folder sumbernya di GitHub.",
      ],
      en: [
        "The AI Skills documentation covers a catalog of 31 skills for research, design, software engineering, security, and agent tools. Installation is explained for OpenCode, Codex, Claude Code, and the ChatGPT instruction adapter.",
        "Eight skills now have dedicated pages: Deep Research Council, Research Data Analysis, MCP Server Development, Application Security, Android Compose, AI and LLM Engineering, Skill Development and Evaluation, and Agent Evaluation and Observability. Other skills continue to link to their source folders on GitHub.",
      ],
    },
    tags: {
      id: ["AI Skills", "Dokumentasi"],
      en: ["AI Skills", "Documentation"],
    },
    links: [
      { label: { id: "Dokumentasi AI Skills", en: "AI Skills documentation" }, href: "/skills" },
      {
        label: { id: "Repositori skill-ai-deepresearch", en: "skill-ai-deepresearch repository" },
        href: "https://github.com/MeledakCik/skill-ai-deepresearch",
      },
    ],
  },
  {
    slug: "guides-hub",
    date: "2026-12-26",
    title: {
      id: "Hub panduan dan tiga panduan praktis",
      en: "Guides hub and three practical guides",
    },
    summary: {
      id: "Panduan langkah demi langkah berbahasa Indonesia dan Inggris untuk memindai dokumen jadi PDF offline, deploy dari GitHub, dan memeriksa security header website sendiri.",
      en: "Step-by-step guides in Indonesian and English for scanning documents to PDF offline, deploying from GitHub, and checking your own website security headers.",
    },
    body: {
      id: [
        "Hub panduan menautkan tiga artikel: cara scan dokumen jadi PDF offline di Android dengan Depup Office, cara deploy GitHub ke Vercel, Cloudflare Pages, atau Railway dengan Depup Cloud, dan cara cek security header website untuk domain milik sendiri dengan Sentinel ID.",
        "Setiap panduan memuat langkah, tips, batasan produk, dan pertanyaan umum dalam dua bahasa.",
      ],
      en: [
        "The guides hub links three articles: how to scan documents to PDF offline on Android with Depup Office, how to deploy GitHub to Vercel, Cloudflare Pages, or Railway with Depup Cloud, and how to check website security headers for your own domain with Sentinel ID.",
        "Each guide includes steps, tips, product limits, and frequently asked questions in both languages.",
      ],
    },
    tags: {
      id: ["Panduan", "Situs"],
      en: ["Guides", "Site"],
    },
    links: [
      { label: { id: "Hub panduan", en: "Guides hub" }, href: "/guides" },
    ],
  },
  {
    slug: "cik-hermes-privacy-beta",
    date: "2026-12-25",
    title: {
      id: "Kebijakan privasi Cik Hermes untuk beta 0.49.0",
      en: "Cik Hermes privacy policy for beta 0.49.0",
    },
    summary: {
      id: "Versi publik Cik Hermes saat ini 0.49.0 untuk Windows dalam tahap beta dan belum dapat diunduh publik. Kebijakan privasi memisahkan data yang tetap di laptop, tersimpan ke akun, dan hanya dipakai dengan izin.",
      en: "The current public Cik Hermes release is 0.49.0 for Windows in beta and is not publicly downloadable yet. The privacy policy separates data that stays on the laptop, data stored to an account, and data used only with permission.",
    },
    body: {
      id: [
        "Cik Hermes Agent adalah asisten AI berbahasa Indonesia untuk laptop Windows. Selama beta belum ada tautan unduhan publik.",
        "Kebijakan privasi menyatakan API key, sandi, token, kode verifikasi, dan cookie tidak disimpan di server; isi file, kode sumber, nama file, dan lokasi folder tidak disimpan di server; tangkapan layar dan isi halaman dari Browser kerja atau Chrome juga tidak disimpan di server.",
        "Fitur Belajar sendiri, Belajar bersama, serta sambungan Telegram dan Discord dijelaskan sebagai fitur yang belum ada di versi 0.49.0 dan berlaku mulai versi berikutnya.",
      ],
      en: [
        "Cik Hermes Agent is an Indonesian-language AI assistant for Windows laptops. There is no public download link while it is in beta.",
        "The privacy policy states that API keys, passwords, tokens, verification codes, and cookies are not stored on the server; file contents, source code, file names, and folder locations are not stored on the server; and screenshots and page contents from the work browser or Chrome are not stored on the server either.",
        "Self-learning, shared learning, and Telegram and Discord connections are described as features not present in version 0.49.0 and taking effect starting with the next version.",
      ],
    },
    tags: {
      id: ["Cik Hermes", "Privasi", "Beta"],
      en: ["Cik Hermes", "Privacy", "Beta"],
    },
    links: [
      { label: { id: "Halaman Cik Hermes", en: "Cik Hermes page" }, href: "/cikharmes" },
      { label: { id: "Kebijakan privasi Cik Hermes", en: "Cik Hermes privacy policy" }, href: "/cikharmes/privacy-policy" },
    ],
  },
  {
    slug: "depup-office-privacy-android",
    date: "2026-12-24",
    title: {
      id: "Kebijakan privasi Depup Office untuk Android",
      en: "Depup Office privacy policy for Android",
    },
    summary: {
      id: "Kebijakan privasi Depup Office menegaskan pemrosesan di perangkat, tanpa akun, iklan, atau analitik. Internet hanya dipakai untuk keadaan tertentu, seperti membuka tautan yang Anda setujui dan pemeriksaan pembaruan.",
      en: "The Depup Office privacy policy confirms on-device processing with no account, ads, or analytics. Internet access is limited to specific cases, such as opening a link you approve and checking for updates.",
    },
    body: {
      id: [
        "Depup Office adalah aplikasi produktivitas offline untuk Android: memindai dokumen, mengedit PDF, serta membuat dokumen, spreadsheet, dan presentasi. Versi publik yang dirujuk di situs ini adalah 4.4.2.",
        "Dokumen, PDF, hasil scan, dan berkas olahan disimpan di perangkat. Kebijakan privasi menyatakan Depup Office tidak mengumpulkan data pribadi, tidak meminta akun, tidak menampilkan iklan, dan tidak memakai analitik atau pelacak.",
        "Berkas di Brankas dienkripsi AES-256-GCM dengan kunci di Android Keystore dan dikunci PIN.",
      ],
      en: [
        "Depup Office is an offline productivity app for Android: scan documents, edit PDFs, and create documents, spreadsheets, and presentations. The public version referenced on this site is 4.4.2.",
        "Documents, PDFs, scans, and processed files stay on the device. The privacy policy states that Depup Office does not collect personal data, does not require an account, shows no ads, and uses no analytics or trackers.",
        "Files in the vault are encrypted with AES-256-GCM using a key held in Android Keystore and locked with a PIN.",
      ],
    },
    tags: {
      id: ["Depup Office", "Android", "Privasi"],
      en: ["Depup Office", "Android", "Privacy"],
    },
    links: [
      { label: { id: "Halaman Depup Office", en: "Depup Office page" }, href: "/office" },
      { label: { id: "Kebijakan privasi Depup Office", en: "Depup Office privacy policy" }, href: "/office/privacy-policy" },
      { label: { id: "Google Play", en: "Google Play" }, href: OFFICE_PLAY_URL },
    ],
  },
  {
    slug: "sentinel-id-privacy-policy",
    date: "2026-11-25",
    title: {
      id: "Kebijakan privasi Sentinel ID",
      en: "Sentinel ID privacy policy",
    },
    summary: {
      id: "Kebijakan privasi Sentinel ID menjelaskan data yang diproses saat audit domain milik sendiri: hasil scan sementara, catatan aktivitas untuk mencegah penyalahgunaan, dan batas pemakaian.",
      en: "The Sentinel ID privacy policy explains data processed when auditing domains you own: temporary scan results, activity logs to prevent abuse, and usage limits.",
    },
    body: {
      id: [
        "Sentinel ID adalah alat audit keamanan website pasif untuk domain milik sendiri atau domain yang Anda punya izin tertulis untuk mengauditnya. Audit memakai permintaan GET/HEAD, maksimal 100 permintaan dan 50 halaman per scan, tanpa eksploit atau upaya melewati WAF.",
        "Kebijakan privasi menyatakan data tidak dijual, tidak ada iklan, dan data tidak dipakai untuk melatih model AI. Berkas ZIP untuk Source Code Audit diproses di memori server dan tidak disimpan.",
      ],
      en: [
        "Sentinel ID is a passive website security audit tool for domains you own or have written permission to audit. Audits use GET/HEAD requests, capped at 100 requests and 50 pages per scan, with no exploits or WAF bypass attempts.",
        "The privacy policy states that data is not sold, there are no ads, and data is not used to train AI models. ZIP files uploaded for Source Code Audit are processed in server memory and not stored.",
      ],
    },
    tags: {
      id: ["Sentinel ID", "Keamanan", "Privasi"],
      en: ["Sentinel ID", "Security", "Privacy"],
    },
    links: [
      { label: { id: "Halaman Sentinel ID", en: "Sentinel ID page" }, href: "/sentinel" },
      { label: { id: "Kebijakan privasi Sentinel ID", en: "Sentinel ID privacy policy" }, href: "/sentinel/privacy-policy" },
      { label: { id: "sentinel-id.net", en: "sentinel-id.net" }, href: "https://sentinel-id.net" },
    ],
  },
];

export const UPDATES_LAST_MODIFIED = UPDATES[0]?.date ?? "2026-12-26";

export function updateLinkHref(link: UpdateLink, lang: Lang) {
  return link.href.startsWith("http") ? link.href : localePath(link.href, lang);
}

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function updatesRssXml(lang: Lang) {
  const feedPath = localePath("/updates/rss.xml", lang);
  const pageUrl = `${STUDIO.url}${localePath("/updates", lang)}`;
  const feedUrl = `${STUDIO.url}${feedPath}`;
  const title = lang === "id" ? "Pembaruan Depup Studio" : "Depup Studio Updates";
  const description =
    lang === "id"
      ? "Catatan rilis dan pembaruan produk serta situs Depup Studio."
      : "Release notes and product and site updates from Depup Studio.";

  const items = UPDATES.map((update) => {
    const link = `${pageUrl}#${update.slug}`;
    const pubDate = new Date(`${update.date}T00:00:00Z`).toUTCString();
    return [
      "    <item>",
      `      <title>${escapeXml(update.title[lang])}</title>`,
      `      <link>${escapeXml(link)}</link>`,
      `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
      `      <pubDate>${pubDate}</pubDate>`,
      `      <description>${escapeXml(update.summary[lang])}</description>`,
      ...update.tags[lang].map((tag) => `      <category>${escapeXml(tag)}</category>`),
      "    </item>",
    ].join("\n");
  }).join("\n");

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${escapeXml(title)}</title>`,
    `    <link>${escapeXml(pageUrl)}</link>`,
    `    <description>${escapeXml(description)}</description>`,
    `    <language>${lang === "id" ? "id-ID" : "en"}</language>`,
    `    <lastBuildDate>${new Date(`${UPDATES_LAST_MODIFIED}T00:00:00Z`).toUTCString()}</lastBuildDate>`,
    `    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />`,
    items,
    "  </channel>",
    "</rss>",
  ].join("\n");
}

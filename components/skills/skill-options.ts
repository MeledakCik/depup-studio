import type { Lang } from "@/lib/i18n";
import { catalog, groups, type SkillId } from "./catalog";

const tasks = {
  "deep-research-council": { id: "Memeriksa klaim", en: "Check a claim" },
  "academic-writing": { id: "Menyusun skripsi atau tesis", en: "Write a thesis or dissertation" },
  "web-ui-design": { id: "Mendesain halaman web", en: "Design a website" },
  "debugging-and-observability": { id: "Mencari penyebab galat", en: "Diagnose an app error" },
  "software-testing": { id: "Menguji fitur aplikasi", en: "Test an app feature" },
  "mcp-workspace": { id: "Memakai komputer atau ponsel", en: "Use a computer or phone" },
  "token-efficiency": { id: "Menghemat token AI", en: "Reduce AI token usage" },
  "application-security": { id: "Meninjau keamanan aplikasi", en: "Review app security" },
  "document-intelligence": { id: "Membaca tabel PDF", en: "Read PDF tables" },
  "research-data-analysis": { id: "Menganalisis data penelitian", en: "Analyze research data" },
  "ai-llm-engineering": { id: "Membangun asisten AI", en: "Build an AI assistant" },
  "natural-writing": { id: "Menyunting tulisan", en: "Edit a draft" },
  "product-discovery-and-specs": { id: "Menyusun spesifikasi produk", en: "Write a product specification" },
  "ui-component-motion": { id: "Membuat animasi antarmuka", en: "Animate a UI component" },
  "ai-video-production": { id: "Merancang video AI", en: "Plan an AI video" },
  "android-compose": { id: "Membuat aplikasi Android", en: "Build an Android app" },
  "project-scaffolding": { id: "Memulai proyek perangkat lunak", en: "Set up a software project" },
  "platform-migration": { id: "Memindahkan aplikasi ke platform lain", en: "Move an app to another platform" },
  "database-and-storage": { id: "Merancang basis data", en: "Design a database" },
  "api-backend-architecture": { id: "Merancang API dan layanan backend", en: "Design an API and backend" },
  "mcp-server-development": { id: "Membuat server MCP", en: "Build an MCP server" },
  "technical-docs-and-adr": { id: "Menulis dokumentasi teknis", en: "Write technical documentation" },
  "infrastructure-iac": { id: "Merencanakan infrastruktur cloud", en: "Plan cloud infrastructure" },
  "release-engineering": { id: "Menyiapkan rilis aplikasi", en: "Prepare an app release" },
  "performance-and-cost-engineering": { id: "Mempercepat aplikasi dan menekan biaya", en: "Improve performance and reduce costs" },
  "incident-response-and-forensics": { id: "Menangani insiden keamanan", en: "Respond to a security incident" },
  "skill-security-audit": { id: "Memeriksa keamanan skill AI", en: "Review an AI skill for safety" },
  "codebase-memory": { id: "Menyimpan konteks proyek", en: "Save project context" },
  "hermes-agent": { id: "Mengatur Hermes Agent", en: "Configure Hermes Agent" },
  "skill-development-and-evaluation": { id: "Membuat dan menguji skill AI", en: "Create and test an AI skill" },
  "agent-evaluation-observability": { id: "Membandingkan kinerja agen AI", en: "Compare AI agent performance" },
  "ios-development": { id: "Membuat aplikasi iOS", en: "Build an iOS app" },
  "desktop-development": { id: "Membuat aplikasi desktop", en: "Build a desktop app" },
  "accessibility-engineering": { id: "Menguji aksesibilitas", en: "Test accessibility" },
  "business-intelligence": { id: "Menentukan metrik bisnis", en: "Define business metrics" },
  "localization-engineering": { id: "Menerjemahkan antarmuka aplikasi", en: "Localize an app" },
  "usage-limit-recovery": { id: "Melanjutkan pekerjaan setelah kuota habis", en: "Resume after a usage limit" },
} satisfies Record<SkillId, Record<Lang, string>>;

const searchTerms: Record<string, string> = {
  "academic-writing": "buat menulis tulisan karya ilmiah jurnal proposal makalah skripsi tesis paper",
  "deep-research-council": "sumber riset mendalam cek fakta studi literatur laporan fact checking references",
  "web-ui-design": "desain website situs tampilan halaman landing page antarmuka ui ux layout responsif",
  "natural-writing": "menulis buat artikel revisi bahasa edit tulisan",
  "document-intelligence": "ocr pdf tabel dokumen scan faktur",
  "ai-video-production": "buat video animasi adegan visual storyboard",
  "android-compose": "aplikasi mobile ponsel hp android jetpack",
  "ios-development": "aplikasi mobile ponsel iphone swift",
  "debugging-and-observability": "debug error kode bug masalah aplikasi",
  "mcp-workspace": "computer use phone use desktop control mobile control otomasi workflow automation hp file berkas",
  "ai-llm-engineering": "brain ai agent planning reasoning knowledge graph perencanaan agen",
  "codebase-memory": "knowledge graph memory memori proyek",
  "mcp-server-development": "mcp model context protocol sdk oauth authorization",
  "application-security": "security keamanan threat modeling",
  "skill-security-audit": "security keamanan skill audit",
  "software-testing": "software testing pengujian uji tes aplikasi unit integration browser mobile quality assurance qa regression",
  "api-backend-architecture": "rest graphql http endpoint integrasi api",
  "ui-component-motion": "interaction animation motion ui microinteraction transition transisi efek animasi",
  "accessibility-engineering": "a11y wcag screen reader keyboard aksesibilitas kontras",
  "performance-and-cost-engineering": "lambat cepat optimasi kecepatan biaya performance slow speed budget",
  "infrastructure-iac": "devops ci cd deployment deploy terraform infrastructure cloud",
  "release-engineering": "ci cd deploy rollback rilis versi",
  "localization-engineering": "i18n l10n translation terjemahan bahasa",
  "usage-limit-recovery": "quota kuota limit lanjutkan sesi recovery resume",
  "database-and-storage": "database sql postgresql mysql sqlite storage backup query restore data warehouse gudang data etl backfill",
  "business-intelligence": "data warehouse kpi analytics dashboard",
  "research-data-analysis": "simulation simulasi optimization optimasi statistics",
  "agent-evaluation-observability": "benchmark paired evaluation latency cost evaluasi agen",
};

// Index the same task names and aliases for the picker and the catalog.
const index = catalog.map(({ id, name, group, descriptions }) => ({
  id, name,
  keywords: [
    name, id, ...Object.values(tasks[id]), ...Object.values(descriptions),
    ...Object.values(groups[group]), searchTerms[id],
  ].join(" ").toLowerCase(),
}));

const lookup = new Map(index.map(({ id, keywords }) => [id, keywords]));

export function matchesSkill(id: SkillId, terms: string[]) {
  return matchesTerms(lookup.get(id)!, terms);
}

export function matchesTerms(text: string, terms: string[]) {
  if (!terms.length) return true;
  const words = text.split(/[^\p{L}\p{N}]+/u);
  return terms.every(term => {
    // Match short acronyms as words so “UI” never matches “build”.
    if (term.length === 2) return words.includes(term);
    if (terms.length === 1 || /[^\p{L}\p{N}]/u.test(term)) return text.includes(term);
    return words.some(word => word.startsWith(term));
  });
}

export function skillOptions(lang: Lang, byTask = false) {
  return index.map(({ id, name, keywords }) => ({
    value: id,
    label: byTask ? tasks[id][lang] : name,
    detail: byTask ? name : tasks[id][lang],
    icon: id,
    keywords,
  }));
}

"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp, Search, SearchX, SlidersHorizontal, X } from "lucide-react";
import { localePath, type Lang } from "@/lib/i18n";
import { TOOL_EXAMPLES, ACTION_EXAMPLES } from "@/lib/skill-workflow-filters";
import { catalog, groups, type Group } from "./catalog";
import { SkillIcon } from "./SkillIcon";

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
  "software-testing": "software testing pengujian tes aplikasi unit integration browser mobile quality assurance",
  "database-and-storage": "data warehouse warehouse gudang data etl backfill",
  "business-intelligence": "data warehouse kpi analytics dashboard",
  "research-data-analysis": "simulation simulasi optimization optimasi statistics",
  "agent-evaluation-observability": "benchmark paired evaluation latency cost evaluasi agen",
};

const focusGroups = [
  { id: "review", label: { id: "Audit dan review", en: "Audit and review" }, skills: ["application-security", "skill-security-audit", "accessibility-engineering", "agent-evaluation-observability", "software-testing", "technical-docs-and-adr"] },
  { id: "operate", label: { id: "Operasi komputer dan ponsel", en: "Computer and phone operations" }, skills: ["mcp-workspace", "codebase-memory", "hermes-agent", "software-testing"] },
  { id: "agents", label: { id: "Agen dan MCP", en: "Agents and MCP" }, skills: ["ai-llm-engineering", "mcp-server-development", "mcp-workspace", "agent-evaluation-observability", "token-efficiency", "application-security"] },
  { id: "research", label: { id: "Riset dan data", en: "Research and data" }, skills: ["deep-research-council", "research-data-analysis", "academic-writing", "database-and-storage", "business-intelligence", "document-intelligence"] },
  { id: "build", label: { id: "Bangun dan uji", en: "Build and test" }, skills: ["software-testing", "project-scaffolding", "android-compose", "ios-development", "desktop-development", "api-backend-architecture", "web-ui-design", "ui-component-motion"] },
];

const initialCount = 6;

export function SkillCatalog({ lang }: { lang: Lang }) {
  const id = lang === "id";
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Group | "all">("all");
  const [expanded, setExpanded] = useState(false);
  const [advanced, setAdvanced] = useState(false);
  const [filters, setFilters] = useState({ focus: "", tool: "", action: "" });
  const search = useRef<HTMLInputElement>(null);
  const panel = useRef<HTMLElement>(null);
  const fields = [
    { key: "focus", label: id ? "Alur kerja" : "Workflow", choices: focusGroups },
    { key: "tool", label: id ? "Alat" : "Tool", choices: TOOL_EXAMPLES },
    { key: "action", label: id ? "Tindakan" : "Action", choices: ACTION_EXAMPLES },
  ] as const;

  // Keep the search in this history entry only. Returning from a guide should
  // reveal the original card even if it was beyond the first six results.
  useEffect(() => {
    const saved = window.history.state?.skillCatalog;
    if (!saved) return;
    setQuery(saved.query);
    setCategory(saved.category);
    setFilters(saved.filters);
    setAdvanced(saved.advanced);
    setExpanded(saved.expanded);
    const frame = requestAnimationFrame(() => {
      const card = document.getElementById("entry-" + saved.selected);
      if (!card) return;
      const bounds = card.getBoundingClientRect();
      if (bounds.top < 76 || bounds.bottom > window.innerHeight) {
        card.scrollIntoView({ block: "center", behavior: "instant" });
      }
      card.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey || event.defaultPrevented) return;
      if (event.target instanceof HTMLElement && event.target.closest("input,select,textarea,[contenteditable]")) return;
      event.preventDefault();
      search.current?.focus({ preventScroll: true });
      panel.current?.scrollIntoView({ block: "start" });
    }
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, []);

  function reset() {
    setCategory("all");
    setFilters({ focus: "", tool: "", action: "" });
    setQuery("");
    setExpanded(false);
    search.current?.focus();
  }

  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const active = Object.values(filters).filter(Boolean).length;
  const browsing = category === "all" && !active && !terms.length;
  const results = catalog.filter(skill => {
    if (category !== "all" && skill.group !== category) return false;
    if (fields.some(({ key, choices }) => filters[key] && !choices.find(item => item.id === filters[key])?.skills.includes(skill.id))) return false;
    const searchable = [
      skill.name, skill.id, ...Object.values(skill.descriptions), ...Object.values(groups[skill.group]), searchTerms[skill.id],
    ].join(" ").toLowerCase();
    if (terms.length < 2) return searchable.includes(terms[0] ?? "");
    const words = searchable.split(/[\s/.,-]+/);
    return terms.every(term => words.some(word => word.startsWith(term)) || searchable.includes(term) && term.includes("-"));
  });
  const visible = browsing && !expanded ? results.slice(0, initialCount) : results;

  return (
    <section id="catalog" className="skill-catalog skill-width" ref={panel} aria-labelledby="catalog-title">
      <div className="catalog-head">
        <h2 id="catalog-title">{id ? "Katalog skill" : "Skill catalog"} <span aria-live="polite" aria-atomic="true">{results.length}<span className="sr-only">{id ? " skill ditemukan" : " skills found"}</span></span></h2>
        <div className="catalog-tools" role="search">
          <label className="catalog-search">
            <Search size={18} aria-hidden="true" />
            <input type="search" id="skill-catalog-search" ref={search} value={query}
              aria-keyshortcuts="/" aria-label={id ? "Cari nama skill, ID, atau tugas" : "Search skills, IDs or tasks"}
              placeholder={id ? "Cari skill atau tugas…" : "Search skills or tasks…"}
              onChange={event => setQuery(event.target.value)} />
            {!query && <kbd aria-hidden="true">/</kbd>}
          </label>
          <button type="button" className="catalog-filter" aria-controls="skill-filters" aria-expanded={advanced} onClick={() => setAdvanced(!advanced)}>
            <SlidersHorizontal size={17} aria-hidden="true" /> Filter {active > 0 && <b>{active}</b>}
          </button>
        </div>
      </div>
      <div className="catalog-groups" role="group" aria-label={id ? "Kategori skill" : "Skill categories"}>
        <button type="button" aria-pressed={category === "all"} onClick={() => setCategory("all")}>{id ? "Semua" : "All"}</button>
        {(Object.keys(groups) as Group[]).map(key => (
          <button key={key} type="button" aria-pressed={category === key} onClick={() => setCategory(key)}>{groups[key][lang]}</button>
        ))}
      </div>
      <div className="catalog-fields" id="skill-filters" hidden={!advanced}>
        {fields.map(({ key, label, choices }) => (
          <label key={key}>{label}
            <select id={"skill-catalog-" + key} value={filters[key]}
              onChange={event => setFilters({ ...filters, [key]: event.target.value })}>
              <option value="">{id ? "Semua" : "All"}</option>
              {choices.map(item => <option key={item.id} value={item.id}>{item.label[lang]}</option>)}
            </select>
          </label>
        ))}
      </div>
      {!browsing && <div className="catalog-reset">
        <span>{id ? `Menampilkan ${results.length} dari ${catalog.length} skill` : `Showing ${results.length} of ${catalog.length} skills`}</span>
        <button type="button" onClick={reset}><X size={15} aria-hidden="true" />{id ? "Atur ulang" : "Reset filters"}</button>
      </div>}
      {!results.length ? (
        <div className="catalog-empty" role="status"><SearchX size={28} aria-hidden="true" />
          <strong>{id ? "Belum ada skill yang cocok" : "No matching skills"}</strong>
          <p>{id ? "Coba kata yang lebih singkat atau hapus salah satu filter." : "Try fewer words or remove a filter."}</p>
        </div>
      ) : (
        <ul className="catalog-grid" id="catalog-list">
          {visible.map(skill => <li key={skill.id}>
            <Link className="catalog-item" id={"entry-" + skill.id}
              href={localePath(`/skills/${skill.id}`, lang)} prefetch={false}
              onNavigate={() => window.history.replaceState({
                ...window.history.state, skillCatalog: { query, category, filters, expanded, advanced, selected: skill.id },
              }, "")}>
              <span className="catalog-top">
                <SkillIcon id={skill.id} />
                <ArrowUpRight size={20} aria-hidden="true" />
              </span>
              <h3>{skill.name}</h3>
              <p>{skill.descriptions[lang]}</p>
            </Link>
          </li>)}
        </ul>
      )}
      {browsing && results.length > initialCount && <button type="button" className="skill-btn catalog-more"
        aria-expanded={expanded} aria-controls="catalog-list" onClick={() => {
          setExpanded(!expanded);
          requestAnimationFrame(() => {
            const next = expanded ? search.current : document.getElementById("entry-" + catalog[initialCount].id);
            next?.focus({ preventScroll: true });
            if (expanded) panel.current?.scrollIntoView();
            else next?.scrollIntoView({ block: "nearest" });
          });
        }}>
        {expanded
          ? <>{id ? "Tampilkan lebih sedikit" : "Show fewer skills"} <ChevronUp size={17} /></>
          : <>{id ? `Lihat semua ${catalog.length} skill` : `View all ${catalog.length} skills`} <ChevronDown size={17} /></>}
      </button>}
    </section>
  );
}

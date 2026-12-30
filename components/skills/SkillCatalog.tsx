"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp, Search, SearchX, SlidersHorizontal, X } from "lucide-react";
import { localePath, type Lang } from "@/lib/i18n";
import { TOOL_EXAMPLES, ACTION_EXAMPLES } from "@/lib/skill-workflow-filters";
import { catalog, groups, type Group, type SkillId } from "./catalog";
import { Bookmark, History, CirclePlay, LayoutGrid, List, GalleryHorizontalEnd } from "lucide-react";
import { BookmarkButton, useLibrary, clearRecent, MarkComplete, LearningProgress } from "./SkillLibrary";
import { VideoDialog, type Edition } from "./SkillVideo";
import { scenarios } from "@/lib/skill-scenarios";
import { GallerySample } from "./SkillPractice";
import practice from "./practice.json";
import { SkillCompare } from "./SkillCompare";
import { SkillIcon } from "./SkillIcon";
import { SkillSelect, useChoicePanel } from "./SkillSelect";
import { rankSkills, skillOptions } from "./skill-options";

const focusGroups = [
  { id: "review", label: { id: "Audit dan review", en: "Audit and review" }, skills: ["application-security", "skill-security-audit", "accessibility-engineering", "agent-evaluation-observability", "software-testing", "technical-docs-and-adr"] },
  { id: "operate", label: { id: "Operasi komputer dan ponsel", en: "Computer and phone operations" }, skills: ["mcp-workspace", "codebase-memory", "hermes-agent", "software-testing"] },
  { id: "agents", label: { id: "Agen dan MCP", en: "Agents and MCP" }, skills: ["ai-llm-engineering", "mcp-server-development", "mcp-workspace", "agent-evaluation-observability", "token-efficiency", "application-security"] },
  { id: "research", label: { id: "Riset dan data", en: "Research and data" }, skills: ["deep-research-council", "research-data-analysis", "academic-writing", "database-and-storage", "business-intelligence", "document-intelligence"] },
  { id: "build", label: { id: "Bangun dan uji", en: "Build and test" }, skills: ["software-testing", "project-scaffolding", "android-compose", "ios-development", "desktop-development", "api-backend-architecture", "web-ui-design", "ui-component-motion"] },
];

const initialCount = 6;

export function SkillCatalog({ lang, onTry, selected }: { lang: Lang; selected:SkillId; onTry: (key: SkillId) => void }) {
  const id = lang === "id";
  const [watch, setWatch] = useState<SkillId | null>(null);
  const [display, setDisplay] = useState<"grid" | "list" | "gallery" | "films">("grid");
  const [edition,setEdition]=useState<Edition>("practice");
  const filmMode=display==="films";
  const editions = [
    {value:"practice",label:id?"Latihan":"Practice",detail:"0:48"},
    {value:"tutorial",label:"Tutorial",detail:"2:08"},
    {value:"preview",label:id?"Simulasi":"Simulation",detail:"0:18"},
    {value:"matching",label:id?"Uji model":"Model test",detail:"0:18"},
  ] as const;
  const version=editions.find(entry=>entry.value===edition)!;
  const tasks=skillOptions(lang,true);
  useEffect(() => {
    function follow() {
      if (location.hash === "#gallery") setDisplay("gallery");
      if (location.hash === "#films") setDisplay("films");
    }
    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, []);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Group | "all">("all");
  const [list, setList] = useState<"all" | "favorites" | "recent" | "completed" | "remaining">("all");
  const favorites = useLibrary("favorites");
  const completed = useLibrary("completed");
  const recent = useLibrary("recent");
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
    setDisplay(saved.display ?? "grid");
    setEdition(saved.edition ?? "practice");
    setList(saved.list ?? "all");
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
      if (document.querySelector("dialog[open]")) return;
      if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey || event.defaultPrevented) return;
      if (event.target instanceof HTMLElement && event.target.closest("input,textarea,.skill-choice,[contenteditable]")) return;
      event.preventDefault();
      search.current?.focus({ preventScroll: true });
      panel.current?.scrollIntoView({ block: "start" });
    }
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, []);

  function reset() {
    setSuggest(false);
    setHighlight(-1);
    setCategory("all");
    setList("all");
    setFilters({ focus: "", tool: "", action: "" });
    setQuery("");
    setExpanded(false);
    search.current?.focus();
  }

  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const active = Object.values(filters).filter(Boolean).length;
  const browsing = list === "all" && category === "all" && !active && !terms.length;
  const ranked = rankSkills(query);
  const candidates = catalog.filter(skill => {
    if (list === "completed" && !completed.includes(skill.id)) return false;
    if (list === "remaining" && completed.includes(skill.id)) return false;
    if (list === "favorites" && !favorites.includes(skill.id)) return false;
    if (list === "recent" && !recent.includes(skill.id)) return false;
    if (category !== "all" && skill.group !== category) return false;
    return ranked.includes(skill.id);
  });
  function passesFilters(skill: typeof catalog[number], ignore?: keyof typeof filters) {
    return fields.every(({ key, choices }) => key === ignore || !filters[key]
      || choices.find(item => item.id === filters[key])?.skills.includes(skill.id));
  }
  const results = candidates.filter(skill => passesFilters(skill));
  if (terms.length) results.sort((a,b)=>ranked.indexOf(a.id)-ranked.indexOf(b.id));
  else if (list === "recent") results.sort((a, b) => recent.indexOf(a.id) - recent.indexOf(b.id));
  const visible = browsing && !expanded ? results.slice(0, initialCount) : results;

  const [suggest, setSuggest] = useState(false);
  const [highlight, setHighlight] = useState(-1);
  const anchor = useRef<HTMLDivElement>(null);
  const suggestions = results.slice(0, 5);
  const show = suggest && terms.length > 0 && suggestions.length > 0;
  const highlighted = suggestions[highlight];
  const current = show && highlighted ? "suggest-" + highlighted.id : undefined;
  const popup = useChoicePanel(show, anchor, setSuggest, current);

  function pick(name: string) {
    setQuery(name);
    setSuggest(false);
    setHighlight(-1);
    search.current?.focus({ preventScroll: true });
  }

  return (
    <section id="catalog" data-mode={display} className="skill-catalog skill-width" ref={panel} aria-labelledby="catalog-title">
      <div id="films" />
      <div className="catalog-head" id="gallery">
        <h2 id="catalog-title">{filmMode ? (id?"Galeri video":"Video gallery") : id ? "Katalog skill" : "Skill catalog"} <span aria-live="polite" aria-atomic="true">{results.length}<span className="sr-only">{id ? " skill ditemukan" : " skills found"}</span></span></h2>
        <div className="catalog-tools" role="search">
          <div className="catalog-search" ref={anchor} onClick={event => { if (event.target === event.currentTarget) search.current?.focus(); }}>
            <Search size={18} aria-hidden="true" />
            <input type="search" role="combobox" id="skill-catalog-search" ref={search} autoComplete="off" value={query}
              aria-expanded={show} aria-controls={show ? "skill-suggestions" : undefined}
              aria-autocomplete="list" aria-activedescendant={current}
              aria-keyshortcuts="/" aria-label={id ? "Cari nama skill, ID, atau tugas" : "Search skills, IDs or tasks"}
              placeholder={id ? "Cari tugas…" : "Find a task…"} maxLength={512}
              onClick={() => setSuggest(true)}
              onChange={event => { setQuery(event.target.value); setSuggest(true); setHighlight(-1); }}
              onKeyDown={event => {
                if (event.nativeEvent.isComposing) return;
                if ((event.key === "ArrowDown" || event.key === "ArrowUp") && terms.length && suggestions.length) {
                  setSuggest(true);
                  const last = suggestions.length - 1;
                  setHighlight(event.key === "ArrowDown" ? (highlight + 1) % suggestions.length : highlight <= 0 ? last : highlight - 1);
                } else if (show && event.key === "Escape") {
                  setSuggest(false);
                  setHighlight(-1);
                } else if (show && event.key === "Enter" && highlighted) pick(highlighted.name);
                else return;
                event.preventDefault();
              }} />
            {!query && <kbd aria-hidden="true">/</kbd>}
            {show && <div className="choice-panel catalog-suggestions" ref={popup} popover="manual">
              <div role="listbox" id="skill-suggestions" className="choice-options" aria-label={id ? "Saran skill" : "Suggested skills"}>
                {suggestions.map(skill => <div role="option" id={"suggest-" + skill.id} key={skill.id}
                  aria-selected={highlighted === skill} data-active={highlighted === skill}
                  onMouseDown={event => event.preventDefault()} onClick={() => pick(skill.name)}>
                  <SkillIcon id={skill.id} /><span>{skill.name}<small>{tasks.find(t=>t.value===skill.id)?.label}</small></span>
                </div>)}
              </div>
            </div>}
          </div>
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
      <div className="catalog-view" role="group" aria-label={id ? "Tampilan katalog" : "Catalog view"}>
        {([["grid", LayoutGrid, id ? "Kartu" : "Grid"], ["list", List, id ? "Daftar" : "List"], ["films", CirclePlay, "Video"], ["gallery", GalleryHorizontalEnd, id ? "Galeri hasil" : "Gallery"]] as const).map(([mode,Icon,label]) =>
          <button key={mode} type="button" aria-pressed={display === mode} onClick={() => {
            setDisplay(mode);
            window.history.replaceState(window.history.state, "", mode==="gallery"?"#gallery":mode==="films"?"#films":"#catalog");
          }}><Icon size={16} aria-hidden />{label}</button>)}
      </div>
      <div className="catalog-library" data-filtered={list!=="all"}>
        <SkillCompare lang={lang} selected={selected} onTry={onTry} />
        <button type="button" aria-pressed={list === "favorites"} onClick={() => setList(list === "favorites" ? "all" : "favorites")}>
          <Bookmark size={16} /> {id ? "Favorit" : "Favorites"} ({favorites.length})
        </button>
        <button type="button" aria-pressed={list === "recent"} onClick={() => setList(list === "recent" ? "all" : "recent")}>
          <History size={16} /> {id ? "Terakhir dibuka" : "Recent"} ({recent.length})
        </button>
        <button type="button" aria-pressed={list === "completed"} onClick={() => setList(list === "completed" ? "all" : "completed")}>
          {id ? "Selesai" : "Completed"} ({completed.length})
        </button>
        <button type="button" aria-pressed={list === "remaining"} onClick={() => setList(list === "remaining" ? "all" : "remaining")}>
          {id ? "Belum selesai" : "Remaining"} ({catalog.length - completed.length})
        </button>
        {list === "recent" && recent.length > 0 && <button type="button" onClick={clearRecent}>{id ? "Hapus riwayat" : "Clear history"}</button>}
      </div>
      <LearningProgress lang={lang} completed={completed} />
      <div className="catalog-fields" id="skill-filters" hidden={!advanced}>
        {fields.map(({ key, label, choices }) => {
          const available = candidates.filter(skill => passesFilters(skill, key));
          return <SkillSelect lang={lang} key={key} id={"skill-catalog-" + key} label={label} value={filters[key]}
            search={id?"Cari pilihan…":"Search options…"}
            onChange={value => setFilters({ ...filters, [key]: value })}
            options={[
              { value: "", label: id ? "Semua" : "All", count: available.length },
              ...choices.map(item => {
                const count = available.filter(skill => item.skills.includes(skill.id)).length;
                return { value: item.id, label: item.label[lang], detail: catalog.filter(s=>item.skills.includes(s.id)).slice(0,2).map(s=>s.name).join(" · "), count, disabled: count === 0 && filters[key] !== item.id };
              }),
            ]} />;
        })}
      </div>
      {!browsing && <div className="catalog-reset">
        <span>{id ? `Menampilkan ${results.length} dari ${catalog.length} skill` : `Showing ${results.length} of ${catalog.length} skills`}</span>
        {!advanced && fields.map(({ key, choices }) => {
          const filter = choices.find(item => item.id === filters[key]);
          if (!filter) return null;
          return <button key={key} className="filter-tag" type="button"
            aria-label={(id ? "Hapus filter " : "Remove filter ") + filter.label[lang]}
            onClick={() => setFilters({ ...filters, [key]: "" })}>
            {filter.label[lang]} <X size={14} aria-hidden="true" />
          </button>;
        })}
        <button type="button" onClick={reset}><X size={15} aria-hidden="true" />{id ? "Atur ulang" : "Reset filters"}</button>
      </div>}
      {filmMode && <div className="film-filter">
        <div className="film-group">
          <SkillSelect<Group | "all"> id="film-category" label={id?"Kategori":"Category"} lang={lang} value={category} onChange={setCategory}
            options={[{value:"all",label:id?"Semua":"All"},...(Object.keys(groups) as Group[]).map(value=>({value,label:groups[value][lang]}))]}/>
        </div>
        <SkillSelect<Edition> id="film-kind" label={id?"Jenis video":"Video type"} lang={lang} options={[...editions]} value={edition} onChange={setEdition}/>
        <p>{id?"Pilih video untuk memutar dan membuka transkrip.":"Select a video for playback and an interactive transcript."}</p>
      </div>}
      {terms.length>0 && results.length>1 && <div className="intent-choices">
        <strong>{id?"Hasil mana yang Anda cari?":"What do you want to do?"}</strong>
        {results.slice(0,3).map(entry=><button type="button" key={entry.id} onClick={()=>pick(entry.name)}>
          {tasks.find(t=>t.value===entry.id)?.label}
        </button>)}
      </div>}
      {!results.length ? (
        <div className="catalog-empty" role="status"><SearchX size={28} aria-hidden="true" />
          {list === "completed" && !completed.length ? <strong>{id ? "Tandai skill yang sudah Anda coba dengan tanda centang di kartu." : "Use the check mark on a card to record your first skill."}</strong>
            : list === "remaining" && completed.length === catalog.length ? <strong>{id ? "Semua skill sudah selesai." : "All skills completed."}</strong>
            : list === "favorites" && !favorites.length ? <strong>{id ? "Tekan ikon penanda di kartu untuk menyimpan favorit." : "Select a card’s bookmark to save a favorite."}</strong>
            : list === "recent" && !recent.length ? <strong>{id ? "Buka detail skill untuk memulai riwayat." : "Open a skill guide to start your history."}</strong>
            : <><strong>{id ? "Belum ada skill yang cocok" : "No matching skills"}</strong>
              <p>{id ? "Gunakan kata seperti “skripsi” atau “tabel PDF”, atau hapus satu filter." : "Try “thesis” or “PDF table”, or remove a filter."}</p></>}
        </div>
      ) : (
        <ul className="catalog-grid" data-view={display} id="catalog-list">
          {visible.map(skill => filmMode?<li key={skill.id} className="film-card">
            <button type="button" onClick={()=>setWatch(skill.id)} aria-haspopup="dialog">
              <span className="film-cover">
                <img src={"/skill-videos/"+lang+"/"+(edition==="preview"?"":edition+"/")+skill.id+".webp"} alt="" loading="lazy" width={512} height={288}/>
                <CirclePlay size={34}/><time>{version.detail}</time>
              </span>
              <span>{groups[skill.group][lang]} · {version.label}</span>
              <strong>{skill.name}</strong>
              <span>{edition==="matching"?(id?"Bandingkan pilihan model dengan target":"Compare model picks with their target"):edition==="preview"?tasks.find(t=>t.value===skill.id)?.label:practice[skill.id][lang][0]}</span>
            </button>
            <a className="skill-inline" id={"entry-"+skill.id} href="#playground" onClick={()=>onTry(skill.id)}>{id?"Coba latihan":"Try exercise"} →</a>
          </li>:<li key={skill.id}>
            <Link className="catalog-item" id={"entry-" + skill.id}
              href={localePath(`/skills/${skill.id}`, lang)} prefetch={false}
              onNavigate={() => window.history.replaceState({
                ...window.history.state, skillCatalog: { display, edition, query, category, list, filters, expanded, advanced, selected: skill.id },
              }, "")}>
              {display === "gallery" && <GallerySample skill={skill.id} lang={lang} />}
              <span className="catalog-top">
                <SkillIcon id={skill.id} />
                <ArrowUpRight size={20} aria-hidden="true" />
              </span>
              <h3>{display === "gallery" ? practice[skill.id][lang][0] : skill.name}</h3>
              {display === "gallery" && <small>{skill.name}</small>}
              <p>{display === "gallery" ? scenarios[skill.id][lang].output : skill.descriptions[lang]}</p>
            </Link>
            {display === "gallery" && <a className="gallery-try" href="#playground" onClick={() => onTry(skill.id)}>
              {id ? "Coba" : "Try"} <span className="sr-only">{skill.name}</span> →
            </a>}
            <MarkComplete skill={skill.id} lang={lang} />
            <BookmarkButton skill={skill.id} lang={lang} />
            <button type="button" className="catalog-watch" aria-haspopup="dialog" onClick={() => setWatch(skill.id)}
              aria-label={(id ? "Tonton video " : "Watch video for ") + skill.name}>
              <CirclePlay size={17} aria-hidden />{id ? "Tonton video" : "Watch video"} <time dateTime="PT18S">0:18</time>
            </button>
          </li>)}
        </ul>
      )}
      {watch && <VideoDialog lang={lang} initial={filmMode?edition:"preview"} skill={watch} onClose={() => setWatch(null)} />}
      {browsing && results.length > initialCount && <button type="button" className="skill-btn catalog-more"
        aria-expanded={expanded} aria-controls="catalog-list" onClick={() => {
          setExpanded(!expanded);
          requestAnimationFrame(() => {
            const next = expanded ? search.current : document.getElementById("entry-" + results[initialCount].id);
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

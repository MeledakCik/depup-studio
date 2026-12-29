"use client";

import { useSyncExternalStore } from "react";
import { BookmarkPlus, Check, Trash2 } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { catalog, type SkillId } from "./catalog";
import { SkillExample } from "./SkillExamples";
import { projects } from "./skill-projects";

type Item = { skill: SkillId; text: string; project?: number };
type Exercise = { skill: SkillId; a: boolean; b: boolean };
const event = "depup.workspace";
const memory = new Map<string, string>();

function read(key: string) {
  if (memory.has(key)) return memory.get(key)!;
  try { return localStorage.getItem(event + "." + key) ?? ""; } catch { return ""; }
}
function store(key: string, data: unknown) {
  const value = JSON.stringify(data);
  try {
    localStorage.setItem(event + "." + key, value);
    memory.delete(key);
  } catch { memory.set(key, value); }
  window.dispatchEvent(new Event(event));
}
function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener(event, update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener(event, update);
  };
}
function useRaw(key: string) {
  return useSyncExternalStore(subscribe, () => read(key), () => "");
}
function list(raw: string): Item[] {
  try {
    const items = JSON.parse(raw);
    return Array.isArray(items) ? items.filter(item => item && typeof item.text === "string" &&
      item.text.length <= 10000 && catalog.some(s => s.id === item.skill) &&
      (item.project === undefined || (Number.isInteger(item.project) && !!projects[item.project]))) : [];
  } catch { return []; }
}
export function useLastExercise(): Exercise | null {
  const raw = useRaw("last");
  try {
    const item = JSON.parse(raw);
    if (typeof item?.a === "boolean" && typeof item.b === "boolean" && catalog.some(s => s.id === item.skill)) return item;
  } catch { /* No previous exercise. */ }
  return null;
}
export function remember(item: Exercise | null) { store("last", item); }

export function SaveText({ lang, skill, text, project }: Item & { lang: Lang }) {
  const id = lang === "id";
  const saved = list(useRaw("items")).some(item => item.text === text);
  return <div className="save-text">
    <button type="button" className="skill-inline" disabled={saved} onClick={() => {
      const previous = list(read("items"));
      if (!previous.some(item => item.text === text)) store("items", [{ skill, text, project }, ...previous]);
    }}>
      {saved ? <Check size={16} /> : <BookmarkPlus size={16} />}
      {saved ? (id ? "Tersimpan" : "Saved") : (id ? "Simpan di browser" : "Save in browser")}
    </button>
    {saved && <a className="skill-inline" href="#workspace">{id ? "Buka koleksi" : "View library"} →</a>}
  </div>;
}

export function Shelf({ lang, onOpen }: { lang: Lang; onOpen: (skill: SkillId, project?: number) => void }) {
  const id = lang === "id";
  const items = list(useRaw("items"));
  const last = useLastExercise();
  const name = (key: SkillId) => catalog.find(item => item.id === key)!.name;
  return <section id="workspace" className="skill-width skill-section shelf">
    <h2>{id ? "Koleksi saya" : "My library"}</h2>
    <p>{id ? "Latihan terakhir diingat otomatis. Prompt dan proyek hanya disimpan saat Anda memilih Simpan. Hindari data pribadi di perangkat bersama." :
      "Your last exercise is remembered automatically. Prompts and projects are saved only when you choose Save. Avoid personal details on shared devices."}</p>
    <small>{memory.size ? (id ? "Penyimpanan terbatas. Perubahan hanya tersedia selama halaman ini terbuka." : "Storage limited. Changes last until you leave this page.") :
      (id ? "Tersimpan di browser ini." : "Stored in this browser.")}</small>
    {last && <div className="shelf-last">
      <a className="skill-inline" href="#playground" onClick={() => onOpen(last.skill)}>{id ? "Lanjutkan" : "Resume"} · {name(last.skill)} ({+last.a + +last.b}/2) →</a>
      <button type="button" onClick={() => remember(null)}>{id ? "Hapus latihan" : "Clear exercise"}</button>
    </div>}
    {!items.length && <a className="skill-inline" href="#builder">{id ? "Buat dan simpan prompt pertama" : "Build and save your first prompt"} →</a>}
    {items.map(({ skill, text, project }) => <details key={text}>
      <summary>{project !== undefined ? projects[project][lang] : name(skill)}<small>{text.split("\n")[1]?.slice(0,85)}</small></summary>
      <SkillExample lang={lang} title={name(skill)} prompt={text} />
      <div className="shelf-last">
        <a className="skill-inline" href={project !== undefined ? "#projects" : "#playground"} onClick={() => onOpen(skill, project)}>
          {project !== undefined ? (id ? "Buka proyek" : "Open project") : (id ? "Buka latihan" : "Open exercise")} →
        </a>
        <button type="button" onClick={() => store("items", list(read("items")).filter(item => item.text !== text))}>
          <Trash2 size={16} /> {id ? "Hapus" : "Remove"}
        </button>
      </div>
    </details>)}
  </section>;
}

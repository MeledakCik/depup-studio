"use client";

import { mergeLibrary, useLibrary } from "./SkillLibrary";
import { useState, useSyncExternalStore } from "react";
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
    <Transfer lang={lang} items={items} last={last} />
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

type Backup = {
  format: "depup-ai-skills"; version: 1;
  favorites: SkillId[]; recent: SkillId[]; completed: SkillId[];
  items: Item[]; last: Exercise | null;
};
const lists = ["favorites", "recent", "completed"] as const;
function parseBackup(raw: string): Backup {
  const data = JSON.parse(raw);
  const validId = (value: unknown) => catalog.some(entry => entry.id === value);
  if (data?.format !== "depup-ai-skills" || data.version !== 1 || !Array.isArray(data.items) ||
      !lists.every(key => Array.isArray(data[key]) && data[key].length <= catalog.length && data[key].every(validId))) throw new Error();
  const items = list(JSON.stringify(data.items));
  if (items.length !== data.items.length || items.some(item => !item.text.trim())) throw new Error();
  const last = data.last;
  if (last !== null && (!validId(last?.skill) || typeof last.a !== "boolean" || typeof last.b !== "boolean")) throw new Error();
  return {
    format: "depup-ai-skills", version: 1,
    favorites: data.favorites, recent: data.recent, completed: data.completed,
    items: items.map(({ skill, text, project }) => ({ skill, text, project })),
    last: last && { skill: last.skill, a: last.a, b: last.b },
  };
}

function Transfer({ lang, items, last }: { lang: Lang; items: Item[]; last: Exercise | null }) {
  const id = lang === "id";
  const favorites = useLibrary("favorites");
  const recent = useLibrary("recent");
  const completed = useLibrary("completed");
  const [preview, setPreview] = useState<Backup | null>(null);
  const [notice, setNotice] = useState("");
  const [reading, setReading] = useState(false);
  function download() {
    const backup: Backup = { format: "depup-ai-skills", version: 1, favorites, recent, completed, items, last };
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(backup)], { type: "application/json" }));
    a.download = "depup-ai-skills.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  }
  async function review(file: File) {
    setReading(true);
    setNotice("");
    setPreview(null);
    try {
      if (file.size > 10 * 1024 * 1024) throw new Error();
      setPreview(parseBackup(await file.text()));
    } catch {
      setNotice(id ? "Gunakan berkas JSON koleksi Depup yang valid, maksimal 10 MB." : "Select a valid Depup library JSON file up to 10 MB.");
    } finally { setReading(false); }
  }
  function merge(data: Backup) {
    const previous = list(read("items"));
    const texts = new Set(previous.map(item => item.text));
    for (const item of data.items) {
      if (texts.has(item.text)) continue;
      texts.add(item.text);
      previous.push(item);
    }
    store("items", previous);
    if (!last && data.last) remember(data.last);
    const saved = lists.map(key => mergeLibrary(key, data[key])).every(Boolean) && !memory.size;
    setPreview(null);
    setNotice(saved ? (id ? "Koleksi digabungkan." : "Library merged.") :
      (id ? "Penyimpanan terbatas. Ekspor koleksi sebelum menutup halaman." : "Storage limited. Export your library before leaving."));
  }
  return <details className="transfer">
    <summary>{id ? "Pindahkan koleksi ke perangkat lain" : "Move your library to another device"}</summary>
    <p>{id ? "Berkas berisi prompt, proyek, favorit, riwayat, status selesai dan latihan terakhir. Simpan secara pribadi. Impor diproses di perangkat ini." :
      "The file includes prompts, projects, favorites, history, completions and your last exercise. Keep it private. Imports run on this device."}</p>
    <div className="film-links">
      <button type="button" className="skill-inline" onClick={download}>{id ? "Ekspor JSON" : "Export JSON"} ↓</button>
      <label>{id ? "Impor JSON" : "Import JSON"}
        <input type="file" accept=".json,application/json" disabled={reading} onChange={e => {
          const file = e.target.files?.[0];
          e.target.value = "";
          if (file) void review(file);
        }} />
      </label>
    </div>
    <div role="status">
      {notice}
      {preview && <>
        <p>{id ? `Berkas berisi ${preview.items.length} simpanan, ${preview.favorites.length} favorit dan ${preview.completed.length} skill selesai. Latihan terakhir di perangkat ini tetap dipakai. Riwayat dibatasi delapan skill.` :
          `File contains ${preview.items.length} saves, ${preview.favorites.length} favorites and ${preview.completed.length} completions. Your current exercise takes priority. History holds eight skills.`}</p>
        <div className="film-links">
          <button className="skill-btn primary" type="button" onClick={() => merge(preview)}>{id ? "Gabungkan" : "Merge"}</button>
          <button className="skill-inline" type="button" onClick={() => setPreview(null)}>{id ? "Batal" : "Cancel"}</button>
        </div>
      </>}
    </div>
  </details>;
}

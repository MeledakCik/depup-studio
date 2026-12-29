"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Bookmark, BookmarkCheck, Share2, CircleCheck, Circle, Award, ChevronDown } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { catalog, type SkillId } from "./catalog";

type List = "favorites" | "recent" | "completed";
const empty: SkillId[] = [];
const catalogIds = new Set<SkillId>(catalog.map(item => item.id));
const fallback = new Map<List, string>();
const event = "depup-skill-library";

function read(key: List) {
  if (fallback.has(key)) return fallback.get(key)!;
  try {
    return localStorage.getItem("depup.skills." + key) ?? "[]";
  } catch {
    return "[]";
  }
}

function decode(raw: string): SkillId[] {
  try {
    const ids: unknown = JSON.parse(raw);
    if (Array.isArray(ids)) return [...new Set(ids.filter(id => catalogIds.has(id)))];
  } catch { /* A damaged list should not block browsing. */ }
  return empty;
}

function save(key: List, ids: SkillId[]) {
  const value = JSON.stringify(ids);
  try {
    localStorage.setItem("depup.skills." + key, value);
    fallback.delete(key);
  } catch {
    fallback.set(key, value);
  }
  window.dispatchEvent(new Event(event));
}

function subscribe(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener(event, notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener(event, notify);
  };
}

export function useLibrary(key: List) {
  const raw = useSyncExternalStore(subscribe, () => read(key), () => "[]");
  return decode(raw);
}

export function mergeLibrary(key: List, ids: SkillId[]) {
  const combined = [...new Set([...decode(read(key)), ...ids])];
  save(key, key === "recent" ? combined.slice(0, 8) : combined);
  return !fallback.has(key);
}

export function clearRecent() {
  save("recent", []);
}

export function MarkComplete({ lang, skill }: { lang: Lang; skill: SkillId }) {
  const done = useLibrary("completed").includes(skill);
  function toggle() {
    // Several cards may be activated before React renders the next snapshot.
    const latest = decode(read("completed"));
    save("completed", latest.includes(skill) ? latest.filter(key => key !== skill) : [...latest, skill]);
  }
  const id = lang === "id";
  const label = (done ? (id ? "Batalkan tanda selesai" : "Undo completion") : (id ? "Tandai selesai" : "Mark complete"));
  const name = catalog.find(item => item.id === skill)!.name;
  return <button type="button" className="mark-complete" title={label} aria-label={label + " · " + name}
    aria-pressed={done} onClick={toggle}>
    <CircleCheck size={20} aria-hidden /><span>{done ? (id ? "Selesai" : "Completed") : label}</span>
  </button>;
}

export function LearningProgress({ lang, completed }: { lang: Lang; completed: SkillId[] }) {
  const id = lang === "id";
  const count = completed.length;
  const groups = new Set(catalog.filter(item => completed.includes(item.id)).map(item => item.group));
  const goals = [
    [count >= 1, id ? "Skill pertama" : "First skill"],
    [count >= 5, id ? "5 skill selesai" : "5 skills complete"],
    [groups.size >= 3, id ? "3 kategori berbeda" : "3 different categories"],
    [count === catalog.length, id ? "Seluruh katalog" : "Full catalog"],
  ] as const;
  const title = id ? "Progres belajar" : "Learning progress";
  return <details className="learning-progress" id="progress">
    <summary>
      <span aria-live="polite"><Award size={19} aria-hidden />{title} · {count}/{catalog.length}</span>
      <progress value={count} max={catalog.length} aria-label={title} />
      <span>{id ? "Pencapaian" : "Milestones"} · {goals.filter(([earned]) => earned).length}/{goals.length} <ChevronDown size={16} /></span>
    </summary>
    <p>{id ? "Setelah mencoba skill, pilih tanda centang di kartunya. Tekan lagi untuk membatalkan. Progres tersimpan di browser ini jika penyimpanan tersedia." :
      "After trying a skill, select the check mark on its card. Select it again to undo. Progress stays in this browser when storage is available."}</p>
    <ul>{goals.map(([earned, title]) => <li key={title} data-earned={earned}>
      {earned ? <CircleCheck size={17} /> : <Circle size={17} />}<span className="sr-only">{earned ? (id ? "Tercapai" : "Earned") : (id ? "Belum" : "Pending")} </span>{title}
    </li>)}</ul>
  </details>;
}

export function BookmarkButton({ skill, lang }: { skill: SkillId; lang: Lang }) {
  const items = useLibrary("favorites");
  const selected = items.includes(skill);
  const Icon = selected ? BookmarkCheck : Bookmark;
  const title = catalog.find(entry => entry.id === skill)!.name;
  const label = lang === "id" ? "Favorit" : "Favorite";
  return <button type="button" className="skill-bookmark" aria-pressed={selected}
    aria-label={label + " · " + title} title={label}
    onClick={() => save("favorites", selected ? items.filter(item => item !== skill) : [skill, ...items])}>
    <Icon size={18} aria-hidden="true" />
  </button>;
}

export function DetailActions({ skill, lang }: { skill: SkillId; lang: Lang }) {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  const id = lang === "id";
  useEffect(() => {
    save("recent", [skill, ...decode(read("recent")).filter(item => item !== skill)].slice(0, 8));
  }, [skill]);

  async function share() {
    const url = location.origin + location.pathname;
    if (navigator.share) {
      try {
        await navigator.share({ title: document.title, url });
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  return <div className="guide-actions">
    <BookmarkButton skill={skill} lang={lang} />
    <button type="button" onClick={share}><Share2 size={16} aria-hidden="true" />
      <span aria-live="polite">{status === "copied" ? (id ? "Tautan tersalin" : "Link copied") : (id ? "Bagikan" : "Share")}</span>
    </button>
    {status === "manual" && <input aria-label={id ? "Salin tautan" : "Copy link"} readOnly value={location.origin + location.pathname} onFocus={e => e.target.select()} autoFocus />}
  </div>;
}

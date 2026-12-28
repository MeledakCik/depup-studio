"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Bookmark, BookmarkCheck, Share2 } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { catalog, type SkillId } from "./catalog";

type List = "favorites" | "recent";
const empty: SkillId[] = [];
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
    if (Array.isArray(ids)) return [...new Set(ids.filter(id => catalog.some(item => item.id === id)))];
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

export function clearRecent() {
  save("recent", []);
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

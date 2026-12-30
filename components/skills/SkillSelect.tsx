"use client";

import { Fragment, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type RefObject } from "react";
import { Check, ChevronDown, Search, SearchX } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { SkillIcon } from "./SkillIcon";
import { matchesTerms, rankSkills } from "./skill-options";
import type { SkillId } from "./catalog";

type Option<T> = {
  value: T;
  label: string;
  icon?: SkillId;
  detail?: string;
  group?: string;
  keywords?: string;
  disabled?: boolean;
  count?: number;
};

type Props<T> = {
  lang: Lang;
  id?: string;
  label: string;
  hideLabel?: boolean;
  wide?: boolean;
  search?: string;
  value: T;
  options: readonly Option<T>[];
  onChange: (value: T) => void;
};

// Keep the list in the same DOM subtree as its field, including inside Compare's
// modal dialog. The top layer lets it extend past scrolling/overflow containers.
function placePanel(anchor: HTMLElement, panel: HTMLElement) {
  const box = anchor.getBoundingClientRect();
  const view = window.visualViewport;
  const top = (view?.offsetTop ?? 0) + 10;
  const bottom = top + (view?.height ?? window.innerHeight) - 20;
  const left = (view?.offsetLeft ?? 0) + 10;
  const right = left + (view?.width ?? window.innerWidth) - 20;
  const above = box.top - top - 8;
  const below = bottom - box.bottom - 8;
  const up = below < 390 && above > below;
  const width = Math.min(right - left, Math.max(box.width, 210));
  const height = Math.min(bottom - top, Math.max(178, up ? above : below));
  Object.assign(panel.style, {
    width: width + "px",
    maxHeight: height + "px",
    left: Math.min(right - width, Math.max(left, box.left)) + "px",
  });
  const y = up ? box.top - 8 - panel.offsetHeight : box.bottom + 8;
  panel.style.top = Math.max(top, Math.min(y, bottom - panel.offsetHeight)) + "px";
}

export function useChoicePanel(
  open: boolean,
  trigger: RefObject<HTMLElement | null>,
  setOpen: (open: boolean) => void,
  activeId?: string,
) {
  const panel = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!open) return;
    const anchor = trigger.current!;
    const menu = panel.current!;
    const view = window.visualViewport;
    const position = () => {
      const bounds = anchor.getBoundingClientRect();
      if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) setOpen(false);
      else placePanel(anchor, menu);
    };
    const outside = (event: Event) => {
      if (!menu.contains(event.target as Node) && !anchor.contains(event.target as Node)) setOpen(false);
    };
    menu.showPopover?.();
    position();
    const observer = new ResizeObserver(position);
    observer.observe(anchor);
    observer.observe(menu);
    document.addEventListener("pointerdown", outside, true);
    document.addEventListener("focusin", outside);
    window.addEventListener("resize", position);
    window.addEventListener("scroll", position, true);
    view?.addEventListener("resize", position);
    view?.addEventListener("scroll", position);
    return () => {
      observer.disconnect();
      document.removeEventListener("pointerdown", outside, true);
      document.removeEventListener("focusin", outside);
      window.removeEventListener("resize", position);
      window.removeEventListener("scroll", position, true);
      view?.removeEventListener("resize", position);
      view?.removeEventListener("scroll", position);
      menu.hidePopover?.();
    };
  }, [open, trigger, setOpen]);

  useLayoutEffect(() => {
    if (!open) return;
    const list = panel.current?.querySelector<HTMLElement>('[role="listbox"]');
    const item = activeId && document.getElementById(activeId);
    if (!list) return;
    if (!item) { list.scrollTop = 0; return; }
    const bounds = list.getBoundingClientRect();
    const row = item.getBoundingClientRect();
    if (row.top < bounds.top) list.scrollTop += row.top - bounds.top - 6;
    else if (row.bottom > bounds.bottom) list.scrollTop += row.bottom - bounds.bottom + 6;
  }, [activeId, open]);

  return panel;
}

export function SkillSelect<T extends string | number>({
  lang, id, label, hideLabel, wide, search, options, value, onChange,
}: Props<T>) {
  const uid = useId();
  const key = id ?? uid;
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const chosen = options.find(item => item.value === value)!;
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const groups = [...new Set(options.map(item=>item.group))];
  const ranked = terms.length && options.some(opt=>opt.icon) ? rankSkills(query) : [];
  const matches = terms.length ? options.filter(item => {
    const text = item.keywords ?? item.label.toLowerCase();
    return item.icon ? ranked.includes(item.icon) : matchesTerms(text.toLowerCase(), terms);
  }).sort((a,b)=>ranked.indexOf(a.icon!) - ranked.indexOf(b.icon!))
    : groups.length>1 ? [...options].sort((a,b)=>groups.indexOf(a.group)-groups.indexOf(b.group)) : options;
  const enabled = matches.filter(item => !item.disabled);
  const active = enabled[cursor] ?? enabled[0];
  const total = options.filter(item => item.value !== "").length;
  const count = matches.filter(item => item.value !== "").length;
  const activeId = active ? key + "-option-" + active.value : undefined;
  const indo = lang === "id";

  function show(text = "") {
    setQuery(text);
    setCursor(text ? 0 : enabled.indexOf(chosen));
    setOpen(true);
  }
  function close() {
    setOpen(false);
    button.current?.focus({ preventScroll: true });
  }
  function choose(item: Option<T>) {
    if (item.disabled) return;
    close();
    if (item.value !== value) onChange(item.value);
  }

  const panel = useChoicePanel(open, button, setOpen, activeId);
  useLayoutEffect(() => {
    if (!open) return;
    // On touch devices, let people browse before bringing up the keyboard.
    const touch = window.matchMedia("(pointer: coarse)").matches;
    (touch ? list.current : input.current ?? list.current)?.focus({ preventScroll: true });
  }, [open]);

  function navigate(event: KeyboardEvent) {
    if (event.nativeEvent.isComposing) return;
    const k = event.key;
    if (search && event.target === list.current && k.length === 1 && !event.ctrlKey && !event.metaKey) {
      input.current?.focus();
      setQuery(query + k);
      setCursor(0);
      event.preventDefault();
      return;
    }
    if (k === "Tab") {
      close();
      return;
    }
    if (k === "Escape") close();
    else if (k === "Enter" || (!search && k === " ")) {
      if (active) choose(active);
    } else if (k === "ArrowDown" || k === "ArrowUp") {
      setCursor((cursor + (k === "ArrowDown" ? 1 : -1) + enabled.length) % (enabled.length || 1));
    } else if (k === "Home" && (!search || !query)) setCursor(0);
    else if (k === "End" && (!search || !query)) setCursor(Math.max(enabled.length - 1, 0));
    else if (!search && k.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      const rotated = [...enabled.slice(cursor + 1), ...enabled.slice(0, cursor + 1)];
      const match = rotated.find(item => item.label.toLowerCase().startsWith(k.toLowerCase()));
      if (match) setCursor(enabled.indexOf(match));
    } else return;
    event.preventDefault();
    event.stopPropagation();
  }

  return <div className={"skill-choice" + (wide ? " wide" : "")}>
    <label id={key + "-label"} htmlFor={key} className={hideLabel ? "sr-only" : undefined}>{label}</label>
    <button ref={button} id={key} type="button" className="choice-trigger"
      aria-labelledby={key + "-label " + key + "-value"} aria-haspopup={search ? "dialog" : "listbox"}
      aria-expanded={open} aria-controls={open ? key + (search ? "-panel" : "-list") : undefined}
      onClick={() => open ? close() : show()}
      onKeyDown={event => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault();
          show();
        } else if (search && event.key.length === 1 && event.key !== " ") {
          event.preventDefault();
          show(event.key);
        }
      }}>
      {chosen.icon && <SkillIcon id={chosen.icon} />}
      <span id={key + "-value"}>{chosen.label}</span>
      <ChevronDown aria-hidden="true" size={18} />
    </button>
    {open && <div className="choice-panel" ref={panel} popover="manual" id={key + "-panel"}
      role={search ? "dialog" : undefined} aria-label={search ? label : undefined} onKeyDown={navigate}>
      {search && <div className="choice-search">
        <Search aria-hidden="true" size={17} />
        <input ref={input} role="combobox" aria-expanded="true" aria-autocomplete="list" aria-controls={key + "-list"}
          aria-activedescendant={activeId} aria-label={search} autoComplete="off" spellCheck={false}
          value={query} placeholder={search} onChange={event => { setQuery(event.target.value); setCursor(0); }} />
        <span aria-live="polite">{count}/{total}</span>
      </div>}
      <div role="listbox" ref={list} className="choice-options" id={key + "-list"} aria-label={label}
        tabIndex={-1} aria-activedescendant={activeId}>
        {matches.map((item,i) => <Fragment key={item.value}>
          {!terms.length && item.group && item.group!==matches[i-1]?.group && <div role="presentation" className="choice-section">{item.group}</div>}
          <div id={key + "-option-" + item.value} role="option"
          aria-selected={item.value === value} aria-disabled={item.disabled || undefined}
          data-active={item === active} onMouseDown={event => event.preventDefault()} onClick={() => choose(item)}>
          {item.icon && <SkillIcon id={item.icon} />}
          <span>{item.label}{item.detail && <small>{item.detail}</small>}</span>
          {item.count !== undefined && <span className="choice-count">{item.count}</span>}
          {item.value === value && <Check aria-hidden="true" size={18} />}
        </div></Fragment>)}
      </div>
      {!matches.length && <div className="choice-empty" role="status"><SearchX size={19} />
        {indo ? "Tidak ada yang cocok. Coba kata lain." : "No matches. Try another word."}
      </div>}
    </div>}
  </div>;
}

"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motionEnabled, useMotionEnabled } from "@/lib/motion";
import { AppIcon, isExternal, safeHref, SmartLink } from "./studio-ui";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Pause,
  Play,
  Plus,
} from "lucide-react";
import {
  ACCENT_HEX,
  BETA_SYSTEMS,
  CATEGORIES as ALL_CATEGORIES,
  NOTES,
  PRINCIPLES as ALL_PRINCIPLES,
  SYSTEMS as ALL_SYSTEMS,
  UPDATES as ALL_UPDATES,
  type Category,
  type Principle,
} from "@/lib/studio-data";
import { CIKHARMES, STUDIO } from "@/lib/products";
import { FAQ } from "@/lib/faq";
import "./studio.css";

const HeroAurora = dynamic(() => import("./StudioScenes").then((m) => m.HeroAurora), { ssr: false });
const Constellation = dynamic(() => import("./StudioScenes").then((m) => m.Constellation), { ssr: false });

const CONTACT = `mailto:${STUDIO.email}`;

/**
 * Only products the public can actually use today are shown on the homepage (checked 25 Nov 2026):
 * - depup.cloud: live web app at depup.cloud (depup.web.id redirects there)
 * - Sentinel ID: live web app at sentinel-id.net
 * - Depup Office: Android APK published as GitHub release v4.4.2
 * Other systems stay in lib/studio-data.ts; add an id here once it has a public site, store listing or release.
 */
const RELEASED = ["cloud", "office", "sentinel"];
/* Office ships on Android today (iOS, macOS and Windows are "soon" in lib/products.ts), so its copy says only that. */
const SYSTEM_FACTS: Record<string, Partial<(typeof ALL_SYSTEMS)[number]>> = {
  sentinel: {
    description: "Passive security audits for domains you own. GET-only, same-origin and capped at 100 requests per scan.",
  },
  office: {
    description: "Documents, spreadsheets, presentations, PDF and scanning — offline on your Android device. iOS, macOS and Windows are on the way.",
    detail: "Documents, spreadsheets, presentations, PDF and a scanner in one app. Everything runs on the device, so it works without a connection.",
    tags: ["Android", "Offline", "iOS · macOS · Windows soon"],
    specs: [
      ["Platform", "Android"],
      ["Processing", "On-device"],
      ["Download", "APK release"],
      ["Coming", "iOS · macOS · Windows"],
    ],
  },
};
const SYSTEMS = ALL_SYSTEMS.filter((s) => RELEASED.includes(s.id)).map((s) => ({ ...s, ...SYSTEM_FACTS[s.id] }));
const CATEGORIES = ALL_CATEGORIES.filter((c) => c.id === "all" || SYSTEMS.some((s) => s.category === c.id));
// The Office "brings document work to Windows" note is left out: the Windows build is not released yet.
type Update = (typeof ALL_UPDATES)[number];
const OFFICE_RELEASE: Update = {
    num: "03",
    area: "Android",
    month: "November",
    title: "Depup Office 4.4.2 for Android",
    body: "Protected documents you can share, encrypted with AES-256-GCM, plus PDF, photo, Excel and Word tools — available as an APK release.",
    accent: "titanium",
    systemId: "office",
};
const UPDATES: (Update & { image: string })[] = [
  ...ALL_UPDATES.filter((u) => RELEASED.includes(u.systemId) && !/windows/i.test(u.title)),
  OFFICE_RELEASE,
].map((u) => ({ ...u, image: `/updates/${u.systemId}.webp` }));
const NOTE_FACTS: Record<string, { more: string }> = {
  office: { more: "Capture happens on the device, so a scan works on a plane or in a basement, with no account and no upload." },
};
const LIVE_NOTES = NOTES.filter((n) => RELEASED.includes(n.systemId)).map((n) => ({ ...n, ...NOTE_FACTS[n.systemId] }));
const NUMBER_WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
const countWord = (n: number) => NUMBER_WORDS[n] ?? String(n);

/* Principles tied to released products only, with facts that can be checked on each product's site. */
const PRINCIPLE_FACTS: Record<string, Partial<Principle>> = {
  "01": {
    desc: "One dashboard to check a repo and deploy it to Vercel, Cloudflare Pages or Railway, with an MCP connector so AI assistants can work with your projects.",
    links: [{ label: "depup.cloud", href: "https://depup.cloud", external: true }],
    metrics: [
      ["Targets", "Vercel · Cloudflare · Railway"],
      ["Sign-in", "Google"],
      ["AI", "MCP connector"],
    ],
  },
  "02": {
    metrics: [
      ["Method", "GET / HEAD only"],
      ["Request ceiling", "100 per scan"],
      ["Exploits run", "0"],
    ],
  },
  "05": {
    shortDesc: "Documents, scanning and PDF tools that keep working without a connection.",
    title: "Offline-First Tooling",
    desc: "Documents, spreadsheets, presentations, PDF and scanning run on the device, so work continues without a connection.",
    linksHeading: "Built into",
    links: [{ label: "Depup Office", href: "/en/office" }],
    metrics: [
      ["Network needed", "None"],
      ["Processing", "On-device"],
      ["Platform", "Android"],
    ],
  },
};
const PRINCIPLES: Principle[] = ALL_PRINCIPLES.filter((p) => p.id in PRINCIPLE_FACTS).map((p) => ({ ...p, ...PRINCIPLE_FACTS[p.id] }));
const EASE_DELAY = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/* ---------- helpers ---------- */

const hrefForSystem = (id: string) => safeHref(SYSTEMS.find((s) => s.id === id)?.href);

function useReveal(animated: boolean) {
  useEffect(() => {
    if (!animated) return;
    const items = Array.from(document.querySelectorAll<HTMLElement>(".st-root .st-reveal:not(.is-in)"));
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const el = e.target as HTMLElement;
          // Already scrolled past (fast fling or anchor jump): show it at once instead of animating late.
          if (!e.isIntersecting && e.boundingClientRect.bottom < 0) {
            el.classList.add("is-in", "st-instant");
            io.unobserve(el);
            return;
          }
          if (e.isIntersecting) {
            el.classList.add("is-in");
            io.unobserve(el);
          }
        }),
      { rootMargin: "0px 0px -60px 0px", threshold: 0.1 }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [animated]);
}

function Words({ text, start = 0, step = 70, wordClass = "" }: { text: string; start?: number; step?: number; wordClass?: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <span
          key={i}
          className={`st-word ${wordClass}`}
          style={{ ...EASE_DELAY(start + i * step), backgroundPosition: wordClass ? `${-i * 34}% 50%` : undefined }}
        >
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}

const eyebrow = "font-obs-mono text-[12px] uppercase tracking-[0.1em]";
const h2 = "font-display text-[clamp(36px,5vw,64px)] font-semibold leading-[1.04] tracking-[-0.035em]";
const wrap = "mx-auto max-w-[1240px] px-6 md:px-10";

/* ---------- nav ---------- */

const NAV = [
  { label: "Spotlight", href: "#spotlight" },
  { label: "Depup Office", href: "/en/office" },
  { label: "AI Skills", href: "/en/skills" },
  { label: "Updates", href: "#updates" },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Engineering", href: "#engineering" },
  { label: "Mission", href: "#mission" },
];

function StudioNav({ animated }: { animated: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("spotlight");
  const barRef = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 8);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (barRef.current) barRef.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      });
    };
    if (animated) {
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    } else if (barRef.current) {
      barRef.current.style.transform = "scaleX(0)";
    }
    const ids = ["spotlight", "ecosystem", "engineering", "updates", "notes", "mission"];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [animated]);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => { if (desktop.matches) setOpen(false); };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    document.body.style.overflow = "hidden";
    desktop.addEventListener("change", onResize);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      desktop.removeEventListener("change", onResize);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        !animated || scrolled || open ? "border-b border-black/[0.06] bg-[#F6F8FC]/80 backdrop-blur-xl backdrop-saturate-150" : "border-b border-transparent"
      }`}
    >
      <nav className={`${wrap} flex h-14 items-center justify-between gap-6`}>
        <a href="#spotlight" className="flex items-center gap-2.5 font-display text-[16px] font-semibold tracking-[-0.01em]">
          <span aria-hidden className="grid h-7 w-7 place-items-center rounded-[8px] bg-[#0057C3] text-[13px] text-[#F6F8FC]">
            D
          </span>
          Depup Studio
        </a>
        <div className="hidden items-center gap-7 text-[13px] lg:flex">
          {NAV.map((n) => {
            const on = n.href === `#${active}`;
            return (
              <SmartLink
                key={n.href}
                href={n.href}
                className={`relative py-1 transition-colors duration-300 ${on ? "text-[#0A1428]" : "text-[#4F5B70] hover:text-[#0A1428]"}`}
              >
                {n.label}
                <span
                  aria-hidden
                  className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-[#0057C3] transition-transform duration-500 ${on ? "scale-x-100" : "scale-x-0"}`}
                />
              </SmartLink>
            );
          })}
        </div>
        <div className="flex items-center gap-2">
          <a
            href="https://depup.cloud"
            target="_blank"
            rel="noopener noreferrer"
            className="group hidden items-center gap-1.5 rounded-full bg-[#0057C3] px-4 py-2 text-[13px] font-medium text-[#F6F8FC] transition-transform duration-300 hover:scale-[1.03] sm:inline-flex"
          >
            Launch Cloud
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            ref={menuButton}
            aria-controls="studio-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-full lg:hidden"
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 h-[1.5px] w-5 bg-[#0A1428] transition-all duration-500 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-[1.5px] w-5 bg-[#0A1428] transition-all duration-500 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </nav>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px">
        <div ref={barRef} className="h-full origin-left bg-[#0057C3]" style={{ transform: "scaleX(0)" }} />
      </div>
      <div
        id="studio-menu"
        inert={!open}
        className={`overflow-y-auto overscroll-contain transition-[max-height,opacity] duration-700 lg:hidden ${open ? "max-h-[calc(100dvh-56px)] opacity-100" : "max-h-0 opacity-0"}`}
        style={{ transitionTimingFunction: "cubic-bezier(.22,1,.36,1)" }}
      >
        <div className={`${wrap} flex min-h-[calc(100vh-56px)] flex-col bg-[#F6F8FC] pb-10 pt-4`}>
          {NAV.map((n, i) => (
            <SmartLink
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${80 + i * 45}ms` : "0ms" }}
              className={`border-b border-black/[0.06] py-4 font-display text-[28px] font-semibold tracking-[-0.02em] transition-all duration-700 ${
                open ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
              }`}
            >
              {n.label}
            </SmartLink>
          ))}
          <a href="https://depup.cloud" className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-[#0057C3] px-5 py-3 text-[15px] font-medium text-[#F6F8FC]">
            Launch Cloud <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  );
}

/* ---------- spotlight (hero + product stories) ---------- */

const byId = (id: string) => SYSTEMS.find((s) => s.id === id)!;

const STORIES = [
  {
    key: "Studio",
    label: "Depup Studio",
    title: `${countWord(SYSTEMS.length)} live products. One studio.`,
    body: "Software, infrastructure and useful tools — designed, built and run in-house.",
    specs: [
      ["Live products", String(SYSTEMS.length)],
      ["Available on", "Web · Android"],
      ["Base", STUDIO.city.split(",")[0]],
      ["Model", "Founder-led"],
    ] as [string, string][],
    href: "#ecosystem",
    cta: "Explore our systems",
    color: "#8AB4FF",
  },
  ...(["cloud", "office", "sentinel"] as const).map((id) => {
    const s = byId(id);
    return {
      key: id === "cloud" ? "Cloud" : id === "office" ? "Office" : "Sentinel",
      label: s.badge,
      title: s.name,
      body: s.detail,
      specs: s.specs.slice(0, 4),
      href: safeHref(s.href),
      cta: s.cta,
      color: ACCENT_HEX[s.accent],
    };
  }),
];

const STORY_MS = 6500;

function Spotlight({ animated, onUnavailable }: { animated: boolean; onUnavailable: () => void }) {
  const [ready, setReady] = useState(false);
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(t);
  }, []);

  const go = useCallback((d: number) => setIdx((i) => (i + d + STORIES.length) % STORIES.length), []);
  const barRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const elapsed = useRef(0);
  const [onScreen, setOnScreen] = useState(false);

  useEffect(() => {
    elapsed.current = 0;
    barRefs.current.forEach((el, i) => {
      if (el) el.style.transform = `scaleX(${i < idx || (!animated && i === idx) ? 1 : 0})`;
    });
  }, [idx, animated]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!animated || !stage) return;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.1 });
    io.observe(stage);
    return () => io.disconnect();
  }, [animated]);

  useEffect(() => {
    if (!animated || paused || !onScreen) return;
    let raf = 0;
    let last = 0;
    const tick = (now: number) => {
      if (last) elapsed.current += now - last;
      last = now;
      const progress = Math.min(1, elapsed.current / STORY_MS);
      const bar = barRefs.current[idx];
      if (bar) bar.style.transform = `scaleX(${progress})`;
      if (progress < 1) raf = requestAnimationFrame(tick);
      else go(1);
    };
    const sync = () => {
      cancelAnimationFrame(raf);
      last = 0;
      if (!document.hidden) raf = requestAnimationFrame(tick);
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [animated, paused, onScreen, idx, go]);

  // Apple-style scroll: the stage grows to full width while the headline drifts back.
  // Values ease toward the scroll position (no jumps between wheel steps) and only
  // transform/opacity change, so the browser never has to repaint the large stage.
  useEffect(() => {
    if (!animated) return;
    const stage = stageRef.current;
    const anchor = stage?.parentElement;
    if (!stage || !anchor) return;
    let raf = 0;
    let running = false;
    let last = 0;
    let anchorTop = 0;
    let vh = window.innerHeight;
    const cur = { p: 0, y: 0 };
    const measure = () => {
      vh = window.innerHeight;
      anchorTop = anchor.getBoundingClientRect().top + window.scrollY;
    };
    const target = () => {
      const sy = window.scrollY;
      return { p: Math.min(1, Math.max(0, (vh - (anchorTop - sy)) / (vh * 0.9))), y: Math.min(sy, vh) };
    };
    const apply = () => {
      stage.style.transform = `translate3d(0,0,0) scale(${0.9 + 0.1 * cur.p})`;
      if (copyRef.current) {
        copyRef.current.style.transform = `translate3d(0, ${cur.y * 0.18}px, 0)`;
        copyRef.current.style.opacity = String(1 - Math.min(0.7, cur.y / (vh * 1.1)));
      }
    };
    const tick = (now: number) => {
      const dt = last ? Math.min(64, now - last) : 16;
      last = now;
      const t = target();
      const k = 1 - Math.exp(-dt / 110);
      cur.p += (t.p - cur.p) * k;
      cur.y += (t.y - cur.y) * k;
      apply();
      if (Math.abs(t.p - cur.p) < 0.0004 && Math.abs(t.y - cur.y) < 0.3) {
        cur.p = t.p;
        cur.y = t.y;
        apply();
        running = false;
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    const kick = () => {
      if (running) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(tick);
    };
    const onResize = () => {
      measure();
      kick();
    };
    measure();
    Object.assign(cur, target());
    apply();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      stage.style.removeProperty("transform");
      copyRef.current?.style.removeProperty("transform");
      copyRef.current?.style.removeProperty("opacity");
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", onResize);
    };
  }, [animated]);

  const s = STORIES[idx];

  return (
    <section id="spotlight" className={`relative pb-20 pt-32 md:pb-28 md:pt-40 ${ready ? "st-ready" : ""}`}>
      {animated ? <HeroAurora onUnavailable={onUnavailable} /> : <div aria-hidden className="st-static-sky" />}
      <div ref={copyRef} className={`${wrap} relative z-10 text-center will-change-transform`}>
        <h1>
          <span className={`${eyebrow} block text-[#0057C3]`}>
            <Words text={`Depup Studio · Independent software studio · ${STUDIO.city}`} step={40} />
          </span>
          <span className="mx-auto mt-6 block max-w-[1000px] font-display text-[clamp(52px,9vw,128px)] font-semibold leading-[0.98] tracking-[-0.045em]">
            <Words text="One studio." start={150} />
            <br />
            <span className="text-[#0057C3]"><Words text="Made to move." start={400} wordClass="st-shimmer" /></span>
          </span>
        </h1>
        <p className="st-rise mx-auto mt-8 max-w-[660px] text-[19px] leading-[1.55] text-[#2E3A50] md:text-[21px]" style={EASE_DELAY(750)}>
          We build and run Depup Cloud, Depup Office and Sentinel ID — software, infrastructure, and useful tools designed around
          the way people get things done.
        </p>
        <div className="st-rise mt-10 flex flex-wrap justify-center gap-3" style={EASE_DELAY(880)}>
          <a
            href="#ecosystem"
            className="group inline-flex items-center gap-2 rounded-full bg-[#0057C3] px-6 py-3.5 text-[15px] font-medium text-[#F6F8FC] transition-transform duration-300 hover:scale-[1.03]"
          >
            Explore our systems
            <ArrowRight className="st-arrow h-4 w-4" />
          </a>
          <a
            href="#mission"
            className="inline-flex items-center rounded-full border border-black/10 bg-white/70 px-6 py-3.5 text-[15px] font-medium backdrop-blur-md transition-colors duration-300 hover:border-black/30 hover:bg-white"
          >
            Meet the studio
          </a>
        </div>
      </div>

      <div className="relative z-10 mt-16 px-3 md:mt-24 md:px-6">
        <div
          ref={stageRef}
          className="relative mx-auto max-w-[1400px] origin-top overflow-hidden bg-[#061634] text-[#F3F6FC] will-change-transform"
          style={{ borderRadius: 32, background: "linear-gradient(155deg, #0B3A8C 0%, #0A2463 42%, #061634 100%)", backfaceVisibility: "hidden" }}
        >
          <div
            aria-hidden
            className="st-glow pointer-events-none absolute inset-0"
            style={{ background: `radial-gradient(60% 70% at 75% 30%, ${s.color}33, transparent 70%)` }}
          />
          <div className="relative grid min-h-[560px] gap-12 px-7 py-12 md:grid-cols-[1.1fr_1fr] md:px-16 md:py-20">
            <div key={`c-${idx}`} className="flex flex-col justify-center gap-5">
              <span className="st-swap font-obs-mono text-[12px] uppercase tracking-[0.1em]" style={{ color: s.color }}>
                {String(idx + 1).padStart(2, "0")} · {s.label}
              </span>
              <h2 className="st-swap font-display text-[clamp(36px,5vw,64px)] font-semibold leading-[1.02] tracking-[-0.035em]" style={EASE_DELAY(60)}>
                {s.title}
              </h2>
              <p className="st-swap max-w-[480px] text-[17px] leading-[1.6] text-[#C9D5EC]" style={EASE_DELAY(120)}>
                {s.body}
              </p>
              <SmartLink href={s.href} className="st-swap group mt-2 inline-flex w-fit items-center gap-2 text-[15px] font-medium">
                <span style={EASE_DELAY(180)}>{s.cta}</span>
                <ArrowRight className="st-arrow h-4 w-4" />
              </SmartLink>
            </div>
            <dl key={`d-${idx}`} className="grid grid-cols-2 content-center gap-px self-center overflow-hidden rounded-[20px] bg-white/10">
              {s.specs.map(([k, v], i) => (
                <div key={k} className="st-swap bg-[#0B2150] p-6 md:p-7" style={EASE_DELAY(140 + i * 70)}>
                  <dt className="text-[13px] text-[#A9B8D6]">{k}</dt>
                  <dd className="mt-2 font-display text-[19px] font-medium tracking-[-0.01em] md:text-[22px]">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-7 py-5 md:px-16">
            <div role="group" aria-label="Choose product story" className="flex w-full gap-2 sm:w-auto sm:flex-1 sm:gap-5">
              {STORIES.map((st, i) => (
                <button
                  key={st.key}
                  type="button"
                  aria-pressed={i === idx}
                  onClick={() => setIdx(i)}
                  className="group flex min-w-0 flex-1 flex-col gap-2.5 py-2 text-left"
                >
                  <span className={`text-[13px] transition-colors duration-300 ${i === idx ? "text-[#F3F6FC]" : "text-[#8FA3C7] group-hover:text-[#C9D5EC]"}`}>
                    <span className="font-obs-mono text-[11px] opacity-60">0{i + 1}</span> {st.key}
                  </span>
                  <span className="relative h-[3px] overflow-hidden rounded-full bg-white/15">
                    <span
                      ref={(el) => {
                        barRefs.current[i] = el;
                      }}
                      className={`absolute inset-0 origin-left rounded-full will-change-transform ${
                        i === idx ? "bg-gradient-to-r from-[#8AB4FF] to-[#F3F6FC] shadow-[0_0_10px_rgba(138,180,255,0.7)]" : "bg-white/45"
                      }`}
                      style={{ transform: `scaleX(${i < idx || (!animated && i === idx) ? 1 : 0})` }}
                    />
                  </span>
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button type="button" aria-label="Previous product story" onClick={() => go(-1)} className="grid h-11 w-11 place-items-center rounded-full border border-white/15 transition-colors hover:border-white/40">
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button type="button" aria-label="Next product story" onClick={() => go(1)} className="grid h-11 w-11 place-items-center rounded-full border border-white/15 transition-colors hover:border-white/40">
                <ArrowRight className="h-4 w-4" />
              </button>
              {animated && <button
                type="button"
                aria-label={paused ? "Play product story" : "Pause product story"}
                onClick={() => setPaused((v) => !v)}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 transition-colors hover:border-white/40"
              >
                {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </button>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- ecosystem ---------- */

const ECO_PREVIEW = 6;

function Ecosystem() {
  const [filter, setFilterRaw] = useState<"all" | Category>("all");
  const [expanded, setExpanded] = useState(false);
  const setFilter = (f: "all" | Category) => {
    setFilterRaw(f);
    setExpanded(false);
  };
  const rowRef = useRef<HTMLDivElement>(null);
  const [ind, setInd] = useState({ x: 0, w: 0 });

  const measure = useCallback(() => {
    const btn = rowRef.current?.querySelector<HTMLButtonElement>(`[data-cat="${filter}"]`);
    if (btn) setInd({ x: btn.offsetLeft, w: btn.offsetWidth });
  }, [filter]);

  useLayoutEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const cards = [...SYSTEMS, ...BETA_SYSTEMS];
  const list = filter === "all" ? cards : cards.filter((s) => s.category === filter);
  const collapsible = list.length > ECO_PREVIEW;
  const shown = collapsible && !expanded ? list.slice(0, ECO_PREVIEW) : list;

  return (
    <section id="ecosystem" className="scroll-mt-14 py-24 md:py-36">
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className={`${eyebrow} st-reveal mb-5 text-[#0057C3]`}>One studio · Many systems</p>
            <h2 className={`${h2} st-reveal max-w-[760px]`} style={EASE_DELAY(80)}>
              A system for every kind of work.
            </h2>
          </div>
          <p className="st-reveal max-w-[380px] text-[17px] leading-[1.6] text-[#4F5B70]" style={EASE_DELAY(160)}>
            The products and platforms we build across cloud, productivity, security and creative tools.
          </p>
        </div>

        <div className="st-reveal mt-12 flex flex-wrap items-center justify-between gap-4" style={EASE_DELAY(200)}>
          <div className="st-snap -mx-6 overflow-x-auto px-6 md:mx-0 md:px-0">
            <div ref={rowRef} role="group" aria-label="Filter systems by category" className="relative flex w-max gap-1 rounded-full bg-black/[0.05] p-1">
              <span
                aria-hidden
                className="st-indicator absolute bottom-1 left-0 top-1 rounded-full bg-[#0057C3] shadow-sm"
                style={{ transform: `translateX(${ind.x}px)`, width: ind.w }}
              />
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  data-cat={c.id}
                  aria-pressed={filter === c.id}
                  onClick={() => setFilter(c.id)}
                  className={`relative z-10 min-h-11 rounded-full px-4 text-[13px] font-medium transition-colors duration-500 ${
                    filter === c.id ? "text-[#F6F8FC]" : "text-[#2E3A50] hover:text-[#0A1428]"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>
          <span className="font-obs-mono text-[12px] text-[#4F5B70]">
            {list.length} {list.length === 1 ? "system" : "systems"}
          </span>
        </div>

        <div key={filter} className={`mt-10 grid gap-5 sm:grid-cols-2 ${shown.length === 4 ? "" : "lg:grid-cols-3"}`}>
          {shown.map((s, i) => (
            <article
              key={s.id}
              className="st-swap st-lift group flex flex-col rounded-[24px] border border-black/[0.07] bg-white p-7"
              style={EASE_DELAY((i >= ECO_PREVIEW && expanded ? i - ECO_PREVIEW : i) * 55)}
            >
              <div className="flex items-center justify-between">
                <span className="font-obs-mono text-[12px] text-[#5E6A80]">DEPUP / {s.num === "BETA" ? String(SYSTEMS.length + 1).padStart(2, "0") : s.num}</span>
                <AppIcon
                  id={s.id}
                  category={s.category}
                  tone="light"
                  className="block h-11 w-11 overflow-hidden rounded-[12px] transition-transform duration-500 group-hover:scale-110"
                  glyphClass="h-5 w-5"
                />
              </div>
              <p className="mt-8 flex items-center gap-2 text-[13px] text-[#4F5B70]">
                {s.badge}
                {s.num === "BETA" && <span className="rounded-full bg-[#fff4e0] px-2.5 py-0.5 text-[12px] font-semibold text-[#8a5300]">Beta</span>}
              </p>
              <h3 className="mt-1.5 font-display text-[26px] font-semibold leading-[1.15] tracking-[-0.02em]">{s.name}</h3>
              <p className="mt-3 flex-1 text-[15px] leading-[1.6] text-[#2E3A50]">{s.description}</p>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {s.tags.slice(0, 3).map((t) => (
                  <span key={t} className="rounded-full bg-black/[0.05] px-2.5 py-1 text-[12px] text-[#2E3A50]">
                    {t}
                  </span>
                ))}
              </div>
              {s.href ? (
                <SmartLink href={safeHref(s.href)} className="mt-7 inline-flex min-h-11 items-center gap-1.5 border-t border-black/[0.07] pt-5 text-[14px] font-medium">
                  {s.cta}
                  <ArrowRight className="st-arrow h-4 w-4" />
                </SmartLink>
              ) : (
                <p lang="id" className="mt-7 flex min-h-11 items-center border-t border-black/[0.07] pt-5 text-[14px] font-medium text-[#5E6A80]">
                  {s.cta}
                </p>
              )}
            </article>
          ))}
        </div>
        {collapsible && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => {
                if (expanded) document.getElementById("ecosystem")?.scrollIntoView({ behavior: motionEnabled() ? "smooth" : "instant" });
                setExpanded((v) => !v);
              }}
              className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-[#0057C3]/25 px-6 py-3 text-[15px] font-medium text-[#0057C3] transition-all duration-300 hover:border-[#0057C3] hover:bg-[#0057C3] hover:text-white"
            >
              {expanded ? "Show fewer" : `Show all ${list.length} systems`}
              <Plus className={`h-4 w-4 transition-transform duration-500 ${expanded ? "rotate-45" : "group-hover:rotate-90"}`} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------- engineering ---------- */

function Engineering() {
  const [idx, setIdx] = useState(0);
  const p = PRINCIPLES[idx];
  const links = p.links.filter((l) => !l.href.includes("github.com"));

  return (
    <section id="engineering" className="scroll-mt-14 bg-[#061634] py-24 text-[#F3F6FC] md:py-36">
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className={`${eyebrow} st-reveal mb-5 text-[#8AB4FF]`}>Engineering foundations</p>
            <h2 className={`${h2} st-reveal max-w-[820px]`} style={EASE_DELAY(80)}>
              Thoughtful by design.
              <br />
              <span className="text-[#8FA3C7]">Reliable by engineering.</span>
            </h2>
          </div>
          <a href="#mission" className="st-reveal group inline-flex items-center gap-2 text-[15px] font-medium">
            Our mission <ArrowRight className="st-arrow h-4 w-4" />
          </a>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)]">
          <div role="group" aria-label="Engineering principles" className="st-reveal border-t border-white/10">
            {PRINCIPLES.map((pr, i) => (
              <button
                key={pr.id}
                type="button"
                aria-pressed={i === idx}
                onClick={() => setIdx(i)}
                className="group relative flex w-full items-center justify-between gap-4 border-b border-white/10 py-5 text-left"
              >
                <span
                  aria-hidden
                  className="absolute left-0 top-0 h-full w-full origin-left bg-white/[0.04] transition-transform duration-700"
                  style={{ transform: `scaleX(${i === idx ? 1 : 0})`, transitionTimingFunction: "cubic-bezier(.22,1,.36,1)" }}
                />
                <span className="relative flex flex-col gap-1 pl-4">
                  <span className="font-obs-mono text-[11px] uppercase tracking-[0.1em]" style={{ color: i === idx ? pr.color : "#8FA3C7" }}>
                    {pr.tag}
                  </span>
                  <span className={`font-display text-[20px] font-semibold tracking-[-0.01em] transition-colors duration-300 ${i === idx ? "text-[#F3F6FC]" : "text-[#8FA3C7] group-hover:text-[#C9D5EC]"}`}>
                    {pr.shortTitle}
                  </span>
                </span>
                <ArrowRight className={`relative mr-4 h-4 w-4 transition-all duration-500 ${i === idx ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"}`} />
              </button>
            ))}
          </div>

          <div className="st-reveal relative overflow-hidden rounded-[28px] border border-white/10 bg-[#0B2150]" style={EASE_DELAY(120)}>
            <div aria-hidden className="st-glow pointer-events-none absolute inset-0" style={{ background: `radial-gradient(70% 60% at 85% 0%, ${p.glow}, transparent 70%)` }} />
            <div key={p.id} className="relative flex h-full flex-col gap-6 p-8 md:p-12">
              <span className="st-swap font-obs-mono text-[12px] uppercase tracking-[0.1em]" style={{ color: p.color }}>
                {p.badge}
              </span>
              <h3 className="st-swap font-display text-[clamp(30px,3.6vw,46px)] font-semibold leading-[1.05] tracking-[-0.03em]" style={EASE_DELAY(60)}>
                {p.title}
              </h3>
              <p className="st-swap max-w-[560px] text-[17px] leading-[1.6] text-[#C9D5EC]" style={EASE_DELAY(120)}>
                {p.desc}
              </p>
              <dl className="mt-2 grid grid-cols-1 gap-px overflow-hidden rounded-[16px] bg-white/10 sm:grid-cols-3">
                {p.metrics.map(([k, v], i) => (
                  <div key={k} className="st-swap bg-[#0E2759] p-5" style={EASE_DELAY(180 + i * 70)}>
                    <dt className="text-[12px] text-[#A9B8D6]">{k}</dt>
                    <dd className="mt-1.5 font-display text-[22px] font-semibold tracking-[-0.01em]">{v}</dd>
                  </div>
                ))}
              </dl>
              {links.length > 0 && (
                <div className="st-swap mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-4 text-[14px]" style={EASE_DELAY(300)}>
                  <span className="text-[#8FA3C7]">{p.linksHeading}</span>
                  {links.map((l) => (
                    <SmartLink key={l.label} href={safeHref(l.href)} className="inline-flex items-center gap-1 text-[#F3F6FC] underline-offset-4 hover:underline">
                      {l.label}
                      {isExternal(l.href) && <ArrowUpRight className="h-3.5 w-3.5" />}
                    </SmartLink>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- updates ---------- */

function Updates() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState({ left: 0, ratio: 1 / 3, atStart: true, atEnd: false });

  const scrollBy = (dir: number) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("article");
    const gap = parseFloat(getComputedStyle(el).columnGap || "20") || 20;
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 360) + gap), behavior: motionEnabled() ? "smooth" : "instant" });
  };

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      setView({
        left: el.scrollLeft / Math.max(1, el.scrollWidth),
        ratio: el.clientWidth / Math.max(1, el.scrollWidth),
        atStart: el.scrollLeft <= 2,
        atEnd: el.scrollLeft >= max - 2,
      });
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const navBtn =
    "grid h-11 w-11 place-items-center rounded-full border border-black/15 transition-all duration-300 hover:border-[#0057C3] hover:text-[#0057C3] disabled:pointer-events-none disabled:opacity-30";

  return (
    <section id="updates" className="scroll-mt-14 py-24 md:py-36">
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className={`${eyebrow} st-reveal mb-5 text-[#0057C3]`}>Studio updates / 2026</p>
            <h2 className={`${h2} st-reveal`} style={EASE_DELAY(80)}>
              New work.
              <br />
              <span className="text-[#7B879C]">New momentum.</span>
            </h2>
          </div>
          <div className={`st-reveal flex items-center gap-2 ${view.atStart && view.atEnd ? "invisible" : ""}`} style={EASE_DELAY(160)}>
            <button type="button" aria-label="Previous release" disabled={view.atStart} onClick={() => scrollBy(-1)} className={navBtn}>
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button type="button" aria-label="Next release" disabled={view.atEnd} onClick={() => scrollBy(1)} className={navBtn}>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="st-snap st-reveal mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-6 pt-2"
          style={EASE_DELAY(200)}
        >
          {UPDATES.map((u) => {
            const color = ACCENT_HEX[u.accent];
            return (
              <article
                key={u.num}
                className="group flex w-full shrink-0 snap-start flex-col overflow-hidden rounded-[24px] border border-black/[0.07] bg-white transition-[border-color,transform] duration-500 hover:border-[#0057C3]/30 sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-40px)/3)]"
              >
                <div className="relative h-[200px] overflow-hidden bg-[#061634] text-[#F3F6FC]">
                  {u.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={u.image}
                      alt={`${u.title} preview`}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[1200ms] group-hover:scale-[1.06]"
                      style={{ transitionTimingFunction: "cubic-bezier(.22,1,.36,1)" }}
                    />
                  )}
                  <div
                    aria-hidden
                    className="absolute inset-0"
                    style={{ background: `linear-gradient(to top, rgba(6,22,52,0.92) 0%, rgba(6,22,52,0.35) 45%, rgba(6,22,52,0) 75%), radial-gradient(80% 90% at 80% 20%, ${color}33, transparent 65%)` }}
                  />
                  <span className="absolute bottom-4 left-6 font-display text-[52px] font-semibold leading-none tracking-[-0.04em] drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)]">{u.num}</span>
                  <span className="absolute right-4 top-4 rounded-full bg-[#061634]/70 px-3 py-1 font-obs-mono text-[11px] uppercase tracking-[0.1em] text-[#E3EBFA] backdrop-blur-md">
                    {u.area}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <span className="text-[13px] text-[#4F5B70]">{u.month} 2026 · Release note</span>
                  <h3 className="font-display text-[20px] font-semibold leading-[1.25] tracking-[-0.015em]">{u.title}</h3>
                  <p className="flex-1 text-[14px] leading-[1.6] text-[#4F5B70]">{u.body}</p>
                  <SmartLink href={hrefForSystem(u.systemId)} className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-[14px] font-medium text-[#0057C3]">
                    Explore update <ArrowRight className="st-arrow h-4 w-4" />
                  </SmartLink>
                </div>
              </article>
            );
          })}
        </div>

        <div className={`mt-4 h-[2px] overflow-hidden rounded-full bg-black/[0.07] ${view.ratio >= 0.999 ? "invisible" : ""}`}>
          <div
            className="h-full rounded-full bg-[#0057C3] transition-[transform,width] duration-300"
            style={{ width: `${view.ratio * 100}%`, transform: `translateX(${(view.left / Math.max(0.0001, view.ratio)) * 100}%)` }}
          />
        </div>
      </div>
    </section>
  );
}

/* ---------- field notes ---------- */

function FieldNotes() {
  const [open, setOpen] = useState(0);
  return (
    <section id="notes" className="scroll-mt-14 border-t border-black/[0.07] py-24 md:py-36">
      <div className={`${wrap} grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)]`}>
        <div>
          <p className={`${eyebrow} st-reveal mb-5 text-[#0057C3]`}>Notes from the studio</p>
          <h2 className={`${h2} st-reveal`} style={EASE_DELAY(80)}>
            Ideas into
            <br />
            working systems.
          </h2>
          <p className="st-reveal mt-6 text-[17px] text-[#4F5B70]" style={EASE_DELAY(160)}>
            A closer look at the choices behind the tools.
          </p>
        </div>
        <div className="st-reveal border-t border-black/10" style={EASE_DELAY(120)}>
          {LIVE_NOTES.map((n, i) => {
            const on = open === i;
            return (
              <div key={n.num} className="border-b border-black/10">
                <button
                  type="button"
                  aria-expanded={on}
                  onClick={() => setOpen(on ? -1 : i)}
                  className="flex w-full items-center justify-between gap-6 py-7 text-left"
                >
                  <span className="flex flex-col gap-1.5">
                    <span className="font-obs-mono text-[11px] uppercase tracking-[0.1em] text-[#4F5B70]">
                      Field note / {n.num} / {n.area}
                    </span>
                    <span className="font-display text-[22px] font-semibold tracking-[-0.015em] md:text-[26px]">{n.title}</span>
                  </span>
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border border-black/15 transition-transform duration-500 ${on ? "rotate-45 border-transparent bg-[#0057C3] text-white" : ""}`}>
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                <div className={`st-acc ${on ? "is-open" : ""}`}>
                  <div>
                    <div className="max-w-[620px] pb-8">
                      <p className="text-[17px] leading-[1.6] text-[#2E3A50]">{n.body}</p>
                      <p className="mt-4 text-[15px] leading-[1.65] text-[#4F5B70]">{n.more}</p>
                      <SmartLink href={hrefForSystem(n.systemId)} className="group mt-5 inline-flex min-h-11 items-center gap-1.5 text-[14px] font-medium">
                        Explore this system <ArrowRight className="st-arrow h-4 w-4" />
                      </SmartLink>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ (also published as FAQPage structured data) ---------- */


function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-14 border-t border-black/[0.07] py-24 md:py-32">
      <div className={`${wrap} grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)]`}>
        <div>
          <p className={`${eyebrow} st-reveal mb-5 text-[#0057C3]`}>FAQ</p>
          <h2 id="faq-title" className={`${h2} st-reveal`} style={EASE_DELAY(80)}>
            Questions,
            <br />
            answered.
          </h2>
        </div>
        <div className="st-reveal border-t border-black/10" style={EASE_DELAY(120)}>
          {FAQ.map((f, i) => {
            const on = open === i;
            return (
              <div key={f.q} className="border-b border-black/10">
                <h3>
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(on ? -1 : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-[20px] font-semibold tracking-[-0.015em] md:text-[22px]"
                  >
                    {f.q}
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border border-black/15 transition-transform duration-500 ${on ? "rotate-45 border-transparent bg-[#0057C3] text-white" : ""}`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                </h3>
                <div id={`faq-${i}`} className={`st-acc ${on ? "is-open" : ""}`}>
                  <div>
                    <p className="max-w-[640px] pb-7 text-[16px] leading-[1.65] text-[#2E3A50]">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- mission ---------- */

function Mission() {
  return (
    <section id="mission" className="scroll-mt-14 px-3 pb-3 md:px-6 md:pb-6">
      <div className="relative overflow-hidden rounded-[32px] bg-[#061634] text-[#F3F6FC]" style={{ background: "linear-gradient(160deg, #0B3A8C 0%, #0A2463 45%, #061634 100%)" }}>
        <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(50% 60% at 50% 110%, rgba(31,111,235,0.45), transparent 70%)" }} />
        <div className="relative mx-auto flex max-w-[1000px] flex-col items-center px-6 py-28 text-center md:py-40">
          <p className={`${eyebrow} st-reveal text-[#8AB4FF]`}>Independent software studio · Indonesia</p>
          <h2 className="st-reveal mt-7 font-display text-[clamp(44px,7.5vw,104px)] font-semibold leading-[0.98] tracking-[-0.045em]" style={EASE_DELAY(80)}>
            Built to move
            <br />
            real work forward.
          </h2>
          <p className="st-reveal mt-8 max-w-[600px] text-[19px] leading-[1.55] text-[#C9D5EC]" style={EASE_DELAY(160)}>
            We make thoughtful software, useful infrastructure, and connected tools for the people who put them to work.
          </p>
          <div className="st-reveal mt-11 flex flex-wrap justify-center gap-3" style={EASE_DELAY(240)}>
            <a href="#ecosystem" className="group inline-flex items-center gap-2 rounded-full bg-[#F3F6FC] px-6 py-3.5 text-[15px] font-medium text-[#0A1428] transition-transform duration-300 hover:scale-[1.03]">
              Explore the ecosystem <ArrowRight className="st-arrow h-4 w-4" />
            </a>
            <a href={CONTACT} className="inline-flex items-center rounded-full border border-white/20 px-6 py-3.5 text-[15px] font-medium transition-colors hover:border-white/50">
              Contact the studio
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- footer ---------- */

const FOOTER: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Products",
    links: [
      { label: "Depup Cloud", href: "/en/cloud" },
      { label: "Depup Office", href: "/en/office" },
      { label: "Sentinel ID", href: "/en/sentinel" },
      { label: "Cik Hermes Agent", href: "/en/cikharmes" },
    ],
  },
  {
    title: "Use them",
    links: [
      { label: "Open depup.cloud", href: "https://depup.cloud" },
      { label: "sentinel-id.net", href: "https://sentinel-id.net" },
      { label: "Get Depup Office", href: "/en/office" },
    ],
  },
  {
    title: "Trust",
    links: [
      { label: "Sentinel safety approach", href: "/en/sentinel#safety" },
      { label: "Office privacy", href: "/office/privacy-policy" },
      { label: "Cik Hermes privacy", href: CIKHARMES.privacy },
      { label: "API Status", href: "/api/status" },
    ],
  },
  {
    title: "Studio",
    links: [
      { label: "About", href: "/en/about" },
      { label: "Guides", href: "/en/guides" },
      { label: "Release notes", href: "/en/updates" },
      { label: "Ecosystem", href: "#ecosystem" },
      { label: "AI Skills", href: "/en/skills" },
      { label: "Contact", href: "/en/contact" },
    ],
  },
];

function StudioFooter() {
  return (
    <footer className={`${wrap} pb-12 pt-20`}>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div className="flex flex-col gap-5">
          <a href="#spotlight" className="flex items-center gap-2.5 font-display text-[16px] font-semibold">
            <span aria-hidden className="grid h-7 w-7 place-items-center rounded-[8px] bg-[#0057C3] text-[13px] text-[#F6F8FC]">
              D
            </span>
            Depup Studio
          </a>
          <p className="font-display text-[22px] font-semibold leading-[1.25] tracking-[-0.015em]">
            Independent by nature.
            <br />
            <span className="text-[#5E6A80]">Connected by design.</span>
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {FOOTER.map((col) => (
            <div key={col.title} className="flex flex-col gap-3 text-[14px]">
              <h3 className="text-[13px] font-semibold">{col.title}</h3>
              {col.links.map((l) => (
                <SmartLink key={l.label} href={l.href} className="w-fit text-[#4F5B70] transition-colors hover:text-[#0A1428]">
                  {l.label}
                </SmartLink>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.07] pt-6 text-[13px] text-[#4F5B70]">
        <span>© 2026 Depup Studio. Made with intent.</span>
        <div className="flex gap-6">
          <Link href="/privacy" className="hover:text-[#0A1428]">
            Privacy
          </Link>
          <Link href="/en/contact" className="hover:text-[#0A1428]">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}

/* ---------- page ---------- */

export function StudioHome() {
  const preference = useMotionEnabled();
  const [canvasUnavailable, setCanvasUnavailable] = useState(false);
  const onUnavailable = useCallback(() => setCanvasUnavailable(true), []);
  const animated = preference === true && !canvasUnavailable;
  useReveal(animated);
  return (
    <div data-motion={preference === null ? "pending" : animated ? "full" : "static"} className="st-root min-h-screen bg-[#F6F8FC] font-sans text-[#0A1428] antialiased selection:bg-[#0057C3] selection:text-[#F6F8FC]">
      <a
        href="#main"
        className="fixed left-4 top-3 z-[100] -translate-y-20 rounded-full bg-[#0057C3] px-5 py-3 text-[14px] font-medium text-white shadow-lg transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <StudioNav animated={animated} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Spotlight animated={animated} onUnavailable={onUnavailable} />
        <div className="st-scene-slot">{animated && <Constellation systems={SYSTEMS} onUnavailable={onUnavailable} />}</div>
        <Ecosystem />
        <Engineering />
        <Updates />
        <FieldNotes />
        <Faq />
        <Mission />
      </main>
      <StudioFooter />
    </div>
  );
}

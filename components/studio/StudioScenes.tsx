"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, X } from "lucide-react";
import { isLiteMotionDevice } from "@/lib/motion";
import { ACCENT_HEX, type SystemItem } from "@/lib/studio-data";
import { AppIcon, APP_LOGOS, safeHref, SmartLink } from "./studio-ui";

function animateInView(
  element: HTMLElement,
  draw: (elapsed: number) => void,
  rootMargin = "0px",
  frameInterval = 0,
  onActive?: (active: boolean) => void,
) {
  let frame = 0;
  let timer: number | undefined;
  let previous = 0;
  let inView = false;
  const request = () => {
    if (frame || timer !== undefined || !inView || document.hidden) return;
    if (frameInterval > 0) {
      // Leave roughly one display refresh for requestAnimationFrame after the delay.
      timer = window.setTimeout(() => {
        timer = undefined;
        if (inView && !document.hidden) frame = requestAnimationFrame(tick);
      }, Math.max(0, frameInterval - 16));
    } else {
      frame = requestAnimationFrame(tick);
    }
  };
  const tick = (now: number) => {
    frame = 0;
    draw(previous ? Math.min(64, now - previous) : 16);
    previous = now;
    request();
  };
  const sync = () => {
    const active = inView && !document.hidden;
    onActive?.(active);
    if (active) {
      request();
    } else {
      cancelAnimationFrame(frame);
      if (timer !== undefined) window.clearTimeout(timer);
      frame = 0;
      timer = undefined;
      previous = 0;
    }
  };
  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    sync();
  }, { rootMargin });
  observer.observe(element);
  document.addEventListener("visibilitychange", sync);
  return () => {
    observer.disconnect();
    document.removeEventListener("visibilitychange", sync);
    cancelAnimationFrame(frame);
    if (timer !== undefined) window.clearTimeout(timer);
    onActive?.(false);
  };
}

const SPARKS = [
  { x: 9, y: 26, s: 22, d: 0 },
  { x: 90, y: 20, s: 16, d: -1.6 },
  { x: 86, y: 66, s: 26, d: -3.1 },
  { x: 13, y: 72, s: 14, d: -2.2 },
  { x: 72, y: 9, s: 12, d: -4 },
];

/* A sea of clouds at dawn: three parallax layers of soft cumulus lit from behind in Depup blue. */
const CLOUD_LAYERS = [
  { count: 8, scale: 0.55, y: 0.8, speed: 7, alpha: 0.6, tint: "150,160,255", blur: 6, par: 6 },
  { count: 7, scale: 0.85, y: 0.88, speed: 12, alpha: 0.82, tint: "110,170,255", blur: 2, par: 12 },
  { count: 6, scale: 1.25, y: 0.98, speed: 18, alpha: 0.97, tint: "80,190,255", blur: 1.5, par: 22 },
];

function makeCloudSprite(seed: number, tint: string) {
  const w = 520;
  const h = 260;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  const rnd = seeded(seed);
  const puff = (x: number, y: number, r: number, a: number) => {
    const gr = g.createRadialGradient(x, y - r * 0.25, 0, x, y, r);
    gr.addColorStop(0, `rgba(255,255,255,${a})`);
    gr.addColorStop(0.55, `rgba(255,255,255,${a * 0.6})`);
    gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  };
  g.filter = "blur(5px)";
  // body: many overlapping soft puffs, taller toward the middle, flat underneath
  for (let i = 0; i < 70; i++) {
    const u = 0.08 + 0.84 * rnd();
    const bump = Math.pow(Math.sin(u * Math.PI), 1.3);
    const r = h * (0.07 + 0.17 * bump) * (0.6 + 0.6 * rnd());
    const y = h * 0.72 - bump * h * 0.38 * Math.pow(rnd(), 0.7);
    puff(u * w, Math.min(y, h * 0.74), r, 0.55 + 0.35 * rnd());
  }
  // wispy edges
  for (let i = 0; i < 24; i++) {
    const u = rnd() < 0.5 ? 0.02 + 0.2 * rnd() : 0.78 + 0.2 * rnd();
    puff(u * w, h * (0.62 + 0.1 * rnd()), h * (0.05 + 0.07 * rnd()), 0.35);
  }
  g.filter = "none";
  // light from above, shade underneath in the layer tint
  g.globalCompositeOperation = "source-atop";
  const shade = g.createLinearGradient(0, h * 0.3, 0, h * 0.85);
  shade.addColorStop(0, "rgba(255,255,255,0)");
  shade.addColorStop(0.55, `rgba(${tint},0.18)`);
  shade.addColorStop(1, `rgba(${tint},0.5)`);
  g.fillStyle = shade;
  g.fillRect(0, 0, w, h);
  const sunlit = g.createRadialGradient(w * 0.5, h * 0.15, 0, w * 0.5, h * 0.15, w * 0.45);
  sunlit.addColorStop(0, "rgba(255,255,255,0.55)");
  sunlit.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = sunlit;
  g.fillRect(0, 0, w, h);
  return c;
}

function GeminiSpark({ size, className, style }: { size: number; className?: string; style?: CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden className={className} style={style}>
      <defs>
        <linearGradient id="st-spark" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#5CE1FF" />
          <stop offset="0.5" stopColor="#1F6FEB" />
          <stop offset="1" stopColor="#7C4DFF" />
        </linearGradient>
      </defs>
      <path d="M12 0C12 6.6 17.4 12 24 12C17.4 12 12 17.4 12 24C12 17.4 6.6 12 0 12C6.6 12 12 6.6 12 0Z" fill="url(#st-spark)" />
    </svg>
  );
}

export function HeroAurora({ onUnavailable }: { onUnavailable: () => void }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const blobsRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!host || !canvas) return;
    if (!ctx) { onUnavailable(); return; }
    const lite = isLiteMotionDevice();
    let W = 0;
    let H = 0;
    let DPR = 1;
    let time = 0;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0, px: -999, py: -999, tpx: -999, tpy: -999 };

    const size = () => {
      W = host.clientWidth;
      H = host.clientHeight;
      DPR = 1; // clouds are soft; full-resolution canvas costs more than it shows
      canvas.width = Math.round(W * DPR);
      canvas.height = Math.round(H * DPR);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
    };

    // Bake each layer's blur into its sprites once, so drawing a frame is just a few image copies.
    const bake = (src: HTMLCanvasElement, blur: number) => {
      if (!blur) return src;
      const pad = blur * 3;
      const c = document.createElement("canvas");
      c.width = src.width + pad * 2;
      c.height = src.height + pad * 2;
      const g = c.getContext("2d")!;
      g.filter = `blur(${blur * 1.6}px)`;
      g.drawImage(src, pad, pad);
      const out = document.createElement("canvas");
      out.width = src.width;
      out.height = src.height;
      out.getContext("2d")!.drawImage(c, pad, pad, src.width, src.height, 0, 0, src.width, src.height);
      return out;
    };
    const spriteCount = lite ? 2 : 4;
    const sprites = CLOUD_LAYERS.map((L, li) =>
      Array.from({ length: spriteCount }, (_, k) => bake(makeCloudSprite(900 + li * 31 + k * 7, L.tint), L.blur))
    );
    const rndC = seeded(31337);
    const clouds = CLOUD_LAYERS.map((L, li) => {
      const count = lite ? Math.max(3, Math.ceil(L.count * 0.55)) : L.count;
      return Array.from({ length: count }, (_, k) => ({
        x: (k + rndC() * 0.6) / count,
        dy: (rndC() - 0.5) * 0.05,
        s: 0.8 + rndC() * 0.5,
        img: sprites[li][Math.floor(rndC() * spriteCount)],
        flip: rndC() < 0.5,
      }));
    });

    const draw = () => {
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const small = W < 640;

      CLOUD_LAYERS.forEach((L, li) => {
        const cw = (small ? W * 0.75 : W * 0.32) * L.scale;
        const ch = cw / 2;
        const span = W + cw * 1.2;
        ctx.globalAlpha = L.alpha;
        for (const cl of clouds[li]) {
          const w = cw * cl.s;
          const h = ch * cl.s;
          const x = ((((cl.x * span + (time / 1000) * L.speed) % span) + span) % span) - cw * 0.6 + mouse.x * -L.par;
          const y = (L.y + cl.dy) * H - h * 0.7 + mouse.y * -L.par * 0.4 + Math.sin(time * 0.0004 + cl.x * 9) * 3;
          if (cl.flip) {
            ctx.save();
            ctx.translate(x + w, y);
            ctx.scale(-1, 1);
            ctx.drawImage(cl.img, 0, 0, w, h);
            ctx.restore();
          } else {
            ctx.drawImage(cl.img, x, y, w, h);
          }
        }
      });
      ctx.filter = "none";
      ctx.globalAlpha = 1;
    };

    const tick = (dt: number) => {
      time += dt;
      const ease = 1 - Math.exp(-dt / 400);
      mouse.x += (mouse.tx - mouse.x) * ease;
      mouse.y += (mouse.ty - mouse.y) * ease;
      const ease2 = 1 - Math.exp(-dt / 160);
      mouse.px += (mouse.tpx - mouse.px) * ease2;
      mouse.py += (mouse.tpy - mouse.py) * ease2;
      if (blobsRef.current) blobsRef.current.style.transform = `translate3d(${mouse.x * -24}px, ${mouse.y * -18}px, 0)`;
      if (cursorRef.current) cursorRef.current.style.transform = `translate3d(${mouse.px - 260}px, ${mouse.py - 260}px, 0)`;
      draw();
    };

    const onMove = (e: PointerEvent) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
      const r = host.getBoundingClientRect();
      mouse.tpx = e.clientX - r.left;
      mouse.tpy = e.clientY - r.top;
      if (mouse.px < -900) {
        mouse.px = mouse.tpx;
        mouse.py = mouse.tpy;
      }
      if (cursorRef.current) cursorRef.current.style.opacity = "1";
    };

    size();
    draw();
    const stop = animateInView(host, tick, "0px", lite ? 1000 / 30 : 0, (active) => host.classList.toggle("is-visible", active));
    window.addEventListener("resize", size);
    if (!lite) window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      stop();
      window.removeEventListener("resize", size);
      if (!lite) window.removeEventListener("pointermove", onMove);
    };
  }, [onUnavailable]);

  return (
    <div
      ref={wrapRef}
      aria-hidden
      className="st-hero pointer-events-none absolute inset-x-0 top-0 h-[100svh] min-h-[640px] overflow-hidden"
      style={{ maskImage: "linear-gradient(to bottom, #000 90%, transparent)", WebkitMaskImage: "linear-gradient(to bottom, #000 90%, transparent)" }}
    >
      <div ref={blobsRef} className="absolute inset-0 will-change-transform">
        <span className="st-blob st-blob-a" />
        <span className="st-blob st-blob-b" />
        <span className="st-blob st-blob-c" />
        <span className="st-blob st-blob-d" />
      </div>
      <div
        ref={cursorRef}
        className="absolute left-0 top-0 h-[520px] w-[520px] rounded-full opacity-0 transition-opacity duration-700"
        style={{ background: "radial-gradient(closest-side, rgba(92,225,255,0.28), rgba(31,111,235,0.12) 45%, rgba(31,111,235,0) 75%)" }}
      />
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(60% 55% at 50% 98%, rgba(255,255,255,0.95) 0%, rgba(170,225,255,0.6) 18%, rgba(92,150,255,0.22) 45%, rgba(92,120,255,0) 100%)" }}
      />
      <canvas ref={canvasRef} className="absolute inset-0" />
      {SPARKS.map((sp, i) => (
        <GeminiSpark
          key={i}
          size={sp.s}
          className="st-spark absolute"
          style={{ left: `${sp.x}%`, top: `${sp.y}%`, animationDelay: `${sp.d}s` }}
        />
      ))}
      <div className="absolute inset-0" style={{ background: "radial-gradient(50% 42% at 50% 42%, rgba(246,248,252,0.78), rgba(246,248,252,0) 78%)" }} />
    </div>
  );
}

const shortName = (name: string) => name.split(" & ")[0].replace(/ Dev Edition$/, "");

const tileColor = (hex: string) => (hex.toLowerCase() === "#e2e2e6" ? "#8AB4FF" : hex);

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const range = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));

const HOLO = "#5CE1FF";

/* Galaxy: stars in spiral arms, an accretion disk and nebula clouds, drawn on one canvas. */
type Star = { r: number; a: number; y: number; size: number; tw: number };
const STAR_COLORS = ["#FFF6E6", "#BFE6FF", "#7FA8FF", "#B59BFF"];
const DISK_COLORS = ["#FFFFFF", "#CDEFFF", "#8FD3FF", "#C9B5FF"];
const NEBULA = [
  { c: "31,111,235", x: -0.35, y: -0.1, r: 0.9 },
  { c: "124,77,255", x: 0.4, y: 0.12, r: 0.8 },
  { c: "92,225,255", x: 0.05, y: 0.25, r: 0.6 },
  { c: "11,58,140", x: -0.1, y: -0.35, r: 1.1 },
  { c: "160,120,255", x: -0.55, y: 0.3, r: 0.55 },
  { c: "60,150,255", x: 0.6, y: -0.3, r: 0.6 },
];

const gauss = (rnd: () => number) => {
  const u = rnd() || 1e-6;
  const v = rnd();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
};
const seeded = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

function makeGalaxy(count: number, diskCount: number, dustCount = 260) {
  const rnd = seeded(20261125);
  const arms = 3;
  const groups: Star[][] = STAR_COLORS.map(() => []);
  for (let i = 0; i < count; i++) {
    const t = Math.pow(rnd(), 0.7);
    const r = 0.1 + 0.9 * t;
    const arm = i % arms;
    const a = (arm * Math.PI * 2) / arms + r * 4.4 + gauss(rnd) * 0.32 * (1 - 0.35 * t);
    const ci = t < 0.18 ? 0 : t < 0.5 ? (rnd() < 0.6 ? 1 : 0) : t < 0.8 ? (rnd() < 0.6 ? 2 : 1) : rnd() < 0.55 ? 3 : 2;
    groups[ci].push({ r, a, y: gauss(rnd) * 0.03 * (1 - 0.5 * t), size: rnd() < 0.05 ? 2 : 0.7 + rnd() * 0.9, tw: rnd() * Math.PI * 2 });
  }
  const disk: Star[][] = DISK_COLORS.map(() => []);
  for (let i = 0; i < diskCount; i++) {
    const r = 1.2 + Math.pow(rnd(), 2.2) * 2.2; // in black-hole radii, dense near the hole
    disk[Math.floor(rnd() * DISK_COLORS.length)].push({ r, a: rnd() * Math.PI * 2, y: gauss(rnd) * 0.04, size: 0.8 + rnd() * 1.2, tw: rnd() * Math.PI * 2 });
  }
  const dust: (Star & { c: number })[] = [];
  for (let i = 0; i < dustCount; i++) {
    const t = Math.pow(rnd(), 0.85);
    const r = 0.12 + 0.85 * t;
    const arm = i % arms;
    dust.push({
      r,
      a: (arm * Math.PI * 2) / arms + r * 4.4 + gauss(rnd) * 0.22,
      y: gauss(rnd) * 0.02,
      size: 0.05 + rnd() * 0.09,
      tw: rnd() * Math.PI * 2,
      c: t < 0.3 ? 0 : t < 0.65 ? 1 : 2,
    });
  }
  return { groups, disk, dust };
}

function makeBlob(rgb: string) {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, `rgba(${rgb},0.55)`);
  grad.addColorStop(0.45, `rgba(${rgb},0.18)`);
  grad.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  return c;
}

export function Constellation({ systems, onUnavailable }: { systems: SystemItem[]; onUnavailable: () => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tileRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const orbRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const iconRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const glassRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const copyA = useRef<HTMLDivElement>(null);
  const copyB = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const n = systems.length;
  const [selected, setSelected] = useState<number | null>(null);
  const selectedRef = useRef<number | null>(null);
  const fx = useRef<{ wave: (x: number, y: number, power?: number, color?: string) => void }>({ wave: () => {} });
  useEffect(() => {
    selectedRef.current = selected;
    if (selected === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!section || !stage || !canvas) return;
    if (!ctx) { onUnavailable(); return; }
    const lite = isLiteMotionDevice();

    let cur = 0;
    let yawT = 0;
    let time = 0;
    let W = 0;
    let H = 0;
    let CY = 0;
    let R = 300; // app orbit radius
    let G = 500; // galaxy radius
    let BH = 60; // black-hole radius
    let DPR = 1;
    let orbitScale = 1;
    const F = 900;
    let nodes: { a: number; r: number; ex: number; ey: number }[] = [];
    const galaxy = lite ? makeGalaxy(700, 0, 70) : makeGalaxy(2600, 0);
    const dustImgs = ["120,200,255", "60,120,255", "150,110,255"].map(makeBlob);
    const blobs = lite ? [] : NEBULA.map((b) => ({ ...b, img: makeBlob(b.c) }));

    // Click effects: shockwaves that push stars, spark bursts and a black-hole flare.
    type Puff = { a: number; d: number; s: number; o: number; c: number };
    const waves: { x: number; y: number; t: number; power: number; color: string; puffs: Puff[] }[] = [];
    const clickImgs = lite ? dustImgs : ["160,225,255", "90,150,255", "170,140,255"].map(makeBlob);
    const WAVE_MS = 1500;
    let clickR = 170;
    const waveRadius = (age: number, power: number) => clickR * power * (1 - Math.pow(1 - Math.min(1, age / WAVE_MS), 3));
    const makePuffs = (count: number): Puff[] =>
      Array.from({ length: count }, () => ({
        a: Math.random() * Math.PI * 2,
        d: 0.25 + Math.random() * 0.75,
        s: 0.5 + Math.random() * 0.7,
        o: 0.5 + Math.random() * 0.5,
        c: Math.floor(Math.random() * 3),
      }));
    let sparks: { x: number; y: number; vx: number; vy: number; life: number; color: string }[] = [];
    let flare = 0;
    fx.current.wave = (x, y, power = 1, color = HOLO) => {
      waves.push({ x, y, t: time, power, color, puffs: makePuffs(lite ? 5 : 9) });
      if (waves.length > 5) waves.shift();
      const count = Math.round((lite ? 10 : 18) * power);
      for (let k = 0; k < count; k++) {
        const a = Math.random() * Math.PI * 2;
        const v = (0.03 + Math.random() * 0.13) * power;
        sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, color: Math.random() < 0.45 ? "#FFFFFF" : color });
      }
      if (Math.hypot(x - W / 2, y - CY) < BH * 2.4) {
        flare = 1;
        waves.push({ x: W / 2, y: CY, t: time + 120, power: 1.3, color: "#BFE6FF", puffs: makePuffs(12) });
      }
    };

    const computeLayout = () => {
      W = stage.clientWidth;
      H = stage.clientHeight;
      const small = W < 640;
      orbitScale = small ? 0.7 : 1;
      CY = H * 0.57;
      R = small ? Math.min(W * 0.4, 165) : Math.min(W * 0.3, 400);
      G = small ? Math.max(W, H) * 0.55 : Math.max(W * 0.5, 620);
      BH = small ? 28 : 52;
      clickR = small ? 110 : 170;
      DPR = lite ? 1 : Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(W * DPR);
      canvas.height = Math.round(H * DPR);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      const tile = small ? 60 : 76;
      const gap = small ? 26 : 40;
      const cols = Math.min(n, small ? 3 : Math.min(6, Math.ceil(Math.sqrt(n * 1.8))));
      const rows = Math.ceil(n / cols);
      const cell = tile + gap;
      const outer = n <= 4 ? n : Math.ceil(n * 0.6);
      nodes = systems.map((_, i) => {
        const onOuter = i < outer;
        const k = onOuter ? i : i - outer;
        const count = onOuter ? outer : Math.max(1, n - outer);
        const row = Math.floor(i / cols);
        const inRow = row === rows - 1 ? n - row * cols : cols;
        return {
          a: (k / count) * Math.PI * 2 + (onOuter ? 0 : Math.PI / count),
          r: onOuter ? 1 : 0.62,
          ex: ((i % cols) - (inRow - 1) / 2) * cell,
          ey: (row - (rows - 1) / 2) * (cell + (small ? 14 : 18)) + (small ? -10 : 0),
        };
      });
    };

    const targetProgress = () => {
      const rect = section.getBoundingClientRect();
      const total = section.offsetHeight - window.innerHeight;
      return clamp01(-rect.top / Math.max(1, total));
    };

    // Accretion disk rings: random dash pattern per ring gives moving streaks.
    const RINGS = lite ? 24 : 52;
    const diskRings = Array.from({ length: RINGS }, (_, k) => {
      const rnd = seeded(7 + k * 13);
      return { u: k / (RINGS - 1), dash: 1.2 + rnd() * 2.2, gap: 0.02 + rnd() * 0.12, phase: rnd() * 1000 };
    });
    const HALO = lite ? 10 : 22;
    const haloRings = Array.from({ length: HALO }, (_, k) => {
      const rnd = seeded(101 + k * 7);
      return { u: k / (HALO - 1), dash: 1.4 + rnd() * 2.4, gap: 0.02 + rnd() * 0.1, phase: rnd() * 1000 };
    });
    const tone = (u: number) => {
      // white-hot inside, Depup blue and violet toward the edge
      const stops: [number, number, number][] = [
        [255, 255, 255],
        [214, 238, 255],
        [140, 196, 255],
        [92, 124, 255],
        [124, 77, 255],
      ];
      const x = Math.min(0.999, Math.max(0, u)) * (stops.length - 1);
      const i = Math.floor(x);
      const f = x - i;
      const A = stops[i];
      const B = stops[i + 1];
      return [A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f, A[2] + (B[2] - A[2]) * f].map(Math.round).join(",");
    };

    const drawBlackHole = (x: number, y: number, bh: number, alpha: number, c: CanvasRenderingContext2D = ctx) => {
      const INNER = 1.5;
      const OUTER = 5.8;
      const FLAT = 0.13;
      c.save();
      c.translate(x, y);
      c.rotate(-0.09);
      c.globalCompositeOperation = "lighter";

      const glow = c.createRadialGradient(0, 0, bh * 0.95, 0, 0, bh * 6.5);
      glow.addColorStop(0, "rgba(220,240,255,0.22)");
      glow.addColorStop(0.25, "rgba(110,160,255,0.16)");
      glow.addColorStop(1, "rgba(60,80,255,0)");
      c.globalAlpha = alpha;
      c.fillStyle = glow;
      c.fillRect(-bh * 6.5, -bh * 6.5, bh * 13, bh * 13);

      const strokeRing = (r: number, ry: number, from: number, to: number, u: number, a: number, seed: { dash: number; gap: number; phase: number }, width: number) => {
        const col = tone(u);
        // Doppler beaming: the side moving toward us (left) is brighter.
        const g = c.createLinearGradient(-r, 0, r, 0);
        g.addColorStop(0, `rgba(${col},${Math.min(1, a * 1.4)})`);
        g.addColorStop(0.5, `rgba(${col},${a})`);
        g.addColorStop(1, `rgba(${col},${a * 0.35})`);
        c.strokeStyle = g;
        c.lineWidth = width;
        c.setLineDash([r * seed.dash, r * seed.gap]);
        c.lineDashOffset = -(time * 0.05 * Math.sqrt((bh * 2) / r) + seed.phase);
        c.beginPath();
        c.ellipse(0, 0, r, ry, 0, from, to);
        c.stroke();
      };

      const step = ((OUTER - INNER) * bh) / diskRings.length;
      const disk = (front: boolean) => {
        for (const ring of diskRings) {
          const r = bh * (INNER + (OUTER - INNER) * Math.pow(ring.u, 1.35));
          const a = alpha * (0.03 + 0.3 * Math.pow(1 - ring.u, 1.8));
          strokeRing(r, r * FLAT, front ? 0 : Math.PI, front ? Math.PI : Math.PI * 2, ring.u * 0.95, a, ring, Math.max(1, step * 1.1));
        }
      };

      // 1. far side of the disk, behind the hole
      disk(false);
      // 2. lensed image of the far side, bent up over the top of the shadow
      for (const ring of haloRings) {
        const r = bh * (1.05 + 0.75 * Math.pow(ring.u, 1.15));
        const a = alpha * (0.1 + 0.75 * Math.pow(1 - ring.u, 1.3));
        strokeRing(r, r * 0.98, Math.PI - 0.28, Math.PI * 2 + 0.28, ring.u * 0.8, a, ring, Math.max(1.2, bh * 0.075));
      }
      // soft glow behind the lensed arc
      const arcGlow = c.createRadialGradient(0, 0, bh * 1.02, 0, 0, bh * 1.9);
      arcGlow.addColorStop(0, "rgba(225,242,255,0.5)");
      arcGlow.addColorStop(1, "rgba(120,170,255,0)");
      c.globalAlpha = alpha;
      c.fillStyle = arcGlow;
      c.beginPath();
      c.arc(0, 0, bh * 1.9, Math.PI, Math.PI * 2);
      c.fill();
      // 3. fainter secondary image under the bottom
      for (let k = 0; k < 6; k++) {
        const r = bh * (1.05 + 0.05 * k);
        strokeRing(r, r * 0.97, 0.15, Math.PI - 0.15, 0.1 + k * 0.08, alpha * (0.28 - k * 0.04), haloRings[k], bh * 0.05);
      }
      c.setLineDash([]);

      // 4. the shadow itself
      c.globalCompositeOperation = "source-over";
      const shade = c.createRadialGradient(0, 0, bh * 0.7, 0, 0, bh * 1.02);
      shade.addColorStop(0, "rgba(0,0,0,1)");
      shade.addColorStop(0.92, "rgba(0,0,0,1)");
      shade.addColorStop(1, "rgba(0,0,0,0.6)");
      c.globalAlpha = Math.min(1, alpha * 1.2);
      c.fillStyle = shade;
      c.beginPath();
      c.arc(0, 0, bh * 1.02, 0, Math.PI * 2);
      c.fill();

      // 5. photon ring hugging the shadow
      c.globalCompositeOperation = "lighter";
      c.globalAlpha = alpha;
      c.shadowColor = "rgba(190,230,255,0.9)";
      c.shadowBlur = bh * 0.35;
      c.strokeStyle = "rgba(240,250,255,0.95)";
      c.lineWidth = Math.max(1, bh * 0.035);
      c.beginPath();
      c.arc(0, 0, bh * 1.03, 0, Math.PI * 2);
      c.stroke();
      c.shadowBlur = 0;

      // 6. near side of the disk, crossing in front of the hole
      disk(true);
      c.setLineDash([]);
      c.restore();
      c.globalCompositeOperation = "lighter";
    };

    const drawGalaxy = (p: number, tilt: number, boot: number, gather: number, flash: number) => {
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);
      const cx = W / 2;
      const spin = time * 0.00009 + p * 0.9;
      const gScale = (0.55 + 0.45 * boot) * (1 + 0.35 * gather);
      const gAlpha = boot * (1 - 0.6 * gather);

      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";

      // Nebula clouds drift slowly.
      blobs.forEach((b, i) => {
        const dx = Math.sin(time * 0.00006 + i * 1.7) * 30;
        const dy = Math.cos(time * 0.00005 + i) * 20;
        const size = b.r * G * 1.6 * gScale;
        ctx.globalAlpha = (0.25 + 0.2 * boot) * (1 - 0.3 * gather);
        ctx.drawImage(b.img, cx + b.x * G * gScale - size / 2 + dx, CY + b.y * G * 0.6 * gScale - size / 2 + dy, size, size);
      });

      const project = (ox: number, oy: number, oz: number) => {
        const y1 = oy * cosT + oz * sinT;
        const zz = -oy * sinT + oz * cosT;
        const s = F / (F + zz);
        return { x: cx + ox * s, y: CY + y1 * s, s, zz };
      };

      // Soft dust clouds trace the arms.
      for (const d of galaxy.dust) {
        const ang = d.a + spin / (0.25 + d.r);
        const rr = d.r * G * gScale;
        const P = project(Math.cos(ang) * rr, Math.sin(ang) * rr, d.y * G);
        const size = d.size * G * gScale * P.s * 2;
        ctx.globalAlpha = gAlpha * 0.22 * (0.7 + 0.3 * Math.sin(time * 0.0007 + d.tw));
        ctx.drawImage(dustImgs[d.c], P.x - size / 2, P.y - size * 0.35, size, size * 0.7);
      }

      // Spiral arms: inner stars orbit faster (differential rotation).
      galaxy.groups.forEach((group, gi) => {
        ctx.fillStyle = STAR_COLORS[gi];
        for (const st of group) {
          const ang = st.a + spin / (0.25 + st.r);
          const rr = st.r * G * gScale;
          const P = project(Math.cos(ang) * rr, Math.sin(ang) * rr, st.y * G);
          let sx = P.x;
          let sy = P.y;
          for (const w of waves) {
            const age = time - w.t;
            if (age < 0) continue;
            const dx = sx - w.x;
            const dy = sy - w.y;
            const d = Math.hypot(dx, dy) || 1;
            const band = Math.exp(-((d - waveRadius(age, w.power)) ** 2) / 1600);
            const push = band * Math.max(0, 1 - age / WAVE_MS) * 12 * w.power;
            sx += (dx / d) * push;
            sy += (dy / d) * push;
          }
          const tw = 0.65 + 0.35 * Math.sin(time * 0.003 + st.tw);
          ctx.globalAlpha = Math.min(1, gAlpha * tw * Math.min(1, 0.5 + 0.6 * P.s) * (0.75 + 0.6 * (1 - st.r)));
          const sz = st.size * P.s;
          ctx.fillRect(sx - sz / 2, sy - sz / 2, sz, sz);
        }
      });

      // Gargantua-style black hole: lensed disk around a dark shadow.
      const bh = BH * (1 - gather) * (0.55 + 0.45 * boot);
      if (bh > 0.5) {
        const r = bh * (1 + 0.1 * flare);
        const a = boot * (1 - 0.4 * gather);
        drawBlackHole(cx, CY, r, a);
      }
      if (flare > 0.01 && bh > 0.5) {
        const fg = ctx.createRadialGradient(cx, CY, bh, cx, CY, bh * 7);
        fg.addColorStop(0, `rgba(230,245,255,${0.55 * flare})`);
        fg.addColorStop(0.3, `rgba(92,160,255,${0.25 * flare})`);
        fg.addColorStop(1, "rgba(60,80,255,0)");
        ctx.globalAlpha = 1;
        ctx.fillStyle = fg;
        ctx.fillRect(cx - bh * 7, CY - bh * 7, bh * 14, bh * 14);
      }

      // Click puffs: soft nebula clouds that bloom in the galaxy plane and fade.
      for (const w of waves) {
        const age = time - w.t;
        const k = age / WAVE_MS;
        if (age < 0 || k >= 1) continue;
        const r = waveRadius(age, w.power);
        const fade = Math.pow(1 - k, 1.5);
        const flat = Math.max(0.4, cosT);
        const core = ctx.createRadialGradient(w.x, w.y, 0, w.x, w.y, Math.max(1, r * 0.9));
        core.addColorStop(0, `rgba(235,248,255,${0.65 * fade})`);
        core.addColorStop(0.4, `rgba(120,190,255,${0.2 * fade})`);
        core.addColorStop(1, "rgba(80,120,255,0)");
        ctx.globalAlpha = 1;
        ctx.fillStyle = core;
        ctx.save();
        ctx.translate(w.x, w.y);
        ctx.scale(1, flat);
        ctx.translate(-w.x, -w.y);
        ctx.beginPath();
        ctx.arc(w.x, w.y, Math.max(1, r * 0.9), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        for (const pf of w.puffs) {
          const dist = r * pf.d;
          const px = w.x + Math.cos(pf.a + k * 0.6) * dist;
          const py = w.y + Math.sin(pf.a + k * 0.6) * dist * flat;
          const size = 30 + r * pf.s;
          ctx.globalAlpha = Math.min(1, fade * 0.85 * pf.o * w.power);
          ctx.drawImage(clickImgs[pf.c], px - size / 2, py - (size * flat) / 2, size, size * flat);
        }
      }
      ctx.shadowBlur = 0;
      for (const sp of sparks) {
        ctx.globalAlpha = sp.life;
        ctx.fillStyle = sp.color;
        const z = 1.2 + 2.4 * sp.life;
        ctx.fillRect(sp.x - z / 2, sp.y - z / 2, z, z);
      }

      if (flash > 0.01) {
        const f = ctx.createRadialGradient(cx, CY, 0, cx, CY, Math.max(W, H) * 0.6);
        f.addColorStop(0, `rgba(200,235,255,${0.55 * flash})`);
        f.addColorStop(0.25, `rgba(92,160,255,${0.22 * flash})`);
        f.addColorStop(1, "rgba(0,0,0,0)");
        ctx.globalAlpha = 1;
        ctx.fillStyle = f;
        ctx.fillRect(0, 0, W, H);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    };

    const render = () => {
      const p = cur;
      const boot = easeInOut(range(p, 0, 0.16));
      const rise = easeInOut(range(p, 0.38, 0.64));
      const gather = easeInOut(range(p, 0.6, 0.88));
      const material = easeInOut(range(p, 0.68, 0.9));
      const settle = range(p, 0.84, 0.96);
      const spin = 1 - easeInOut(range(p, 0.5, 0.78));
      const flashT = range(p, 0.58, 0.76);
      const flash = Math.sin(flashT * Math.PI) * 0.9;
      const tilt = 1.2 - 0.78 * rise; // ~69deg -> ~24deg: the galaxy turns toward you
      const yaw = yawT + p * 2.4;
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);

      drawGalaxy(p, tilt, boot, gather, flash);

      nodes.forEach((N, i) => {
        const a = N.a + yaw;
        const ox = Math.cos(a) * R * N.r;
        const oy = Math.sin(a) * R * N.r;
        const bob = Math.sin(time * 0.0011 + i * 1.3) * 6 * spin;
        const zz = -oy * sinT;
        const s = F / (F + zz);
        const px = ox * s;
        const py = oy * cosT * s + bob;
        const x = px + (N.ex - px) * gather;
        const y = py + (N.ey - py) * gather;
        const front = (Math.sin(a) * N.r + 1) / 2;
        const sc = (s * orbitScale * (0.78 + 0.22 * front) * (1 - gather) + gather) * (0.3 + 0.7 * boot);
        const sel = selectedRef.current;
        const op = boot * ((1 - gather) * (0.3 + 0.7 * front) + gather) * (sel !== null && sel !== i ? 0.35 : 1);
        const el = tileRefs.current[i];
        if (el) {
          el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${sc * (sel === i ? 1.22 : 1)})`;
          el.style.opacity = String(op);
          el.style.zIndex = String(Math.round(100 + front * 100));
        }
        const orb = orbRefs.current[i];
        if (orb) orb.style.borderRadius = `${50 - 21 * material}%`;
        const ic = iconRefs.current[i];
        if (ic) ic.style.opacity = String(0.55 + 0.45 * material);
        const gl = glassRefs.current[i];
        if (gl) gl.style.opacity = String(1 - material);
        const lb = labelRefs.current[i];
        if (lb) lb.style.opacity = String(settle);
      });

      const tOut = easeInOut(range(p, 0.43, 0.5));
      const tIn = easeInOut(range(p, 0.5, 0.58));
      if (copyA.current) {
        copyA.current.style.opacity = String(1 - tOut);
        copyA.current.style.transform = `translate3d(0, ${-22 * tOut}px, 0)`;
        copyA.current.style.filter = `blur(${6 * tOut}px)`;
      }
      if (copyB.current) {
        copyB.current.style.opacity = String(tIn);
        copyB.current.style.transform = `translate3d(0, ${22 * (1 - tIn)}px, 0)`;
        copyB.current.style.filter = `blur(${6 * (1 - tIn)}px)`;
      }
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
    };

    const tick = (dt: number) => {
      time += dt;
      const target = targetProgress();
      // Damped follow keeps motion smooth even when the wheel jumps.
      cur += (target - cur) * (1 - Math.exp(-dt / 150));
      if (Math.abs(target - cur) < 0.0005) cur = target;
      yawT += dt * 0.0002 * (1 - easeInOut(range(cur, 0.5, 0.78))) * (selectedRef.current === null ? 1 : 0.15);
      flare *= Math.exp(-dt / 520);
      for (let k = waves.length - 1; k >= 0; k--) if (time - waves[k].t > WAVE_MS + 200) waves.splice(k, 1);
      const drag = Math.pow(0.93, dt / 16);
      for (const sp of sparks) {
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.vx *= drag;
        sp.vy *= drag;
        sp.life -= dt / 950;
      }
      sparks = sparks.filter((sp) => sp.life > 0);
      render();
    };

    computeLayout();
    cur = targetProgress();
    render();

    const stop = animateInView(section, tick, "200px 0px", lite ? 1000 / 30 : 0);
    const onResize = () => {
      computeLayout();
      render();
    };
    window.addEventListener("resize", onResize);
    return () => {
      stop();
      window.removeEventListener("resize", onResize);
    };
  }, [n, systems, onUnavailable]);

  return (
    <section ref={sectionRef} aria-label="The Depup ecosystem" className="relative h-[280vh] bg-[#02060F] text-[#F3F6FC] md:h-[330vh]">
      <div
        ref={stageRef}
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest("[data-orb],[data-card],a,button")) return;
          const r = e.currentTarget.getBoundingClientRect();
          fx.current.wave(e.clientX - r.left, e.clientY - r.top, 1);
          setSelected(null);
        }}
        className="sticky top-0 h-[100svh] cursor-crosshair select-none overflow-hidden"
      >
        <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0" />
        <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(120% 80% at 50% 50%, transparent 55%, rgba(2,6,15,0.85) 100%)" }} />

        <div className="absolute left-1/2" style={{ top: "57%" }}>
          {systems.map((s, i) => {
            const color = tileColor(ACCENT_HEX[s.accent]);
            const glow = APP_LOGOS[s.id]?.bg ?? (APP_LOGOS[s.id]?.src ? "#0037FF" : color);
            return (
              <a
                key={s.id}
                href={safeHref(s.href)}
                ref={(el) => {
                  tileRefs.current[i] = el;
                }}
                aria-label={`About ${s.name}`}
                data-orb
                onClick={(e) => {
                  e.preventDefault();
                  const st = stageRef.current?.getBoundingClientRect();
                  const o = orbRefs.current[i]?.getBoundingClientRect();
                  if (st && o) fx.current.wave(o.left + o.width / 2 - st.left, o.top + o.height / 2 - st.top, 0.8, glow);
                  setSelected((v) => (v === i ? null : i));
                }}
                className="group absolute left-0 top-0 flex cursor-pointer flex-col items-center will-change-transform"
                style={{ opacity: 0 }}
              >
                <span className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[12px] text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:-translate-y-1 group-hover:opacity-100">
                  {shortName(s.name)}
                </span>
                {selected === i && (
                  <span aria-hidden className="st-select pointer-events-none absolute left-1/2 top-0 h-[60px] w-[60px] -translate-x-1/2 rounded-full sm:h-[76px] sm:w-[76px]" style={{ color: glow }} />
                )}
                <span
                  ref={(el) => {
                    orbRefs.current[i] = el;
                  }}
                  className="relative block h-[60px] w-[60px] overflow-hidden transition-transform duration-500 group-hover:scale-110 sm:h-[76px] sm:w-[76px]"
                  style={{ borderRadius: "50%", boxShadow: `0 0 40px -6px ${glow}cc, 0 0 90px -20px ${HOLO}88` }}
                >
                  <span
                    ref={(el) => {
                      iconRefs.current[i] = el;
                    }}
                    className="block h-full w-full"
                  >
                    <AppIcon id={s.id} category={s.category} tone="dark" className="block h-full w-full" glyphClass="h-7 w-7 sm:h-9 sm:w-9" />
                  </span>
                  <span
                    ref={(el) => {
                      glassRefs.current[i] = el;
                    }}
                    aria-hidden
                    className="st-orb pointer-events-none absolute inset-0"
                    style={{ borderRadius: "inherit" }}
                  />
                </span>
                <span
                  ref={(el) => {
                    labelRefs.current[i] = el;
                  }}
                  className="mt-3 w-[80px] truncate text-center text-[11px] text-[#C9D5EC] sm:w-[108px] sm:text-[13px]"
                  style={{ opacity: 0 }}
                >
                  {shortName(s.name)}
                </span>
              </a>
            );
          })}
        </div>

        {selected !== null &&
          (() => {
            const s = systems[selected];
            const color = tileColor(ACCENT_HEX[s.accent]);
            return (
              <div data-card className="absolute inset-x-4 bottom-20 z-[300] mx-auto max-w-[380px] md:inset-x-auto md:bottom-auto md:right-10 md:top-1/2 md:w-[360px] md:-translate-y-1/2">
                <div
                  key={s.id}
                  className="st-swap rounded-[24px] border border-white/15 bg-[#06122B]/75 p-5 text-left backdrop-blur-xl"
                  style={{ boxShadow: `0 30px 80px -30px ${color}aa, inset 0 1px 0 rgba(255,255,255,0.08)` }}
                >
                  <div className="flex items-start gap-3">
                    <AppIcon id={s.id} category={s.category} tone="dark" className="block h-12 w-12 shrink-0 overflow-hidden rounded-[14px]" glyphClass="h-6 w-6" />
                    <div className="min-w-0 flex-1">
                      <p className="font-obs-mono text-[11px] uppercase tracking-[0.1em] text-[#5CE1FF]">DEPUP / {s.num}</p>
                      <h3 className="mt-1 font-display text-[20px] font-semibold leading-tight tracking-[-0.015em]">{s.name}</h3>
                      <p className="mt-0.5 text-[13px] text-[#A9B8D6]">{s.badge}</p>
                    </div>
                    <button
                      type="button"
                      aria-label="Close"
                      onClick={() => setSelected(null)}
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 text-[#C9D5EC] transition-colors hover:border-white/40 hover:text-white"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mt-4 text-[14px] leading-[1.6] text-[#C9D5EC]">{s.description}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {s.tags.slice(0, 3).map((t) => (
                      <span key={t} className="rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1 text-[12px] text-[#C9D5EC]">
                        {t}
                      </span>
                    ))}
                  </div>
                  <SmartLink
                    href={safeHref(s.href)}
                    className="group mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#0057C3] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#1F6FEB]"
                  >
                    {s.cta}
                    <ArrowRight className="st-arrow h-4 w-4" />
                  </SmartLink>
                </div>
              </div>
            );
          })()}

        <div className={`mx-auto max-w-[1240px] px-6 md:px-10 pointer-events-none absolute inset-x-0 top-[12vh] z-[250] text-center md:top-[10vh]`}>
          <div ref={copyA} className="absolute inset-x-0">
            <p className={`font-obs-mono text-[12px] uppercase tracking-[0.1em] text-[#5CE1FF]`}>The Depup ecosystem</p>
            <h2 className="mx-auto mt-4 max-w-[760px] font-display text-[clamp(30px,4.4vw,56px)] font-semibold leading-[1.05] tracking-[-0.035em]">
              Every project starts as its own idea.
            </h2>
          </div>
          <div ref={copyB} className="absolute inset-x-0" style={{ opacity: 0 }}>
            <p className={`font-obs-mono text-[12px] uppercase tracking-[0.1em] text-[#5CE1FF]`}>{n} live products · more on the way</p>
            <h2 className="mx-auto mt-4 max-w-[760px] font-display text-[clamp(30px,4.4vw,56px)] font-semibold leading-[1.05] tracking-[-0.035em]">
              Then they move as one studio.
            </h2>
          </div>
        </div>

        <div className={`mx-auto max-w-[1240px] px-6 md:px-10 absolute inset-x-0 bottom-8 z-[250] flex items-center gap-4`}>
          <span className="font-obs-mono text-[11px] uppercase tracking-[0.1em] text-[#8FA3C7]">
            Scroll<span className="hidden md:inline"> · Click space or a planet</span>
          </span>
          <div className="h-px flex-1 overflow-hidden rounded-full bg-white/15">
            <div ref={barRef} className="h-full origin-left rounded-full" style={{ transform: "scaleX(0)", background: `linear-gradient(90deg, #1F6FEB, ${HOLO})` }} />
          </div>
          <a href="#ecosystem" className="font-obs-mono text-[11px] uppercase tracking-[0.1em] text-[#C9D5EC] hover:text-white">
            Skip to systems
          </a>
        </div>
      </div>
    </section>
  );
}

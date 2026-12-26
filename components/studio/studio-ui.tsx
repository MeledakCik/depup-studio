import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { ArrowBigUp, Cloud, Code, Cpu, Database, FileText, Layers, Music, Shield, ShieldCheck, Sparkles, Terminal, type LucideIcon } from "lucide-react";
import type { Category } from "@/lib/studio-data";

/** Internal links that pointed at the old system modal now land on the ecosystem grid. */
export const safeHref = (href?: string) => {
  if (!href) return "#ecosystem";
  if (href.startsWith("#system")) return "#ecosystem";
  return href;
};
export const isExternal = (href: string) => href.startsWith("http");

export function SmartLink({
  href,
  className,
  children,
  ...rest
}: {
  href: string;
  className?: string;
  children: ReactNode;
  style?: CSSProperties;
  onClick?: () => void;
  "aria-label"?: string;
}) {
  if (isExternal(href)) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  }
  if (href.startsWith("#") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={className} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} {...rest}>
      {children}
    </Link>
  );
}

const SYSTEM_ICON: Record<string, LucideIcon> = {
  cloud: Cloud,
  office: FileText,
  sentinel: ShieldCheck,
  motionku: Sparkles,
  dvibes: Music,
  kasyaf: Database,
  code: Code,
  cikai: Cpu,
  os: Terminal,
};
const CATEGORY_ICON: Record<Category, LucideIcon> = {
  cloud: Cloud,
  productivity: FileText,
  security: ShieldCheck,
  creative: Sparkles,
  developer: Code,
};
/** New systems get an icon from their category, so the constellation keeps working as the list grows. */
const iconFor = (id: string, category: Category) => SYSTEM_ICON[id] ?? CATEGORY_ICON[category] ?? Layers;
/**
 * Real app icons. Add a file to /public/logos/<id>.svg (or .png) and list it here
 * with `src` to show the actual logo; `bg` + `glyph` recreates a simple mark.
 * Systems without an entry fall back to a category icon.
 */
export const APP_LOGOS: Record<string, { src?: string; bg?: string; glyph?: LucideIcon }> = {
  office: { src: "/office-logo.svg" },
  cikhermes: { src: "/cikhermes-logo.svg" },
  cloud: { bg: "#7C4DFF", glyph: ArrowBigUp },
  sentinel: { bg: "#8B6CF6", glyph: Shield },
};

export function AppIcon({
  id,
  category,
  tone,
  className,
  glyphClass,
}: {
  id: string;
  category: Category;
  tone: "dark" | "light";
  className: string;
  glyphClass: string;
}) {
  const logo = APP_LOGOS[id];
  if (logo?.src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={logo.src} alt="" aria-hidden className={`${className} object-cover`} draggable={false} />;
  }
  if (logo?.bg && logo.glyph) {
    const G = logo.glyph;
    return (
      <span className={`${className} grid place-items-center text-white`} style={{ background: logo.bg }}>
        <G className={glyphClass} strokeWidth={2} aria-hidden />
      </span>
    );
  }
  const Icon = iconFor(id, category);
  return (
    <span
      className={`${className} grid place-items-center ${
        tone === "dark" ? "border border-white/15 bg-white/[0.08] text-[#8AB4FF] backdrop-blur-md" : "bg-[#0057C3]/[0.08] text-[#0057C3]"
      }`}
    >
      <Icon className={glyphClass} strokeWidth={1.75} aria-hidden />
    </span>
  );
}

"use client";

import { useRef, useState } from "react";
import { Check, Copy, MessageSquare } from "lucide-react";
import type { Lang } from "@/lib/i18n";

export function SkillExample({ lang, title, prompt }: { lang: Lang; title: string; prompt: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "select">("idle");
  const text = useRef<HTMLParagraphElement>(null);
  const id = lang === "id";

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt);
      setStatus("copied");
    } catch {
      if (text.current) {
        const range = document.createRange();
        range.selectNodeContents(text.current);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      setStatus("select");
    }
  }

  return (
    <div className="skill-example">
      <div className="skill-example-head">
        <span><MessageSquare size={15} aria-hidden /> {title}</span>
        <button type="button" onClick={copyPrompt} aria-label={id ? `Salin prompt · ${title}` : `Copy prompt · ${title}`}>
          {status === "copied" ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
          <span aria-live="polite">{status === "copied" ? (id ? "Tersalin" : "Copied") : (id ? "Salin" : "Copy")}</span>
        </button>
      </div>
      <p ref={text}>{prompt}</p>
      {status === "select" && <small role="status">{id ? "Gunakan perintah Salin pada perangkat Anda." : "Use your device’s Copy command."}</small>}
    </div>
  );
}

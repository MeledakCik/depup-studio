import type { Metadata } from "next";
import { GuidesHub } from "@/components/guides/GuidePage";
import { GUIDES } from "@/lib/guides";
import { localizedPageMetadata } from "@/lib/seo";

export const metadata: Metadata = localizedPageMetadata({
  title: "Panduan Depup Studio — Scan Offline, Deploy, dan Audit Keamanan",
  description:
    "Panduan praktis Depup Studio: scan dokumen jadi PDF offline di Android, deploy GitHub ke Vercel/Cloudflare/Railway, dan cek security header website sendiri.",
  path: "/guides",
  lang: "id",
  keywords: ["panduan Depup Studio", "scan dokumen offline", "deploy GitHub", "cek security header website"],
});

export default function Page() {
  return <GuidesHub guides={GUIDES} lang="id" />;
}

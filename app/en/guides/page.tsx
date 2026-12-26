import type { Metadata } from "next";
import { GuidesHub } from "@/components/guides/GuidePage";
import { GUIDES } from "@/lib/guides";
import { localizedPageMetadata } from "@/lib/seo";

export const metadata: Metadata = localizedPageMetadata({
  title: "Depup Studio Guides — Offline Scanning, Deployment, and Security",
  description:
    "Practical Depup Studio guides: scan documents to PDF offline on Android, deploy GitHub to Vercel/Cloudflare/Railway, and check your own website security headers.",
  path: "/guides",
  lang: "en",
  keywords: ["Depup Studio guides", "offline document scan", "deploy GitHub", "check website security headers"],
});

export default function Page() {
  return <GuidesHub guides={GUIDES} lang="en" />;
}

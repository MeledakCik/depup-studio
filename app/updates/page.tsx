import type { Metadata } from "next";
import { UpdatesPage } from "@/components/updates/UpdatesPage";
import { languageAlternates, localePath } from "@/lib/i18n";
import { absUrl, localizedPageMetadata } from "@/lib/seo";

const base = localizedPageMetadata({
  title: "Pembaruan Depup Studio — Catatan Rilis & Pembaruan Situs",
  description:
    "Catatan rilis dan pembaruan situs Depup Studio: AI Skills, panduan, kebijakan privasi Depup Office, Sentinel ID, dan Cik Hermes beta.",
  path: "/updates",
  lang: "id",
  keywords: ["pembaruan Depup Studio", "catatan rilis", "release notes", "kebijakan privasi", "AI Skills"],
});

export const metadata: Metadata = {
  ...base,
  alternates: {
    canonical: absUrl(localePath("/updates", "id")),
    languages: languageAlternates("/updates"),
    types: { "application/rss+xml": absUrl(localePath("/updates/rss.xml", "id")) },
  },
};

export default function Page() {
  return <UpdatesPage lang="id" />;
}

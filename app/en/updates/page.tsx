import type { Metadata } from "next";
import { UpdatesPage } from "@/components/updates/UpdatesPage";
import { languageAlternates, localePath } from "@/lib/i18n";
import { absUrl, localizedPageMetadata } from "@/lib/seo";

const base = localizedPageMetadata({
  title: "Depup Studio Updates — Release Notes & Site Updates",
  description:
    "Depup Studio release notes and site updates: AI Skills, guides, and privacy policies for Depup Office, Sentinel ID, and the Cik Hermes beta.",
  path: "/updates",
  lang: "en",
  keywords: ["Depup Studio updates", "release notes", "changelog", "privacy policy", "AI Skills"],
});

export const metadata: Metadata = {
  ...base,
  alternates: {
    canonical: absUrl(localePath("/updates", "en")),
    languages: languageAlternates("/updates"),
    types: { "application/rss+xml": absUrl(localePath("/updates/rss.xml", "en")) },
  },
};

export default function Page() {
  return <UpdatesPage lang="en" />;
}

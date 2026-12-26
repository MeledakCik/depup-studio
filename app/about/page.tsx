import type { Metadata } from "next";
import { AboutPage } from "@/components/studio/StudioInfoPages";
import { localizedPageMetadata } from "@/lib/seo";

export const metadata: Metadata = localizedPageMetadata({
  title: "Tentang Depup Studio — Software Studio Independen di Bandung",
  description:
    "Depup Studio adalah studio software independen di Bandung, Indonesia, pembuat Depup Cloud, Depup Office, Sentinel ID, katalog AI Skills, dan Cik Hermes Agent.",
  path: "/about",
  lang: "id",
  keywords: ["Depup Studio", "software studio Bandung", "studio software Indonesia", "profil Depup Studio"],
});

export default function Page() {
  return <AboutPage lang="id" />;
}

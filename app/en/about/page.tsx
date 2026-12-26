import type { Metadata } from "next";
import { AboutPage } from "@/components/studio/StudioInfoPages";
import { localizedPageMetadata } from "@/lib/seo";

export const metadata: Metadata = localizedPageMetadata({
  title: "About Depup Studio — Independent Software Studio in Bandung",
  description:
    "Depup Studio is an independent software studio in Bandung, Indonesia, maker of Depup Cloud, Depup Office, Sentinel ID, an AI Skills catalog, and Cik Hermes Agent.",
  path: "/about",
  lang: "en",
  keywords: ["Depup Studio", "software studio Bandung", "Indonesian software studio", "about Depup Studio"],
});

export default function Page() {
  return <AboutPage lang="en" />;
}

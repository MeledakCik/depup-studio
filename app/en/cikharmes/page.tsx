import type { Metadata } from "next";
import { CikHermesPage } from "@/components/studio/StudioInfoPages";
import { localizedPageMetadata } from "@/lib/seo";

export const metadata: Metadata = localizedPageMetadata({
  title: "Cik Hermes Agent — Indonesian AI Assistant for Windows (Beta)",
  description:
    "Cik Hermes Agent is an Indonesian-language AI assistant for Windows laptops: chat, work on project files, and handle tasks in apps, a browser, and an Android phone.",
  path: "/cikharmes",
  lang: "en",
  keywords: ["Cik Hermes", "Cik Hermes Agent", "Windows AI assistant", "Indonesian AI assistant", "Windows AI agent"],
});

export default function Page() {
  return <CikHermesPage lang="en" />;
}

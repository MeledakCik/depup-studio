import type { Metadata } from "next";
import { CikHermesPage } from "@/components/studio/StudioInfoPages";
import { localizedPageMetadata } from "@/lib/seo";

export const metadata: Metadata = localizedPageMetadata({
  title: "Cik Hermes Agent — Asisten AI Windows Berbahasa Indonesia (Beta)",
  description:
    "Cik Hermes Agent adalah asisten AI berbahasa Indonesia untuk laptop Windows: mengobrol, mengerjakan file proyek, dan menangani tugas di aplikasi, browser, serta ponsel Android.",
  path: "/cikharmes",
  lang: "id",
  keywords: ["Cik Hermes", "Cik Hermes Agent", "asisten AI Windows", "asisten AI Indonesia", "agen AI Windows"],
});

export default function Page() {
  return <CikHermesPage lang="id" />;
}

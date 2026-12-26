import type { Metadata } from "next";
import { ContactPage } from "@/components/studio/StudioInfoPages";
import { localizedPageMetadata } from "@/lib/seo";

export const metadata: Metadata = localizedPageMetadata({
  title: "Hubungi Depup Studio — Kontak, Dukungan, dan Privasi",
  description:
    "Hubungi Depup Studio lewat email untuk dukungan produk Depup Cloud, Depup Office, Sentinel ID, pertanyaan privasi, laporan bug, atau kerja sama.",
  path: "/contact",
  lang: "id",
  keywords: ["kontak Depup Studio", "dukungan Depup Office", "email Depup Studio", "hubungi Depup Studio"],
});

export default function Page() {
  return <ContactPage lang="id" />;
}

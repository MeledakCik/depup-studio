import type { Metadata } from "next";
import { ContactPage } from "@/components/studio/StudioInfoPages";
import { localizedPageMetadata } from "@/lib/seo";

export const metadata: Metadata = localizedPageMetadata({
  title: "Contact Depup Studio — Support, Privacy, and Partnerships",
  description:
    "Contact Depup Studio by email for support with Depup Cloud, Depup Office, or Sentinel ID, privacy questions, bug reports, or partnership requests.",
  path: "/contact",
  lang: "en",
  keywords: ["contact Depup Studio", "Depup Office support", "Depup Studio email", "software studio Bandung contact"],
});

export default function Page() {
  return <ContactPage lang="en" />;
}

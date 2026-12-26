import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { STUDIO } from "@/lib/products";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  // Only used for small labels; no need to preload it ahead of the body text.
  preload: false,
  variable: "--font-jbmono",
  display: "swap",
});

const SITE = STUDIO.url;
const SITE_NAME = STUDIO.name;
const TITLE = "Depup Studio — Software Studio in Bandung, Indonesia";
const DESCRIPTION =
  "Official site of Depup Studio, an independent software studio in Bandung, Indonesia. We build Depup Cloud, Depup Office, and Sentinel ID.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: TITLE,
    template: "%s · Depup Studio",
  },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "technology",
  keywords: [
    "Depup Studio",
    "Depup",
    "Depup Cloud",
    "depup.cloud",
    "Depup Office",
    "Sentinel ID",
    "Sentinel-ID",
    "software studio Indonesia",
    "software studio Bandung",
    "independent software studio",
    "studio software Bandung",
    "pengembang aplikasi Indonesia",
    "aplikasi office offline Android",
    "deploy dashboard Vercel Cloudflare Railway",
    "audit keamanan website pasif",
    "AI Skills",
  ],
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      "x-default": "/",
    },
  },
  openGraph: {
    siteName: SITE_NAME,
    type: "website",
    url: SITE,
    locale: "en_US",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "3_43eB9g0X6DxTxK6lBr9yRMQ47ILNxB8ZVYwPvPC6I",
  },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F8FC" },
    { media: "(prefers-color-scheme: dark)", color: "#061634" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-surface font-sans text-on-surface antialiased">
        {children}
      </body>
    </html>
  );
}

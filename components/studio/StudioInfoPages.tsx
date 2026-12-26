import Link from "next/link";
import { ArrowRight, ArrowUpRight, Bot, Check, Globe2, LockKeyhole, Mail, ShieldCheck, Smartphone, Sparkles } from "lucide-react";
import { ProductFooter, ProductHeader } from "@/components/ProductChrome";
import { StudioBreadcrumbs } from "@/components/studio/StudioBreadcrumbs";
import { CIKHARMES, STUDIO } from "@/lib/products";
import { LANG_META, localePath, type Lang } from "@/lib/i18n";
import { absUrl, founderPersonJsonLd, jsonLdString } from "@/lib/seo";

const NAV = {
  id: { home: "Beranda", about: "Tentang", contact: "Kontak", cikharmes: "Cik Hermes" },
  en: { home: "Home", about: "About", contact: "Contact", cikharmes: "Cik Hermes" },
} as const;

/* ---------- About ---------- */

const ABOUT = {
  id: {
    eyebrow: "Tentang studio",
    title: "Studio software independen dari Bandung.",
    lead: "Depup Studio merancang, membangun, dan menjalankan produk perangkat lunaknya sendiri: Depup Cloud, Depup Office, Sentinel ID, katalog AI Skills, dan Cik Hermes Agent yang masih beta.",
    factsTitle: "Sekilas",
    facts: [
      ["Nama", "Depup Studio"],
      ["Lokasi", "Bandung, Indonesia"],
      ["Model", "Studio independen, dipimpin pendirinya"],
      ["Pendiri", "MeledakCik (identitas publik di GitHub)"],
      ["Produk", "Depup Cloud, Depup Office, Sentinel ID"],
      ["AI Skills", "31 skill untuk riset, desain, rekayasa, keamanan, dan alat agen"],
      ["Bahasa", "Bahasa Indonesia dan Inggris"],
    ],
    buildTitle: "Apa yang kami bangun",
    build: [
      ["Depup Cloud", "Dashboard deploy untuk mengirim proyek GitHub ke Vercel, Cloudflare Pages, atau Railway, dengan konektor MCP untuk Claude.", "/cloud", "Buka Depup Cloud"],
      ["Depup Office", "Aplikasi produktivitas offline untuk Android: scan dokumen, edit PDF, serta buat dokumen, spreadsheet, dan presentasi.", "/office", "Buka Depup Office"],
      ["Sentinel ID", "Audit keamanan website pasif untuk domain milik sendiri. GET/HEAD saja, maksimal 100 request per scan, tanpa eksploit.", "/sentinel", "Buka Sentinel ID"],
      ["AI Skills", "Dokumentasi Deep Research Council dan katalog 31 skill untuk agen AI di OpenCode, Codex, Claude Code, dan ChatGPT.", "/skills", "Baca dokumentasi AI Skills"],
    ],
    principlesTitle: "Cara kami bekerja",
    principles: [
      ["Memproses di perangkat bila memungkinkan", "Depup Office memproses dokumen dan scan di perangkat, sehingga pekerjaan tetap jalan tanpa koneksi."],
      ["Pasif dan terukur", "Sentinel ID hanya memakai permintaan GET/HEAD untuk domain milik sendiri, dengan batas permintaan yang jelas dan tanpa eksploit."],
      ["Privasi dengan batas yang jelas", "Kebijakan privasi ditulis dalam bahasa yang bisa diperiksa: apa yang tidak disimpan, apa yang tersimpan, dan izin apa yang diminta."],
      ["Dokumentasi terbuka", "Batasan produk, cara kerja, dan panduan teknis dijelaskan di situs ini, termasuk sumber dan lisensi repositori AI Skills."],
    ],
    readTitle: "Baca selengkapnya",
    read: [
      ["Panduan praktis", "Cara scan dokumen jadi PDF offline, deploy dari GitHub, dan audit security header website.", "/guides"],
      ["Pusat privasi", "Kebijakan privasi untuk studio dan produk-produknya.", "/privacy"],
      ["Hubungi kami", "Pertanyaan tentang produk, privasi, atau kerja sama.", "/contact"],
    ],
    cta: "Lihat produk",
  },
  en: {
    eyebrow: "About the studio",
    title: "An independent software studio from Bandung.",
    lead: "Depup Studio designs, builds, and runs its own software products: Depup Cloud, Depup Office, Sentinel ID, the AI Skills catalog, and the Cik Hermes Agent beta.",
    factsTitle: "At a glance",
    facts: [
      ["Name", "Depup Studio"],
      ["Location", "Bandung, Indonesia"],
      ["Model", "Independent, founder-led studio"],
      ["Founder", "MeledakCik (public GitHub identity)"],
      ["Products", "Depup Cloud, Depup Office, Sentinel ID"],
      ["AI Skills", "31 skills for research, design, engineering, security, and agent tools"],
      ["Languages", "Bahasa Indonesia and English"],
    ],
    buildTitle: "What we build",
    build: [
      ["Depup Cloud", "A deploy dashboard for shipping GitHub projects to Vercel, Cloudflare Pages, or Railway, with an MCP connector for Claude.", "/cloud", "Open Depup Cloud"],
      ["Depup Office", "An offline productivity app for Android: scan documents, edit PDFs, and create documents, spreadsheets, and presentations.", "/office", "Open Depup Office"],
      ["Sentinel ID", "Passive website security audits for domains you own. GET/HEAD only, up to 100 requests per scan, with no exploits.", "/sentinel", "Open Sentinel ID"],
      ["AI Skills", "Documentation for Deep Research Council and a catalog of 31 skills for AI agents in OpenCode, Codex, Claude Code, and ChatGPT.", "/skills", "Read the AI Skills docs"],
    ],
    principlesTitle: "How we work",
    principles: [
      ["On-device when possible", "Depup Office processes documents and scans on the device so work keeps going without a connection."],
      ["Passive and bounded", "Sentinel ID uses GET/HEAD requests only on domains you own, with clear request ceilings and no exploits."],
      ["Privacy with explicit limits", "Privacy policies explain what is never stored, what is stored, and which permissions are requested."],
      ["Open documentation", "Product limits, workflows, and technical guides are explained on this site, including the source and license of the AI Skills repository."],
    ],
    readTitle: "Read more",
    read: [
      ["Practical guides", "How to scan documents to PDF offline, deploy from GitHub, and check website security headers.", "/guides"],
      ["Privacy center", "Privacy policies for the studio and its products.", "/privacy"],
      ["Contact us", "Questions about products, privacy, or partnerships.", "/contact"],
    ],
    cta: "See products",
  },
} as const;

export function AboutPage({ lang }: { lang: Lang }) {
  const t = ABOUT[lang];
  const nav = NAV[lang];
  const pageUrl = absUrl(localePath("/about", lang));
  const homeUrl = absUrl(localePath("/", lang));
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: t.title,
        description: t.lead,
        inLanguage: LANG_META[lang].hreflang,
        isPartOf: { "@id": `${STUDIO.url}/#website` },
        about: { "@id": `${STUDIO.url}/#organization` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        mainEntity: { "@id": `${STUDIO.url}/#organization` },
      },
      {
        "@type": "Organization",
        "@id": `${STUDIO.url}/#organization`,
        name: STUDIO.name,
        url: STUDIO.url,
        logo: { "@type": "ImageObject", url: absUrl("/apple-icon.png"), width: 180, height: 180 },
        sameAs: [STUDIO.github],
        email: STUDIO.email,
        slogan: "Independent by nature. Connected by design.",
        description:
          "Independent, founder-led software studio in Bandung, Indonesia. Makers of Depup Cloud, Depup Office and Sentinel ID.",
        address: { "@type": "PostalAddress", addressLocality: "Bandung", addressCountry: "ID" },
        areaServed: ["ID", "Worldwide"],
        knowsLanguage: ["en", "id"],
        knowsAbout: [
          "Cloud deployment",
          "Offline Android productivity apps",
          "Passive website security auditing",
          "AI skills for research agents",
          "Software engineering",
        ],
        founder: { "@id": `${STUDIO.url}/#founder` },
      },
      founderPersonJsonLd(),
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: STUDIO.name, item: homeUrl },
          { "@type": "ListItem", position: 2, name: nav.about, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <main lang={lang} className="min-h-screen bg-surface text-text-primary">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <ProductHeader backHref={homeUrl} backLabel={nav.home} lang={lang} path="/about" />

      <div className="mx-auto max-w-6xl px-5 py-10 md:px-10 md:py-16">
        <StudioBreadcrumbs className="mb-8" items={[{ label: nav.home, href: "/" }, { label: nav.about }]} />

        <header className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{t.eyebrow}</p>
          <h1 className="font-editorial-display mt-3 text-4xl leading-tight tracking-tight sm:text-5xl">{t.title}</h1>
          <p className="mt-5 text-base leading-7 text-text-secondary sm:text-lg">{t.lead}</p>
        </header>

        <section className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <div className="rounded-3xl border border-border-subtle bg-surface-canvas p-6 shadow-sm sm:p-8">
            <h2 className="font-editorial-xl text-2xl">{t.factsTitle}</h2>
            <dl className="mt-5 divide-y divide-border-subtle text-sm">
              {t.facts.map(([label, value]) => (
                <div key={label} className="grid gap-1 py-3 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-4">
                  <dt className="font-semibold text-text-primary">{label}</dt>
                  <dd className="leading-6 text-text-secondary">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <section>
            <h2 className="font-editorial-xl text-2xl sm:text-3xl">{t.buildTitle}</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {t.build.map(([name, description, path, label]) => (
                <Link
                  key={name}
                  href={localePath(path, lang)}
                  className="group rounded-2xl border border-border-subtle bg-surface-canvas p-5 transition-colors hover:border-primary/40 hover:bg-surface-subtle"
                >
                  <h3 className="flex items-center justify-between gap-3 font-editorial-sm text-lg">
                    {name}
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-text-secondary">{description}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary">{label} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span>
                </Link>
              ))}
            </div>
          </section>
        </section>

        <section className="mt-14">
          <h2 className="font-editorial-xl text-2xl sm:text-3xl">{t.principlesTitle}</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {t.principles.map(([title, body], index) => {
              const Icon = [Smartphone, ShieldCheck, LockKeyhole, Globe2][index] ?? Sparkles;
              return (
                <div key={title} className="rounded-2xl border border-border-subtle bg-surface-canvas p-6">
                  <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                  <h3 className="mt-3 font-editorial-sm text-lg">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-text-secondary">{body}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mt-14 rounded-3xl border border-border-subtle bg-surface-subtle p-6 sm:p-8">
          <h2 className="font-editorial-xl text-2xl sm:text-3xl">{t.readTitle}</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {t.read.map(([title, body, path]) => (
              <Link key={title} href={localePath(path, lang)} className="group rounded-2xl border border-border-subtle bg-surface-canvas p-5 hover:border-primary/40">
                <h3 className="font-editorial-sm text-lg group-hover:text-primary">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-text-secondary">{body}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <ProductFooter lang={lang} />
    </main>
  );
}

/* ---------- Contact ---------- */

const CONTACT = {
  id: {
    eyebrow: "Kontak",
    title: "Hubungi Depup Studio.",
    lead: "Punya pertanyaan tentang produk, privasi, atau kerja sama? Kirim email dan pendiri studio akan membalas secara pribadi.",
    emailLabel: "Email",
    githubLabel: "GitHub",
    githubBody: "Lihat repositori publik, rilis, dan kode sumber yang dibuka.",
    topicsTitle: "Topik yang bisa dikirim",
    topics: [
      ["Dukungan produk", "Kendala pemakaian Depup Office, Depup Cloud, atau Sentinel ID."],
      ["Privasi dan data", "Pertanyaan tentang kebijakan privasi, penyimpanan data, atau permintaan penghapusan."],
      ["Bug dan keamanan", "Laporkan masalah teknis atau celah keamanan tanpa membagikan data pribadi."],
      ["Kerja sama dan media", "Kolaborasi, wawancara, atau permintaan informasi tentang studio."],
    ],
    beforeTitle: "Sebelum mengirim email",
    before: [
      "Sebutkan produk dan platform yang Anda pakai, misalnya Depup Office di Android.",
      "Jangan kirim API key, kata sandi, token, atau isi dokumen pribadi.",
      "Untuk laporan keamanan, jelaskan langkah reproduksi secara ringkas tanpa menyertakan data sensitif.",
    ],
    privacyLink: "Baca Pusat Privasi",
    guidesLink: "Lihat panduan produk",
  },
  en: {
    eyebrow: "Contact",
    title: "Contact Depup Studio.",
    lead: "Questions about products, privacy, or partnerships? Send an email and the studio founder replies personally.",
    emailLabel: "Email",
    githubLabel: "GitHub",
    githubBody: "Browse public repositories, releases, and open-source code.",
    topicsTitle: "What you can write about",
    topics: [
      ["Product support", "Using Depup Office, Depup Cloud, or Sentinel ID."],
      ["Privacy and data", "Questions about privacy policies, data storage, or deletion requests."],
      ["Bugs and security", "Report technical problems or security issues without sharing private data."],
      ["Partnerships and media", "Collaboration, interviews, or information about the studio."],
    ],
    beforeTitle: "Before you send an email",
    before: [
      "Mention the product and platform you use, for example Depup Office on Android.",
      "Do not send API keys, passwords, tokens, or private document contents.",
      "For security reports, describe reproduction steps briefly without including sensitive data.",
    ],
    privacyLink: "Read the Privacy Center",
    guidesLink: "Browse product guides",
  },
} as const;

export function ContactPage({ lang }: { lang: Lang }) {
  const t = CONTACT[lang];
  const nav = NAV[lang];
  const pageUrl = absUrl(localePath("/contact", lang));
  const homeUrl = absUrl(localePath("/", lang));
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: t.title,
        description: t.lead,
        inLanguage: LANG_META[lang].hreflang,
        isPartOf: { "@id": `${STUDIO.url}/#website` },
        about: { "@id": `${STUDIO.url}/#organization` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        mainEntity: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: STUDIO.email,
          availableLanguage: ["English", "Indonesian"],
          url: pageUrl,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: STUDIO.name, item: homeUrl },
          { "@type": "ListItem", position: 2, name: nav.contact, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <main lang={lang} className="min-h-screen bg-surface text-text-primary">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <ProductHeader backHref={homeUrl} backLabel={nav.home} lang={lang} path="/contact" />

      <div className="mx-auto max-w-6xl px-5 py-10 md:px-10 md:py-16">
        <StudioBreadcrumbs className="mb-8" items={[{ label: nav.home, href: "/" }, { label: nav.contact }]} />

        <header className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{t.eyebrow}</p>
          <h1 className="font-editorial-display mt-3 text-4xl leading-tight tracking-tight sm:text-5xl">{t.title}</h1>
          <p className="mt-5 text-base leading-7 text-text-secondary sm:text-lg">{t.lead}</p>
        </header>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <a
            href={`mailto:${STUDIO.email}`}
            className="group rounded-3xl border border-border-subtle bg-surface-canvas p-6 shadow-sm transition-colors hover:border-primary/40 sm:p-8"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-text-tertiary">{t.emailLabel}</p>
            <p className="mt-2 break-all font-editorial-sm text-xl text-primary group-hover:underline">{STUDIO.email}</p>
            <p className="mt-3 text-sm leading-6 text-text-secondary">{t.lead}</p>
          </a>

          <a
            href={STUDIO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-3xl border border-border-subtle bg-surface-canvas p-6 shadow-sm transition-colors hover:border-primary/40 sm:p-8"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Globe2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-text-tertiary">{t.githubLabel}</p>
            <p className="mt-2 break-all font-editorial-sm text-xl text-primary group-hover:underline">github.com/MeledakCik</p>
            <p className="mt-3 text-sm leading-6 text-text-secondary">{t.githubBody}</p>
          </a>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <section>
            <h2 className="font-editorial-xl text-2xl sm:text-3xl">{t.topicsTitle}</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {t.topics.map(([title, body]) => (
                <div key={title} className="rounded-2xl border border-border-subtle bg-surface-canvas p-5">
                  <h3 className="font-editorial-sm text-lg">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-text-secondary">{body}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-[#c7d7ff] bg-[#f1f5ff] p-6 sm:p-8">
            <h2 className="font-editorial-sm text-xl text-[#1f2a44]">{t.beforeTitle}</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-[#1f2a44]">
              {t.before.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/privacy" className="text-sm font-semibold text-primary hover:underline">{t.privacyLink}</Link>
              <span aria-hidden="true" className="text-primary/40">·</span>
              <Link href={localePath("/guides", lang)} className="text-sm font-semibold text-primary hover:underline">{t.guidesLink}</Link>
            </div>
          </section>
        </div>
      </div>

      <ProductFooter lang={lang} />
    </main>
  );
}

/* ---------- Cik Hermes ---------- */

const HERMES = {
  id: {
    eyebrow: "Asisten AI untuk Windows",
    title: "Cik Hermes Agent",
    lead: "Cik Hermes adalah asisten AI berbahasa Indonesia untuk laptop Windows. Ia mengobrol, mengerjakan file proyek, dan menangani tugas di aplikasi, browser, serta ponsel Android.",
    statusBadge: "Beta",
    factsTitle: "Status dan fakta",
    facts: [
      ["Platform", "Windows"],
      ["Bahasa", "Indonesia"],
      ["Status", "Beta, belum tersedia untuk diunduh publik"],
      ["Versi publik saat ini", "0.49.0"],
      ["Privasi", "Kebijakan privasi tersedia di situs ini"],
    ],
    downloadNote: "Belum ada tautan unduhan publik selama beta. Halaman ini menjelaskan produk dan batas datanya.",
    featuresTitle: "Yang bisa dilakukan",
    features: [
      ["Mengerjakan file proyek", "Membaca dan membantu pekerjaan pada file proyek di laptop."],
      ["Bekerja dengan aplikasi dan browser", "Menangani tugas di aplikasi dan browser dengan alur kerja agen."],
      ["Terhubung ke ponsel Android", "Mendukung tugas yang melibatkan ponsel Android sesuai izin yang tersedia."],
      ["Belajar dari percakapan", "Mulai versi setelah 0.49.0, fitur Belajar sendiri dan Belajar bersama disiapkan dengan batas data yang dijelaskan di kebijakan privasi."],
    ],
    privacyTitle: "Batas data yang perlu diketahui",
    privacyLead: "Kebijakan privasi Cik Hermes menjelaskan pemisahan antara data yang tetap di laptop, data yang tersimpan ke akun, dan data yang hanya dipakai dengan izin.",
    privacyPoints: [
      "API key, sandi, token, kode verifikasi, dan cookie tidak disimpan di server.",
      "Isi file, kode sumber, nama file, dan lokasi folder tidak disimpan di server.",
      "Tangkapan layar dan isi halaman dari Browser kerja atau Chrome tidak disimpan di server.",
      "Pilihan ikut melatih model mati secara default dan hanya mengirim contoh permintaan singkat setelah Anda menyalakannya.",
    ],
    privacyCta: "Baca kebijakan privasi Cik Hermes",
    faqTitle: "Pertanyaan umum",
    faq: [
      { q: "Apakah Cik Hermes sudah bisa diunduh?", a: "Belum. Versi publik saat ini masih beta dan belum tersedia untuk diunduh publik." },
      { q: "Platform apa yang didukung Cik Hermes?", a: "Cik Hermes Agent ditujukan untuk laptop Windows dan berbahasa Indonesia." },
      { q: "Apakah data file saya dikirim ke server?", a: "Menurut kebijakan privasi, isi file, kode sumber, nama file, dan lokasi folder tidak disimpan di server. Data yang tersimpan ke akun dan data yang dipakai dengan izin dijelaskan terpisah di kebijakan." },
    ],
  },
  en: {
    eyebrow: "AI assistant for Windows",
    title: "Cik Hermes Agent",
    lead: "Cik Hermes is an Indonesian-language AI assistant for Windows laptops. It chats, works on project files, and handles tasks in apps, a browser, and an Android phone.",
    statusBadge: "Beta",
    factsTitle: "Status and facts",
    facts: [
      ["Platform", "Windows"],
      ["Language", "Indonesian"],
      ["Status", "Beta, not publicly downloadable yet"],
      ["Current public version", "0.49.0"],
      ["Privacy", "Privacy policy available on this site"],
    ],
    downloadNote: "There is no public download link while it is in beta. This page explains the product and its data boundaries.",
    featuresTitle: "What it can do",
    features: [
      ["Work on project files", "Read and assist with work on project files on the laptop."],
      ["Work with apps and a browser", "Handle tasks in apps and a browser through an agent workflow."],
      ["Connect to an Android phone", "Support tasks involving an Android phone within available permissions."],
      ["Learn from conversations", "Starting with the version after 0.49.0, self-learning and shared-learning features are prepared with the data limits described in the privacy policy."],
    ],
    privacyTitle: "Data boundaries to know",
    privacyLead: "The Cik Hermes privacy policy separates data that stays on the laptop, data stored to an account, and data used only with permission.",
    privacyPoints: [
      "API keys, passwords, tokens, verification codes, and cookies are not stored on the server.",
      "File contents, source code, file names, and folder locations are not stored on the server.",
      "Screenshots and page contents from the work browser or Chrome are not stored on the server.",
      "The option to help train the model is off by default and only sends short sample requests after you enable it.",
    ],
    privacyCta: "Read the Cik Hermes privacy policy",
    faqTitle: "Frequently asked questions",
    faq: [
      { q: "Can I download Cik Hermes yet?", a: "No. The current public release is in beta and is not available for public download yet." },
      { q: "Which platform does Cik Hermes support?", a: "Cik Hermes Agent targets Windows laptops and works in Indonesian." },
      { q: "Are my file contents uploaded to a server?", a: "According to the privacy policy, file contents, source code, file names, and folder locations are not stored on the server. Data stored to an account and data used with permission are explained separately in the policy." },
    ],
  },
} as const;

export function CikHermesPage({ lang }: { lang: Lang }) {
  const t = HERMES[lang];
  const nav = NAV[lang];
  const pageUrl = absUrl(localePath("/cikharmes", lang));
  const homeUrl = absUrl(localePath("/", lang));
  const privacyUrl = absUrl(CIKHARMES.privacy);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${pageUrl}#app`,
        name: "Cik Hermes Agent",
        alternateName: "Cik Hermes",
        description: t.lead,
        url: pageUrl,
        mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
        applicationCategory: "ProductivityApplication",
        operatingSystem: "Windows",
        softwareVersion: "0.49.0",
        inLanguage: "id",
        featureList: t.features.map(([title, body]) => `${title}: ${body}`),
        publisher: { "@id": `${STUDIO.url}/#organization` },
        creator: { "@id": `${STUDIO.url}/#organization` },
        privacyPolicy: privacyUrl,
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: t.title,
        description: t.lead,
        inLanguage: LANG_META[lang].hreflang,
        isPartOf: { "@id": `${STUDIO.url}/#website` },
        about: { "@id": `${pageUrl}#app` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: STUDIO.name, item: homeUrl },
          { "@type": "ListItem", position: 2, name: nav.cikharmes, item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        isPartOf: { "@id": `${pageUrl}#webpage` },
        inLanguage: LANG_META[lang].hreflang,
        mainEntity: t.faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <main lang={lang} className="min-h-screen bg-surface text-text-primary">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <ProductHeader
        backHref={homeUrl}
        backLabel={nav.home}
        lang={lang}
        path="/cikharmes"
        cta={{ label: lang === "id" ? "Kebijakan Privasi" : "Privacy Policy", href: CIKHARMES.privacy }}
      />

      <div className="mx-auto max-w-6xl px-5 py-10 md:px-10 md:py-16">
        <StudioBreadcrumbs className="mb-8" items={[{ label: nav.home, href: "/" }, { label: nav.cikharmes }]} />

        <header className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{t.eyebrow}</p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <h1 className="font-editorial-display text-4xl leading-tight tracking-tight sm:text-5xl">{t.title}</h1>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface-subtle px-3 py-1 text-xs font-semibold uppercase tracking-wider text-text-secondary">
              <Bot className="h-3.5 w-3.5" aria-hidden="true" /> {t.statusBadge}
            </span>
          </div>
          <p className="mt-5 text-base leading-7 text-text-secondary sm:text-lg">{t.lead}</p>
          <p className="mt-4 rounded-2xl border border-border-subtle bg-surface-subtle px-4 py-3 text-sm leading-6 text-text-secondary">
            {t.downloadNote}
          </p>
        </header>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <section className="rounded-3xl border border-border-subtle bg-surface-canvas p-6 shadow-sm sm:p-8">
            <h2 className="font-editorial-xl text-2xl">{t.factsTitle}</h2>
            <dl className="mt-5 divide-y divide-border-subtle text-sm">
              {t.facts.map(([label, value]) => (
                <div key={label} className="grid gap-1 py-3 sm:grid-cols-[130px_minmax(0,1fr)] sm:gap-4">
                  <dt className="font-semibold text-text-primary">{label}</dt>
                  <dd className="leading-6 text-text-secondary">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section>
            <h2 className="font-editorial-xl text-2xl sm:text-3xl">{t.featuresTitle}</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {t.features.map(([title, body]) => (
                <div key={title} className="rounded-2xl border border-border-subtle bg-surface-canvas p-5">
                  <h3 className="font-editorial-sm text-lg">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-text-secondary">{body}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="mt-14 rounded-3xl border border-[#c7d7ff] bg-[#f1f5ff] p-6 sm:p-8">
          <h2 className="font-editorial-xl text-2xl text-[#1f2a44] sm:text-3xl">{t.privacyTitle}</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-[#1f2a44] sm:text-base">{t.privacyLead}</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {t.privacyPoints.map((point) => (
              <li key={point} className="flex gap-3 text-sm leading-6 text-[#1f2a44]">
                <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <Link
            href={CIKHARMES.privacy}
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-text-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary-container"
          >
            {t.privacyCta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>

        <section id="faq" className="mt-14 scroll-mt-24">
          <h2 className="font-editorial-xl text-2xl sm:text-3xl">{t.faqTitle}</h2>
          <div className="mt-5 divide-y divide-border-subtle border-y border-border-subtle">
            {t.faq.map((item) => (
              <div key={item.q} className="py-5">
                <h3 className="text-base font-semibold">{item.q}</h3>
                <p className="mt-2 max-w-3xl text-sm leading-7 text-text-secondary sm:text-base">{item.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <ProductFooter lang={lang} />
    </main>
  );
}

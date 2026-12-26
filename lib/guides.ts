import type { Lang } from "@/lib/i18n";
import type { Product } from "@/lib/products";

export type GuideBlock =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "tip"; text: string };

export interface GuideSection {
  id: string;
  heading: Record<Lang, string>;
  body: Record<Lang, GuideBlock[]>;
}

export interface GuideFaq {
  q: string;
  a: string;
}

export interface Guide {
  slug: string;
  published: string;
  updated: string;
  readMinutes: number;
  image: string;
  imageAlt: Record<Lang, string>;
  category: Record<Lang, string>;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  excerpt: Record<Lang, string>;
  keywords: Record<Lang, string[]>;
  /** Product page the guide points to; `path` is the Indonesian path. */
  product: { id: Product["id"]; path: string; label: Record<Lang, string> };
  intro: Record<Lang, string>;
  sections: GuideSection[];
  faq: Record<Lang, GuideFaq[]>;
}

export const GUIDES: Guide[] = [
  {
    slug: "scan-dokumen-jadi-pdf-offline-android",
    published: "2026-12-26",
    updated: "2026-12-26",
    readMinutes: 6,
    image: "/updates/office.webp",
    imageAlt: {
      id: "Pratinjau aplikasi Depup Office untuk memindai dokumen dan mengedit PDF offline di Android",
      en: "Depup Office preview for scanning documents and editing PDFs offline on Android",
    },
    category: { id: "Panduan Depup Office", en: "Depup Office guide" },
    title: {
      id: "Cara Scan Dokumen Jadi PDF Offline di Android",
      en: "How to Scan Documents to PDF Offline on Android",
    },
    description: {
      id: "Panduan memindai dokumen menjadi PDF tanpa internet di Android, lengkap dengan tips hasil rapi dan cara menjaga file tetap di perangkat.",
      en: "A practical guide to scanning documents into PDF without internet on Android, with tips for clean results and keeping files on your device.",
    },
    excerpt: {
      id: "Langkah memindai dokumen menjadi PDF tanpa koneksi, tips agar hasil rapi, dan alasan pemrosesan di perangkat lebih aman untuk dokumen pribadi.",
      en: "Steps to scan documents into PDF without a connection, tips for clean results, and why on-device processing is safer for private paperwork.",
    },
    keywords: {
      id: ["scan dokumen offline", "scan jadi PDF Android", "aplikasi scanner offline", "edit PDF offline", "Depup Office"],
      en: ["offline document scan", "scan to PDF Android", "offline scanner app", "edit PDF offline", "Depup Office"],
    },
    product: {
      id: "office",
      path: "/office",
      label: { id: "Depup Office", en: "Depup Office" },
    },
    intro: {
      id: "Untuk mengubah dokumen fisik menjadi PDF tanpa internet, gunakan aplikasi pemindai yang memproses gambar di perangkat. Depup Office menyatukan scanner dokumen, pembuka dan editor PDF, serta pembuat dokumen, spreadsheet, dan presentasi dalam satu aplikasi Android yang bisa bekerja offline.",
      en: "To turn a paper document into a PDF without internet, use a scanner app that processes images on the device. Depup Office combines a document scanner, a PDF viewer and editor, and tools for documents, spreadsheets, and presentations in one Android app that works offline.",
    },
    sections: [
      {
        id: "jawaban-singkat",
        heading: { id: "Jawaban singkat", en: "Quick answer" },
        body: {
          id: [
            {
              type: "p",
              text: "Pindai dokumen dengan kamera HP dalam kondisi terang, periksa apakah seluruh halaman masuk bingkai, lalu simpan hasilnya sebagai PDF. Karena pemrosesan dilakukan di perangkat, langkah ini tetap bisa dijalankan di pesawat, ruang rapat tanpa Wi-Fi, atau lokasi dengan sinyal lemah.",
            },
            {
              type: "tip",
              text: "Depup Office ditujukan untuk Android 10 atau lebih baru. Versi iOS, macOS, dan Windows masih disiapkan.",
            },
          ],
          en: [
            {
              type: "p",
              text: "Scan the document with your phone camera in good light, check that the whole page is inside the frame, then save the result as a PDF. Because processing happens on the device, this workflow still works on a plane, in a meeting room without Wi-Fi, or anywhere with weak signal.",
            },
            {
              type: "tip",
              text: "Depup Office targets Android 10 or later. iOS, macOS, and Windows versions are still in progress.",
            },
          ],
        },
      },
      {
        id: "yang-disiapkan",
        heading: { id: "Yang perlu disiapkan", en: "What you need" },
        body: {
          id: [
            {
              type: "ul",
              items: [
                "HP Android dengan kamera yang cukup tajam untuk membaca teks.",
                "Permukaan datar dan pencahayaan merata; hindari bayangan tangan atau lampu yang memantul.",
                "Dokumen dengan latar belakang kontras, misalnya kertas putih di meja gelap.",
                "Depup Office yang sudah terpasang dari Google Play atau rilis APK resmi.",
              ],
            },
          ],
          en: [
            {
              type: "ul",
              items: [
                "An Android phone with a camera sharp enough to read the text.",
                "A flat surface and even lighting; avoid hand shadows or reflected lamps.",
                "A document with a contrasting background, such as white paper on a dark desk.",
                "Depup Office installed from Google Play or the official APK release.",
              ],
            },
          ],
        },
      },
      {
        id: "langkah",
        heading: { id: "Langkah scan dokumen jadi PDF", en: "Steps to scan a document to PDF" },
        body: {
          id: [
            {
              type: "ol",
              items: [
                "Buka fitur scanner di Depup Office dan arahkan kamera ke dokumen.",
                "Pastikan keempat sudut halaman terlihat dan teks tidak buram sebelum mengambil gambar.",
                "Ambil gambar per halaman. Untuk dokumen multi-halaman, ulangi dengan posisi yang konsisten.",
                "Periksa hasil pindaian. Jika ada halaman miring, terpotong, atau terlalu gelap, ulangi pengambilan halaman tersebut.",
                "Simpan hasilnya sebagai PDF di perangkat.",
                "Bila perlu, buka PDF tersebut di Depup Office untuk membaca ulang atau melakukan penyuntingan ringan.",
              ],
            },
            {
              type: "p",
              text: "Setelah menjadi PDF, dokumen bisa dibagikan lewat aplikasi yang biasa Anda pakai. Simpan salinan di folder perangkat agar tetap bisa dibuka saat offline.",
            },
          ],
          en: [
            {
              type: "ol",
              items: [
                "Open the scanner in Depup Office and point the camera at the document.",
                "Make sure all four corners are visible and the text is not blurry before capturing the image.",
                "Capture each page. For a multi-page document, repeat with consistent framing.",
                "Review the scan. If a page is skewed, cropped, or too dark, retake that page.",
                "Save the result as a PDF on the device.",
                "If needed, open the PDF in Depup Office to read it again or make light edits.",
              ],
            },
            {
              type: "p",
              text: "Once it is a PDF, share the document through the apps you already use. Keep a copy in a device folder so it remains available offline.",
            },
          ],
        },
      },
      {
        id: "tips",
        heading: { id: "Tips agar hasil scan rapi", en: "Tips for a clean scan" },
        body: {
          id: [
            {
              type: "ul",
              items: [
                "Gunakan cahaya dari samping atau cahaya ruangan merata; flash kamera sering membuat bagian tengah terlalu terang.",
                "Rapikan kertas sebelum memotret dan tekan lipatannya agar bayangan tidak memotong teks.",
                "Dekatkan kamera secukupnya, tetapi jangan sampai sudut halaman keluar dari bingkai.",
                "Untuk dokumen bertanda tangan atau stempel, periksa kembali warna dan detail kecil sebelum menyimpan PDF.",
                "Beri nama file yang jelas, misalnya tanggal dan jenis dokumen, agar mudah dicari tanpa internet.",
              ],
            },
          ],
          en: [
            {
              type: "ul",
              items: [
                "Use side light or even room lighting; camera flash often overexposes the centre of the page.",
                "Flatten the paper before capturing and smooth folds so shadows do not cut through the text.",
                "Move close enough for sharp text, but keep all four corners inside the frame.",
                "For signed or stamped documents, check colour and small details again before saving the PDF.",
                "Use a clear file name with the date and document type so it is easy to find offline.",
              ],
            },
          ],
        },
      },
      {
        id: "privasi",
        heading: { id: "Privasi dan penyimpanan file", en: "Privacy and file storage" },
        body: {
          id: [
            {
              type: "p",
              text: "Depup Office memproses dokumen dan hasil scan di perangkat. Aplikasi tidak meminta akun, tidak menampilkan iklan, dan tidak mengumpulkan analitik untuk pekerjaan dokumen Anda. Dokumen tetap berada di penyimpanan HP, bukan di server pihak ketiga.",
            },
            {
              type: "p",
              text: "Untuk kebutuhan berbagi, Anda tetap mengontrol file mana yang dikirim dan ke aplikasi mana. Jika dokumen berisi data pribadi, pertimbangkan untuk menghapus salinan yang tidak lagi diperlukan dari perangkat.",
            },
          ],
          en: [
            {
              type: "p",
              text: "Depup Office processes documents and scans on the device. The app does not require an account, shows no ads, and does not collect analytics for your document work. Documents stay in the phone's storage, not on a third-party server.",
            },
            {
              type: "p",
              text: "When sharing, you still control which file is sent and to which app. If a document contains personal data, consider deleting copies you no longer need from the device.",
            },
          ],
        },
      },
    ],
    faq: {
      id: [
        {
          q: "Apakah scan dokumen bisa jalan tanpa internet?",
          a: "Bisa. Pemindaian dan pemrosesan dokumen berjalan di perangkat Android, jadi Anda tidak perlu koneksi internet untuk memindai dan menyimpan PDF.",
        },
        {
          q: "Apakah Depup Office perlu akun untuk memindai dokumen?",
          a: "Tidak. Aplikasi tidak meminta akun untuk penggunaan dokumen offline, dan file tetap tersimpan di perangkat Anda.",
        },
        {
          q: "Apakah bisa mengedit PDF setelah dipindai?",
          a: "Bisa. Depup Office menyediakan pembuka dan editor PDF sehingga hasil pindaian bisa dibaca ulang dan disunting ringan di perangkat yang sama.",
        },
      ],
      en: [
        {
          q: "Can I scan documents without internet?",
          a: "Yes. Scanning and document processing run on the Android device, so you do not need a connection to scan and save a PDF.",
        },
        {
          q: "Does Depup Office need an account to scan documents?",
          a: "No. The app does not ask for an account for offline document work, and files stay in your device storage.",
        },
        {
          q: "Can I edit a PDF after scanning it?",
          a: "Yes. Depup Office includes a PDF viewer and editor, so scanned files can be reopened and lightly edited on the same device.",
        },
      ],
    },
  },
  {
    slug: "cara-deploy-github-ke-vercel-cloudflare-railway",
    published: "2026-12-26",
    updated: "2026-12-26",
    readMinutes: 7,
    image: "/updates/cloud.webp",
    imageAlt: {
      id: "Pratinjau dashboard Depup Cloud untuk deploy repositori GitHub ke Vercel, Cloudflare Pages, dan Railway",
      en: "Depup Cloud dashboard preview for deploying GitHub repositories to Vercel, Cloudflare Pages, and Railway",
    },
    category: { id: "Panduan Depup Cloud", en: "Depup Cloud guide" },
    title: {
      id: "Cara Deploy GitHub ke Vercel, Cloudflare Pages, dan Railway",
      en: "How to Deploy GitHub to Vercel, Cloudflare Pages, and Railway",
    },
    description: {
      id: "Panduan deploy repositori GitHub ke Vercel, Cloudflare Pages, atau Railway dari satu dashboard, termasuk Link Instan dan konektor MCP Claude.",
      en: "A guide to deploying a GitHub repository to Vercel, Cloudflare Pages, or Railway from one dashboard, including Instant Links and the Claude MCP connector.",
    },
    excerpt: {
      id: "Kenali alur deploy dari tautan GitHub, cara memilih target hosting, dan cara memakai Link Instan serta konektor MCP dengan aman.",
      en: "Learn the deploy flow from a GitHub URL, how to choose a hosting target, and how to use Instant Links and the MCP connector safely.",
    },
    keywords: {
      id: ["deploy GitHub ke Vercel", "deploy Cloudflare Pages", "deploy Railway", "deploy dashboard", "MCP deploy Claude", "Depup Cloud"],
      en: ["deploy GitHub to Vercel", "deploy Cloudflare Pages", "deploy Railway", "deploy dashboard", "Claude MCP deploy", "Depup Cloud"],
    },
    product: {
      id: "cloud",
      path: "/cloud",
      label: { id: "Depup Cloud", en: "Depup Cloud" },
    },
    intro: {
      id: "Depup Cloud adalah dashboard deploy asal Indonesia untuk mengelola pengiriman proyek web dari repositori GitHub ke Vercel, Cloudflare Pages, atau Railway. Anda menempelkan tautan repositori, memeriksa isinya, lalu memilih target deploy tanpa berpindah dashboard.",
      en: "Depup Cloud is a deploy dashboard from Indonesia for shipping web projects from GitHub to Vercel, Cloudflare Pages, or Railway. Paste a repository URL, inspect the project, and choose a deploy target without switching dashboards.",
    },
    sections: [
      {
        id: "jawaban-singkat",
        heading: { id: "Jawaban singkat", en: "Quick answer" },
        body: {
          id: [
            {
              type: "p",
              text: "Buka depup.cloud, masuk dengan Google, tempel URL repositori GitHub, periksa ringkasan proyek, lalu pilih Vercel, Cloudflare Pages, atau Railway sebagai target. Untuk berbagi pratinjau cepat, gunakan Link Instan; untuk otomatisasi dari Claude, gunakan konektor MCP.",
            },
          ],
          en: [
            {
              type: "p",
              text: "Open depup.cloud, sign in with Google, paste a GitHub repository URL, review the project summary, then choose Vercel, Cloudflare Pages, or Railway as the target. For quick previews, use an Instant Link; for automation from Claude, use the MCP connector.",
            },
          ],
        },
      },
      {
        id: "yang-perlu-disiapkan",
        heading: { id: "Yang perlu disiapkan", en: "What you need" },
        body: {
          id: [
            {
              type: "ul",
              items: [
                "Repositori GitHub yang berisi proyek web siap deploy.",
                "Akun Google untuk masuk ke dashboard Depup Cloud.",
                "Akun di platform target yang Anda pilih: Vercel, Cloudflare, atau Railway.",
                "Variabel lingkungan yang dibutuhkan proyek, disiapkan sebelum deploy produksi.",
              ],
            },
          ],
          en: [
            {
              type: "ul",
              items: [
                "A GitHub repository containing a web project ready to deploy.",
                "A Google account to sign in to the Depup Cloud dashboard.",
                "An account on your chosen target: Vercel, Cloudflare, or Railway.",
                "Environment variables the project needs, prepared before a production deploy.",
              ],
            },
          ],
        },
      },
      {
        id: "langkah",
        heading: { id: "Langkah deploy dari GitHub", en: "Steps to deploy from GitHub" },
        body: {
          id: [
            {
              type: "ol",
              items: [
                "Buka depup.cloud dan masuk dengan akun Google Anda.",
                "Tempel tautan repositori GitHub yang ingin di-deploy.",
                "Periksa hasil pemeriksaan repositori: pastikan proyek dan konfigurasi yang dikenali sudah benar.",
                "Pilih target: Vercel, Cloudflare Pages, atau Railway.",
                "Lengkapi izin atau variabel lingkungan yang diminta platform target, lalu jalankan deploy.",
                "Pantau riwayat deploy di dashboard. Jika ada error build, periksa log dan konfigurasi proyek sebelum mencoba lagi.",
              ],
            },
            {
              type: "tip",
              text: "Untuk pratinjau cepat atau berbagi hasil build sementara, gunakan Link Instan di domain *.depup.web.id. Tautan kedaluwarsa otomatis antara 1 jam hingga 30 hari.",
            },
          ],
          en: [
            {
              type: "ol",
              items: [
                "Open depup.cloud and sign in with your Google account.",
                "Paste the GitHub repository URL you want to deploy.",
                "Review the repository inspection: confirm the detected project and configuration are correct.",
                "Choose a target: Vercel, Cloudflare Pages, or Railway.",
                "Complete any permissions or environment variables the target asks for, then start the deploy.",
                "Track deploy history in the dashboard. If a build fails, check logs and project configuration before retrying.",
              ],
            },
            {
              type: "tip",
              text: "For a quick preview or sharing a temporary build, use an Instant Link on *.depup.web.id. Links expire automatically between 1 hour and 30 days.",
            },
          ],
        },
      },
      {
        id: "mcp",
        heading: { id: "Konektor MCP untuk Claude", en: "The MCP connector for Claude" },
        body: {
          id: [
            {
              type: "p",
              text: "Konektor MCP memungkinkan Claude bekerja dengan proyek Anda, termasuk meminta deploy atas nama Anda. Akses memakai OAuth 2.0 + PKCE dan bisa dicabut kapan saja.",
            },
            {
              type: "ul",
              items: [
                "Aktifkan konektor hanya untuk proyek yang memang ingin Anda kelola.",
                "Tinjau izin yang diminta saat menghubungkan Claude.",
                "Cabut akses konektor jika sudah tidak dipakai atau jika perangkat bersama.",
                "Token platform disimpan terenkripsi AES-256-GCM dan hanya dibaca di server saat dibutuhkan.",
              ],
            },
          ],
          en: [
            {
              type: "p",
              text: "The MCP connector lets Claude work with your projects, including asking it to deploy on your behalf. Access uses OAuth 2.0 + PKCE and can be revoked at any time.",
            },
            {
              type: "ul",
              items: [
                "Enable the connector only for projects you actually want to manage this way.",
                "Review the permissions requested when connecting Claude.",
                "Revoke connector access when it is no longer needed or on a shared device.",
                "Platform tokens are stored encrypted with AES-256-GCM and only read on the server when needed.",
              ],
            },
          ],
        },
      },
      {
        id: "tips",
        heading: { id: "Tips deploy yang lebih aman", en: "Safer deployment tips" },
        body: {
          id: [
            {
              type: "ul",
              items: [
                "Jangan menempelkan API key atau token rahasia ke dalam kode yang masuk repositori publik.",
                "Pisahkan variabel lingkungan untuk pengembangan dan produksi.",
                "Gunakan akun platform yang benar-benar Anda miliki dan aktifkan autentikasi dua faktor.",
                "Uji hasil deploy di URL pratinjau sebelum mengarahkan domain produksi.",
              ],
            },
          ],
          en: [
            {
              type: "ul",
              items: [
                "Do not paste API keys or secret tokens into code that goes into a public repository.",
                "Keep environment variables separate for development and production.",
                "Use platform accounts you actually own and enable two-factor authentication.",
                "Test the deployed result on its preview URL before pointing a production domain at it.",
              ],
            },
          ],
        },
      },
    ],
    faq: {
      id: [
        {
          q: "Apakah Depup Cloud bisa deploy ke Vercel, Cloudflare Pages, dan Railway?",
          a: "Ya. Ketiga platform tersebut menjadi target deploy dari satu dashboard Depup Cloud, dimulai dari tautan repositori GitHub.",
        },
        {
          q: "Apa itu Link Instan?",
          a: "Link Instan menayangkan website statis sementara di *.depup.web.id. Tautan kedaluwarsa otomatis dalam 1 jam sampai 30 hari.",
        },
        {
          q: "Apakah Claude bisa men-deploy lewat Depup Cloud?",
          a: "Bisa melalui konektor MCP. Akses memakai OAuth 2.0 + PKCE dan dapat dicabut kapan saja dari sisi Anda.",
        },
      ],
      en: [
        {
          q: "Can Depup Cloud deploy to Vercel, Cloudflare Pages, and Railway?",
          a: "Yes. Those three platforms are deploy targets from one Depup Cloud dashboard, starting from a GitHub repository URL.",
        },
        {
          q: "What is an Instant Link?",
          a: "An Instant Link puts a temporary static site live on *.depup.web.id. The link expires automatically after 1 hour to 30 days.",
        },
        {
          q: "Can Claude deploy through Depup Cloud?",
          a: "Yes, through the MCP connector. Access uses OAuth 2.0 + PKCE and can be revoked from your side at any time.",
        },
      ],
    },
  },
  {
    slug: "cara-cek-security-header-website-gratis",
    published: "2026-12-26",
    updated: "2026-12-26",
    readMinutes: 7,
    image: "/updates/sentinel.webp",
    imageAlt: {
      id: "Pratinjau laporan audit keamanan website pasif Sentinel ID",
      en: "Preview of a passive website security audit report from Sentinel ID",
    },
    category: { id: "Panduan Sentinel ID", en: "Sentinel ID guide" },
    title: {
      id: "Cara Cek Security Header Website Gratis untuk Domain Sendiri",
      en: "How to Check Website Security Headers Free for Your Own Domain",
    },
    description: {
      id: "Panduan memeriksa security header, TLS, DNS, file sensitif, dan performa website secara pasif menggunakan Sentinel ID. Hanya untuk domain sendiri.",
      en: "A guide to passively checking security headers, TLS, DNS, exposed files, and website performance with Sentinel ID. For your own domains only.",
    },
    excerpt: {
      id: "Pahami header keamanan yang penting, cara membaca hasil audit pasif, dan batas etika pemindaian yang hanya memakai GET/HEAD.",
      en: "Understand the security headers that matter, how to read a passive audit, and the ethics of scanning with GET/HEAD requests only.",
    },
    keywords: {
      id: ["cek security header", "security header checker", "audit keamanan website", "scan website pasif", "Sentinel ID"],
      en: ["security header check", "security header checker", "website security audit", "passive website scan", "Sentinel ID"],
    },
    product: {
      id: "sentinel",
      path: "/sentinel",
      label: { id: "Sentinel ID", en: "Sentinel ID" },
    },
    intro: {
      id: "Security header adalah instruksi HTTP yang dikirim server ke browser untuk mengurangi risiko seperti clickjacking, MIME sniffing, dan kebocoran referrer. Sentinel ID membantu pemilik website memeriksa header tersebut beserta TLS, DNS, file sensitif, SEO, dan performa melalui audit pasif tanpa eksploit.",
      en: "Security headers are HTTP instructions a server sends to the browser to reduce risks such as clickjacking, MIME sniffing, and referrer leakage. Sentinel ID helps website owners check those headers along with TLS, DNS, exposed files, SEO, and performance through a passive audit with no exploits.",
    },
    sections: [
      {
        id: "jawaban-singkat",
        heading: { id: "Jawaban singkat", en: "Quick answer" },
        body: {
          id: [
            {
              type: "p",
              text: "Gunakan Sentinel ID hanya pada domain yang Anda miliki atau kelola. Alat ini mengirim permintaan GET/HEAD secara pasif, maksimal 100 permintaan dan 50 halaman per scan, tanpa brute force, payload, atau upaya melewati WAF.",
            },
            {
              type: "tip",
              text: "Hasil audit adalah petunjuk untuk diperiksa manual, bukan bukti bahwa situs sudah dieksploitasi.",
            },
          ],
          en: [
            {
              type: "p",
              text: "Use Sentinel ID only on domains you own or manage. It sends passive GET/HEAD requests, capped at 100 requests and 50 pages per scan, with no brute force, payloads, or attempts to bypass a WAF.",
            },
            {
              type: "tip",
              text: "Audit findings are leads for manual review, not proof that a site has been exploited.",
            },
          ],
        },
      },
      {
        id: "yang-diperiksa",
        heading: { id: "Apa yang diperiksa", en: "What it checks" },
        body: {
          id: [
            {
              type: "ul",
              items: [
                "Security header: HSTS, CSP, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, dan header terkait frame.",
                "TLS dan DNS: konfigurasi dasar yang terlihat publik dari domain.",
                "File sensitif yang terekspos ke publik.",
                "Sinyal SEO dasar dan performa halaman.",
              ],
            },
          ],
          en: [
            {
              type: "ul",
              items: [
                "Security headers: HSTS, CSP, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, and frame-related headers.",
                "TLS and DNS: publicly visible baseline configuration for the domain.",
                "Publicly exposed sensitive files.",
                "Basic SEO signals and page performance.",
              ],
            },
          ],
        },
      },
      {
        id: "header-penting",
        heading: { id: "Header penting yang perlu dipahami", en: "Key headers to understand" },
        body: {
          id: [
            {
              type: "ul",
              items: [
                "Strict-Transport-Security (HSTS): meminta browser selalu memakai HTTPS untuk domain tersebut.",
                "Content-Security-Policy (CSP): membatasi sumber skrip, gambar, dan frame yang boleh dimuat halaman.",
                "X-Content-Type-Options: nosniff mencegah browser menebak tipe file di luar Content-Type.",
                "Referrer-Policy: mengatur seberapa banyak URL asal yang dikirim saat pengguna mengeklik tautan keluar.",
                "Permissions-Policy: membatasi akses fitur browser seperti kamera, mikrofon, dan lokasi.",
                "Header frame seperti X-Frame-Options atau frame-ancestors di CSP membantu mencegah clickjacking.",
              ],
            },
            {
              type: "p",
              text: "Tidak semua header cocok untuk setiap situs. CSP yang ketat, misalnya, perlu disesuaikan dengan skrip dan layanan pihak ketiga yang benar-benar dipakai. Mulailah dari header yang paling relevan dengan risiko situs Anda.",
            },
          ],
          en: [
            {
              type: "ul",
              items: [
                "Strict-Transport-Security (HSTS): asks browsers to always use HTTPS for the domain.",
                "Content-Security-Policy (CSP): limits which scripts, images, and frames a page may load.",
                "X-Content-Type-Options: nosniff stops browsers from guessing a file type beyond Content-Type.",
                "Referrer-Policy: controls how much of the source URL is sent when a visitor clicks an outbound link.",
                "Permissions-Policy: restricts access to browser features such as camera, microphone, and location.",
                "Frame headers such as X-Frame-Options or CSP frame-ancestors help prevent clickjacking.",
              ],
            },
            {
              type: "p",
              text: "Not every header suits every site. A strict CSP, for example, must match the scripts and third-party services you actually use. Start with the headers most relevant to your site's risks.",
            },
          ],
        },
      },
      {
        id: "langkah",
        heading: { id: "Langkah audit pasif", en: "Steps for a passive audit" },
        body: {
          id: [
            {
              type: "ol",
              items: [
                "Pastikan domain yang akan diperiksa benar-benar milik Anda atau berada dalam tanggung jawab Anda.",
                "Buka sentinel-id.net di browser.",
                "Masukkan domain target dan mulai audit pasif.",
                "Baca ringkasan temuan, peta halaman, dan contoh laporan.",
                "Prioritaskan temuan yang paling berdampak, seperti HSTS yang belum aktif, header MIME/clickjacking yang hilang, atau file sensitif yang terekspos.",
                "Perbaiki konfigurasi di server atau hosting, lalu jalankan scan ulang untuk membandingkan hasil.",
              ],
            },
          ],
          en: [
            {
              type: "ol",
              items: [
                "Confirm the domain you are about to check is really yours or under your responsibility.",
                "Open sentinel-id.net in a browser.",
                "Enter the target domain and start the passive audit.",
                "Read the findings summary, page map, and sample report.",
                "Prioritise the highest-impact findings, such as HSTS not yet enabled, missing MIME/clickjacking headers, or exposed sensitive files.",
                "Fix the configuration on your server or hosting, then rescan to compare results.",
              ],
            },
          ],
        },
      },
      {
        id: "batas-etika",
        heading: { id: "Batas etika dan keamanan", en: "Ethical and safety limits" },
        body: {
          id: [
            {
              type: "ul",
              items: [
                "Hanya audit domain milik sendiri atau domain yang Anda punya izin tertulis untuk diperiksa.",
                "Sentinel ID tidak melakukan brute force, injeksi payload, atau upaya melewati WAF.",
                "Jika challenge Cloudflare terdeteksi, scan berhenti alih-alih mencoba bypass.",
                "Temuan pola potensial bukan bukti eksploitasi; diperlukan pemeriksaan manual oleh pemilik domain.",
              ],
            },
          ],
          en: [
            {
              type: "ul",
              items: [
                "Audit only domains you own or have written permission to check.",
                "Sentinel ID does not brute-force, inject payloads, or attempt WAF bypass.",
                "If a Cloudflare challenge is detected, the scan stops instead of trying to bypass it.",
                "Potential patterns are not proof of exploitation; manual review by the domain owner is required.",
              ],
            },
          ],
        },
      },
    ],
    faq: {
      id: [
        {
          q: "Apakah Sentinel ID gratis dan aman untuk website produksi?",
          a: "Sentinel ID dibuat untuk audit pasif domain sendiri dengan permintaan GET/HEAD, maksimal 100 request dan 50 halaman per scan, tanpa eksploit atau upaya bypass WAF.",
        },
        {
          q: "Apakah hasil audit langsung membuktikan website diretas?",
          a: "Tidak. Temuan pola potensial perlu diperiksa manual. Audit pasif membantu menemukan konfigurasi yang perlu diperbaiki, bukan membuktikan eksploitasi.",
        },
        {
          q: "Apakah saya bisa memeriksa website orang lain?",
          a: "Jangan. Gunakan Sentinel ID hanya untuk domain yang Anda miliki atau yang Anda kelola dengan izin yang jelas.",
        },
      ],
      en: [
        {
          q: "Is Sentinel ID free and safe for a production website?",
          a: "Sentinel ID is built for passive audits of your own domain with GET/HEAD requests, capped at 100 requests and 50 pages per scan, with no exploits or WAF bypass attempts.",
        },
        {
          q: "Does an audit result prove a website was hacked?",
          a: "No. Potential patterns need manual review. A passive audit helps surface configuration issues, not prove exploitation.",
        },
        {
          q: "Can I check someone else's website?",
          a: "Do not. Use Sentinel ID only on domains you own or manage with clear permission.",
        },
      ],
    },
  },
];

export const GUIDE_SLUGS = GUIDES.map((g) => g.slug);
export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);

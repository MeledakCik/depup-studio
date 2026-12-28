# Depup Studio

Situs resmi **Depup Studio**, studio perangkat lunak independen di Bandung, Indonesia. Situs ini memperkenalkan produk studio, menyediakan dokumentasi AI Skills, dan menerbitkan panduan produk, kebijakan privasi, serta informasi layanan.

## Produk

| Produk | Kegunaan |
| --- | --- |
| [Depup Cloud](https://depup.cloud) | Dashboard untuk menghubungkan repositori GitHub dengan layanan deployment yang didukung dan konektor MCP. |
| [Depup Office](https://depupstudio.com/office) | Aplikasi Android untuk dokumen, spreadsheet, presentasi, PDF, dan pemindaian dokumen. |
| [Sentinel ID](https://sentinel-id.net) | Pemeriksaan keamanan pasif untuk domain yang Anda miliki, dengan permintaan GET/HEAD yang dibatasi. |
| [AI Skills](https://depupstudio.com/skills) | Dokumentasi dan katalog skill untuk agen AI, dalam Bahasa Indonesia dan Inggris. |

## AI Skills

Halaman [AI Skills Bahasa Indonesia](https://depupstudio.com/skills) dan [AI Skills in English](https://depupstudio.com/en/skills) menjelaskan koleksi **Deep Research Domain Council v18.0.0** dari [repositori sumber](https://github.com/MeledakCik/skill-ai-deepresearch).

Koleksi ini berisi **37 skill fokus** untuk membantu agen memilih metode kerja sesuai tugas:

- Riset, pemeriksaan bukti, analisis data, tulisan akademik, dan spesifikasi produk.
- Desain UI, komponen interaktif, penulisan, serta perencanaan video AI.
- Pengembangan software, database, API, Android, debugging, testing, performa, dan rilis.
- Keamanan aplikasi, audit skill, respons insiden, infrastruktur, dan evaluasi agen.
- MCP, penggunaan tool komputer/ponsel, memori codebase, efisiensi token, dan pemulihan sesi.

### Cara memakai

1. Buka dokumentasi AI Skills dan pilih skill berdasarkan pekerjaan yang ingin diselesaikan.
2. Salin folder skill lengkap dari direktori `skills/` repositori, termasuk `SKILL.md` dan referensi yang dipakai.
3. Letakkan folder itu pada direktori proyek sesuai host AI Anda.
4. Buka sesi baru, sebut tujuan, konteks, batasan, serta format hasil. Panggil ID skill secara langsung jika host mendukung pemanggilan skill eksplisit.
5. Periksa hasil dan bukti sebelum menggunakannya untuk keputusan atau tindakan.

Contoh prompt riset:

> Deep research: bandingkan dua layanan hosting untuk situs dokumentasi statis. Anggaran Rp150.000 per bulan. Buat tabel harga dan batas pemakaian dengan tautan ke dokumentasi resmi.

Contoh prompt testing:

> Buat matriks pengujian untuk alur login ini. Cakup kasus berhasil, validasi, akses tanpa izin, dan pemulihan setelah timeout. Jangan menguji sistem produksi.

### Lokasi pemasangan proyek

| Host | Folder |
| --- | --- |
| OpenCode | `.opencode/skills/<skill-id>/` |
| Codex | `.agents/skills/<skill-id>/` |
| Claude Code | `.claude/skills/<skill-id>/` |
| Gemini CLI | `.gemini/skills/<skill-id>/` atau `.agents/skills/<skill-id>/` |
| GitHub Copilot | `.github/skills/<skill-id>/` |

Untuk ChatGPT dan aplikasi lain, gunakan adaptor instruksi yang tersedia di repositori. Baca [panduan platform](https://github.com/MeledakCik/skill-ai-deepresearch/blob/main/adapters/PLATFORMS.md) karena metode dan kemampuan host dapat berbeda.

### Fungsi dan batasan

Skill menjelaskan kapan panduan dipakai, langkah kerja, dan referensi yang relevan. Skill dapat membantu agen merencanakan pekerjaan, menelusuri bukti, menguji hasil, dan melaporkan batasan. Skill **tidak** menyediakan model, mesin pencari, API, akses data, atau izin tambahan. Mutu hasil bergantung pada model dan tools yang disediakan oleh aplikasi AI. Tinjau hasil sebelum menjalankan perubahan atau mengambil keputusan penting.

### Training dan evaluasi

Repositori sumber menyediakan kurikulum dan lab, termasuk eval pack kemampuan agen dengan 172 kasus sintetis dalam 18 suite. Materi mencakup routing skill, browser dan Android, autentikasi MCP, evaluasi berulang, smoke test keenam paket distribusi, dan alur OAuth MCP end-to-end dengan authorization server lokal sintetis. Tes paket memeriksa kelengkapan berkas; tes OAuth memeriksa integrasi SDK pada fixture lokal. Keduanya tidak memvalidasi pemuatan host nyata atau identity provider produksi. Ini adalah paket latihan dan regresi terkurasi; bukan sertifikasi keamanan atau jaminan performa umum.

### Lisensi dan atribusi

Koleksi AI Skills di repositori sumber memakai [MIT License](https://github.com/MeledakCik/skill-ai-deepresearch/blob/main/LICENSE).

**Hak cipta © 2026 Cikawan (Kasyaf) dan Ival Ramzi.**

Halaman situs ini menyediakan ringkasan dan panduan penggunaan. Untuk berkas skill, referensi lengkap, changelog, dan lisensi, gunakan repositori sumber.

## Menjalankan situs secara lokal

Persyaratan: Node.js 20.9 atau lebih baru.

~~~bash
npm ci
npm run dev
~~~

Buka [http://localhost:3000](http://localhost:3000).

Perintah pemeriksaan:

~~~bash
npm run typecheck
npm run build
~~~

Situs menggunakan Next.js, React, dan Tailwind CSS. Dokumentasi AI Skills dirender dari `components/skills/SkillsDocs.tsx`; detail skill individual dikelola di `lib/skills.ts`.

## Pengalaman mobile

Untuk mengurangi beban pada perangkat kecil, perangkat sentuh, perangkat berdaya rendah, koneksi hemat data, dan pengunjung yang memilih reduced motion, beranda memakai presentasi statis. Navigasi dan dokumentasi tetap dapat digunakan tanpa efek canvas atau gerakan latar berulang.

Katalog menyediakan halaman detail dua bahasa untuk seluruh 37 skill, jalur belajar, simulasi keputusan, dan ringkasan benchmark dengan batas bukti.

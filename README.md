# Depup Studio

Situs resmi studio software independen Depup Studio di Bandung, Indonesia. Situs ini memperkenalkan produk Depup, menyediakan dokumentasi publik untuk koleksi AI Skills, serta memuat informasi layanan dan privasi.

## Produk

- **[Depup Cloud](https://depup.cloud)** — dashboard untuk memeriksa repositori GitHub dan deploy ke Vercel, Cloudflare Pages, atau Railway, dengan konektor MCP.
- **[Depup Office](https://depupstudio.com/office)** — aplikasi Android untuk dokumen, spreadsheet, presentasi, PDF, dan pemindaian dokumen yang bekerja offline.
- **[Sentinel ID](https://sentinel-id.net)** — audit keamanan pasif untuk domain milik sendiri. Pemindaian hanya memakai GET/HEAD dan dibatasi maksimal 100 permintaan.

## AI Skills

Situs menyediakan [dokumentasi AI Skills berbahasa Indonesia](https://depupstudio.com/skills) dan [bahasa Inggris](https://depupstudio.com/en/skills). Halaman ini menjelaskan **Deep Research Council**, koleksi terbuka dari repositori [skill-ai-deepresearch](https://github.com/MeledakCik/skill-ai-deepresearch).

Skill adalah petunjuk khusus yang membantu agen AI mengerjakan tugas tertentu. Koleksi ini berisi 16 panduan untuk riset dan analisis, penulisan akademik, desain UI, pengembangan Android, pengujian perangkat lunak, keamanan aplikasi, infrastruktur, dan tugas lainnya.

Deep Research Council memandu agen untuk merumuskan pertanyaan, mencari sumber yang relevan, membandingkan klaim dan bukti yang berlawanan, lalu mengaitkan jawaban dengan sumber yang telah diperiksa. Untuk mencoba, buka dokumentasi AI Skills dan salin salah satu contoh prompt. Awali prompt dengan `Deep research:` atau `Riset mendalam:`.

Panduan utamanya membagi kebutuhan berdasarkan kedalaman. **Q / Quick** cocok untuk satu fakta, **S / Standard** untuk perbandingan terbatas, **D / Deep** untuk keputusan atau pemeriksaan klaim yang diperdebatkan, dan **X / Extended** untuk tinjauan sistematis yang diminta secara eksplisit dan dapat dipenuhi dengan cakupan pencarian yang jelas.

### Memasang di proyek

Buka repositori sumber dan salin seluruh folder `deep-research-council`, termasuk `SKILL.md` dan folder `references`, ke lokasi yang sesuai dengan aplikasi AI Anda.

| Aplikasi AI | Lokasi skill di proyek |
| --- | --- |
| OpenCode | `.opencode/skills/deep-research-council/` |
| Codex | `.agents/skills/deep-research-council/` |
| Claude Code | `.claude/skills/deep-research-council/` |

Untuk ChatGPT, gunakan berkas instruksi adaptasi dari repositori pada bagian project instructions. Panduan pemasangan dan contoh penggunaan tersedia di [dokumentasi AI Skills](https://depupstudio.com/skills).

Repositori menggunakan lisensi MIT. Materi di halaman Depup Studio merangkum dan menjelaskan kegunaan skill. Gunakan repositori sumber untuk memperoleh berkas, membaca panduan lengkap, dan melihat versi terbaru.

## Menjalankan situs secara lokal

Persyaratan: Node.js 20.9 atau lebih baru.

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

Gunakan `npm run build` untuk membuat build produksi dan `npm run typecheck` untuk memeriksa tipe TypeScript.

## Performa mobile

Pada layar kecil, perangkat sentuh, perangkat berdaya rendah, koneksi hemat data, atau saat preferensi reduced motion aktif, beranda menampilkan animasi statis. Efek canvas, gerakan scroll, kilau teks, blur, dan gerakan latar berulang dinonaktifkan. Pengunjung tetap dapat memilih cerita produk, menyaring daftar produk, membuka navigasi, serta membaca dokumentasi.

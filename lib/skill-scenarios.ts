import type { Lang } from "./i18n";
import type { SkillId } from "@/components/skills/catalog";

function scenario(audience: string, inputs: string, boundary: string, task: string, output: string) {
  return { audience, inputs, boundary, task, output };
}

// Editorial examples for the guides and comparison tool. These are not recorded model runs.
export const scenarios = {
  "deep-research-council": {
    id: scenario("Peneliti dan pengambil keputusan", "Pertanyaan, periode, dan sumber yang boleh digunakan", "Untuk menghitung data mentah, pilih Research Data Analysis.", "Bandingkan dua paket hosting dengan anggaran Rp150.000 per bulan.", "Paket A Rp120.000, B Rp180.000. Hanya A masuk anggaran. Periksa harga perpanjangan pada sumber resmi."),
    en: scenario("Researchers and decision makers", "Question, time frame and permitted sources", "For calculations on raw data, use Research Data Analysis.", "Compare two hosting plans with a $15 monthly budget.", "Plan A costs $12, B costs $18. Only A fits. Check renewal prices against the official pages."),
  },
  "web-ui-design": {
    id: scenario("Desainer dan pengembang web", "Tangkapan layar, target pengguna, dan ukuran layar", "Untuk animasi satu komponen, pilih UI Component Motion.", "Perbaiki halaman pembayaran yang menyembunyikan total di ponsel.", "Letakkan total di atas tombol bayar. Pada lebar 360 piksel, periksa keduanya terlihat tanpa menggeser layar ke samping."),
    en: scenario("Designers and web developers", "Screenshots, audience and screen sizes", "For animation within a single component, use UI Component Motion.", "Improve a checkout that hides the total on phones.", "Place the total above Pay. At 360 px wide, check both are visible without horizontal scrolling."),
  },
  "software-testing": {
    id: scenario("Penguji dan pengembang aplikasi", "Skenario, lingkungan uji, dan hasil yang diharapkan", "Untuk menelusuri penyebab galat produksi, pilih Debugging and Observability.", "Uji kirim ulang pesanan ketika koneksi terputus.", "Putuskan koneksi setelah kirim, lalu coba lagi. Kriteria lulusnya satu nomor pesanan dan satu transaksi."),
    en: scenario("Testers and app developers", "Scenario, test environment and expected behavior", "To diagnose a production error, use Debugging and Observability.", "Test order resubmission after a connection drop.", "Disconnect after submitting, then retry. Expect one order number and one transaction."),
  },
  "application-security": {
    id: scenario("Pemilik aplikasi dan tim keamanan", "Alur data, peran, dan aturan akses aplikasi sendiri", "Saat ada insiden aktif, gunakan Incident Response and Forensics.", "Tinjau izin baca faktur dalam rancangan API tim saya.", "Periksa kepemilikan di server untuk setiap faktur. Tambahkan uji bahwa pengguna hanya menerima miliknya."),
    en: scenario("App owners and security teams", "Data flow, roles and access rules for your app", "For an active incident, use Incident Response and Forensics.", "Review invoice access in our API design.", "Check ownership on the server for each invoice. Test that users receive only their own records."),
  },
  "mcp-workspace": {
    id: scenario("Pengguna agen dan tim operasional", "Aplikasi, akun, alat aktif, dan batas izin", "Untuk membuat server baru, pilih MCP Server Development.", "Simpan draf di ponsel tanpa mengirimkannya.", "Konfirmasi akun, simpan sebagai draf, lalu buka kembali untuk memeriksa isinya. Berhenti sebelum Kirim."),
    en: scenario("Agent users and operations teams", "App, account, available tools and permissions", "To build a new server, choose MCP Server Development.", "Save a draft on my phone without sending it.", "Confirm the account, save as a draft and reopen it to check the text. Stop before Send."),
  },
  "research-data-analysis": {
    id: scenario("Analis dan peneliti", "Data, definisi kolom, dan pertanyaan analisis", "Untuk menelusuri literatur, pilih Deep Research Council.", "Hitung konversi gabungan dari 2/10 dan 18/90.", "Ada 20 konversi dari 100 kunjungan, jadi rasionya 20%. Pastikan kunjungan tidak terhitung dua kali."),
    en: scenario("Analysts and researchers", "Dataset, column definitions and research question", "For literature searches, use Deep Research Council.", "Calculate overall conversion from 2/10 and 18/90.", "20 conversions across 100 visits give 20%. Check that no visit was counted twice."),
  },
  "academic-writing": {
    id: scenario("Mahasiswa, dosen, dan peneliti", "Topik, pedoman kampus, dan referensi terverifikasi", "Untuk artikel populer, pilih Natural Writing.", "Susun kerangka metode skripsi untuk survei mahasiswa.", "Jelaskan populasi, cara memilih sampel, instrumen, dan batas penarikan kesimpulan dari survei."),
    en: scenario("Students, lecturers and researchers", "Topic, institutional guidelines and verified sources", "For a general readership, use Natural Writing.", "Outline a thesis methods section for a student survey.", "Describe the population, sampling, questionnaire and limits of inference from the survey."),
  },
  "natural-writing": {
    id: scenario("Penulis dan editor", "Draf, tujuan, pembaca, dan nada tulisan", "Untuk struktur karya ilmiah, pilih Academic Writing.", "Sederhanakan “Mohon dilakukan pengiriman dokumen sebelum Jumat.”", "Kirim dokumen sebelum Jumat."),
    en: scenario("Writers and editors", "Draft, goal, audience and tone", "For academic structure, use Academic Writing.", "Simplify “Please facilitate the submission of documents prior to Friday.”", "Please send the documents before Friday."),
  },
  "ai-llm-engineering": {
    id: scenario("Pengembang aplikasi AI", "Tujuan agen, contoh masukan, alat, dan anggaran", "Untuk membandingkan beberapa versi agen, pilih Agent Evaluation and Observability.", "Rancang asisten untuk menjawab pertanyaan dari panduan produk.", "Cari bagian panduan yang relevan, kutip sumbernya, lalu minta klarifikasi jika tidak ada bukti."),
    en: scenario("AI application developers", "Agent goal, example inputs, tools and budget", "For comparing agent versions, use Agent Evaluation and Observability.", "Design an assistant for product manual questions.", "Retrieve relevant manual sections, cite them and ask for clarification if evidence is absent."),
  },
  "product-discovery-and-specs": {
    id: scenario("Manajer produk dan pendiri", "Masalah pengguna, bukti, dan batas proyek", "Untuk mulai membangun proyek yang sudah jelas, pilih Project Scaffolding.", "Tentukan cakupan fitur simpan draf otomatis.", "Target awalnya memulihkan draf setelah tab ditutup. Uji dengan membuka ulang draf pada akun yang sama."),
    en: scenario("Product managers and founders", "User problem, evidence and project limits", "For a well-defined project ready to build, use Project Scaffolding.", "Scope an autosave feature.", "First milestone is restoring a draft after closing the tab. Reopen it on the same account to verify."),
  },
  "ui-component-motion": {
    id: scenario("Desainer interaksi dan pengembang antarmuka", "Komponen, kondisi awal dan akhir, serta metode input", "Untuk tata letak satu halaman, pilih Web UI Design.", "Buat panel filter yang bisa ditutup dengan keyboard.", "Escape menutup panel dan mengembalikan fokus ke tombol Filter. Hormati preferensi pengurangan gerak."),
    en: scenario("Interaction designers and frontend developers", "Component, start and end states, input methods", "For a full page layout, use Web UI Design.", "Build a filter panel that closes via keyboard.", "Escape closes the panel and restores focus to Filter. Respect reduced motion."),
  },
  "ai-video-production": {
    id: scenario("Kreator video dan tim konten", "Brief, audiens, durasi, dan aset berizin", "Untuk animasi tombol web, pilih UI Component Motion.", "Buat storyboard demo aplikasi selama 15 detik.", "0–4 detik tunjukkan masalah, 4–11 detik demonstrasikan fitur, 11–15 detik perlihatkan hasil."),
    en: scenario("Video creators and content teams", "Brief, audience, duration and authorized assets", "For web button animation, use UI Component Motion.", "Storyboard a 15-second app demo.", "Show the problem for 0–4 seconds, demonstrate the feature from 4–11 and present the result from 11–15."),
  },
  "android-compose": {
    id: scenario("Pengembang Android", "Kode Kotlin, versi proyek, dan skenario perangkat", "Untuk SwiftUI, pilih iOS Development.", "Pertahankan draf saat layar Android berputar.", "Uji rotasi saat menyunting. Isi harus tetap sama, dan respons lama tidak boleh menimpa revisi baru."),
    en: scenario("Android developers", "Kotlin code, project versions and device scenario", "For SwiftUI, choose iOS Development.", "Keep an Android draft across rotation.", "Rotate during editing. Keep the same content and reject older responses that would overwrite the latest revision."),
  },
  "project-scaffolding": {
    id: scenario("Tim pengembang proyek baru", "Kebutuhan minimum, platform, dan batas teknologi", "Untuk memindahkan aplikasi yang sudah ada, pilih Platform Migration.", "Siapkan proyek baru untuk daftar tugas sederhana.", "Mulai dengan alur tambah dan baca tugas, tes penyimpanan, serta petunjuk menjalankan proyek."),
    en: scenario("Teams starting a software project", "Minimum requirements, platform and stack constraints", "For an existing app moving platforms, use Platform Migration.", "Set up a new task list project.", "Start with a create-and-read flow, a persistence test and instructions to run the project."),
  },
  "platform-migration": {
    id: scenario("Arsitek dan tim migrasi", "Inventaris fitur, platform tujuan, dan dependensi", "Untuk proyek baru dari nol, pilih Project Scaffolding.", "Nilai kelayakan memindahkan aplikasi web ke desktop.", "Uji akses berkas lokal pada satu alur. Tunda perkiraan jadwal sampai izin sistem dan proses rilis terverifikasi."),
    en: scenario("Architects and migration teams", "Feature inventory, target platform and dependencies", "For a project from scratch, choose Project Scaffolding.", "Assess moving a web app to desktop.", "Test local file access in one workflow. Confirm operating system permissions and release steps before estimating."),
  },
  "database-and-storage": {
    id: scenario("Pengembang backend dan pengelola data", "Skema, pola kueri, volume, dan kebutuhan pemulihan", "Untuk menyusun KPI, pilih Business Intelligence.", "Rencanakan pemulihan cadangan pesanan.", "Pulihkan ke lingkungan terpisah. Cocokkan jumlah pesanan serta nilai total sebelum menyatakan berhasil."),
    en: scenario("Backend developers and database teams", "Schema, query patterns, volume and restore needs", "For KPI design, choose Business Intelligence.", "Plan a restore of an order backup.", "Restore into an isolated environment. Check order counts and totals before declaring success."),
  },
  "api-backend-architecture": {
    id: scenario("Pengembang API dan backend", "Kontrak layanan, konsumen, dan contoh permintaan", "Untuk merancang tabel saja, pilih Database and Storage.", "Rancang API yang mencegah pesanan ganda saat dicoba ulang.", "Simpan ID operasi. Permintaan ulang yang sama mengembalikan nomor pesanan semula tanpa membuat transaksi baru."),
    en: scenario("API and backend developers", "Service contract, clients and sample requests", "For table design alone, use Database and Storage.", "Design an API that prevents duplicate orders on retry.", "Store the operation ID. An identical retry returns the original order number without creating another transaction."),
  },
  "debugging-and-observability": {
    id: scenario("Pengembang dan tim operasional", "Log tersanitasi, waktu kejadian, dan langkah reproduksi", "Untuk rencana pengujian fitur baru, pilih Software Testing.", "Cari penyebab lonjakan waktu respons setelah rilis.", "Bandingkan jejak sebelum dan sesudah rilis. Pisahkan waktu kueri basis data dari waktu tunggu jaringan."),
    en: scenario("Developers and operations teams", "Redacted logs, timestamps and reproduction steps", "For a new feature test plan, choose Software Testing.", "Investigate a latency spike after a release.", "Compare traces before and after release. Separate database query time from network wait time."),
  },
  "mcp-server-development": {
    id: scenario("Pengembang integrasi agen", "Kontrak alat, sumber data, dan aturan otorisasi", "Untuk memakai alat yang sudah tersedia, pilih MCP Workspace.", "Rancang alat MCP untuk membaca stok produk.", "Terima kode produk, batasi akses ke gudang yang diizinkan, dan kembalikan jumlah beserta waktu pembaruan."),
    en: scenario("Agent integration developers", "Tool contract, data sources and authorization rules", "For an existing tool, choose MCP Workspace.", "Design an MCP tool to read product stock.", "Accept a product code, limit access to authorized warehouses and return quantity with its update time."),
  },
  "technical-docs-and-adr": {
    id: scenario("Tim rekayasa dan dokumentasi", "Konteks keputusan, pilihan, dan konsekuensinya", "Untuk menentukan arah produk, pilih Product Discovery and Specs.", "Catat keputusan memakai antrean untuk ekspor laporan.", "Keputusan memakai antrean membatasi waktu tunggu pengguna. Catat biaya pemantauan dan cara menangani tugas gagal."),
    en: scenario("Engineering and documentation teams", "Decision context, options and consequences", "To define product direction, use Product Discovery and Specs.", "Document a decision to queue report exports.", "A queue limits user wait times. Record the cost of monitoring and how failed jobs are handled."),
  },
  "infrastructure-iac": {
    id: scenario("Tim infrastruktur dan DevOps", "Konfigurasi, lingkungan, dan batas perubahan", "Untuk pemeriksaan paket rilis, pilih Release Engineering.", "Rencanakan pembaruan layanan di lingkungan uji.", "Tinjau perubahan konfigurasi, uji kesehatan layanan, dan tetapkan kondisi pemulihan sebelum penerapan."),
    en: scenario("Infrastructure and DevOps teams", "Configuration, environment and change limits", "For release package checks, use Release Engineering.", "Plan a service upgrade in staging.", "Review configuration changes, test service health and define rollback conditions before deployment."),
  },
  "release-engineering": {
    id: scenario("Pengelola rilis dan pengembang", "Versi, paket, bukti uji, dan target rilis", "Untuk menulis tes fitur, pilih Software Testing.", "Tentukan kesiapan rilis aplikasi dengan paket baru.", "Tahan peluncuran jika versi paket berbeda dari catatan rilis. Periksa ulang paket dan jalur pemulihan."),
    en: scenario("Release managers and developers", "Version, artifacts, test evidence and release targets", "For feature tests, use Software Testing.", "Assess an app release with a new package.", "Hold rollout if the package version differs from the release notes. Recheck the build and rollback path."),
  },
  "performance-and-cost-engineering": {
    id: scenario("Pengelola kinerja dan biaya", "Beban kerja, metrik waktu, dan tagihan tersanitasi", "Untuk pemakaian token percakapan saja, pilih Token Efficiency.", "Hitung biaya per ekspor yang berhasil dari Rp100.000 untuk 200 ekspor.", "Biayanya Rp500 per ekspor jika semua berhasil. Hitung ulang dengan jumlah sukses aktual jika ada kegagalan."),
    en: scenario("Performance and cost teams", "Workload, timings and redacted cost data", "For chat tokens alone, choose Token Efficiency.", "Compute cost per successful export for $100 and 200 exports.", "Cost is $0.50 per export if all succeed. Recalculate using actual successes if any fail."),
  },
  "incident-response-and-forensics": {
    id: scenario("Penanggung jawab insiden", "Linimasa, bukti tersanitasi, dan batas kewenangan", "Untuk tinjauan desain rutin, pilih Application Security.", "Susun catatan awal untuk dugaan akses tidak sah.", "Catat waktu, sumber peringatan, dan pemilik bukti. Pisahkan fakta terverifikasi dari dugaan sebelum eskalasi."),
    en: scenario("Incident responders", "Timeline, redacted evidence and response authority", "For a routine design review, use Application Security.", "Draft an initial record of suspected unauthorized access.", "Record the time, alert source and evidence owner. Separate verified facts from assumptions before escalation."),
  },
  "skill-security-audit": {
    id: scenario("Pengelola plugin dan pengguna agen", "Folder skill, skrip, dan daftar izin", "Untuk menilai mutu jawaban, pilih Skill Development and Evaluation.", "Tinjau permintaan akses berkas dari plugin sebelum instalasi.", "Tandai akses di luar folder proyek untuk klarifikasi. Tunda instalasi selama tujuannya belum jelas."),
    en: scenario("Plugin maintainers and agent users", "Skill folder, scripts and requested permissions", "For answer quality, use Skill Development and Evaluation.", "Review file permissions requested by a plugin before installation.", "Flag access outside the project folder for clarification. Defer installation while its purpose is unclear."),
  },
  "codebase-memory": {
    id: scenario("Tim yang bekerja lintas sesi", "Keputusan proyek, revisi, dan lokasi sumber", "Jika sesi terputus karena kuota, pilih Usage Limit Recovery.", "Simpan alasan perubahan format ekspor untuk sesi berikutnya.", "Catat keputusan, berkas terkait, dan revisi terakhir yang diperiksa. Periksa kembali saat revisi berubah."),
    en: scenario("Teams working across sessions", "Project decisions, revisions and source locations", "For a quota interruption, use Usage Limit Recovery.", "Save the reason for a new export format for the next session.", "Record the decision, relevant file and last verified revision. Recheck when the revision changes."),
  },
  "hermes-agent": {
    id: scenario("Pengguna Hermes Agent", "Profil aktif, daftar alat, dan pesan galat tersanitasi", "Untuk membuat protokol alat baru, pilih MCP Server Development.", "Cari penyebab skill hilang saat berganti profil Hermes.", "Cocokkan direktori skill dengan profil aktif, lalu periksa daftar skill dari sesi baru."),
    en: scenario("Hermes Agent users", "Active profile, tool list and redacted errors", "To design a new tool protocol, use MCP Server Development.", "Find why a skill disappears after changing Hermes profiles.", "Match the skills folder to the active profile and inspect the list in a new session."),
  },
  "skill-development-and-evaluation": {
    id: scenario("Pembuat dan peninjau skill", "Contoh tugas yang cocok dan yang harus ditolak", "Untuk membandingkan agen secara menyeluruh, pilih Agent Evaluation and Observability.", "Uji pemilihan skill penulisan akademik.", "Aktifkan untuk kerangka tesis. Arahkan permintaan penyuntingan undangan ke Natural Writing."),
    en: scenario("Skill authors and reviewers", "Tasks that should and should not trigger the skill", "For a full agent comparison, use Agent Evaluation and Observability.", "Test when an academic writing skill should activate.", "Use it for a thesis outline. Route an invitation rewrite to Natural Writing."),
  },
  "agent-evaluation-observability": {
    id: scenario("Tim evaluasi dan pengembang AI", "Kasus berpasangan, versi agen, dan catatan tindakan", "Untuk menguji satu fitur aplikasi, pilih Software Testing.", "Bandingkan dua agen dengan kasus dan izin yang sama.", "Laporkan tugas yang lulus, gagal, atau kekurangan bukti. Periksa catatan tindakan sebelum menghitung keberhasilan."),
    en: scenario("Evaluation teams and AI developers", "Paired tasks, agent versions and action logs", "For one application feature, use Software Testing.", "Compare two agents on identical cases and permissions.", "Report passed, failed and incomplete tasks. Check action logs before counting successes."),
  },
  "token-efficiency": {
    id: scenario("Pengguna dan pengembang AI", "Contoh percakapan, konteks wajib, dan metrik token", "Untuk biaya seluruh sistem, pilih Performance and Cost Engineering.", "Ringkas konteks berulang tanpa kehilangan keputusan proyek.", "Gabungkan instruksi duplikat. Pertahankan keputusan dan sumbernya, lalu bandingkan jumlah token dan hasil uji."),
    en: scenario("AI users and developers", "Example conversation, required context and token counts", "For system-wide costs, use Performance and Cost Engineering.", "Trim repeated context without losing project decisions.", "Merge duplicate instructions. Retain decisions and sources, then compare token counts and test results."),
  },
  "ios-development": {
    id: scenario("Pengembang iPhone dan iPad", "Kode SwiftUI, target iOS, dan alur pengguna", "Untuk aplikasi Kotlin, pilih Android Compose.", "Cegah hasil pencarian lama menimpa pilihan terbaru di iOS.", "Tampilkan hasil B ketika dipilih. Jika respons A datang kemudian, tampilan harus tetap menunjukkan B."),
    en: scenario("iPhone and iPad developers", "SwiftUI code, iOS target and user flow", "For a Kotlin app, choose Android Compose.", "Prevent stale search results replacing a newer iOS selection.", "Show B when selected. If the response for A arrives later, the screen must still show B."),
  },
  "desktop-development": {
    id: scenario("Pengembang aplikasi desktop", "Sistem operasi, siklus jendela, dan akses berkas", "Untuk memutuskan kelayakan migrasi, pilih Platform Migration.", "Tangani penutupan jendela dengan draf yang belum disimpan.", "Tawarkan Simpan, Buang, atau Batal. Pastikan Batal mempertahankan jendela dan isi draf."),
    en: scenario("Desktop app developers", "Operating system, window lifecycle and file permissions", "To assess migration feasibility, use Platform Migration.", "Handle closing a window with unsaved changes.", "Offer Save, Discard and Cancel. Confirm Cancel keeps the window and draft intact."),
  },
  "accessibility-engineering": {
    id: scenario("Tim desain, pengembang, dan penguji", "Alur utama, perangkat, dan teknologi bantu", "Untuk tata letak visual baru, pilih Web UI Design.", "Uji formulir pendaftaran hanya dengan keyboard.", "Periksa urutan fokus, pesan galat yang terbaca, dan kemampuan mencapai tombol Daftar tanpa tetikus."),
    en: scenario("Designers, developers and testers", "Key workflow, devices and assistive technology", "For a new visual layout, use Web UI Design.", "Test a signup form using only a keyboard.", "Check focus order, readable errors and access to Sign up without a mouse."),
  },
  "document-intelligence": {
    id: scenario("Tim administrasi dan analis dokumen", "Berkas yang boleh diproses dan kolom yang dicari", "Untuk analisis statistik setelah ekstraksi, pilih Research Data Analysis.", "Salin total faktur dari halaman dua PDF yang buram.", "Total belum terbaca. Tandai baris total pada halaman dua untuk pemeriksaan manual tanpa menebak angka."),
    en: scenario("Operations teams and document analysts", "Authorized documents and target fields", "For statistics after extraction, choose Research Data Analysis.", "Read the invoice total from a blurred second page of a PDF.", "Total unreadable. Flag the total row on page two for manual review without guessing the amount."),
  },
  "business-intelligence": {
    id: scenario("Pemilik bisnis dan analis", "Definisi KPI, periode, dan sumber data", "Untuk membersihkan dokumen hasil pindai, pilih Document Intelligence.", "Jelaskan selisih omzet dasbor dan laporan harian.", "Samakan zona waktu dan perlakuan pengembalian dana. Bandingkan kembali angka per hari sebelum menyimpulkan."),
    en: scenario("Business owners and analysts", "KPI definition, reporting period and data sources", "For scanned document extraction, use Document Intelligence.", "Explain a revenue mismatch between dashboard and daily report.", "Align time zones and refund treatment. Compare daily totals again before drawing conclusions."),
  },
  "localization-engineering": {
    id: scenario("Tim produk multibahasa", "Bahasa sasaran, teks UI, dan variabel wajib", "Untuk penyuntingan satu artikel, pilih Natural Writing.", "Lokalkan tombol unduhan dan pesan jumlah berkas ke bahasa Inggris.", "Gunakan Download, 1 file, dan 2 files. Pertahankan variabel jumlah dan uji nilai nol."),
    en: scenario("Multilingual product teams", "Target locales, UI strings and required variables", "For editing a single article, use Natural Writing.", "Localize a download button and file counts into English.", "Use Download, 1 file and 2 files. Preserve the count variable and test zero."),
  },
  "usage-limit-recovery": {
    id: scenario("Pengguna yang perlu melanjutkan sesi", "Hasil terakhir, pekerjaan tertunda, dan batas sesi", "Untuk catatan proyek jangka panjang, pilih Codebase Memory.", "Siapkan catatan lanjutan sebelum kuota sesi habis.", "Catat bahwa draf selesai, verifikasi sumber tertunda, dan langkah berikutnya memeriksa dua tautan yang tersisa."),
    en: scenario("Users resuming interrupted work", "Last verified result, pending work and session constraints", "For long-term project notes, choose Codebase Memory.", "Prepare a handoff before the session limit.", "Record that the draft is complete, verification is pending and the next step is checking the last two sources."),
  },
} satisfies Record<SkillId, Record<Lang, ReturnType<typeof scenario>>>;

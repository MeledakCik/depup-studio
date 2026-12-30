import foundation from "./foundation.json";
import type { Lang } from "@/lib/i18n";

const repo = "https://github.com/MeledakCik/skill-ai-deepresearch";
const questions = [
  ["Apa itu skill AI?", "Panduan yang membantu AI memilih langkah, memakai bahan yang sesuai, dan memeriksa hasil untuk satu jenis tugas.",
    "What is an AI skill?", "A guide that helps AI choose steps, use appropriate inputs and check the result of a particular task."],
  ["Apakah skill dan prompt sama?", "Prompt berisi permintaan untuk satu tugas. Skill menyimpan cara kerja yang bisa dipakai kembali untuk tugas serupa.",
    "Is a skill the same as a prompt?", "A prompt asks for a specific task. A skill stores a reusable method for similar tasks."],
  ["Perlu membayar atau memasang semuanya?", "Koleksi ini tersedia gratis dengan lisensi MIT. Mulai dengan satu skill. Aplikasi, model, atau API pilihan Anda dapat mengenakan biaya sendiri.",
    "Do I pay or install everything?", "This collection is free under the MIT license. Start with one skill. Your app, model or API provider may charge separately."],
  ["Aplikasi apa yang didukung?", "Ada paket untuk Codex, Claude Code, Gemini CLI, GitHub Copilot, OpenCode, dan Hermes Agent. Untuk ChatGPT, gunakan panduan instruksi proyek. Dukungan bergantung pada versi dan pengaturan aplikasi.",
    "Which apps are supported?", "Bundles cover Codex, Claude Code, Gemini CLI, GitHub Copilot, OpenCode and Hermes Agent. ChatGPT uses project instructions. Support depends on your app version and settings."],
  ["Apa yang tersimpan di perangkat saya?", "Browser dapat menyimpan pilihan aplikasi dan mode, posisi video, progres, latihan terakhir, prompt dan proyek tersimpan, favorit, serta delapan skill terakhir. File ekspor berisi koleksi pribadi Anda. Anda bisa menghapus riwayat di katalog. Pembuat prompt menyusun teks di perangkat dan tidak mengirim isian ke model.",
    "What stays on my device?", "This browser can remember your app and mode, video positions, progress, last exercise, saved prompts and projects, favorites and last eight guides. Exports contain your private library. Clear history in the catalog. The prompt builder assembles your text locally without sending it to a model."],
  ["Apakah AI otomatis mendapat akses ke data saya?", "Akses bergantung pada aplikasi, alat, dan izin yang sudah aktif. Tinjau instruksi serta skrip sebelum memasang skill. Bagikan hanya data yang diizinkan dan periksa hasil sebelum menjalankan tindakan penting.",
    "Does AI automatically gain access to my data?", "Access depends on the app, tools and permissions already enabled. Review the instructions and scripts before installation. Share only approved data and check results before consequential actions."],
  ["Bagaimana membaca hasil pengujian?", "Lihat catatan di tiap panduan. Evaluasi v18.4 menilai ulang jawaban tertulis dari v18.3 pada satu kasus sintetis per skill. Model yang menulis juga menilai. Pemeriksaan independen oleh manusia masih diperlukan.",
    "How should I read the test results?", "See the note on each guide. The v18.4 evaluation rescored v18.3 written answers on one synthetic case per skill. The same model wrote and graded them. Independent human review is still needed."],
];
const terms = [
  ["Prompt", "Instruksi atau pertanyaan yang Anda berikan kepada AI.", "An instruction or question you give AI."],
  ["Agent", "AI yang bisa merencanakan langkah dan menggunakan alat yang diizinkan.", "AI that can plan steps and use permitted tools."],
  ["MCP", "Model Context Protocol, standar untuk menghubungkan aplikasi AI dengan alat dan sumber data.", "Model Context Protocol, a standard for connecting AI apps to tools and data sources."],
  ["Token", "Potongan teks yang diproses model. Satu kata bisa terdiri dari beberapa token.", "A unit of text processed by a model. One word may span several tokens."],
  ["Context window", "Batas jumlah token yang dapat dipertimbangkan model dalam satu permintaan.", "The amount of information a model can consider in a single request, measured in tokens."],
  ["SKILL.md", "Berkas utama yang menjelaskan kapan dan bagaimana agen memakai suatu skill.", "The main file describing when and how an agent uses a skill."],
];

const fixes = [
  ["Skill tidak muncul", "Periksa profil aktif dan posisi SKILL.md di dalam folder skill. Mulai sesi baru, lalu coba permintaan uji.", "My skill is missing", "Check the active profile and the SKILL.md location. Start a fresh session and try the test request.", "#installation"],
  ["Hasilnya terlalu umum", "Tentukan tujuan, satu contoh bahan, batasan, dan format hasil. Ulangi dengan satu tugas kecil.", "The answer is too broad", "Add a goal, a sample input, constraints and an output format. Retry with a single small task.", "#builder"],
  ["Angka atau sumber meragukan", "Cocokkan satu klaim dengan sumber aslinya. Tandai data yang kosong dan minta cara menghitung ulang.", "Figures or sources look wrong", "Check one claim against its source. Flag missing evidence and ask how to reproduce the calculation.", "#preview"],
  ["Video tidak bisa diputar", "Buka transkrip atau unduh MP4 untuk pemutar lain. Tekan tombol putar jika browser menahan pemutaran.", "The video won’t play", "Read the transcript or download the MP4. Press play if your browser blocks automatic playback.", "#video"],
  ["Progres saya hilang", "Gunakan browser dan profil yang sama. Jika penyimpanan diblokir atau dihapus, catatan tidak bisa dipulihkan dari server.", "My progress disappeared", "Use the same browser profile. If storage is blocked or cleared, your notes cannot be restored from a server.", "#workspace"],
];

export function SkillQuestions({ lang }: { lang: Lang }) {
  const id = lang === "id";
  return <section className="skill-width skill-section" id="faq">
    <h2 id="troubleshooting">{id ? "Apa kendalanya?" : "What went wrong?"}</h2>
    <div className="skill-folds">{fixes.map(([title, answer, en, response, href]) =>
      <details key={title}><summary>{id ? title : en}</summary>
        <p>{id ? answer : response}</p>
        <a className="skill-inline" href={href}>{id ? "Buka bagian terkait" : "Go to this section"} →</a>
      </details>)}</div>
    <h2>{id ? "Pertanyaan umum" : "Frequently asked questions"}</h2>
    <div className="skill-folds">
      {questions.map(row => <details key={row[0]}><summary>{row[id ? 0 : 2]}</summary><p>{row[id ? 1 : 3]}</p></details>)}
      <details>
        <summary>{id ? "Kamus istilah AI" : "AI glossary"}</summary>
        <dl className="guide-facts">{terms.map(([word, indo, en]) => <div key={word}><dt>{word}</dt><dd>{id ? indo : en}</dd></div>)}</dl>
      </details>
    </div>
    <div className="skill-actions">
      <span>Deep Research Domain Council · v{foundation.version}</span>
      <a className="skill-inline" href={repo + "/blob/main/CHANGELOG.md"}>{id ? "Riwayat perubahan" : "Change log"}</a>
      <a className="skill-inline" href={repo + "/actions"}>{id ? "Riwayat pengujian" : "Test history"}</a>
      <a className="skill-inline" href="#semantic-grading">{id ? "Hasil evaluasi" : "Evaluation results"}</a>
    </div>
  </section>;
}

import type { Lang } from "@/lib/i18n";
import { catalog, type SkillId } from "./catalog";
import { both as search } from "./search-snapshot.json";
import result from "./model-audit.json";
import packages from "./package-audit.json";
import discovery from "./discovery.json";
import code from "./tested-code.json";
import { Terms } from "./SkillJourney";

const formats = {codex:"Codex",claude:"Claude Code",copilot:"GitHub Copilot",gemini:"Gemini CLI",opencode:"OpenCode",hermes:"Hermes Agent"};
const repo="https://github.com/MeledakCik/skill-ai-deepresearch/tree/47aacee661914cdaf3c27e5255e862a7db9d1099/evals/real-task-benchmark";
export function Compatibility({lang,skill}:{lang:Lang;skill:SkillId}){
  const id=lang==="id";
  return <details className="compatibility">
    <summary>{id?"Kompatibilitas dan bukti pemeriksaan":"Compatibility and checks"}</summary>
    <a className="skill-inline" href="#platform-checks">{id?"Lihat uji aplikasi":"See app tests"} &darr;</a>
    <p>v{packages.release} · {packages.date} · {catalog.find(item => item.id === skill)?.name} · {id?"Paket diperiksa berdasarkan integritas arsip, lokasi, nama dan deskripsi SKILL.md.":"Package checks cover archive integrity, path, name and SKILL.md description."}</p>
    <table><thead><tr><th>{id?"Aplikasi":"Application"}</th><th>ZIP</th><th>{id?"Terbaca di aplikasi":"Skill discovery"}</th></tr></thead>
      <tbody>{Object.entries(formats).map(([key,label])=><tr key={key}><th scope="row">{label}</th>
        <td>{packages.packages[key as keyof typeof formats].includes(skill)?(id?"Lulus":"Pass"):"—"}</td>
        <td>{key==="codex"&&discovery.skills.includes(skill)?(id?"Terbaca":"Detected")+" · "+discovery.version+" · "+discovery.date:key==="gemini"?(id?"Terbaca":"Detected")+" · 0.74.1 (v19.0.0)":(id?"Belum terverifikasi":"Unverified")}</td>
      </tr>)}<tr><th scope="row">ChatGPT</th><td>—</td><td>{id?"Instruksi manual":"Manual instructions"}</td></tr></tbody>
    </table>
    <p>{id?"Codex mengenali berkas di profil uji. Kemampuan menjalankan tugas tetap bergantung pada izin, alat, dan versi aplikasi.":"Codex detected the files in a test profile. Task execution still depends on permissions, tools and app version."}</p>
    <Terms lang={lang} terms={["MCP","API","RAG"]}/>
  </details>;
}

export function RoutingScore({lang,skill}:{lang:Lang;skill:SkillId}){
  const id=lang==="id";
  const row=result.skills[skill];
  return <details className="routing-score">
    <summary>{id?"Uji pemilihan skill":"Skill matching test"} · {row.scope}/10</summary>
    <span className="proof-tag">{id?"Uji otomatis lokal":"Automated local test"}</span>
    <p>v18.4.0 · {result.model} · {result.date}</p>
    <p>{id?"Model mengurutkan 37 skill untuk lima contoh tugas dalam dua bahasa. Angka ini mengukur kecocokan pilihan pertama. Mutu jawaban perlu dinilai secara terpisah.":"The model ranks 37 skills for five sample prompts in two languages. These scores measure first-choice matches. Answer quality requires separate evaluation."}</p>
    <dl>{[
      [id?"Nama saja":"Name only",row.base+"/10"],
      [id?"Nama dan deskripsi":"Name and scope",row.scope+"/10"],
      [id?"Tiga teratas":"Top three",row.top3+"/10"],
      ["ID · EN",row.id+"/5 · "+(row.scope-row.id)+"/5"],
      [id?"Median waktu lokal":"Median local time",row.ms.toLocaleString(lang)+" ms"],
      [id?"Total token masukan":"Total input tokens",row.tokens],
    ].map(([title,value])=><div key={title}><dt>{title}</dt><dd>{value}</dd></div>)}</dl>
    <p>{id?"Waktu mencakup pemrosesan kueri dan dua pencarian di CPU lokal. Token dihitung sekali per kueri. Contoh berasal dari katalog dan belum diuji secara independen.":"Timing covers query encoding and both searches on a local CPU. Tokens are counted once per query. Examples come from the catalogue and have no independent review."}</p>
    <a className="skill-inline" download href={"/skill-examples/evidence/"+skill+".json"}>{id?"Unduh data mentah":"Download raw results"} · JSON</a>
  </details>;
}

export function ModelGallery({lang}:{lang:Lang}){
  const id=lang==="id";
  const rows=Object.values(result.skills);
  const total=rows.length*10;
  const count=rows.reduce((n,r)=>n+r.scope,0);
  const baseline=rows.reduce((n,r)=>n+r.base,0);
  return <div className="model-gallery">
    <h3>{id?"Pencarian di katalog":"Catalogue search"}</h3>
    <p>{id?`Dari ${search.total} masukan arsip, pencarian dengan kata kunci dan sinonim menemukan skill yang dituju di posisi pertama untuk ${search.top1} masukan dan di tiga besar untuk ${search.top3} masukan. Jika ada beberapa kemungkinan, pilih tugas yang paling sesuai.`:
      `Across ${search.total} archived inputs, keyword and synonym search placed the intended skill first for ${search.top1} inputs and in the top three for ${search.top3}. If you see several possibilities, choose the task closest to your goal.`}</p>
    <p>{id?"Arsip memuat lima contoh per skill dalam dua bahasa. Hasil ini berasal dari pengujian internal dengan data contoh.":"The archive contains five examples per skill in two languages. These internal checks use sample data."}</p>
    <a className="skill-inline" href="https://github.com/MeledakCik/depup-studio/blob/main/scripts/skill-showcase/search.cjs">{id?"Metode uji pencarian":"Search test method"} ↗</a>
    <h3>{id?"Eksperimen model lokal":"Local model experiment"}</h3>
    <p>{id?`Pilihan pertama sesuai target pada ${count} dari ${total} masukan dengan deskripsi skill dan ${baseline} dengan nama saja. Lima contoh per skill dicoba dalam bahasa Indonesia dan Inggris. Gunakan hasil ini sebagai uji pencarian katalog.`:
      `First choice matched the target on ${count} of ${total} inputs with descriptions and ${baseline} with names alone. Five examples per skill were run in Indonesian and English. This measures catalogue retrieval.`}</p>
    <p>{id?"Pemandu tugas di halaman ini memakai pilihan Anda. Skor model tidak menentukan rekomendasi.":"The task finder uses your choices. Model scores do not determine your recommendation."}</p>
    <a className="skill-inline" href="https://huggingface.co/Xenova/all-MiniLM-L6-v2/tree/751bff37182d3f1213fa05d7196b954e230abad9">{result.model} ↗</a>
    <details><summary>{id?"Rincian 37 skill":"All 37 results"}</summary>
      {catalog.map(s=><div key={s.id}><strong>{s.name}</strong><RoutingScore lang={lang} skill={s.id}/></div>)}
    </details>
    <h3 id="python-gallery">{id?"Galeri proyek Python":"Python project gallery"}</h3>
    <p>{id?"Enam tugas contoh dari rekaman uji v18.1. Kode sebelum dan sesudah memakai skill telah diuji ulang dengan pemeriksaan unit yang sama. Lihat kode lengkap atau unduh untuk ditinjau.":"Six sample tasks from the recorded v18.1 run. Both versions were retested against the same unit tests. View or download the original code for review."}</p>
    <span className="proof-tag">{id?"Kode model · diuji otomatis":"Model output · tested automatically"}</span>
    {code.map(sample=><details id={"python-"+sample.skill} key={sample.id}>
      <summary>{catalog.find(s=>s.id===sample.skill)?.name} · {sample.file}</summary>
      <p lang="en">{sample.prompt}</p>
      <div className="code-pair">{[sample.before,sample.after].map((text,i)=><div key={i}>
        <strong>{(id?["Tanpa skill","Dengan skill"]:["Without skill","With skill"])[i]} · {id && sample.checks[i]==="pass" ? "Lulus" : sample.checks[i]}</strong>
        <pre tabIndex={0}><code>{text}</code></pre>
        <a className="skill-inline" href={"data:text/plain;charset=utf-8,"+encodeURIComponent(text)} download={sample.file}>{sample.file} ↓</a>
      </div>)}</div>
      <a className="skill-inline" href={"data:text/plain;charset=utf-8,"+encodeURIComponent(sample.tests)} download="test_task.py">test_task.py ↓</a>
    </details>)}
    <a className="skill-inline" href={repo}>{id?"Sumber dan metode pengujian":"Test methods and source"} ↗</a>
  </div>;
}

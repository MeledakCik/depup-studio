// Handwritten catalogue checks, separate from the MiniLM candidate ranking data.
const fs = require("node:fs");
const ts = require("typescript");
const assert = require("node:assert/strict");
require.extensions[".ts"] = function(mod,file) {
  mod._compile(ts.transpileModule(fs.readFileSync(file,"utf8"),{
    compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}
  }).outputText,file);
};
const {catalog} = require("../../components/skills/catalog.ts");
const {rankSkills} = require("../../components/skills/skill-options.ts");
const tasks = {
  "academic-writing":["bantu susun bab skripsi","outline my dissertation"],
  "web-ui-design":["tampilan toko di hp terpotong","redesign my shop checkout"],
  "deep-research-council":["tolong cek kebenaran berita","compare providers with sources"],
  "document-intelligence":["ambil tabel dari pdf hasil scan","extract a scanned invoice"],
  "software-testing":["uji regresi aplikasi","automated browser tests"],
  "business-intelligence":["buat dasboard penjualan","reconcile sales reports"],
  "natural-writing":["kalimat email terlalu kaku","rewrite this paragraph"],
  "research-data-analysis":["olah hasil kuesioner","survey correlation analysis"],
  "mcp-workspace":["kendalikan komputer dan ponsel","automate a browser task"],
  "mcp-server-development":["saya mau bikin server mcp","create a new MCP server"],
  "ai-llm-engineering":["chatbot pakai rag","reduce assistant hallucinations"],
  "application-security":["review keamanan login","app permission risks"],
  "skill-security-audit":["apakah plugin skill ini aman","check a downloaded skill"],
  "debugging-and-observability":["kenapa aplikasi crash","trace a runtime exception"],
  "android-compose":["aplikasi kotlin android","android compose layout"],
  "ios-development":["bikin aplikasi ipad","develop for iPhone"],
  "desktop-development":["notifikasi windows","macOS tray app"],
  "database-and-storage":["optimasi indeks sql","postgresql backup and restore"],
  "api-backend-architecture":["desain endpoint api","rest api pagination"],
  "platform-migration":["migrasi platform aplikasi","port app to another platform"],
  "technical-docs-and-adr":["menulis dokumentasi teknis","draft a runbook"],
  "token-efficiency":["hemat token konteks","compress context tokens"],
  "codebase-memory":["ingat proyek lintas sesi","remember repo decisions"],
  "usage-limit-recovery":["kuota habis lanjutkan sesi","resume after quota exceeded"],
  "ai-video-production":["storybord iklan video","plan camera shots"],
  "performance-and-cost-engineering":["website saya lemot","speed up a slow app"],
  "ui-component-motion":["animasi tombol hover","animate dropdown transitions"],
  "localization-engineering":["aplikasi multibahasa","translate the interface"],
  "accessibility-engineering":["uji fokus keyboard","screen reader accessibility"],
  "agent-evaluation-observability":["ukur akurasi agen","benchmark agent latency"],
  "incident-response-and-forensics":["respons insiden kebocoran","respond to a data breach"],
  "hermes-agent":["konfigurasi profil hermes","configure hermes agent"],
  "project-scaffolding":["inisialisasi struktur proyek","new project boilerplate"],
  "product-discovery-and-specs":["susun prd produk","define product requirements"],
  "infrastructure-iac":["infrastruktur terraform","provision cloud infrastructure"],
  "skill-development-and-evaluation":["buat skill sendiri","author a new skill"],
  "release-engineering":["siapkan rilis versi","plan a release rollback"],
};
assert.deepEqual(Object.keys(tasks).sort(),catalog.map(s=>s.id).sort());
for (const entry of catalog) {
  assert.equal(rankSkills(entry.name)[0],entry.id);
  assert.equal(rankSkills(entry.id)[0],entry.id);
}
for(const q of ["xyzzy","zzzzzz qqqqq","   ___  ","qz5kvb"])assert.equal(rankSkills(q).length,0,q);
assert.deepEqual(rankSkills("__proto__"),rankSkills("proto"));
assert(rankSkills("mcp").length>=2);
for (const locale of [0,1]) {
  let hits=0,top3=0;
  for(const [id,examples] of Object.entries(tasks)){
    const q=examples[locale];
    const list=rankSkills(q);
    if(list[0]===id) hits++;
    else console.log(q,"=>",list.slice(0,3).join(","));
    if(list.slice(0,3).includes(id))top3++;
  }
  assert.equal(hits,37);
  console.log(["ID","EN"][locale],{hits,top3,total:37});
}
const more = [
  ["review desain tampilan website toko online saya","web-ui-design"],
  ["laporan penjualan harian dari excel","business-intelligence"],
  ["ingin mengubah pdf tabel jadi excel","document-intelligence"],
  ["cara mengurangi biaya token AI","token-efficiency"],
  ["bisa bantu revisi jurnal penelitian?","academic-writing"],
  ["cari tahu penyebab web lambat","performance-and-cost-engineering"],
  ["cek klaim di media sosial","deep-research-council"],
  ["buat bot AI untuk menjawab dokumen","ai-llm-engineering"],
  ["akses browser pake perintah suara","mcp-workspace"],
  ["buat pengujian otomatis saat login","software-testing"],
  ["write an email for a client","natural-writing"],
  ["my phone application freezes at startup","debugging-and-observability"],
  ["compare two hosting companies","deep-research-council"],
  ["extract data from a photo of a receipt","document-intelligence"],
  ["help me create a mobile website","web-ui-design"],
  ["measure whether a feature increased sales","business-intelligence"],
  ["create a server that exposes MCP tools","mcp-server-development"],
  ["restore context after hitting my usage limit","usage-limit-recovery"],
  ["check login page for accessibility","accessibility-engineering"],
  ["prepare a rollout with an emergency rollback","release-engineering"],
];
const count=[0,0];
for(const [q,want] of more){
 const found=rankSkills(q).slice(0,3);
 count[0]+=Number(found[0]===want);
 count[1]+=Number(found.includes(want));
 if(found[0]!==want) console.log(q,found);
}
console.log('First and top 3 for '+more.length+' regression examples',count);
assert.equal(count[0],more.length);
// Longer examples incorporated after the first exploratory pass.
const probes = [
  ["saya butuh angka dari nota yang difoto","document-intelligence"],
  ["mau bikin situs profil usaha keluarga","web-ui-design"],
  ["tolong uji fitur yang sudah diperbaiki","software-testing"],
  ["gimana buat proposal tugas akhir","academic-writing"],
  ["website muncul error pas checkout","debugging-and-observability"],
  ["cara mengatur tabel di postgres","database-and-storage"],
  ["pengingat struktur repo buat sesi berikutnya","codebase-memory"],
  ["tulis caption produk agar lebih natural","natural-writing"],
  ["ingin mengukur efektivitas agen AI","agent-evaluation-observability"],
  ["cek apakah berita itu valid atau hoaks","deep-research-council"],
  ["how can I make my agent spend fewer tokens","token-efficiency"],
  ["translate an Android app into Spanish","localization-engineering"],
  ["create monthly sales charts","business-intelligence"],
  ["build a financial model from survey results","research-data-analysis"],
  ["I have trouble with focus order on the keyboard","accessibility-engineering"],
  ["write a guide for new developers","technical-docs-and-adr"],
  ["make background jobs finish faster","performance-and-cost-engineering"],
  ["respond to a suspected breach","incident-response-and-forensics"],
  ["connect a local data source to an MCP server","mcp-server-development"],
  ["can I make a short product video","ai-video-production"]
];
let first=0,near=0;
for(const [q,expected] of probes){
 const ids=rankSkills(q).slice(0,3);
 first+=Number(ids[0]===expected);
 near+=Number(ids.includes(expected));
 if(ids[0]!==expected) console.log(q,ids);
}
assert.equal(first,probes.length);
console.log("Additional regression cases",{first,top3:near,total:probes.length});

// Frozen catalogue prompts predate this rule set. The five cases overlap in
// subject and come in translation pairs. They are not independent usage data.
const frozen = catalog.flatMap(({id}) => require("../../public/skill-examples/evidence/"+id+".json")
  .rows.map(row=>({id,lang:row.lang,rank:rankSkills(row.query).indexOf(id)})));
const snapshot = {};
for(const lang of ["id","en","both"]){
  const rows=frozen.filter(row=>lang==="both"||lang===row.lang);
  snapshot[lang]={
    top1:rows.filter(r=>r.rank===0).length,
    top3:rows.filter(r=>r.rank>=0&&r.rank<3).length,
    total:rows.length
  };
  console.log("Archive",lang,snapshot[lang]);
}
const file = require("node:path").resolve(__dirname,"../../components/skills/search-snapshot.json");
if(process.argv.includes("--write")) fs.writeFileSync(file,JSON.stringify(snapshot,null,2)+"\n");
else assert.deepEqual(snapshot, JSON.parse(fs.readFileSync(file,"utf8")));

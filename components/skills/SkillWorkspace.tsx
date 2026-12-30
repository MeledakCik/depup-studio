"use client";

import foundation from "./foundation.json";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, RotateCcw } from "lucide-react";
import Link from "next/link";
import { localePath, type Lang } from "@/lib/i18n";
import { scenarios } from "@/lib/skill-scenarios";
import { catalog, type SkillId } from "./catalog";
import { SkillExample } from "./SkillExamples";
import { SkillDemos } from "./SkillVideo";
import { SaveText, Shelf } from "./SkillShelf";
import { useLibrary, MarkComplete } from "./SkillLibrary";
import { HubFold } from "./SkillInsights";
import { SkillCatalog } from "./SkillCatalog";
import { Finder, Orientation, ProfileNote, Terms } from "./SkillJourney";
import { SkillExplorer } from "./SkillExplorer";
import { SkillTryout, type Trial } from "./SkillTryout";
import { SkillLens, RelatedProjects, SkillDock } from "./SkillLens";
import { SkillStories } from "./SkillStories";
import { platforms, SkillInstaller } from "./SkillInstaller";
import { SkillSelect } from "./SkillSelect";
import { skillOptions } from "./skill-options";

const roles: { id: string; en: string; skills: SkillId[] }[] = [
  { id: "Mahasiswa & peneliti", en: "Students & researchers", skills: ["deep-research-council", "academic-writing", "research-data-analysis"] },
  { id: "Analis data", en: "Data analyst", skills: ["business-intelligence", "document-intelligence", "research-data-analysis"] },
  { id: "Penulis & penerjemah", en: "Writer & translator", skills: ["natural-writing", "localization-engineering", "technical-docs-and-adr"] },
  { id: "Kreator konten", en: "Content creator", skills: ["ai-video-production", "natural-writing", "deep-research-council"] },
  { id: "Desainer produk", en: "Product designer", skills: ["web-ui-design", "ui-component-motion", "accessibility-engineering"] },
  { id: "Manajer produk", en: "Product manager", skills: ["product-discovery-and-specs", "business-intelligence", "technical-docs-and-adr"] },
  { id: "Pengembang aplikasi", en: "App developer", skills: ["android-compose", "ios-development", "desktop-development"] },
  { id: "Pengembang web", en: "Web developer", skills: ["project-scaffolding", "web-ui-design", "platform-migration"] },
  { id: "Pengembang backend", en: "Backend developer", skills: ["api-backend-architecture", "database-and-storage", "performance-and-cost-engineering"] },
  { id: "Penguji perangkat lunak", en: "QA engineer", skills: ["software-testing", "debugging-and-observability", "accessibility-engineering"] },
  { id: "Analis keamanan", en: "Security analyst", skills: ["application-security", "incident-response-and-forensics", "skill-security-audit"] },
  { id: "Teknisi DevOps", en: "DevOps engineer", skills: ["infrastructure-iac", "release-engineering", "performance-and-cost-engineering"] },
  { id: "Pengembang AI", en: "AI engineer", skills: ["ai-llm-engineering", "agent-evaluation-observability", "token-efficiency"] },
  { id: "Pengembang agen AI", en: "AI agent developer", skills: ["skill-development-and-evaluation", "mcp-server-development", "hermes-agent"] },
  { id: "Spesialis otomasi", en: "Automation specialist", skills: ["mcp-workspace", "codebase-memory", "usage-limit-recovery"] },
];

const levels = [
  ["Ringkas", "Brief", "Utamakan kesimpulan dan satu cara untuk memeriksanya.", "Lead with the conclusion and one way to verify it."],
  ["Standar", "Standard", "Jelaskan langkah utama, bukti, dan batas hasil.", "Explain the main steps, evidence and limitations."],
  ["Mendalam", "In depth", "Bandingkan alternatif, uji asumsi, dan sertakan bukti, ketidakpastian, serta langkah verifikasi.", "Compare alternatives, test assumptions and include evidence, uncertainty and verification steps."],
  ["Kritis", "Critical", "Periksa izin dan tujuan sebelum bertindak. Verifikasi hasil penting dengan bukti independen. Jika ada konflik, hentikan perubahan dan jelaskan apa yang perlu dipastikan.", "Check authorization and destination before acting. Verify critical outcomes independently. Pause changes on conflicting evidence and explain what remains unresolved."],
];
const formats = [["Ringkasan", "Summary"], ["Tabel perbandingan", "Comparison table"], ["Panduan langkah demi langkah", "Step-by-step guide"], ["Daftar periksa", "Checklist"], ["Laporan", "Report"]];

export function SkillWorkspace({ lang, intro, artwork, children }: { lang: Lang; intro: string; artwork: ReactNode; children: ReactNode }) {
  const id = lang === "id";
  const [app, setApp] = useState(0);
  const [pro, setPro] = useState(false);
  const [selection, setSelection] = useState<SkillId>("deep-research-council");
  const [preferred, setPreferred] = useState(0);
  const completed = useLibrary("completed");
  const [roleIndex, setRoleIndex] = useState<number | null>(null);
  const role = roleIndex === null ? null : roles[roleIndex];
  const [form, setForm] = useState({ includeCheck: false, goal: "", context: "", tech: "", limits: "", depth: null as number | null, format: 0 });
  const depth = form.depth ?? (pro ? 2 : 1);
  const [trial, setTrial] = useState<Trial | null>(null);
  const [result, setResult] = useState("");
  const skill = catalog.find(item => item.id === selection)!;
  const example = scenarios[selection][lang];
  const guide = foundation.skills[selection];
  const tip = depth === 0 ? guide.quick[lang] : depth === 1 ? guide[lang] : guide.deep[lang];
  const verification = depth < 2 ? tip : tip + " " + guide[lang];
  const find = id ? "Cari tugas…" : "Find a task…";

  useEffect(() => {
    try { setPro(localStorage.getItem("depup.skills.mode") === "pro"); } catch { /* Optional preference. */ }
    const params = new URLSearchParams(location.search);
    const param = params.get("skill");
    try {
      const selected = platforms.findIndex(([,key]) => key === (params.get("app") ?? localStorage.getItem("depup.skills.app")));
      if (selected >= 0) setApp(selected);
    } catch { /* This session still works. */ }
    const match = catalog.find(item => item.id === param);
    if (match) setSelection(match.id);
  }, []);

  function chooseApp(index:number) {
    setApp(index);
    const key = platforms[index][1];
    const url = new URL(location.href);
    url.searchParams.set("app", key);
    window.history.replaceState(window.history.state, "", url);
    try { localStorage.setItem("depup.skills.app", key); } catch { /* Optional preference. */ }
  }
  function showRoles() {
    if (role) return;
    const match = roles.findIndex(item => item.skills.includes(selection));
    if (match >= 0) setRoleIndex(match);
    else chooseRole(0);
  }
  function chooseRole(index: number) {
    select(roles[index].skills[0]);
    setRoleIndex(index);
  }
  function select(next: SkillId) {
    if (role && !role.skills.includes(next)) setRoleIndex(null);
    if (next === "document-intelligence" && trial && !trial.picked) {
      setTrial({ ...trial, picked: true });
    }
    if (next === selection) return;
    const url = new URL(location.href);
    url.searchParams.set("skill", next);
    window.history.replaceState(window.history.state, "", url);
    setSelection(next);
    setResult("");
    setForm(current => ({ ...current, includeCheck: false, goal: current.goal === example.task ? "" : current.goal }));
  }
  function edit(changes: Partial<typeof form>) {
    setForm({ ...form, ...changes });
    setResult("");
  }
  function useExample() {
    if (!form.goal.trim() || form.goal === example.task) edit({ goal: example.task });
  }
  function build() {
    const text = [
      (id ? "Gunakan skill " : "Use the skill ") + skill.name + " (" + skill.id + ").",
      form.goal.trim(),
      form.context.trim() && (id ? "Konteks proyek — " : "Project context — ") + form.context.trim(),
      form.tech.trim() && (id ? "Teknologi — " : "Technology — ") + form.tech.trim(),
      form.limits.trim() && (id ? "Batasan — " : "Constraints — ") + form.limits.trim(),
      (id ? "Format hasil — " : "Output format — ") + formats[form.format][id ? 0 : 1] + ".",
      levels[depth][id ? 2 : 3],
      (id ? "Pastikan bahan berikut tersedia sebelum menyimpulkan. " : "Confirm the following inputs before drawing conclusions. ") + example.inputs + ".",
      form.includeCheck && (id ? "Sesuaikan contoh pemeriksaan ini dengan tugas saya. " : "Adapt this example check to my task. ") + verification,
      id ? "Jika bukti kurang, sebutkan apa yang belum bisa dipastikan." : "If evidence is missing, explain what remains uncertain.",
    ].filter(Boolean).join("\n");
    if (selection === "document-intelligence" && trial && !trial.built) {
      setTrial({ ...trial, picked: true, built: true });
    }
    setResult(text);
    requestAnimationFrame(() => document.getElementById("generated-prompt")?.focus());
  }

  return <>
    <SkillDock lang={lang} skill={selection} onPrompt={useExample}/>
    <div className="skill-hero">
      {artwork}
      <div className="skill-width skill-hero-text">
        <div className="skill-kicker">Depup Studio · Deep Research Council · v{foundation.version}</div>
        <h1>{id ? "Skill AI untuk" : "AI skills for"}{" "}
          <span>{(id ? ["setiap", "tugas."] : ["every", "task."]).map((word, index) =>
            <i key={word} className="st-shimmer">{index ? " " : ""}{word}</i>)}</span>
        </h1>
        <p>{intro}</p>
        <div className="skill-actions">
          <Finder lang={lang} onSelect={select} />
          <a className="skill-btn" href="#stories">{id ? "Lihat contoh hasil" : "See what you can make"}</a>
        </div>
        <a className="hero-index" href="#catalog">{id ? "Jelajahi 37 skill" : "Browse all 37 skills"} <ArrowDown size={15}/></a>
      </div>
    </div>
    <SkillStories lang={lang} onSelect={(key,index)=>{setPreferred(index);select(key);}}/>
    <Orientation lang={lang} professional={pro} change={value=>{
      setPro(value);
      if (form.depth === null) setResult("");
      try { localStorage.setItem("depup.skills.mode", value ? "pro" : "beginner"); } catch { /* Keep in memory. */ }
    }} onUse={useExample}/>
    <ProfileNote lang={lang} pro={pro}>
      <a href="#preview">{id?"Bandingkan jawaban":"Compare responses"} →</a>
      <a href="#installation">{id?"Kompatibilitas":"Compatibility"} →</a>
      <a href="#learning-paths">{id?"Dokumentasi teknis":"Technical references"} →</a>
    </ProfileNote>
    <div className="quick-rail skill-width" id="start">
      {([["#start", id ? "Pilih tugas" : "Pick a task"], ["#playground", id ? "Coba latihan" : "Try it"], ["#builder", id ? "Buat prompt" : "Build a prompt"]] as const).map(([url, label],i) =>
        <a key={url} href={url} onClick={i === 2 ? useExample : undefined}><b>{i+1}</b>{label}</a>)}
      <a href="#films">{id?"Galeri video":"Video gallery"}</a>
      <a href="#gallery">{id ? "Galeri hasil" : "Sample gallery"} <ArrowDown size={15} /></a>
    </div>
    <section className="skill-start skill-width" aria-labelledby="start-heading">
      <div>
        <div className="start-mode" role="group" aria-label={id ? "Rekomendasi berdasarkan" : "Recommend by"}>
          <button type="button" aria-pressed={!role} onClick={() => setRoleIndex(null)}>{id ? "Tugas" : "Task"}</button>
          <button type="button" aria-pressed={!!role} onClick={showRoles}>{id ? "Profesi" : "Role"}</button>
        </div>
        <h2 id="start-heading">{role ? (id ? "Apa profesi Anda?" : "What’s your role?") :
          (id ? "Apa yang ingin Anda kerjakan?" : "What do you want to do?")}</h2>
        {role && roleIndex !== null ? <>
          <SkillSelect lang={lang} id="role-choice" label={id ? "Pilih profesi" : "Choose a role"} hideLabel
            value={roleIndex} options={roles.map((item, value) => ({ value, label: item[lang], keywords: item.id + " " + item.en }))}
            onChange={chooseRole} search={id ? "Cari profesi…" : "Search roles…"} />
          <div className="role-results" role="group" aria-label={id ? "Skill untuk profesi Anda" : "Skills for your role"}>
            {role.skills.map(key => <button key={key} type="button" aria-pressed={selection === key} onClick={() => select(key)}>
              {catalog.find(item => item.id === key)!.name}
            </button>)}
          </div>
          <a className="role-jump" href="#roadmap">{id ? "Lihat jalur profesi" : "View your role path"} ↓</a>
        </> : <SkillSelect lang={lang} id="task-choice" label={id ? "Pilih tugas" : "Choose a task"} hideLabel
          value={selection} options={skillOptions(lang, true)} onChange={select} search={find} />}
        <div className="app-choice">
          <SkillSelect lang={lang} id="app-choice" label={id?"Aplikasi Anda":"Your app"} value={app}
            options={platforms.map(([name,key],value)=>({value,label:name,detail:key==="chatgpt"?(id?"Instruksi proyek":"Project instructions"):(id?"Paket skill":"Skill package")}))} onChange={chooseApp}/>
          <a href="#installation">{id?"Panduan":"Setup"} {platforms[app][0]} <ArrowDown size={14}/></a>
        </div>
      </div>
      <div className="guide-match" aria-live="polite">
        <span className="guide-eyebrow">{id ? "Rekomendasi skill" : "Recommended skill"}</span>
        <h3>{skill.name}</h3>
        <SkillLens key={selection+String(pro)} lang={lang} skill={selection} pro={pro}/>
        {!pro &&
          <details className="why-choice"><summary>{id?"Mengapa skill ini?":"Why this skill?"}</summary>
            <p>{example.audience} · {example.inputs}. {example.boundary}</p>
          </details>}
        <div className="skill-actions">
          <a href="#playground">{id ? "Coba latihan" : "Try the exercise"} <ArrowDown size={16} /></a>
          <Link href={localePath("/skills/" + selection, lang)}>{id ? "Lihat panduan" : "View guide"} <ArrowUpRight size={16} /></Link>
          <a href="#builder" onClick={() => {
            if (!form.goal.trim()) edit({ goal: example.task });
          }}>{id ? "Buat prompt" : "Build prompt"} <ArrowDown size={15} /></a>
        </div>
      </div>
    </section>
    <SkillExplorer pro={pro} useGoal={goal=>edit({goal})} preferred={preferred} setPreferred={setPreferred} lang={lang} skill={selection} onSelect={select} onUse={useExample} />
    <div className="skill-width"><RelatedProjects lang={lang} skill={selection} choose={setPreferred}/></div>
    <SkillCatalog lang={lang} onTry={select} selected={selection} />
    <nav id="learn" aria-label={id?"Belajar":"Learn"} className="skill-width learn-links">
      <h2>{id?"Belajar":"Learn"}</h2>
      {([["builder","Prompt","Prompt"],["installation","Pasang","Setup"],["roadmap","Profesi","Careers"],["learning-paths","Latihan","Practice"],["faq","Bantuan","Help"]] as const).map(([key,indo,en])=>
        <a key={key} href={"#"+key}>{id?indo:en} <ArrowDown size={14}/></a>)}
    </nav>
    <HubFold title={id ? "Jalur belajar profesi" : "Career learning paths"} note={id ? "15 profesi · 3 tahap dengan latihan dan kriteria hasil" : "15 roles · 3 stages with hands-on checks"}>
      <section id="roadmap" className="skill-width skill-section">
        <h2>{id ? "Belajar sesuai profesi" : "Learn by role"}</h2>
        <SkillSelect lang={lang} id="path-role" label={id ? "Pilih profesi" : "Choose your role"}
          value={roleIndex ?? 0} options={roles.map((row, value) => ({ value, label: row[lang] }))} onChange={chooseRole}
          search={id ? "Cari profesi…" : "Search roles…"} />
        <ol className="career-steps">{(role ?? roles[0]).skills.map((key,i) => {
          const stage = scenarios[key][lang];
          return <li key={key}>
            <span className="guide-eyebrow">{i+1} · {(id ? ["Dasar", "Penerapan", "Pendalaman"] : ["Basics","Application","Advanced"])[i]}</span>
            <h3>{catalog.find(item => item.id === key)!.name}</h3>
            <p>{stage.task}</p>
            <details><summary>{id ? "Periksa hasil" : "Check your work"}</summary><p>{stage.output}</p></details>
            <a href="#playground" className="skill-inline" onClick={() => { select(key); setRoleIndex(roleIndex ?? 0); }}>
              {completed.includes(key) ? (id ? "Ulangi" : "Repeat") : (id ? "Mulai latihan" : "Start practice")} →</a>
            <MarkComplete lang={lang} skill={key} />
          </li>;
        })}</ol>
      </section>
    </HubFold>
    <HubFold title={id ? "Buat prompt Anda" : "Build your prompt"} note={id ? "Gunakan contoh atau tulis tugas sendiri" : "Start with an example or write your own task"}>
    <section id="builder" className="skill-width skill-section">
      <h2>{id ? "Buat prompt Anda" : "Build your prompt"}</h2>
      <p>{id ? "Pilih contoh atau tulis tugas sendiri. Setelah itu, salin instruksi yang dibuat di sini ke aplikasi AI Anda." : "Start with an example or describe your task. Copy the instructions you build here into your AI app."}</p>
      {!pro && <Terms lang={lang} terms={["Prompt","API","Token"]} />}
      <div className="builder-grid">
        <form autoComplete="off" method="post" onSubmit={event => { event.preventDefault(); build(); }}>
          <SkillSelect lang={lang} id="builder-skill" wide label="Skill" value={selection}
            options={skillOptions(lang)} onChange={select} search={find} />
          <label className="wide">{id ? "Tujuan tugas" : "Task goal"}
            <textarea required name="goal" rows={3} maxLength={1600} placeholder={example.task} value={form.goal} onChange={event => edit({ goal: event.target.value })} />
          </label>
          <button type="button" className="fill-sample wide" onClick={() => edit({ goal: example.task })}>{id ? "Gunakan contoh tugas" : "Use example goal"}</button>
          <label className="wide">{id ? "Konteks proyek" : "Project context"}
            <input name="context" maxLength={900} placeholder={id ? "Misalnya, website toko kecil" : "For example, a small online store"} value={form.context} onChange={event => edit({ context: event.target.value })} />
          </label>
          <label>{id ? "Teknologi" : "Technology"}<input name="tech" maxLength={250} placeholder="PDF, Excel, React…" value={form.tech} onChange={event => edit({ tech: event.target.value })} /></label>
          <label>{id ? "Batasan" : "Constraints"}<input name="limits" maxLength={650} placeholder={id ? "Biaya, izin, waktu…" : "Budget, permissions, time…"} value={form.limits} onChange={event => edit({ limits: event.target.value })} /></label>
          <SkillSelect lang={lang} id="builder-depth" label={id ? "Kedalaman" : "Depth"} value={depth}
            options={levels.map((row, value) => ({ value, label: row[id ? 0 : 1], detail: (id
              ? ["Kesimpulan dan satu bukti", "Langkah, bukti, dan batasan", "Alternatif dan asumsi", "Izin dan verifikasi independen"]
              : ["Conclusion and one check", "Steps, evidence and limits", "Alternatives and assumptions", "Permission and independent checks"])[value] }))} onChange={depth => edit({ depth })} />
          <SkillSelect lang={lang} id="builder-format" label={id ? "Format hasil" : "Output format"} value={form.format}
            options={formats.map((row, value) => ({ value, label: row[id ? 0 : 1] }))} onChange={format => edit({ format })} />
          <div className="wide prompt-check">
            <div className="depth-note" aria-live="polite">
              <strong>{levels[depth][id ? 0 : 1]}</strong>
              <span>{levels[depth][id ? 2 : 3]}</span>
            </div>
            <label>
              <input type="checkbox" checked={form.includeCheck} aria-describedby="check-sample" onChange={event => edit({ includeCheck: event.target.checked })} />
              {id ? "Sertakan cara memeriksa hasil" : "Include a verification step"}
            </label>
            <p id="check-sample" aria-live="polite">{verification}</p>
          </div>
          <div className="skill-actions wide">
            <button className="skill-btn primary" type="submit" disabled={!form.goal.trim()}>{id ? "Buat prompt" : "Generate prompt"} <ArrowRight size={17} /></button>
            <button type="button" className="skill-btn" onClick={() => edit({ includeCheck: false, goal: "", context: "", tech: "", limits: "", depth: null, format: 0 })}><RotateCcw size={15} /> Reset</button>
          </div>
        </form>
        <div id="generated-prompt" tabIndex={-1} aria-live="polite">
          {result ? <SkillExample key={result} lang={lang} title={id ? "Prompt siap disalin" : "Ready to copy"} prompt={result} /> :
            <div className="builder-hint"><span className="guide-eyebrow">{id ? "Sebelum mulai" : "Before you start"}</span>
              <h3>{skill.name}</h3><p>{example.inputs}.</p><p>{id ? "Teks disusun di perangkat ini. Jangan masukkan kata sandi atau data pribadi." : "Your prompt is built on this device. Leave out passwords and personal data."}</p></div>}
          {result && <SaveText lang={lang} skill={selection} text={result} />}
          <a className="skill-inline" href="#installation">{id ? "Gunakan di " : "Use in "}{platforms[app][0]} <ArrowDown size={16} /></a>
        </div>
      </div>
    </section>
    </HubFold>
    <HubFold title={id ? "Panduan dan pemasangan" : "Guides and setup"} note={id ? "Contoh, rekaman layar, unduhan, dan langkah pemasangan" : "Examples, screen recordings, downloads and installation"}>
    {children}
    <SkillDemos lang={lang} showRoles={showRoles} />
    <SkillInstaller index={app} setIndex={chooseApp} lang={lang} skill={selection} onSelect={select} />
    <SkillTryout lang={lang} trial={trial} onChange={setTrial} />
    </HubFold>
    <HubFold title={id ? "Koleksi saya" : "My library"} note={id ? "Lanjutkan latihan atau buka prompt dan proyek tersimpan" : "Resume practice or open saved prompts and projects"}>
      <Shelf lang={lang} onOpen={(key, project) => {
        if (project !== undefined) setPreferred(project);
        select(key);
      }} />
    </HubFold>
  </>;
}

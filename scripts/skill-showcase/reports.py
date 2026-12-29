"""Generate script-free exercise reports and preserve outputs from the six paired coding tasks."""
from evaluate import DATA, PUBLIC, ROOT, items, read, keys
from html import escape
import json
import subprocess


def coding_lab():
    directory=ROOT.parent/"deep-research-domain-council-plugin"/"evals"/"real-task-benchmark"
    revision="47aacee661914cdaf3c27e5255e862a7db9d1099"
    def original(name):
        return subprocess.check_output(["git","-C",str(directory),"show",revision+":evals/real-task-benchmark/"+name]).decode("utf8")
    rows=[json.loads(s) for s in original("runs/v18.1.0-02/results.jsonl").splitlines()]
    samples=[]
    for task in json.loads(original("tasks.json")):
        pair={r["mode"]:r for r in rows if r["id"]==task["id"]}
        samples.append({**task,"before":pair["base"]["source"],"after":pair["skill"]["source"],
                        "checks":[pair["base"]["outcome"],pair["skill"]["outcome"]]})
    (DATA/"tested-code.json").write_text(json.dumps(samples,indent=2)+"\n","utf8")


goals = {key: {lang: items[key]["tasks"][lang][0] for lang in ("id","en")} for key in keys}
(DATA/"template-goals.json").write_text(json.dumps(goals,ensure_ascii=False,indent=2)+"\n",encoding="utf8")
first_choices = {}
for key in keys:
    evidence=read(PUBLIC/(key+".json"))
    first_choices[key] = {lang: [row["scope"][0] for row in evidence["rows"]
                                  if row["lang"] == lang and row["case"] in (1,2)] for lang in ("id","en")}
    for lang in ("id","en"):
        def t(a,b):return a if lang=="id" else b
        sample=items[key]["scenarios"][lang]
        name=escape(items[key]["name"])
        topic,first,issue,second,remaining=map(escape,items[key]["practice"][lang])
        table=""
        for row in evidence["rows"]:
            if row["lang"]!=lang:continue
            table+=f'<tr><td>{escape(row["query"])}</td>'
            for mode in ["base","scope"]:
                found=row[mode][0]
                table+=f'<td>{escape(items[found]["name"])} {"✓" if found==key else "—"}</td>'
            table+=f'<td>{row["tokens"]}</td><td>{row["ms"]}</td></tr>'
        html=f"""<!doctype html><html lang="{lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{name} · Depup Studio</title>
<style>body{{background:#f6f8fc;color:#0a1428;margin:5vw auto;padding:0 5vw;max-width:920px;font:16px/1.6 system-ui}}aside,main{{background:white;border:1px solid #dee5ef;border-radius:22px;padding:clamp(16px,4vw,32px);margin:18px 0}}h1{{line-height:1.2;letter-spacing:-.04em}}h2{{font-size:1.25rem}}small,b,summary{{color:#0057c3}}summary{{cursor:pointer}}label{{display:block;padding:12px 0}}input{{width:18px;height:18px;accent-color:#0057c3}}div{{overflow:auto}}table{{border-collapse:collapse;font-size:14px}}td,th{{padding:10px;border-bottom:1px solid #dee5ef;text-align:left}}th{{background:#eaf2ff}}@media print{{div{{overflow:visible}}td,th{{font-size:11px}}}}</style>
<small>Depup Studio / AI Skills · v18.4.0</small><h1>{name}</h1><main>
<b>{topic} · {t('Latihan','Exercise')}</b><h2>{escape(sample['task'])}</h2>
<p>{escape(sample['inputs'])}.</p><p>{issue} {remaining}</p>
<label><input type="checkbox"> {first}</label><label><input type="checkbox"> {second}</label>
<details><summary>{t('Buka contoh hasil','Reveal sample result')}</summary><p>{escape(sample['output'])}</p></details></main>
<aside><b>{t('Hasil pengukuran lokal','Local run')} · {evidence['date']}</b>
<h2>{t('Pencocokan tugas','Task matching')} · {evidence['model']}</h2>
<p>{t('Setiap baris adalah tugas contoh untuk','Each row is a sample task for')} {name}. {t('Tanda ✓ berarti rekomendasi teratas sesuai target. Waktu meliputi satu pemrosesan kueri dan dua pencarian lokal.','A check mark means the first result matched the target. The timing covers one query encoding and two local searches.')}</p>
<div><table><thead><tr><th>{t('Tugas','Task')}</th><th>{t('Nama saja','Name only')}</th><th>{t('Nama dan deskripsi','Name and scope')}</th><th>Token</th><th>ms</th></tr></thead><tbody>{table}</tbody></table></div>
<p>{t('Uji pemilihan hanya mengukur urutan rekomendasi. Kualitas jawaban perlu evaluasi terpisah.','This test measures ranking only. Answer quality needs a separate evaluation.')}</p></aside>
<small>© Cikawan (Kasyaf) &amp; Ival Ramzi · MIT</small></html>"""
        (PUBLIC.parent/lang/(key+".html")).write_text(html+"\n","utf8")
(DATA/"film-matches.json").write_text(json.dumps(first_choices,indent=2)+"\n",encoding="utf8")
coding_lab()

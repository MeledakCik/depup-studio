"""Offline, bilingual catalogue routing test. No tools, account or remote model endpoint."""
import os, sys, json, pathlib, zipfile, hashlib, statistics, time, re, datetime
ROOT = pathlib.Path(__file__).resolve().parents[2]
DATA = ROOT / "components/skills"
DOWNLOADS = ROOT / "public/skill-downloads"
RELEASE = "19.3.0"
ROUTING_RELEASE = "18.4.0"  # Keep the recorded ranking experiment reproducible.
LAB = pathlib.Path(os.environ["DEPUP_LAB"])
PUBLIC = ROOT / "public/skill-examples/evidence"
PUBLIC.mkdir(exist_ok=True, parents=True)
read = lambda f: json.loads(f.read_text(encoding="utf8"))
items = read(LAB / "inputs.json")
records = read(DATA / "recorded-examples.json")
keys = list(items)
today = datetime.date.today().isoformat()


def bundle(name, version=ROUTING_RELEASE):
    hashes = read(DOWNLOADS / version / "sha256.json")
    archive = DOWNLOADS / version / (name + ".zip")
    with archive.open("rb") as stream:
        assert hashlib.file_digest(stream, "sha256").hexdigest() == hashes[archive.name]
    z = zipfile.ZipFile(archive)
    assert z.testzip() is None
    return z


def description(z, key):
    file = "skills/" + key + "/SKILL.md"
    doc = z.read(file).decode("utf-8-sig").replace("\r", "")
    meta = doc.split("---")[1]
    assert "name: " + key + "\n" in meta
    return " ".join(re.search(r"description:\s*>-\n((?: +[^\n]+\n)+)", meta)[1].split())


def package_checks():
    rows = {}
    for platform in ["codex", "claude", "gemini", "copilot", "opencode", "hermes"]:
        with bundle("platform-"+platform, RELEASE) as z:
            prefix = {"copilot":".github/", "opencode":".opencode/", "gemini":".gemini/"}.get(platform,"")
            verified = []
            for key in keys:
                name = "council-hermes-agent" if platform=="hermes" and key=="hermes-agent" else key
                path = prefix+"skills/"+name+"/SKILL.md"
                doc = z.read(path).decode("utf-8-sig").replace("\r","")
                if "name: "+name+"\n" in doc and "description:" in doc:
                    verified.append(key)
            rows[platform] = verified
            assert verified == keys, platform
            print(platform,len(verified),flush=True)
    (DATA/"package-audit.json").write_text(json.dumps({"date":today,"release":RELEASE,"packages":rows}, indent=2)+"\n",encoding="utf8")


def scenarios(key):
    data=items[key]
    for lang in ["en","id"]:
        texts=[data["scenarios"][lang]["task"], records[key][lang][0],data["tasks"][lang][0], data["practice"][lang][2], data["practice"][lang][4]]
        for idx,text in enumerate(texts):
            yield {"lang":lang,"case":idx+1,"query":text}


def rank():
    import numpy as np, onnxruntime as ort
    from tokenizers import Tokenizer
    with (LAB/"mini-tokenizer.json").open("rb") as stream:
        assert hashlib.file_digest(stream,"sha256").hexdigest()=="da0e79933b9ed51798a3ae27893d3c5fa4a201126cef75586296df9b4d2c62a0"
    token=Tokenizer.from_file(str(LAB/"mini-tokenizer.json"))
    token.no_padding()
    token.enable_truncation(max_length=256)
    weights=LAB/"mini-model_quantized.onnx"
    with weights.open("rb") as stream:
        assert hashlib.file_digest(stream,"sha256").hexdigest()=="afdb6f1a0e45b715d0bb9b11772f032c399babd23bfc31fed1c170afc848bdb1"
    cfg=ort.SessionOptions()
    cfg.intra_op_num_threads=3
    cfg.inter_op_num_threads=1
    cfg.add_session_config_entry("session.intra_op.allow_spinning","0")
    model=ort.InferenceSession(str(weights), cfg, providers=["CPUExecutionProvider"])
    def encode(text):
        ids=np.array([token.encode(text).ids],dtype=np.int64)
        feed=dict(input_ids=ids,attention_mask=np.ones_like(ids),token_type_ids=np.zeros_like(ids))
        vector=model.run(None,feed)[0][0].mean(axis=0)
        return vector/np.linalg.norm(vector),ids.size
    labels=[items[key]["name"] for key in keys]
    scopes=[]
    for key in keys:
        with bundle(key) as z:
            scopes.append(description(z,key))
    matrices={"base":np.stack([encode(t)[0] for t in labels]),
              "scope":np.stack([encode(label+". "+text)[0] for label,text in zip(labels,scopes)])}
    encode("Warm up")
    print("READY")
    sys.stdout.flush()
    summaries={}
    for key in keys:
        rows=[]
        for q in scenarios(key):
            start=time.perf_counter_ns()
            vector,count=encode(q["query"])
            for name,candidates in matrices.items():
                similarity=candidates @ vector
                q[name]=[keys[n] for n in np.argsort(-similarity)[:3]]
            q["ms"]=round((time.perf_counter_ns()-start)/1e6,3)
            q["tokens"]=int(count)
            rows.append(q)
        report={"skill":key,"version":ROUTING_RELEASE,"date":today,"model":"all-MiniLM-L6-v2 INT8",
                "source":"https://huggingface.co/Xenova/all-MiniLM-L6-v2/tree/751bff37182d3f1213fa05d7196b954e230abad9",
                "engine":"ONNX Runtime "+ort.__version__,"scope":"Nearest skill by cosine similarity. Candidate vectors precomputed. 5 paired bilingual examples. Not a test of generated answers.",
                "description":scopes[keys.index(key)],"rows":rows}
        metrics=dict(base=sum(r["base"][0]==key for r in rows),scope=sum(r["scope"][0]==key for r in rows),
                     top3=sum(key in r["scope"] for r in rows),id=sum(r["scope"][0]==key for r in rows if r["lang"]=="id"),
                     ms=round(statistics.median(r["ms"] for r in rows),2),tokens=sum(r["tokens"] for r in rows))
        report["metrics"]=summaries[key]=metrics
        (PUBLIC/(key+".json")).write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n", encoding="utf8")
        print(key,metrics,flush=True)
    (DATA/"model-audit.json").write_text(json.dumps({"date":today,"model":"all-MiniLM-L6-v2 INT8","skills":summaries},indent=2)+"\n",encoding="utf8")
    if "--live" not in sys.argv:return
    # Local recorder sends only a known skill ID and a language. Rerun queries for the screen.
    print("LIVE",flush=True)
    for line in sys.stdin:
        request=json.loads(line)
        key=request["skill"]
        q=next(q for q in scenarios(key) if q["lang"]==request["lang"] and q["case"]==request["case"])
        vector,count=encode(q["query"])
        result=(matrices["scope"] @ vector)
        q["top"]=[labels[i] for i in np.argsort(-result)[:3]]
        q["tokens"]=int(count)
        q["target"]=items[key]["name"]
        q["correct"]=q["top"][0]==q["target"]
        print(json.dumps(q),flush=True)


if __name__=="__main__":
    package_checks()
    if "--check" not in sys.argv:
        rank()

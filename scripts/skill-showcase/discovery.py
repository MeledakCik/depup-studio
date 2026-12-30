"""Test discovery in a fresh Codex home, without starting a model turn."""
import time, subprocess, json, os, pathlib, zipfile, tempfile, shutil
from evaluate import ROOT, DATA, keys, bundle, today, RELEASE
from pathlib import Path

with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as folder:
    home = Path(folder).resolve()
    with bundle("platform-codex", RELEASE) as z:
        for name in z.namelist():
            if name.startswith("skills/") and ".." not in Path(name).parts:
                z.extract(name,home)
    app = shutil.which("codex")
    version = subprocess.check_output([app,"--version"],encoding="utf8").strip()
    with subprocess.Popen([app,"app-server"], cwd=ROOT,env={**os.environ,"CODEX_HOME":str(home)},stdin=subprocess.PIPE,
        stdout=subprocess.PIPE,stderr=subprocess.DEVNULL,text=True,encoding="utf8") as proc:
        try:
            def call(method, params, reqid=None):
                msg = dict(jsonrpc="2.0",method=method,params=params)
                if reqid is not None:msg["id"]=reqid
                print(json.dumps(msg),file=proc.stdin,flush=True)
                if reqid is None:return
                for line in proc.stdout:
                    obj=json.loads(line)
                    if obj.get('id')==reqid:
                        if "error" in obj: raise RuntimeError(obj["error"]["message"])
                        return obj["result"]
            call("initialize",{"clientInfo":{"name":"depup_catalog_check","title":"Catalog check","version":"1.0.0"}},1)
            call("initialized",{})
            result=call("skills/list",{"cwds":[str(home)],"forceReload":True},2)
            found=[s["name"] for s in result["data"][0]["skills"] if s.get("enabled") and s["name"] in keys and Path(s["path"]).resolve().is_relative_to(home)]
            print(version,len(set(found)),len(result["data"][0].get("errors",[])))
            if set(found)!=set(keys):
                raise RuntimeError("Incomplete discovery. Retain the previous dated record until rechecked.")
            (DATA/"discovery.json").write_text(json.dumps(dict(version=version,release=RELEASE,date=today,skills=sorted(set(found))),indent=2)+"\n","utf8")
        finally:
            proc.stdin.close()
            try: proc.wait(timeout=6)
            except subprocess.TimeoutExpired:
                proc.terminate()
                proc.wait()
    time.sleep(1.5)  # Let the Windows indexer release the short-lived profile.

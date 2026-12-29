"""Render the two captured ranking decisions, paced to allow reading."""
from pathlib import Path
import sys, os, json, wave, subprocess
sys.path.insert(0, str(Path(__file__).resolve().parents[1]/"skill-videos"))
import win32com.client
import narrate
base=Path(os.environ["DEPUP_LAB"])/"recordings"
for lang, token_name in narrate.VOICE.items():
    token=win32com.client.Dispatch("SAPI.SpObjectToken")
    token.SetId("HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Speech_OneCore\\Voices\\Tokens\\" + token_name)
    voice=win32com.client.Dispatch("SAPI.SpVoice")
    voice.Voice=token
    out=narrate.PUBLIC/lang/"matching"
    out.mkdir(parents=True,exist_ok=True)
    for key in json.loads((narrate.DATA/"practice.json").read_text("utf8")):
        folder=base/lang/key
        target=out/(key+".mp4")
        if "--resume" in sys.argv and all(target.with_suffix(ext).exists() for ext in (".mp4", ".webp", ".vtt")):continue
        lines=json.loads((folder/"lines.json").read_text("utf8"))
        frames=folder/"frames.txt"
        frames.write_text("".join(f"file {i}.png\nduration {t}\n" for i,t in enumerate([2.5,.5,6,2.5,.5,6]))+"file 5.png\n","ascii")
        subprocess.run(["ffmpeg","-loglevel","error","-nostdin","-y","-f","concat","-i",str(frames),"-vf","fps=10,format=yuv420p","-t","18","-c:v","libx264","-crf","18","-threads","3","-preset","veryfast",str(target)],check=True)
        narrate.narrate(target,lines,lang,voice,folder)
        subprocess.run(["ffmpeg","-loglevel","error","-nostdin","-y","-i",str(folder/"2.png"),"-frames:v","1","-quality","88",str(target.with_suffix(".webp"))],check=True)
        print(lang,key,flush=True)

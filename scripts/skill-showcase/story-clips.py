"""Render three short browser walkthroughs from the tested UI in both languages."""
import json
import os
from pathlib import Path
import subprocess
import sys
import win32com.client

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "skill-videos"))
import narrate

lines = json.loads((narrate.DATA / "story-lines.json").read_text("utf8"))
for lang, name in narrate.VOICE.items():
    token = win32com.client.Dispatch("SAPI.SpObjectToken")
    token.SetId(r"HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Speech_OneCore\Voices\Tokens" + chr(92) + name)
    voice = win32com.client.Dispatch("SAPI.SpVoice")
    voice.Voice = token
    out = narrate.PUBLIC / lang / "story"
    out.mkdir(parents=True, exist_ok=True)
    for key, script in lines.items():
        folder = Path(os.environ["DEPUP_LAB"]) / lang / key
        movie = out / (key + ".mp4")
        frames = folder / "frames.txt"
        frames.write_text("".join(f"file {i}.png\nduration {seconds}\n" for i, seconds in
                          zip(["0","0-focus","1","1-focus","2"],[5,1,5,1,6])) + "file 2.png\n", "ascii")
        run = ["ffmpeg","-nostdin","-loglevel","error","-y"]
        subprocess.run(run + ["-f","concat","-i",str(frames),"-vf","fps=10,format=yuv420p","-t","18",
                       "-c:v","libx264","-crf","17","-threads","3",str(movie)],check=True)
        narrate.narrate(movie, script[lang], lang, voice, folder)
        subprocess.run(run + ["-i",str(folder/"1.png"),"-frames:v","1","-quality","90",str(movie.with_suffix(".webp"))],check=True)
        print(lang, key, flush=True)

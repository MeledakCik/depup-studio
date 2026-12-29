"""Extend each practice with its own captured prompt, setup and case comparison."""
import json
from pathlib import Path
import sys
import wave

import win32com.client
import narrate
from walkthroughs import encode

root = Path(sys.argv[1])
cases = json.loads((narrate.DATA / "practice.json").read_text("utf8"))
script = json.loads((narrate.DATA / "tutorial-lines.json").read_text("utf8"))
narrate.BEAT = 8
for lang, token_name in narrate.VOICE.items():
    token = win32com.client.Dispatch("SAPI.SpObjectToken")
    token.SetId("HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Speech_OneCore\\Voices\\Tokens\\" + token_name)
    voice = win32com.client.Dispatch("SAPI.SpVoice")
    voice.Voice = token
    tail = [narrate.say(voice, line, root / lang / "tail.wav", lang) for line in script[lang]]
    for key in sys.argv[2:] or cases:
        source = root / lang / key
        folder = source / "tutorial"
        target = narrate.PUBLIC / lang / "tutorial" / key
        if len(sys.argv) == 2 and target.with_suffix(".vtt").exists():
            continue
        if not (narrate.PUBLIC / lang / "practice" / key).with_suffix(".vtt").exists():
            raise FileNotFoundError("Generate practice first: " + key)
        first = json.loads((source / "timeline.json").read_text("utf8"))
        second = json.loads((folder / "timeline.json").read_text("utf8"))
        with wave.open(str(source / "speech-track.wav"), "rb") as reader:
            chunks = [reader.readframes(8*narrate.SAMPLE_RATE) for line in first["lines"]]
        first_frames = [dict(time=f["time"], file=f["file"]) for f in first["frames"]]
        next_frames = [dict(time=f["time"]+48, file="tutorial/"+f["file"]) for f in second["frames"]]
        encode(source, target, first["lines"]+script[lang], first_frames+next_frames, lang, voice, 8, chunks+tail)
        print(lang, key, flush=True)

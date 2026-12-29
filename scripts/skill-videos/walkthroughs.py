"""Build localized walkthroughs from captured browser frames and a cue sheet."""
import json
import subprocess
import sys
import wave
from pathlib import Path

import win32com.client
import narrate


def encode(folder, output, lines, frames, lang, voice, beat, chunks=None):
    narrate.BEAT = beat
    duration = len(lines) * beat
    output.parent.mkdir(parents=True, exist_ok=True)
    audio = folder / ("full.wav" if chunks else "speech-track.wav")
    captions = ["WEBVTT", ""]
    def stamp(t):
        return f"00:{t//60:02}:{t%60:02}"
    with wave.open(str(audio), "wb") as stream:
        stream.setparams((1, 2, narrate.SAMPLE_RATE, 0, "NONE", "NONE"))
        for i, line in enumerate(lines):
            captions.extend([f"{stamp(i*beat)}.200 --> {stamp((i+1)*beat-1)}.900", line, ""])
            stream.writeframes(chunks[i] if chunks else narrate.say(voice, line, folder / "part.wav", lang))
    concat = folder / "frames.txt"
    entries = []
    for frame, following in zip(frames, frames[1:] + [{"time": duration}]):
        assert (folder / frame["file"]).is_file()
        entries += ["file " + frame["file"], f'duration {following["time"]-frame["time"]:.2f}']
    entries.append("file " + frames[-1]["file"])
    concat.write_text("\n".join(entries), encoding="ascii")
    def ff(*args):
        subprocess.run(["ffmpeg", "-v", "error", "-nostdin", "-y", *map(str, args)], check=True)
    ff("-f", "concat", "-i", concat, "-i", audio, "-vf", "fps=10,format=yuv420p",
       "-t", duration, "-c:v", "libx264", "-crf", "19", "-preset", "veryfast", "-threads", "4",
       "-af", "loudnorm=I=-17:TP=-1.5:LRA=8", "-ac", "1", "-ar", "24000", "-c:a", "aac", "-b:a", "48k",
       "-metadata:s:a:0", "language=" + ("ind" if lang == "id" else "eng"),
       "-movflags", "+faststart", output.with_suffix(".mp4"))
    ff("-i", folder / frames[-2]["file"], "-frames:v", "1", "-quality", "88", output.with_suffix(".webp"))
    output.with_suffix(".vtt").write_text("\n".join(captions), encoding="utf8")


def main():
    root = Path(sys.argv[1])
    keys = sys.argv[2:] or json.loads((narrate.DATA / "practice.json").read_text(encoding="utf8"))
    for lang, token_name in narrate.VOICE.items():
        token = win32com.client.Dispatch("SAPI.SpObjectToken")
        token.SetId("HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Speech_OneCore\\Voices\\Tokens\\" + token_name)
        voice = win32com.client.Dispatch("SAPI.SpVoice")
        voice.Voice = token
        for key in keys:
            folder = root / lang / key
            target = narrate.PUBLIC / lang / "practice" / key
            if len(sys.argv) == 2 and target.with_suffix(".vtt").exists():
                continue
            timeline = json.loads((folder / "timeline.json").read_text("utf8"))
            encode(folder, target, timeline["lines"], timeline["frames"], lang, voice, timeline.get("beat", 8))
            print(lang, key, flush=True)


if __name__ == "__main__":
    main()

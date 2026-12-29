"""Offline Windows narration for three six-second chapters. Requires pywin32 and FFmpeg."""
import json
import re
import subprocess
import sys
import tempfile
import wave
from pathlib import Path

import win32com.client

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / "components/skills"
PUBLIC = ROOT / "public/skill-videos"
VOICE = {"id": "MSTTS_V110_idID_Andika", "en": "MSTTS_V110_enUS_ZiraM"}
SAMPLE_RATE = 22050
BEAT = 6


def say(voice, sentence, temp, language):
    pronunciations = {
        "iOS": "ai o es" if language == "id" else "eye o s",
        "ViewModel": "viu model" if language == "id" else "view model",
        "Shift+Tab": "shift dan tab" if language == "id" else "shift and tab",
        "cache": "kes" if language == "id" else "cash",
        "MCP": "em se pe" if language == "id" else "M C P",
        "API": "a pe i" if language == "id" else "A P I",
        "PDF": "pe de ef" if language == "id" else "P D F",
        "SQL": "es kyu el" if language == "id" else "S Q L",
    }
    text = re.sub(r"\b(" + "|".join(map(re.escape, pronunciations)) + r")\b",
                  lambda m: pronunciations[m.group(0)], sentence)
    for speed in range(5):
        stream = win32com.client.Dispatch("SAPI.SpFileStream")
        stream.Format.Type = 22
        stream.Open(str(temp), 3, False)
        try:
            voice.AudioOutputStream = stream
            voice.Rate = speed
            voice.Speak(text, 16)
        finally:
            stream.Close()
        with wave.open(str(temp)) as wav:
            assert (wav.getnchannels(), wav.getsampwidth(), wav.getframerate()) == (1, 2, SAMPLE_RATE)
            samples = wav.readframes(wav.getnframes())
        gap = BEAT * SAMPLE_RATE * 2 - len(samples)
        if gap >= SAMPLE_RATE and any(samples):
            pad = int(.25*SAMPLE_RATE)*2
            return bytes(pad) + samples + bytes(gap - pad)
    raise ValueError("Speech does not fit the chapter: " + sentence)


def narrate(movie, lines, language, voice, folder):
    assert len(lines) == 3
    audio = folder / "voice.wav"
    cues = ["WEBVTT", ""]
    with wave.open(str(audio), "wb") as wav:
        wav.setparams((1, 2, SAMPLE_RATE, 0, "NONE", ""))
        for i, line in enumerate(lines):
            t = i * BEAT
            cues.extend([f"00:00:{t:02}.200 --> 00:00:{t+BEAT-1:02}.900", line, ""])
            wav.writeframes(say(voice, line, folder / "speech.wav", language))
    output = folder / "dubbed.mp4"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-nostdin", "-y", "-i", str(movie), "-i", str(audio),
                    "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy", "-c:a", "aac", "-b:a", "64k",
                    "-af", "loudnorm=I=-17:TP=-1.5:LRA=8", "-ar", "24000", "-ac", "1",
                    "-metadata:s:a:0", "language=" + ("ind" if language == "id" else "eng"),
                    "-movflags", "+faststart", str(output)], check=True)
    output.replace(movie)
    movie.with_suffix(".vtt").write_text("\n".join(cues), encoding="utf-8")


def main():
    scenes = json.loads((DATA / "video-scenes.json").read_text(encoding="utf-8"))
    screen = DATA / "screen-recordings.json"
    if screen.exists():
        scenes.update(json.loads(screen.read_text(encoding="utf-8")))
    keys = sys.argv[1:] or list(scenes)
    for language, token_name in VOICE.items():
        token = win32com.client.Dispatch("SAPI.SpObjectToken")
        token.SetId("HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Speech_OneCore\\Voices\\Tokens\\" + token_name)
        voice = win32com.client.Dispatch("SAPI.SpVoice")
        voice.Voice = token
        print(voice.Voice.GetDescription(), flush=True)
        with tempfile.TemporaryDirectory() as directory:
            for key in keys:
                lines = scenes[key][language][1]
                narrate(PUBLIC / language / (key + ".mp4"), lines, language, voice, Path(directory))
                print(key, flush=True)


if __name__ == "__main__":
    main()

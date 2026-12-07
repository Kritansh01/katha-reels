#!/usr/bin/env python3
"""Generate one ElevenLabs voice clip per narration line.
usage: voice.py lines.json OUTDIR   -> OUTDIR/NN.mp3 and OUTDIR/durs.json
The API key is injected by the session's network proxy (no key in code)."""
import hashlib, json, os, subprocess, sys

VOICE_ID = os.environ.get("VOICE_ID", "vIdhHAZdn1bGjKe1dFw8")  # Rudra (Hindi narrator)
MODEL = os.environ.get("VOICE_MODEL", "eleven_multilingual_v2")
SETTINGS = {"stability": 0.5, "similarity_boost": 0.75, "style": 0.2}

lines = json.load(open(sys.argv[1]))
out = sys.argv[2]
os.makedirs(out, exist_ok=True)
cache = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".voice-cache")
os.makedirs(cache, exist_ok=True)
durs = []
for i, text in enumerate(lines):
    key = hashlib.sha1(f"{VOICE_ID}|{MODEL}|{json.dumps(SETTINGS)}|{text}".encode()).hexdigest()[:16]
    cached = os.path.join(cache, key + ".mp3")
    if not os.path.exists(cached):
        body = json.dumps({"text": text, "model_id": MODEL, "language_code": "hi", "voice_settings": SETTINGS})
        r = subprocess.run(["curl", "-sS", "-X", "POST", "-w", "%{http_code}", "-o", cached + ".tmp",
                            f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE_ID}?output_format=mp3_44100_128",
                            "-H", "Content-Type: application/json", "-H", "xi-api-key: proxy-injected", "--data-binary", body],
                           capture_output=True, text=True)
        if r.stdout.strip() != "200":
            sys.exit(f"TTS failed for line {i} ({r.stdout}): {open(cached + '.tmp', errors='replace').read()[:300]}")
        os.rename(cached + ".tmp", cached)
    dst = os.path.join(out, f"{i:02d}.mp3")
    # trim leading/trailing silence so timing is tight
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", cached, "-af",
                    "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse",
                    dst], check=True)
    d = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", dst],
                             capture_output=True, text=True, check=True).stdout)
    durs.append(round(d, 3))
    print(f"{i:02d} {d:5.2f}s  {text}")
json.dump(durs, open(os.path.join(out, "durs.json"), "w"))

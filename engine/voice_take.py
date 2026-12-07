#!/usr/bin/env python3
"""One-take narration: the whole story is spoken in a single ElevenLabs request (natural flow),
then cut at line boundaries so dramatic pauses can be inserted where the story asks for them.
usage: voice_take.py items.json OUTDIR
items.json: [{"text": "...", "pause": 0.0}, ...]  ->  OUTDIR/voice.wav + OUTDIR/timeline.json [{start,end}]"""
import base64, hashlib, json, os, subprocess, sys

VOICE_ID = os.environ.get("VOICE_ID", "vIdhHAZdn1bGjKe1dFw8")  # Rudra (Hindi narrator)
MODEL = os.environ.get("VOICE_MODEL", "eleven_multilingual_v2")
SETTINGS = {"stability": float(os.environ.get("VOICE_STABILITY", "0.35")), "similarity_boost": 0.75, "style": float(os.environ.get("VOICE_STYLE", "0.5")), "use_speaker_boost": True, "speed": float(os.environ.get("VOICE_SPEED", "1.12"))}
GAP = 0.12  # natural breath kept between consecutive lines

items = json.load(open(sys.argv[1])); out = sys.argv[2]; os.makedirs(out, exist_ok=True)
# pronunciation fixes: spoken text only (subtitles keep the proper spelling)
PRON = [("ऋषि", "रिशि"), ("ऋ", "रि")]
for it in items:
    for a, b in PRON: it["text"] = it["text"].replace(a, b)
full, spans = "", []
for it in items:
    if full: full += " "
    spans.append((len(full), len(full) + len(it["text"]))); full += it["text"]

cache = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".voice-cache"); os.makedirs(cache, exist_ok=True)
key = hashlib.sha1(f"take|{VOICE_ID}|{MODEL}|{json.dumps(SETTINGS)}|{full}".encode()).hexdigest()[:16]
cj = os.path.join(cache, key + ".json")
if not os.path.exists(cj):
    body = json.dumps({"text": full, "model_id": MODEL, "language_code": "hi", "voice_settings": SETTINGS})
    r = subprocess.run(["curl", "-sS", "-X", "POST", "-w", "%{http_code}", "-o", cj + ".tmp",
                        f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE_ID}/with-timestamps?output_format=mp3_44100_128",
                        "-H", "Content-Type: application/json", "-H", "xi-api-key: proxy-injected", "--data-binary", body],
                       capture_output=True, text=True)
    if r.stdout.strip() != "200":
        sys.exit(f"TTS failed ({r.stdout}): {open(cj + '.tmp', errors='replace').read()[:400]}")
    os.rename(cj + ".tmp", cj)
d = json.load(open(cj))
al = d.get("normalized_alignment") or d["alignment"]
chars, st, en = al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]
if "".join(chars) != full:  # fall back to the raw alignment if the normalized one differs from our text
    al = d["alignment"]; chars, st, en = al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]
raw = os.path.join(out, "raw.mp3"); open(raw, "wb").write(base64.b64decode(d["audio_base64"]))
total = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", raw], capture_output=True, text=True).stdout)

def line_times(a, b):
    idx = [i for i in range(a, min(b, len(chars))) if chars[i].strip()]
    return st[idx[0]], en[idx[-1]]
lt = [line_times(a, b) for a, b in spans]
# cut points halfway through the silence between lines
cuts = [0.0] + [(lt[i][1] + lt[i + 1][0]) / 2 for i in range(len(lt) - 1)] + [total]
segs, timeline, t = [], [], 0.0
for i, it in enumerate(items):
    a, b = cuts[i], cuts[i + 1]
    seg = os.path.join(out, f"seg{i:02d}.wav")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", raw, "-ss", f"{a:.3f}", "-to", f"{b:.3f}", "-ar", "44100", "-ac", "1", seg], check=True)
    timeline.append({"start": round(t + (lt[i][0] - a), 3), "end": round(t + (lt[i][1] - a), 3)})
    t += b - a; segs.append(seg)
    p = float(it.get("pause", 0))
    if p > 0:
        sil = os.path.join(out, f"sil{i:02d}.wav")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono", "-t", f"{p:.3f}", sil], check=True)
        segs.append(sil); t += p
lst = os.path.join(out, "list.txt"); open(lst, "w").write("".join(f"file '{s}'\n" for s in segs))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, os.path.join(out, "voice.wav")], check=True)
json.dump(timeline, open(os.path.join(out, "timeline.json"), "w"))
for it, tl in zip(items, timeline):
    print(f"{tl['start']:6.2f}-{tl['end']:6.2f}  {it['text']}")
print(f"total {t:.2f}s")

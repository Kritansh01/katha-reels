#!/usr/bin/env python3
"""Upload a reel to Instagram (katha.sanskar) and optionally publish it.
usage: post.py VIDEO.mp4 CAPTION.txt [--publish]
Without --publish it only uploads and checks the video (nothing appears on the account).
Tokens are injected by the session's network proxy for graph.facebook.com and rupload.facebook.com."""
import json, os, subprocess, sys, time

IG_USER = os.environ.get("IG_USER_ID", "17841465006997723")
GRAPH = "https://graph.facebook.com/v21.0"

def curl(*args):
    r = subprocess.run(["curl", "-sS", *args], capture_output=True, text=True)
    try:
        return json.loads(r.stdout)
    except json.JSONDecodeError:
        sys.exit(f"bad response: {r.stdout[:300]} {r.stderr[:300]}")

video, caption_file = sys.argv[1], sys.argv[2]
publish = "--publish" in sys.argv
caption = open(caption_file, encoding="utf-8").read().strip()

c = curl("-X", "POST", f"{GRAPH}/{IG_USER}/media", "--data-urlencode", "media_type=REELS",
         "--data-urlencode", "upload_type=resumable", "--data-urlencode", f"caption={caption}",
         "--data-urlencode", "share_to_feed=true",
         "--data-urlencode", f"thumb_offset={os.environ.get('THUMB_MS', '500')}")
if "uri" not in c:
    sys.exit(f"container failed: {c}")
up = curl("-X", "POST", c["uri"], "-H", "offset: 0", "-H", f"file_size: {os.path.getsize(video)}", "--data-binary", "@" + video)
if not up.get("success"):
    sys.exit(f"upload failed: {up}")
for _ in range(60):
    s = curl(f"{GRAPH}/{c['id']}?fields=status_code,status")
    if s.get("status_code") in ("FINISHED", "ERROR", "EXPIRED"):
        break
    time.sleep(10)
print("container", c["id"], s.get("status_code"), s.get("status", ""))
if s.get("status_code") != "FINISHED":
    sys.exit(1)
if not publish:
    print("uploaded only (not published)")
    sys.exit(0)
p = curl("-X", "POST", f"{GRAPH}/{IG_USER}/media_publish", "--data-urlencode", f"creation_id={c['id']}")
if "id" not in p:
    sys.exit(f"publish failed: {p}")
link = curl(f"{GRAPH}/{p['id']}?fields=permalink").get("permalink", "")
print("PUBLISHED", p["id"], link)

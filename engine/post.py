#!/usr/bin/env python3
"""Upload a reel to Instagram (katha.sanskar) and the Katha Sanskar Facebook Page, optionally publish.
usage: post.py VIDEO.mp4 CAPTION.txt [--publish] [--ig-only | --fb-only]
Without --publish it only uploads and checks the video (nothing appears on either account).

Auth: the network proxy injects the system-user token on graph.facebook.com. Uploads to
rupload.facebook.com need the Page access token, which is fetched at run time from the Graph API
and passed only inside this process (never printed or written to disk)."""
import json, os, sys, time, urllib.error, urllib.parse, urllib.request

IG_USER = os.environ.get("IG_USER_ID", "17841465006997723")
PAGE = os.environ.get("FB_PAGE_ID", "1492841800577470")
GRAPH = "https://graph.facebook.com/v21.0"


def call(url, data=None, headers=None, method=None):
    if isinstance(data, dict):
        data = urllib.parse.urlencode(data).encode()
    req = urllib.request.Request(url, data=data, headers=headers or {}, method=method)
    try:
        return json.load(urllib.request.urlopen(req, timeout=600))
    except urllib.error.HTTPError as e:
        body = e.read().decode(errors="replace")
        try:
            return json.loads(body)
        except json.JSONDecodeError:
            return {"error": body[:300]}


def graph(path, data=None, token=None):
    if token:
        data = dict(data or {}); data["access_token"] = token
    if data is None:
        return call(f"{GRAPH}/{path}")
    return call(f"{GRAPH}/{path}", data)


def page_get(path, token):
    sep = "&" if "?" in path else "?"
    return call(f"{GRAPH}/{path}{sep}access_token={urllib.parse.quote(token)}")


def upload(uri, video, token):
    data = open(video, "rb").read()
    return call(uri, data, {"Authorization": "OAuth " + token, "offset": "0", "file_size": str(len(data))})


def post_instagram(video, caption, token, publish):
    # container, status and publish go through the system-user token (injected); the upload uses the Page token
    # the rupload step sometimes fails with ProcessingFailedError; a fresh container after a pause usually works
    for attempt in range(5):
        if attempt:
            time.sleep(45)
        c = graph(f"{IG_USER}/media", {"media_type": "REELS", "upload_type": "resumable", "caption": caption,
                                       "share_to_feed": "true", "thumb_offset": os.environ.get("THUMB_MS", "250")})
        if "uri" not in c:
            return print(f"[IG] container failed: {c}") or False
        up = upload(c["uri"], video, token)
        if up.get("success"):
            break
        print(f"[IG] upload failed (attempt {attempt + 1}/5): {up}")
    else:
        return False
    for _ in range(60):
        s = graph(f"{c['id']}?fields=status_code,status")
        if s.get("status_code") in ("FINISHED", "ERROR", "EXPIRED"):
            break
        time.sleep(10)
    print("[IG] container", c["id"], s.get("status_code"), s.get("status", ""))
    if s.get("status_code") != "FINISHED":
        return False
    if not publish:
        return print("[IG] uploaded only (not published)") or True
    p = graph(f"{IG_USER}/media_publish", {"creation_id": c["id"]})
    if "id" not in p:
        return print(f"[IG] publish failed: {p}") or False
    print("[IG] PUBLISHED", p["id"], graph(f"{p['id']}?fields=permalink").get("permalink", ""))
    return True


def set_fb_thumbnail(video_id, image, token):
    b = "----katha" + str(int(time.time()))
    parts = []
    for k, v in (("access_token", token), ("is_preferred", "true")):
        parts.append(f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode())
    parts.append(f'--{b}\r\nContent-Disposition: form-data; name="source"; filename="cover.png"\r\nContent-Type: image/png\r\n\r\n'.encode()
                 + open(image, "rb").read() + b"\r\n")
    parts.append(f"--{b}--\r\n".encode())
    r = call(f"{GRAPH}/{video_id}/thumbnails", b"".join(parts), {"Content-Type": f"multipart/form-data; boundary={b}"})
    print("[FB] thumbnail", "set" if r.get("success") else r)


def post_facebook(video, caption, token, publish):
    st = graph(f"{PAGE}/video_reels", {"upload_phase": "start"}, token)
    if "video_id" not in st:
        return print(f"[FB] start failed: {st}") or False
    up = upload(st["upload_url"], video, token)
    if not up.get("success"):
        return print(f"[FB] upload failed: {up}") or False
    print("[FB] uploaded video", st["video_id"])
    if not publish:
        return print("[FB] uploaded only (not published)") or True
    fin = graph(f"{PAGE}/video_reels", {"upload_phase": "finish", "video_id": st["video_id"],
                                       "video_state": "PUBLISHED", "description": caption}, token)
    if not fin.get("success"):
        return print(f"[FB] publish failed: {fin}") or False
    for _ in range(60):
        s = page_get(f"{st['video_id']}?fields=status,permalink_url", token)
        if s.get("status", {}).get("video_status") in ("ready", "error"):
            break
        time.sleep(10)
    if os.environ.get("COVER") and os.path.exists(os.environ["COVER"]):
        set_fb_thumbnail(st["video_id"], os.environ["COVER"], token)
    print("[FB] PUBLISHED", st["video_id"], s.get("status", {}).get("video_status"),
          "https://www.facebook.com" + s.get("permalink_url", "") if s.get("permalink_url", "").startswith("/") else s.get("permalink_url", ""))
    return True


if __name__ == "__main__":
    video, caption_file = sys.argv[1], sys.argv[2]
    publish = "--publish" in sys.argv
    caption = open(caption_file, encoding="utf-8").read().strip()
    token = call(f"{GRAPH}/{PAGE}?fields=access_token").get("access_token")
    if not token:
        sys.exit("could not get the Page access token (check the graph.facebook.com credential)")
    ok = True
    if "--fb-only" not in sys.argv:
        ok &= post_instagram(video, caption, token, publish)
    if "--ig-only" not in sys.argv:
        ok &= post_facebook(video, caption, token, publish)
    sys.exit(0 if ok else 1)

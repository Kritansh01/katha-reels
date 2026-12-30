# Katha Sanskar: project handoff (read this first)

How the setup works, as of 2026-12-07, for a new Claude session that continues this project.
The user is Kritansh. Talk to him in simple Hinglish, step by step.

---

## 1. What this project is

- It makes Instagram/Facebook Reels: animated **Hindi mythology stories** in a flat-vector style, with highlighted Hindi subtitles. The look follows @akhyaantar.
- Reels are posted to:
  - **Instagram @katha.sanskar** (IG user id `17841465006997723`)
  - **Facebook Page "Katha Sanskar"** (Page id `1492841800577470`)
- YouTube Shorts are uploaded **by hand** by the user (see section 8).
- The target is **1 reel a day, about 60–90 s**. Longer is OK; the user said "lambi ho to chalne dena".
- Repo: `Kritansh01/katha-reels`. Cloud environment: **katha-reels**.

> **Update 2026-12-17:** the user wants fully automatic posting: "Tum yar krte q ni ho post na poochte ho na aur kuch?" Make and post reels on schedule without asking: every day at about 8 PM IST, plus about 1 PM IST on Wednesday and Saturday. Always send him the video, the IG/FB links, and the YouTube title and description afterwards.

## 2. Rules from the user (always follow)

1. **Ask before making each story.** Show the script (Hindi, with ⏸ pause marks) and the cover text. Build the reel only after he says ok.
2. **Never post without his explicit "yes".** Show him the final video, cover and caption first.
3. **Stories must be unique and lesser-known.** No famous ones everyone knows, like Ganesha's parikrama or Hanuman and the sun. Use the list in section 9.
4. **Never ask for passwords, API keys or tokens in chat.**
   - Keys are added only through the secure credential form (`request_credential`).
   - Open that form only when he says "form kholo".
5. Hook first: open with the most shocking line, then tell the story from the start.

## 3. Pipeline (one command)

```bash
cd katha-reels
./make_reel.sh stories/NN-name.js /home/user/reel_NN_name.mp4
node engine/render.js stories/NN-name.js cover assets/cover_NN-name.png   # 1080x1920 cover
```

`make_reel.sh` does these steps:
1. `node engine/render.js STORY items`: narration lines and pauses, as JSON.
2. `python3 engine/voice_take.py items.json OUT`: **one-take ElevenLabs narration** using `/with-timestamps`. It cuts at line boundaries, inserts the ⏸ pauses, and writes `voice.wav` and `timeline.json`.
3. `node engine/render.js STORY video OUT.mp4`:
   - Renders frames in Chromium via Playwright (720×1280, 30 fps) and pipes them to ffmpeg.
   - Snaps scenes and subtitles to the voice timeline, with hard cuts.
   - Mixes the audio: drone, ambient bed (ducked under the voice), whoosh on scene cuts, and boom after twist lines.

Other modes:
- `render.js STORY preview 1,5,10` writes `prev_<t>.png` frames for checking visuals.
- `NO_VOICE=1` gives music only. `PER_LINE=1` uses the old per-line voice.

Environment overrides for `voice_take.py`, with their defaults:
- `VOICE_ID` = Rudra `vIdhHAZdn1bGjKe1dFw8`
- `VOICE_SPEED` = 1.12
- `VOICE_STABILITY` = 0.35
- `VOICE_STYLE` = 0.5

Voice audio is cached in `.voice-cache/` (gitignored). Re-rendering with the same text and settings costs no credits.

Pronunciation fixes live in the `PRON` list in `voice_take.py`. They change only the spoken text; subtitles keep the proper spelling. Currently: ऋषि → रिशि, ऋ → रि. Add more there when the user reports a wrong pronunciation.

## 4. Writing a story file (`stories/NN-name.js`)

Copy `stories/40-mandavya-yamraj.js`. It is the current reference: 13 scenes, end card, cover, outro.

- `window.SCENES = [{ d, draw(t, lt), subs, end?, outro? }, ...]`. `d` is the nominal duration; real timing comes from the voice.
- A subtitle line is `[0, 0, ['line 1', 'line 2 with {highlight}'], spokenOverride|null, pauseAfterSec]`.
  - `{...}` marks highlighted words.
  - Use pause 0.5–0.6 s after twist lines. A boom sound plays automatically when the pause is ≥ 0.5.
- The last scene has `end: true` and `outro: 'ऐसी और अनसुनी कथाओं के लिए, फॉलो करें कथा संस्कार।'`.
- `window.COVER = { kicker, lines, bg:[sceneIdx, lt], draw() }` is shown for the first 1.2 s. Instagram's `thumb_offset=500` points at it.
- Library in `engine/scene.js`:
  - helpers: `figure()`, `sky`, `halo`, `cloud`, `hills`, `ground`, `water`, `tree`, `diya`, `glow`, ...
  - preset characters: SHIVA, PARVATI, GANESH, HANUMAN, INDRA, NARADA, KARTIK, ...
  - per-story characters and props are defined inside the story file.
- Canvas cannot draw emoji. Do not put emoji in subtitles or on the cover.
- Always check with a few `preview` frames before the full render.

## 5. Posting (`engine/post.py`)

```bash
# dry run: uploads to IG + FB but publishes nothing
python3 engine/post.py /home/user/reel.mp4 captions/NN-name.txt
# publish, only after the user says "yes"
COVER=assets/cover_NN-name.png python3 engine/post.py /home/user/reel.mp4 captions/NN-name.txt --publish
# flags: --ig-only / --fb-only
```

How auth works. This was hard to get right, so do not change it casually:

- **graph.facebook.com**
  - The network proxy injects the system-user token "Katha Poster" (Bearer).
  - Permissions: instagram_*, pages_*, publish_video, business_management.
- **rupload.facebook.com**
  - It is allowed as a host, but has **no saved token on purpose**.
  - `post.py` fetches the **Page access token** at run time (`GET /{page}?fields=access_token`) and sends it as `Authorization: OAuth <token>`.
  - The token is never printed and never written to disk.
  - If someone saves a token for rupload again, the proxy overwrites the header and Facebook uploads fail with "not the owner of this video".
- **Instagram:**
  - Create the container with the injected system token, no `access_token` param.
  - Upload the bytes with the Page token.
  - Poll `status_code` until it is FINISHED, then call `media_publish`.
- **Facebook:**
  - Call `/{page}/video_reels` with `upload_phase=start`, passing the Page token as a param.
  - Upload to rupload.
  - Call `finish` with `video_state=PUBLISHED` and `description`.
  - Set the cover as the thumbnail with `/{video}/thumbnails` (`is_preferred=true`).
- The Instagram cover comes from `thumb_offset` (500 ms → the cover frame). If the grid looks wrong, the user can change it in the app: Edit → Edit cover.

Meta setup, for reference:
- Two business portfolios exist.
  - **"katha.sanskar"** (id 1198128115983593) owns the Page and the IG account.
  - **"Katha Sanskar"** (id 2375605963175244) owns the app "Katha Reels Poster" (app id 1446623228538147) and the system user **Katha Poster** (id 61597415546242).
- The Page and IG account are shared with "Katha Sanskar" as a partner (full control) and assigned to Katha Poster.
- The user must do Business settings work while logged in as the **Facebook** identity "Katha Sanskar", in an incognito window. With the Instagram login, settings get blocked.

## 6. Accounts, credentials, costs

Credentials are saved as environment network secrets. Values are never visible to Claude.
- `api.elevenlabs.io` uses the `xi-api-key` header. Send `xi-api-key: proxy-injected` and the proxy replaces it.
- `graph.facebook.com` uses Bearer, the Katha Poster system-user token.

Allowed hosts: api.elevenlabs.io, graph.facebook.com, graph.instagram.com, api.instagram.com, rupload.facebook.com, plus package registries.

**ElevenLabs Starter** plan:
- Price: ₹88 for the first month, then about ₹623 a month.
- Credits: 30k a month (the account showed a 36,776 limit).
- About 6k were used by 2026-12-07.
- One reel's narration costs roughly 1.1k credits. Sound effects are generated once and reused from `assets/sfx/`.

Voice: **Rudra** `vIdhHAZdn1bGjKe1dFw8` (Hindi, intense documentary narrator). The user chose it from 5 samples.

The user has Claude Pro.

## 7. Status

| Reel | State |
|---|---|
| 05 Hanuman & Surya | Posted on IG (older style, George voice) |
| 02 Ganesha parikrama (1 min) | Rendered, **not posted** (famous story, low priority) |
| 40 Mandavya & Yamraj | **Posted 2026-12-07** on IG https://www.instagram.com/reel/DgpQ9vMxyrF/ and FB https://www.facebook.com/reel/2145190516090907/ (Rudra voice, SFX, 74 s) |
| 41 Kandu & Pramlocha (907 years) | **Posted 2026-12-08** on IG https://www.instagram.com/reel/DgsLmHYBoN0/ and FB https://www.facebook.com/reel/1019821740602207/ (65 s) |
| 42 Ketaki flower's curse (short, 41 s) | **Posted 2026-12-09** on IG https://www.instagram.com/reel/DguGXTGqh-T/ and FB https://www.facebook.com/reel/1373103721507505/ |
| 43 Gunanidhi becomes Kuber (61 s) | **Posted 2026-12-09** on IG https://www.instagram.com/reel/Dguw2osRAOI/ and FB https://www.facebook.com/reel/1146938511376691/ |
| 44 Ganesh becomes Ekdant (48 s) | **Posted 2026-12-10** on IG https://www.instagram.com/reel/DgxVfpWKuWx/ and FB https://www.facebook.com/reel/2090600308322178/ |
| 45 Why Shani's gaze is feared (51 s) | **Posted 2026-12-11** on IG https://www.instagram.com/reel/Dg0C1_Bs1Cy/ and FB https://www.facebook.com/reel/2220037931950874/ |
| 46 Ruru-Pramadvara, half his life (59 s) | **Posted 2026-12-12** on IG https://www.instagram.com/reel/Dg1akjRptPg/ and FB https://www.facebook.com/reel/3072131579800287/ |
| 47 Muchukund-Kalyavan (66 s) | **Posted 2026-12-12 8 PM** on IG https://www.instagram.com/reel/Dg2hnGOg8BD/ and FB https://www.facebook.com/reel/30228090013465680/ (IG upload failed once with ProcessingFailedError; `--ig-only` retry worked) |
| 48 Upamanyu, ocean of milk (61 s) | **Posted 2026-12-16** on IG https://www.instagram.com/reel/Dg_4dCcPxDT/ and FB https://www.facebook.com/reel/2094807981237334/ |
| 49 Ashtavakra (75 s) | **Posted 2026-12-16** on IG https://www.instagram.com/reel/Dg_4n83BIOk/ and FB https://www.facebook.com/reel/1871504130546304/ |
| 50 Jambavan, Vamana to Krishna (69 s) | **Posted 2026-12-17 ~11:40 PM** on IG https://www.instagram.com/reel/DhDyc3eKh4H/ and FB https://www.facebook.com/reel/1927815941719139/ |
| 51 Kakbhushundi, the crow who told Garuda the Ram katha (66 s) | **Posted 2026-12-18 (auto)** on IG https://www.instagram.com/reel/DhF5YuBR9Do/ and FB https://www.facebook.com/reel/2000468661338246/ |
| 52 Narad becomes a woman, Vishnu's maya (69 s) | **Posted 2026-12-19 1 PM (auto extra)** on IG https://www.instagram.com/reel/DhHw8vSPmlZ/ and FB https://www.facebook.com/reel/1719728909937176/ |
| 53 Why Tulsi is never offered to Ganesh (65 s) | **Posted 2026-12-19 (auto)** on IG https://www.instagram.com/reel/DhIeQW4tFqu/ and FB https://www.facebook.com/reel/2316002198970542/ |
| 54 Aruni becomes Uddalaka (62 s) | **Posted 2026-12-20 (auto)** on IG https://www.instagram.com/reel/DhLDmdSBSFR/ and FB https://www.facebook.com/reel/1784101819949399/ (IG upload failed 6 times; `post.py` now retries up to 5 times, 45 s apart) |
| 55 Mandhata (Yuvanashva gives birth, Indra's finger) | 70s | **Posted 2026-12-21 (auto)** on IG https://www.instagram.com/reel/DhNn0F1h8tY/ and FB https://www.facebook.com/reel/1176168481553844/ |
| 56 Kacha learns Sanjeevani inside Shukracharya's belly (76 s) | **Posted 2026-12-22 (auto)** on IG https://www.instagram.com/reel/DhQMuiIhpOT/ and FB https://www.facebook.com/reel/2274662780133612/ |
| 57 Kaal Bhairav cuts Brahma's head, Kotwal of Kashi (55 s, first TRENDY style) | **Posted 2026-12-23 1 PM (auto)** on IG https://www.instagram.com/reel/DhSEHSHBkz-/ and FB https://www.facebook.com/reel/1485740093092035/ |
| 58 Krishna's departure, Jara's arrow (Bali reborn) (42 s, trendy) | **Posted 2026-12-23 (auto)** on IG https://www.instagram.com/reel/DhSxL1bhuQp/ and FB https://www.facebook.com/reel/1577192917521207/ |
| 59 Ashwatthama, still alive? (44 s, trendy + dark/rahasya test) | **Posted 2026-12-24 (auto)** on IG https://www.instagram.com/reel/DhVWDVHRDAV/ and FB https://www.facebook.com/reel/30269439192663326/ |
| 60 Indrajit (Meghnad), Nikumbhila yagya (38 s, trendy) | **Posted 2026-12-25 (auto)** on IG https://www.instagram.com/reel/DhX624pBiZ9/ and FB https://www.facebook.com/reel/2147788595868346/ |
| 61 Yudhishthir: Duryodhan in heaven, Pandavas in hell (42 s, trendy) | **Posted 2026-12-26 1 PM (auto)** on IG https://www.instagram.com/reel/DhZycJSt70N/ and FB https://www.facebook.com/reel/29949466784688937/ |
| 62 Why Shani limps: Pippalad (41 s, trendy) | **Posted 2026-12-26 (auto)** on IG https://www.instagram.com/reel/Dhafmbax9-J/ and FB https://www.facebook.com/reel/1481518027530765/ |
| 63 Hanuman forgets his powers: rishis' curse (43 s, trendy) | **Posted 2026-12-27 (auto)** on IG https://www.instagram.com/reel/DhdEmkco5_j/ and FB https://www.facebook.com/reel/1196770622908618/ |
| 64 Vishnu offers his eye, gets Sudarshan (41 s, trendy) | **Posted 2026-12-28 (auto)** on IG https://www.instagram.com/reel/DhfpKc0sdT7/ and FB https://www.facebook.com/reel/2860751304321615/ |
| 65 Karna: two curses and a gift (43 s, trendy) | **Posted 2026-12-29 (auto)** on IG https://www.instagram.com/reel/DhiOMkJsqSm/ and FB https://www.facebook.com/reel/1231505622895551/ |
| 66 Narsimha: Hiranyakashipu boon broken (38 s, trendy) | **Posted 2026-12-30 1 PM (auto)** on IG https://www.instagram.com/reel/DhkFt7FRp_J/ and FB https://www.facebook.com/reel/1224247750180642/ |
| 67 Ravan: name given by Shiv (35 s, trendy) | **Posted 2026-12-30 (auto)** on IG https://www.instagram.com/reel/Dhkyxo3xkHM/ and FB https://www.facebook.com/reel/2373569046754119/ |

## 8. YouTube

- Manual for now. Automation was postponed:
  - Videos uploaded through a non-audited Google API project stay private.
  - The OAuth token expires every hour.
- The user is creating a channel "Katha Sanskar" with the Gmail kathasanskar7@gmail.com.
- With every new reel, give him a ready **YouTube Short title** (Hindi + `#shorts`) and a **description** (caption + "Subscribe करें"), plus the video file.

## 9. Next steps

1. ~~"907 साल की एक शाम"~~ done and posted. Posting plan: option C (2 reels on 2–3 days a week, otherwise 1; evening slot 8 PM IST, extra slot ~1 PM). Old approved script kept below for reference: (Vishnu Purana: Kandu rishi and Pramlocha).
   - Approved script (⏸ = long pause):
     > एक ऋषि को लगा, बस **एक शाम** बीती है... ⏸ पर असल में बीत चुके थे, **नौ सौ सात साल!**
     > गोमती नदी के किनारे, **महर्षि कण्डु** घोर तपस्या कर रहे थे।
     > उनके तप से **इंद्र का सिंहासन** डोलने लगा।
     > इंद्र ने तप भंग करने भेजी, अप्सरा **प्रम्लोचा।**
     > ऋषि उसकी सुंदरता में ऐसे खोए, कि **तप ही भूल गए।**
     > दिन, महीने, साल... बीतते गए।
     > प्रम्लोचा ने कई बार स्वर्ग लौटने की अनुमति माँगी, पर ऋषि हर बार कहते, "थोड़ा और रुको।"
     > फिर एक शाम ऋषि अचानक उठे: "**संध्या** का समय हो गया, मुझे पूजा करनी है।"
     > प्रम्लोचा **हँस पड़ी।** ⏸ "आज की संध्या? आपको पता भी है, कितना समय बीत गया?"
     > "**नौ सौ सात साल, छह महीने और तीन दिन।**" ⏸
     > ऋषि **सन्न** रह गए। जीवन का सबसे कीमती समय, बस मोह में बह गया।
     > उन्होंने स्वयं को धिक्कारा, प्रम्लोचा को विदा किया, और फिर से तप में लीन हो गए।
     > **सीख:** समय किसी के लिए नहीं रुकता। ध्यान भटका, तो साल पल भर में बीत जाते हैं।
   - Cover: "**907 साल** की एक शाम!"
   - Then the outro line.
   - Keep the apsara modestly dressed and the scenes devotional in tone.
2. Make the cover and caption, show them to the user, and post only after "yes". Also give him the YouTube title and description.
3. ~~Gunanidhi becomes Kuber~~: done and posted 2026-12-09. The script was shown in chat and approved. Hook: "जो चोर शिव मंदिर में चोरी करने घुसा था... वही आगे चलकर बना धन का देवता, कुबेर।" Cover: "चोर कैसे बना **धन का देवता**?"
4. The remaining unique stories. Propose 2 at a time, with scripts, and ask before making them:
   2. Ruru and Pramadvara: मरी हुई पत्नी को वापस लाने के लिए उसने अपनी आधी उम्र दे दी।
   3. Muchukund and Kalyavan: जिस राजा की नींद तोड़ने वाला भस्म हो जाता था, कृष्ण अपने दुश्मन को उसी के पास ले गए।
   4. Ashtavakra: गर्भ में ही बेटे ने पिता की गलती पकड़ी... और पिता ने उसे श्राप दे दिया।
   5. Upamanyu: एक गरीब बच्चे ने माँ से दूध माँगा... और शिव जी ने उसे दूध का सागर दे दिया।
   7. Kakbhushundi: एक कौआ, जिसने कई बार रामायण होते देखी।
   9. Jambavan and Vamana: जाम्बवान इतने प्राचीन थे कि उन्होंने वामन भगवान की परिक्रमा की थी।
4. Later: a daily schedule for 1 reel a day. Make the reel ahead of time, the user approves it, then post. A scheduled task can remind and prepare, but posting always waits for his "yes".
5. Update `stories.md` with the unique story list and posted status.

## 10. Git

- Commit as `-c user.name="Claude" -c user.email="noreply@anthropic.com"`.
- Push with `git -c push.negotiate=true push`.
- Keep rendered mp4s out of the repo: deliverables go to `/home/user/`, covers to `assets/`, captions to `captions/`.

## 2026-12-23: TRENDY STYLE (user: "thoda trendy reel daalna shuru kro, views nahi aa rahe")
Data (IG insights, reels 40-56): views stuck at ~120-200, avg watch time only 10-16 s on 60-75 s reels, shares ~0.
Best: Kandu-Pramlocha (626 views, 19 s watch, "time" twist), Shani drishti (320, famous deity). Obscure names (Upamanyu, Mandhata) did worst.
New rules for every reel from now:
- LENGTH 30-45 s (max ~50). 6-8 short scenes, a cut every 3-5 s. Subtitle lines short.
- TOPIC: famous deities/characters people search (Shiv, Krishna, Hanuman, Ram, Ravan, Karna, Shani, Yamraj, Kalki, Kalyug, Mahakal, Kumbh, temples' mysteries) with a SHOCKING lesser-known fact/twist. Not obscure names nobody knows.
- HOOK in first 2 s, curiosity/shock: "99% लोग नहीं जानते...", "X ने Y को क्यों...?", "...का असली कारण". No slow setup; answer/twist withheld till the end.
- window.TOPLINE = 'short headline {hl} 😱' (fixed headline at top for whole reel; engine draws it). Keep it ~25 chars.
- Cover is now 0.5 s (was 1.2) and IG thumb at 250 ms; default zoom 1.0→1.1.
- OUTRO must push SHARES + follow: e.g. 'ये कथा उस दोस्त को भेजिए जो महादेव का भक्त है, और फॉलो करें कथा संस्कार।'
- End scene question to drive comments ("कमेंट में बताइए...").
- Caption: keyword-rich first line (IG search), 5-8 hashtags only, share CTA.

- Note (57): narration stretched it to 55 s; to hit 30-45 s keep total spoken text under ~70 words.

- 2026-12-23: competitor data (@akhyaantar via business_discovery): 'Day 1 of learn Hanuman Chalisa' series 16-28 lakh views, 'Ravan ka beta' 6.4 lakh, 'Part 1 of story of Shani Dev' 2.1 lakh. Asked user: daily shloka series / Part 1-2 stories / pauranik horror (Garud Puran narak series etc.) - awaiting answer.

- 2026-12-25 check: trendy reels 57-59 so far 124-134 views (avg watch 11-12 s), no lift yet vs older ~120-200. Re-check after a week.

- 2026-12-29 check: trendy reels 57-64 = 109-148 views each (avg watch 7-24 s), same as before; reach seems capped (~130), not a topic problem. Format change (series / Part 1-2 / horror) still awaiting user.

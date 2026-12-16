// Story: Ashtavakra, cursed in the womb, wins in Janaka's court (Mahabharata, Vana Parva, Tirtha-yatra)
THEMES.forest = ['#0a1420', '#16303c', '#22424a'];
THEMES.royal = ['#140c26', '#30204a', '#4a2a48'];
THEMES.ember = ['#1a0b0f', '#4a1a1c', '#6b2a22'];
THEMES.river = ['#0a1626', '#183450', '#2a5068'];
const KAHODA = { skin: '#e8b88a', robe: '#f4f1e0', robe2: '#e8a020', hair: 'bun', beard: true };
const SUJATA = { skin: '#f2c9a0', robe: '#2e7d4f', robe2: '#3f9a63', hair: 'long' };
const JANAKA = { skin: '#f2c9a0', robe: '#6a2a7a', robe2: '#e0b040', crown: true };
const BANDI = { skin: '#d8a878', robe: '#3a3a6a', robe2: '#8080c0', hair: 'topknot' };
const COURT = { skin: '#e0b088', robe: '#8a4a2a', robe2: '#c08040', hair: 'topknot' };
const BOY = { skin: '#e8b88a', robe: '#f4f1e0', robe2: '#e8a020', hair: 'topknot' };
const NAMASTE = { armFront: -0.85, armBack: -0.75 };

function hut(x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s);
  rr(-80, -110, 160, 110, 6, '#7a5230'); rr(-24, -70, 48, 70, 20, '#2a180c');
  c.fillStyle = '#c9a24a'; c.beginPath(); c.moveTo(-110, -100); c.lineTo(0, -190); c.lineTo(110, -100); c.fill(); c.restore(); }
function ashram(t) { sky(t, 'forest'); halo(560, 430, 80, t, '#ffd27a', 0.9); hills(960, '#152a30', 120, 0, 5); ground(1000, '#1a2a22', '#0a120e'); tree(660, 1010, 1); hut(110, 1010, 0.9); }
function pillars(col = '#3a2448') { for (const x of [40, 680]) { rr(x - 22, 520, 44, 600, 6, col); rr(x - 32, 510, 64, 22, 4, GOLD2); rr(x - 32, 1080, 64, 22, 4, GOLD2); } }
function court(t) { sky(t, 'royal'); halo(360, 430, 80, t, '#ffd27a', 0.8); pillars(); ground(1000, '#2a1c30', '#0e0a12'); }
function throne(x, y) { rr(x - 90, y - 180, 180, 180, 14, '#6a2a2a'); rr(x - 110, y - 200, 220, 30, 10, GOLD2); }
function scroll(x, y) { rr(x - 50, y - 30, 100, 50, 6, '#f0e2b8'); ell(x - 50, y - 5, 8, 27, '#c9a46a'); ell(x + 50, y - 5, 8, 27, '#c9a46a'); }
function womb(x, y, t, k = 1) { if (k <= 0) return; c.save(); c.globalAlpha = k; glow(x, y, 90, 'rgba(255,210,140,0.7)');
  c.beginPath(); c.arc(x, y, 34, 0, 7); c.fillStyle = 'rgba(255,230,200,0.5)'; c.fill(); ell(x + 4, y - 6, 12, 12, '#f2c9a0'); ell(x - 6, y + 10, 16, 11, '#f2c9a0'); c.restore(); }
function bubble(x, y, txt, k, w = 300) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); rr(x - w / 2, y - 40, w, 80, 24, 'rgba(255,255,255,0.95)');
  c.beginPath(); c.moveTo(x - 20, y + 38); c.lineTo(x, y + 70); c.lineTo(x + 10, y + 38); c.fill();
  c.fillStyle = '#2a1a10'; c.font = `700 36px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, x, y); c.restore(); }
// Ashtavakra: a body bent in eight places
function crooked(x, y, s = 1, f = 1, t = 0, straight = 0, aura = 0) { c.save(); c.translate(x, y); c.scale(s * f, s); const b = 1 - straight;
  if (aura) glow(0, -120, 170, 'rgba(255,200,110,' + aura + ')');
  ell(0, 0, 30, 6, 'rgba(0,0,0,0.3)'); const sk = BOY.skin; c.lineCap = 'round'; c.lineJoin = 'round';
  const L = (pts, w, col) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) c.lineTo(p[0], p[1]); c.stroke(); };
  L([[-10, -55], [-10 - 18 * b, -30], [-8 + 10 * b, 0]], 13, sk); L([[10, -55], [10 + 20 * b, -32], [12 - 6 * b, 0]], 13, sk);
  c.save(); c.translate(0, -55); c.rotate(-0.35 * b); rr(-22, -80, 44, 80, 14, BOY.robe); rr(-24, -16, 48, 14, 6, BOY.robe2);
  L([[-18, -70], [-36 - 10 * b, -40], [-26 + 16 * b, -18]], 11, sk); L([[18, -70], [40, -48 - 14 * b], [52, -70 + 20 * b]], 11, sk);
  c.translate(8 * b, -84); c.rotate(0.45 * b); ell(0, -24, 25, 27, sk); ell(8, -26, 3, 3.5, '#2a1a10'); ell(0, -46, 19, 8, '#2a1c14'); ell(0, -58, 9, 10, '#2a1c14'); c.restore();
  c.strokeStyle = '#8a5a2a'; c.lineWidth = 6; c.beginPath(); c.moveTo(60, 0); c.lineTo(54 + 10 * b, -150); c.stroke(); c.restore(); }
function laughLines(x, y, t, k) { if (k <= 0) return; c.save(); c.globalAlpha = k; c.fillStyle = '#ffd0dc'; c.font = `700 30px ${FONT}`; c.textAlign = 'center';
  for (let i = 0; i < 3; i++) c.fillText('हा', x + (i - 1) * 30, y - 20 - ((t * 60 + i * 20) % 40)); c.restore(); }
function lightning(x1, y1, x2, y2, k, seed = 1) { if (k <= 0) return; const r = rng(seed + Math.floor(k * 6));
  c.save(); c.globalAlpha = Math.min(1, k); glow(x2, y2, 140, 'rgba(255,120,80,0.55)');
  c.strokeStyle = '#fff0e0'; c.lineWidth = 6; c.shadowColor = '#ff7040'; c.shadowBlur = 20; c.beginPath(); c.moveTo(x1, y1);
  for (let i = 1; i < 8; i++) { const tt = i / 8; c.lineTo(lerp(x1, x2, tt) + (r() - 0.5) * 40, lerp(y1, y2, tt) + (r() - 0.5) * 40); }
  c.lineTo(x2, y2); c.stroke(); c.restore(); }
function flash(lt, at, col = 'rgba(255,240,230,0.5)') { if (lt > at && lt < at + 0.3) { c.fillStyle = col; c.fillRect(0, 0, W, H + 400); } }
function bigText(txt, k, y = 520, size = 100) { if (k <= 0) return; c.save(); c.globalAlpha = ease(Math.min(1, k)); c.textAlign = 'center'; c.textBaseline = 'middle';
  glow(360, y, 240, 'rgba(255,200,90,0.4)'); c.font = `700 ${size}px ${FONT}`; c.lineWidth = 14; c.strokeStyle = 'rgba(20,8,4,0.9)'; c.strokeText(txt, 360, y); c.fillStyle = '#f7b742'; c.fillText(txt, 360, y); c.restore(); }
function sparkles(x, y, t, k) { if (k <= 0) return; c.save(); c.globalAlpha = k; for (let i = 0; i < 14; i++) { const a = i / 14 * 6.28 + t, r = 90 + 30 * Math.sin(t * 3 + i); ell(x + Math.cos(a) * r, y + Math.sin(a) * r * 1.4, 4, 4, '#fff4c8'); } c.restore(); }

const S = [
  { d: 7, draw(t, lt) { // hook
      sky(t, 'ember'); ground(1000, '#2a1010', '#0c0404'); const hit = 3.8;
      figure({ ...KAHODA, x: 470, y: 1110, s: 1.15, facing: -1, armFront: lt > hit - 0.4 ? -1.8 : -0.9 }); scroll(lt > hit - 0.4 ? 540 : 400, lt > hit - 0.4 ? 1080 : 960);
      figure({ ...SUJATA, x: 220, y: 1100, s: 1.05, seated: true, armFront: -0.4 }); womb(226, 1010, t, 1);
      bubble(250, 780, 'आप गलत हैं!', clamp((lt - 0.8) / 0.3) * (lt < hit ? 1 : 0), 280);
      lightning(440, 870, 240, 1000, lt > hit ? 1 - (lt - hit) / 2.5 : 0, 3); flash(lt, hit);
    }, subs: [[0, 0, ['गर्भ में ही बेटे ने', 'पिता की {गलती} पकड़ ली...']], [0, 0, ['और पिता ने उसे', '{श्राप} दे दिया!'], null, 0.6]] },
  { d: 6, draw(t, lt) { // Kahoda reading Vedas
      ashram(t); figure({ ...KAHODA, x: 460, y: 1100, s: 1.1, seated: true, facing: -1, armFront: -1.0 }); scroll(400, 970);
      figure({ ...SUJATA, x: 230, y: 1100, s: 1.05, seated: true, armFront: -0.4 }); womb(236, 1010, t, clamp(lt / 1.5));
    }, subs: [[0, 0, ['ऋषि {कहोड़} रोज़ वेद पाठ करते थे,', 'और उनकी पत्नी {गर्भवती} थीं।']]] },
  { d: 6, draw(t, lt) { // voice from the womb
      ashram(t); figure({ ...KAHODA, x: 460, y: 1100, s: 1.1, seated: true, facing: -1, armFront: lt > 2.5 ? -0.2 : -1.0 }); scroll(400, 970);
      figure({ ...SUJATA, x: 230, y: 1100, s: 1.05, seated: true, armFront: -0.4 }); womb(236, 1010, t, 1);
      bubble(260, 800, 'पिताजी, आप गलत पढ़ रहे हैं!', clamp((lt - 2.4) / 0.3), 500);
    }, subs: [[0, 0, ['एक दिन गर्भ से', '{आवाज़} आई...']], [0, 0, ['"पिताजी, आप वेद', '{गलत} पढ़ रहे हैं!"'], null, 0.5]] },
  { d: 6.5, draw(t, lt) { // the curse
      sky(t, 'ember'); ground(1000, '#2a1010', '#0c0404'); const hit = 3.2;
      figure({ ...KAHODA, x: 470, y: 1110, s: 1.15, facing: -1, armFront: -1.8, aura: lt > hit ? 0.3 : 0 });
      figure({ ...SUJATA, x: 220, y: 1100, s: 1.05, seated: true, armFront: -1.6, armBack: -1.2 }); womb(226, 1010, t, 1);
      lightning(440, 870, 240, 1000, lt > hit ? 1 - (lt - hit) / 2.5 : 0, 5); flash(lt, hit);
    }, subs: [[0, 0, ['अपमान से क्रोधित', 'पिता ने श्राप दिया,']], [0, 0, ['"तू {आठ जगह से टेढ़ा}', 'पैदा होगा!"'], null, 0.6]] },
  { d: 6, draw(t, lt) { // born crooked
      ashram(t); crooked(360, 1110, 1.2, 1, t, 0, 0.2);
      bigText('अष्टावक्र', clamp((lt - 2.8) / 0.5), 560, 110);
    }, subs: [[0, 0, ['बालक सच में', 'आठ जगह से {टेढ़ा} जन्मा।']], [0, 0, ['नाम पड़ा,', '{अष्टावक्र।}']]] },
  { d: 7.5, draw(t, lt) { // father lost and drowned
      court(t); throne(360, 1000); figure({ ...JANAKA, x: 360, y: 980, s: 0.9, seated: true, armFront: -0.4 });
      const d = clamp((lt - 3.6) / 2); figure({ ...BANDI, x: 560, y: 1110, s: 1.05, facing: -1, armFront: -1.6, mouth: true });
      c.save(); c.globalAlpha = 1 - d; figure({ ...KAHODA, x: 170, y: 1110 + d * 100, s: 1.05, eyes: 'down', armFront: 0.2 }); c.restore();
      if (d > 0) { const g = c.createLinearGradient(0, 1040, 0, 1280); g.addColorStop(0, 'rgba(60,120,200,0.8)'); g.addColorStop(1, 'rgba(20,40,90,0.9)'); c.fillStyle = g; c.save(); c.globalAlpha = Math.min(1, d * 2); ell(170, 1120, 150, 50, '#2a5aa0'); ell(170, 1115, 130, 38, '#3a7ac8'); c.restore(); }
    }, subs: [[0, 0, ['उधर पिता, राजा {जनक} की सभा में', 'विद्वान {बंदी} से हार गए...']], [0, 0, ['और शर्त के अनुसार', '{जल में डुबो} दिए गए।'], null, 0.5]] },
  { d: 7, draw(t, lt) { // court laughs
      court(t); throne(360, 1000); figure({ ...JANAKA, x: 360, y: 980, s: 0.9, seated: true, armFront: -0.4 });
      for (const [x, f] of [[110, 1], [610, -1]]) figure({ ...COURT, x, y: 1110, s: 0.95, facing: f, mouth: true, armFront: lt > 3 ? -1.2 : -0.3 });
      crooked(lerp(-60, 230, clamp(lt / 2.6)), 1120, 1.05, 1, t); laughLines(110, 860, t, clamp((lt - 3) / 0.4)); laughLines(610, 860, t, clamp((lt - 3) / 0.4));
    }, subs: [[0, 0, ['12 वर्ष का अष्टावक्र', '{जनक की सभा} में पहुँचा।']], [0, 0, ['उसका टेढ़ा शरीर देखकर,', 'सब {हँस पड़े।}']]] },
  { d: 7, draw(t, lt) { // the retort
      court(t); throne(360, 1000); figure({ ...JANAKA, x: 360, y: 980, s: 0.9, seated: true, armFront: lt > 4 ? -0.9 : -0.4 });
      for (const [x, f] of [[110, 1], [610, -1]]) figure({ ...COURT, x, y: 1110, s: 0.95, facing: f, eyes: 'down', armFront: -0.2 });
      crooked(230, 1120, 1.05, 1, t, 0, 0.25 + 0.15 * Math.sin(lt * 3));
    }, subs: [[0, 0, ['अष्टावक्र भी हँसा, "ये ज्ञानियों की सभा है,', 'या {चमड़ी} परखने वालों की?"'], null, 0.6], [0, 0, ['पूरी सभा में', '{सन्नाटा} छा गया।']]] },
  { d: 7, draw(t, lt) { // defeats Bandi, father returns
      court(t); const k = clamp((lt - 3.6) / 1.2);
      figure({ ...BANDI, x: 560, y: 1110, s: 1.05, facing: -1, armFront: 0.2, eyes: 'down' });
      crooked(240, 1120, 1.05, 1, t, 0, 0.35);
      c.save(); c.globalAlpha = k; glow(400, 900, 200, 'rgba(120,180,255,0.4)'); figure({ ...KAHODA, x: 400, y: 1110, s: 1.05, facing: -1, armFront: -1.4, aura: 0.3 }); c.restore();
      bigText('विजय!', clamp((lt - 1.2) / 0.4) * (1 - k), 560, 120);
    }, subs: [[0, 0, ['उसने शास्त्रार्थ में', 'बंदी को {हरा दिया,}']], [0, 0, ['और अपने पिता को', '{जल से वापस} ले आया!']]] },
  { d: 7, draw(t, lt) { // straightened in Samanga river
      sky(t, 'river'); halo(520, 430, 80, t, '#ffd27a', 0.9); hills(900, '#132838', 90, 0, 3); water(930, t); ground(1050, '#2a3a24', '#0c140c');
      const st = ease((lt - 3) / 1.5); crooked(360, 1060, 1.2, 1, t, st, 0.2 + 0.4 * st); sparkles(360, 920, t, st * (1 - clamp((lt - 5.5) / 1)));
    }, subs: [[0, 0, ['पिता के कहने पर उसने', '{समंगा नदी} में स्नान किया...']], [0, 0, ['और उसका शरीर', '{सीधा} हो गया!'], null, 0.6]] },
  { d: 6, draw(t, lt) { // Ashtavakra Gita
      court(t); throne(470, 1000); figure({ ...JANAKA, x: 470, y: 980, s: 0.9, seated: true, facing: -1, ...NAMASTE });
      crooked(220, 1110, 1.05, 1, t, 0, 0.35); bigText('अष्टावक्र गीता', clamp((lt - 2.8) / 0.5), 560, 88);
    }, subs: [[0, 0, ['राजा जनक को दिया उनका ज्ञान,', 'आज {अष्टावक्र गीता} कहलाता है।']]] },
  { d: 3.5, end: true, outro: 'ऐसी और अनसुनी कथाओं के लिए, फॉलो करें कथा संस्कार।', draw(t, lt) {
      sky(t, 'night'); halo(360, 520, 120, t);
      c.save(); c.globalAlpha = ease(lt / 0.5); c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = `700 42px ${FONT}`; c.fillStyle = '#fff'; c.fillText('ऐसी और अनसुनी कथाओं के लिए', 360, 820);
      c.font = `700 58px ${FONT}`; c.fillStyle = '#f7b742'; c.fillText('Follow करें ♥', 360, 895);
      c.font = `700 26px ${FONT}`; c.fillStyle = '#ddd'; c.fillText(HANDLE.toUpperCase(), 360, 965); c.restore();
    }, subs: [] },
];
let _t = 0;
for (const sc of S) { sc.a = _t; sc.b = _t + sc.d; _t = sc.b; const n = sc.subs.length, slot = (sc.d - 0.4) / Math.max(n, 1);
  sc.subs.forEach((sb, i) => { sb[0] = 0.3 + i * slot; sb[1] = 0.3 + (i + 1) * slot - 0.1; }); }
window.SCENES = S; window.DURATION = _t;

window.COVER = { kicker: 'महाभारत की अनसुनी कथा', lines: ['गर्भ में ही दे दिया', 'पिता को {जवाब!}'], bg: [0, 2],
  draw() { sky(3, 'ember'); ground(1000, '#2a1010', '#0c0404'); figure({ ...KAHODA, x: 480, y: 1100, s: 1.2, facing: -1, armFront: -1.8, aura: 0.3 });
    figure({ ...SUJATA, x: 220, y: 1090, s: 1.1, seated: true, armFront: -0.4 }); womb(226, 995, 3, 1); lightning(450, 860, 240, 990, 1, 3); } };

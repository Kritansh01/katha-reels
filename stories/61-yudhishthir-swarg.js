// Story: Yudhishthir's dog (Dharma), Duryodhana in heaven, brothers in "hell" - Indra's maya, last test (Mahabharata, Mahaprasthanika Parva 2-3; Svargarohana Parva 1-3)
THEMES.swarga = ['#1a1236', '#3a2a66', '#6a4a8a'];
THEMES.narak = ['#120404', '#3a0a08', '#7a1a0a'];
THEMES.snow = ['#0e1420', '#2a3a50', '#6a7a90'];
const YUDHI = { skin: '#f0c08e', robe: '#f4f1e0', robe2: '#c9a040', crown: true };
const DURYO = { skin: '#d8a070', robe: '#5a1a5a', robe2: '#e0a030', crown: true, item: 'gada' };
const PANDAV = { skin: '#c89060', robe: '#5a3a2a', robe2: '#3a2a1a', crown: true };
const DHARMA = { skin: '#3a3a5a', robe: '#e0a030', robe2: '#c0602a', crown: true };
window.TOPLINE = 'स्वर्ग में {दुर्योधन}? 😱';

function dog(x, y, s = 1, f = 1) { c.save(); c.translate(x, y); c.scale(s * f, s); ell(0, -30, 34, 16, '#d8c8b0'); rr(-28, -24, 8, 26, 3, '#d8c8b0'); rr(18, -24, 8, 26, 3, '#d8c8b0'); ell(36, -48, 14, 12, '#d8c8b0'); ell(46, -44, 8, 6, '#d8c8b0'); ell(30, -58, 5, 10, '#b8a890'); ell(40, -50, 2, 2, '#2a1a10');
  c.strokeStyle = '#d8c8b0'; c.lineWidth = 5; c.beginPath(); c.moveTo(-32, -34); c.quadraticCurveTo(-50, -50, -44, -62); c.stroke(); c.restore(); }
function throne(x, y, s = 1) { rr(x - 70 * s, y - 220 * s, 140 * s, 220 * s, 20, GOLD2); rr(x - 60 * s, y - 210 * s, 120 * s, 120 * s, 16, '#7a2a5a'); ell(x, y - 230 * s, 30 * s, 20 * s, GOLD); }
function flames(t, y = 1000, n = 9) { for (let i = 0; i < n; i++) { const x = i * 90 + 20, f = 1 + 0.25 * Math.sin(t * 9 + i * 1.7); c.fillStyle = i % 2 ? 'rgba(255,140,40,0.85)' : 'rgba(255,70,30,0.85)'; c.beginPath(); c.moveTo(x - 40, y + 20); c.quadraticCurveTo(x - 50, y - 60 * f, x, y - 130 * f); c.quadraticCurveTo(x + 50, y - 60 * f, x + 40, y + 20); c.fill(); } }
function chariot(x, y, s = 1) { glow(x, y - 80, 180 * s, 'rgba(255,220,120,0.5)'); rr(x - 90 * s, y - 120 * s, 180 * s, 80 * s, 14, GOLD); rr(x - 80 * s, y - 180 * s, 12 * s, 70 * s, 4, GOLD2); ell(x - 40 * s, y - 36 * s, 34 * s, 34 * s, GOLD2); ell(x - 40 * s, y - 36 * s, 14 * s, 14 * s, GOLD); }
function swarga(t) { sky(t, 'swarga'); halo(360, 470, 100, t, '#ffe08a', 1); for (const [x, y, s] of [[-40, 1060, 2.2], [460, 1080, 2.4]]) cloud(x, y, s, '#d8d0f0'); }
function narak(t) { sky(t, 'narak'); ground(1000, '#2a0a06', '#080202'); flames(t, 1060); }
function shake(lt, at, amt = 12, d = 0.35) { if (lt > at && lt < at + d) c.translate((Math.random() - 0.5) * amt, (Math.random() - 0.5) * amt); }
function flash(lt, at, col = 'rgba(255,250,230,0.6)') { if (lt > at && lt < at + 0.25) { c.fillStyle = col; c.fillRect(0, 0, W, H + 400); } }

const S = [
  { d: 5, draw(t, lt) { // hook
      if (lt < 2.3) { swarga(t); throne(360, 1110, 1.1); figure({ ...DURYO, x: 360, y: 1110, s: 1.2, seated: true, armFront: -0.6, aura: 0.4 }); }
      else { narak(t); shake(lt, 2.3, 16); for (const [x, s] of [[150, 1], [300, 1.05], [450, 1], [590, 0.95]]) figure({ ...PANDAV, x, y: 1110, s, armFront: -2.6, armBack: -2.4, eyes: 'closed', mouth: 1 }); flames(t + 1, 1130, 9); }
      flash(lt, 2.3, 'rgba(255,80,40,0.45)');
    }, subs: [[0, 0, ['स्वर्ग में बैठा था,', '{दुर्योधन!}']], [0, 0, ['और नरक में थे,', '{पांडव!}'], null, 0.3]] },
  { d: 5, draw(t, lt) { // Himalaya journey
      sky(t, 'snow'); kailash(360, 980, 700, 420); ground(1000, '#c8d4e0', '#6a7a8a'); const x = lerp(160, 420, clamp(lt / 4));
      figure({ ...YUDHI, x, y: 1110, s: 1.15, walk: lt * 5 }); dog(x + 110, 1110, 1, 1);
    }, subs: [[0, 0, ['हिमालय की यात्रा में सब गिर गए,', 'बचे {युधिष्ठिर} और {एक कुत्ता}।']]] },
  { d: 6, draw(t, lt) { // Indra's chariot, refuse
      sky(t, 'snow'); ground(1000, '#c8d4e0', '#6a7a8a'); chariot(610, 1060, 1.0); figure({ ...INDRA, x: 480, y: 1110, s: 1.05, facing: -1, armFront: lt < 2.8 ? -0.3 : -1.4 });
      figure({ ...YUDHI, x: 250, y: 1110, s: 1.15, armFront: lt > 2.8 ? -1.6 : -0.4 }); dog(140, 1110, 1, 1);
    }, subs: [[0, 0, ['इंद्र रथ लेकर आए, पर बोले,', '{"कुत्ता नहीं चलेगा।"}']], [0, 0, ['युधिष्ठिर बोले, "तो मैं भी', '{स्वर्ग नहीं जाऊंगा!}"']]] },
  { d: 4.5, draw(t, lt) { // dog becomes Dharma
      sky(t, 'snow'); ground(1000, '#c8d4e0', '#6a7a8a'); const k = clamp((lt - 1) / 0.6); figure({ ...YUDHI, x: 220, y: 1110, s: 1.15, armFront: -0.85, armBack: -0.75 });
      if (k < 1) { c.save(); c.globalAlpha = 1 - k; dog(440, 1110, 1.1, -1); c.restore(); } if (k > 0) { c.save(); c.globalAlpha = k; glow(450, 920, 260, 'rgba(255,220,140,0.6)'); figure({ ...DHARMA, x: 450, y: 1110, s: 1.25, facing: -1, armFront: -1.4, aura: 0.6 }); c.restore(); } flash(lt, 1.3);
    }, subs: [[0, 0, ['तभी वो कुत्ता बन गया,', 'स्वयं {धर्मराज!}']]] },
  { d: 6, draw(t, lt) { // heaven shows Duryodhan, cries from hell
      if (lt < 3) { swarga(t); throne(460, 1110, 1); figure({ ...DURYO, x: 460, y: 1110, s: 1.1, seated: true, facing: -1, armFront: -0.6 }); figure({ ...YUDHI, x: 200, y: 1110, s: 1.1, armFront: -1.4, mouth: 1 }); }
      else { narak(t); figure({ ...YUDHI, x: 360, y: 1110, s: 1.15, eyes: 'closed', armFront: -2.4, armBack: -2.3 }); c.save(); c.globalAlpha = 0.8; c.font = `700 44px ${FONT}`; c.fillStyle = '#ffd0a0'; c.textAlign = 'center'; c.fillText('"भैया... बचाओ..."', 360 + Math.sin(t * 8) * 4, 760); c.restore(); }
    }, subs: [[0, 0, ['पर स्वर्ग में उन्हें दिखा {दुर्योधन},']], [0, 0, ['और भाइयों की {चीखें},', 'नरक से!']]] },
  { d: 6.5, draw(t, lt) { // chooses hell, maya vanishes
      const v = clamp((lt - 3.3) / 0.6);
      if (v < 1) { narak(t); figure({ ...YUDHI, x: 360, y: 1110, s: 1.2, armFront: -1.6, aura: 0.4 }); }
      if (v > 0) { c.save(); c.globalAlpha = v; swarga(t); figure({ ...YUDHI, x: 360, y: 1110, s: 1.2, armFront: -0.85, armBack: -0.75, aura: 0.7 }); for (const [x, s] of [[130, 0.95], [230, 1], [490, 1], [590, 0.95]]) figure({ ...PANDAV, robe: '#f4f1e0', x, y: 1110, s, aura: 0.3 }); c.restore(); } flash(lt, 3.3);
    }, subs: [[0, 0, ['युधिष्ठिर बोले, "मैं भाइयों के साथ', '{नरक में ही रहूंगा।}"']], [0, 0, ['तभी सब गायब! ये था', '{आखिरी परीक्षा का माया-जाल।}']]] },
  { d: 4, end: true, outro: 'ये कथा उस दोस्त को भेजिए जिसे महाभारत पसंद है, और फॉलो करें कथा संस्कार।', draw(t, lt) {
      sky(t, 'night'); halo(360, 520, 120, t);
      c.save(); c.globalAlpha = ease(lt / 0.5); c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = `700 40px ${FONT}`; c.fillStyle = '#fff'; c.fillText('महाभारत प्रेमी दोस्त को भेजिए 🏹', 360, 800);
      c.font = `700 58px ${FONT}`; c.fillStyle = '#f7b742'; c.fillText('Follow करें ♥', 360, 885);
      c.font = `700 26px ${FONT}`; c.fillStyle = '#ddd'; c.fillText(HANDLE.toUpperCase(), 360, 955); c.restore();
    }, subs: [] },
];
let _t = 0;
for (const sc of S) { sc.a = _t; sc.b = _t + sc.d; _t = sc.b; const n = sc.subs.length, slot = (sc.d - 0.4) / Math.max(n, 1);
  sc.subs.forEach((sb, i) => { sb[0] = 0.3 + i * slot; sb[1] = 0.3 + (i + 1) * slot - 0.1; }); }
window.SCENES = S; window.DURATION = _t;

window.COVER = { kicker: 'महाभारत का रहस्य', lines: ['स्वर्ग में दुर्योधन,', 'नरक में {पांडव?}'], bg: [0, 2],
  draw() { swarga(3); throne(360, 1110, 1.1); figure({ ...DURYO, x: 360, y: 1110, s: 1.2, seated: true, armFront: -0.6, aura: 0.4 }); } };

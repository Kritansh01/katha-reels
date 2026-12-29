// Story: Karna's downfall - Parashurama's curse, the Brahmin's curse (wheel), kavach-kundal given to Indra (Mahabharata, Shanti Parva ch. 2-3; Vana Parva 310; Karna Parva 90)
THEMES.ember = ['#1a0b0f', '#4a1a1c', '#6b2a22'];
THEMES.ashram = ['#0e1a1a', '#1e3a34', '#3a5a3a'];
THEMES.war = ['#1a0808', '#4a1410', '#7a2a14'];
const KARNA = { skin: '#e0a870', robe: '#c08a20', robe2: '#8a5a10', crown: true };
const PARASHU = { skin: '#e0a878', robe: '#f0e0c0', robe2: '#c06a2a', hair: 'bun', beard: true };
const BRAHMIN = { skin: '#e8b88a', robe: '#f4f1e0', robe2: '#e8a020', hair: 'topknot', beard: true };
const ARJUNA = { skin: '#c89060', robe: '#f4f1e0', robe2: '#3a6aa0', crown: true };
window.TOPLINE = 'कर्ण की हार का {राज़} 😱';

function kavach(x, y, s, k = 1) { if (k <= 0) return; c.save(); c.globalAlpha = k; glow(x, y - 110 * s, 120 * s, 'rgba(255,210,90,0.55)'); rr(x - 26 * s, y - 140 * s, 52 * s, 70 * s, 12, 'rgba(242,190,60,0.95)'); for (let i = 0; i < 3; i++) rr(x - 22 * s, y - 130 * s + i * 20 * s, 44 * s, 4 * s, 2, '#c98a1c');
  ell(x - 20 * s, y - 166 * s, 5 * s, 7 * s, '#f7c040'); ell(x + 22 * s, y - 166 * s, 5 * s, 7 * s, '#f7c040'); c.restore(); }
function axe(x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); rr(-4, -200, 8, 200, 3, '#8a5a2a'); c.fillStyle = '#d9dde8'; c.beginPath(); c.moveTo(4, -200); c.quadraticCurveTo(60, -190, 50, -140); c.lineTo(4, -160); c.fill(); c.restore(); }
function cow(x, y, s = 1, dead = false) { c.save(); c.translate(x, y); c.scale(s, s); if (dead) c.rotate(0.12); ell(0, -50, 56, 28, '#f0ece0'); ell(-10, -54, 16, 10, '#8a6a4a'); if (!dead) for (const dx of [-36, -20, 24, 40]) rr(dx - 4, -30, 8, 30, 3, '#f0ece0');
  ell(62, -66, 18, 14, '#f0ece0'); c.strokeStyle = '#c9a070'; c.lineWidth = 4; c.beginPath(); c.moveTo(56, -78); c.lineTo(50, -92); c.moveTo(68, -78); c.lineTo(74, -92); c.stroke(); ell(68, -68, 2, 2, '#2a1a10'); c.restore(); }
function arrow(x, y, f = 1, s = 1) { c.save(); c.translate(x, y); c.scale(f * s, s); glow(0, 0, 40, 'rgba(255,230,150,0.5)'); c.strokeStyle = '#c9a070'; c.lineWidth = 4; c.beginPath(); c.moveTo(-60, 0); c.lineTo(20, 0); c.stroke(); c.fillStyle = '#e9edf8'; c.beginPath(); c.moveTo(34, 0); c.lineTo(18, -8); c.lineTo(18, 8); c.fill(); c.restore(); }
function bow(x, y, s = 1, f = 1, pull = 0) { c.save(); c.translate(x, y); c.scale(s * f, s); c.strokeStyle = '#b07a3a'; c.lineWidth = 7; c.beginPath(); c.arc(0, 0, 60, -1.2, 1.2); c.stroke(); c.strokeStyle = '#ddd'; c.lineWidth = 2; c.beginPath(); c.moveTo(Math.cos(-1.2) * 60, Math.sin(-1.2) * 60); c.lineTo(-pull * 30, 0); c.lineTo(Math.cos(1.2) * 60, Math.sin(1.2) * 60); c.stroke(); c.restore(); }
function wheel(x, y, r, sink = 0) { c.save(); c.strokeStyle = '#8a5a2a'; c.lineWidth = 10; c.beginPath(); c.arc(x, y + sink, r, 0, 7); c.stroke(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; c.lineWidth = 5; c.beginPath(); c.moveTo(x, y + sink); c.lineTo(x + Math.cos(a) * r, y + sink + Math.sin(a) * r); c.stroke(); } c.restore();
  ell(x, y + r * 0.6, r * 1.6, 26, '#3a2414'); }
function shake(lt, at, amt = 12, d = 0.35) { if (lt > at && lt < at + d) c.translate((Math.random() - 0.5) * amt, (Math.random() - 0.5) * amt); }
function flash(lt, at, col = 'rgba(255,250,230,0.6)') { if (lt > at && lt < at + 0.25) { c.fillStyle = col; c.fillRect(0, 0, W, H + 400); } }
function ashram(t) { sky(t, 'ashram'); halo(360, 470, 80, t, '#ffd27a', 0.8); hills(900, '#183028', 40, 0, 1); tree(90, 1010, 1.3); ground(990, '#2a3a24', '#0e140c'); }
function war(t) { sky(t, 'war'); halo(360, 430, 80, t, '#ff9a5a', 0.7); ground(1000, '#3a1a10', '#0e0604'); }

const S = [
  { d: 5.5, draw(t, lt) { // hook
      war(t); figure({ ...KARNA, x: 360, y: 1110, s: 1.35, armFront: -1.6, aura: 0.3 }); kavach(360, 1110, 1.35, lt < 2.6 ? 1 : 0); bow(440, 900, 1.2, 1); if (lt > 2.6) { glow(360, 940, 200, 'rgba(255,40,30,0.35)'); } flash(lt, 2.6, 'rgba(255,80,40,0.35)'); shake(lt, 2.6);
    }, subs: [[0, 0, ['महाभारत का महान योद्धा {कर्ण},', 'अर्जुन से नहीं हारा था!']], [0, 0, ['उसे हराया, {दो श्रापों}', 'और {एक दान} ने!']]] },
  { d: 6.5, draw(t, lt) { // Parashuram's curse
      ashram(t); const k = clamp((lt - 3) / 0.5);
      figure({ ...PARASHU, x: 210, y: 1110, s: 1.15, seated: lt < 3, eyes: lt < 3 ? 'closed' : null, armFront: lt < 3 ? -0.4 : -1.6, aura: 0.5 * k }); axe(150, 1110, 1.1);
      figure({ ...KARNA, crown: false, hair: 'topknot', robe: '#f4f1e0', x: 470, y: 1110, s: 1.1, facing: -1, eyes: 'down', armFront: -0.85, armBack: -0.75 }); flash(lt, 3, 'rgba(255,120,60,0.4)');
    }, subs: [[0, 0, ['पहला श्राप, गुरु {परशुराम} का।', 'कर्ण ने झूठ बोलकर विद्या सीखी थी,']], [0, 0, ['श्राप मिला, {ज़रूरत के वक्त,', 'ब्रह्मास्त्र भूल जाओगे!}']]] },
  { d: 6.5, draw(t, lt) { // Brahmin's cow
      ashram(t); const hit = lt > 1.2; bow(260, 900, 1.1, 1, hit ? 0 : 1); figure({ ...KARNA, x: 200, y: 1110, s: 1.1, armFront: -1.6 });
      if (!hit) { cow(480, 1110, 1.1); arrow(lerp(300, 480, clamp(lt / 1.2)), 900 + clamp(lt / 1.2) * 120, 1); } else cow(480, 1110, 1.1, true);
      if (lt > 2.8) figure({ ...BRAHMIN, x: 620, y: 1110, s: 1.1, facing: -1, armFront: -2.3, mouth: 1 });
    }, subs: [[0, 0, ['दूसरा, एक {ब्राह्मण} का।', 'कर्ण के बाण से उसकी गाय मर गई,']], [0, 0, ['श्राप मिला, {युद्ध में तुम्हारे', 'रथ का पहिया धंस जाएगा!}']]] },
  { d: 5, draw(t, lt) { // kavach to Indra
      sky(t, 'ember'); halo(360, 430, 100, t, '#ffd27a', 1); ground(1000, '#2a1410', '#0a0604'); const k = clamp((lt - 1.4) / 1.2);
      figure({ ...KARNA, x: 220, y: 1110, s: 1.15, armFront: -1.4 }); kavach(lerp(220, 500, k), lerp(1110, 1040, k), 1.15, 1);
      figure({ ...INDRA, item: null, hair: 'topknot', crown: false, robe: '#f4f1e0', x: 520, y: 1110, s: 1.1, facing: -1, armFront: -1.4 });
    }, subs: [[0, 0, ['और ब्राह्मण बनकर आए {इंद्र} को,', 'दान दे दिए अपने {कवच-कुंडल!}']]] },
  { d: 7, draw(t, lt) { // final battle
      war(t); shake(lt, 0.3, 10, 2); wheel(250, 1040, 60, Math.min(40, lt * 20));
      figure({ ...KARNA, x: 300, y: 1110, s: 1.15, armFront: -2.4, eyes: lt > 3 ? 'closed' : null }); figure({ ...ARJUNA, x: 600, y: 1110, s: 1.1, facing: -1, armFront: -1.6 }); bow(530, 900, 1.1, -1, lt < 3.6 ? 1 : 0);
      const a = clamp((lt - 3.6) / 0.5); if (a > 0 && a < 1) arrow(lerp(510, 320, a), 900, -1, 1.3); flash(lt, 4.1);
    }, subs: [[0, 0, ['अंतिम युद्ध में, {रथ का पहिया} धंसा,', 'और {ब्रह्मास्त्र} याद नहीं आया...']], [0, 0, ['तभी अर्जुन का बाण,', '{कर्ण पर चल गया।}']]] },
  { d: 4, end: true, outro: 'ये कथा उस दोस्त को भेजिए जो कर्ण का फैन है, और फॉलो करें कथा संस्कार।', draw(t, lt) {
      sky(t, 'night'); halo(360, 520, 120, t);
      c.save(); c.globalAlpha = ease(lt / 0.5); c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = `700 40px ${FONT}`; c.fillStyle = '#fff'; c.fillText('कर्ण के फैन दोस्त को भेजिए 🏹', 360, 800);
      c.font = `700 58px ${FONT}`; c.fillStyle = '#f7b742'; c.fillText('Follow करें ♥', 360, 885);
      c.font = `700 26px ${FONT}`; c.fillStyle = '#ddd'; c.fillText(HANDLE.toUpperCase(), 360, 955); c.restore();
    }, subs: [] },
];
let _t = 0;
for (const sc of S) { sc.a = _t; sc.b = _t + sc.d; _t = sc.b; const n = sc.subs.length, slot = (sc.d - 0.4) / Math.max(n, 1);
  sc.subs.forEach((sb, i) => { sb[0] = 0.3 + i * slot; sb[1] = 0.3 + (i + 1) * slot - 0.1; }); }
window.SCENES = S; window.DURATION = _t;

window.COVER = { kicker: 'महाभारत का रहस्य', lines: ['कर्ण की हार का', 'असली {राज़}'], bg: [0, 2],
  draw() { war(3); figure({ ...KARNA, x: 360, y: 1110, s: 1.4, armFront: -1.6, aura: 0.3 }); kavach(360, 1110, 1.4, 1); bow(445, 895, 1.25, 1); } };

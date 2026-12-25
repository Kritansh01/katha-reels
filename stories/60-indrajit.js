// Story: Meghnad captures Indra -> "Indrajit"; Brahma's boon tied to his fire-rite; Nikumbhila yagya interrupted by Lakshman on Vibhishan's advice (Valmiki Ramayana, Uttara Kanda 30; Yuddha Kanda 84-90)
THEMES.ember = ['#1a0b0f', '#4a1a1c', '#6b2a22'];
THEMES.swarga = ['#1a1236', '#3a2a66', '#6a4a8a'];
THEMES.lanka = ['#12060a', '#3a0e1a', '#7a2a1a'];
THEMES.cave = ['#080608', '#1a1018', '#2a1a20'];
const MEGHNAD = { skin: '#8a6050', robe: '#6a0a1a', robe2: '#2a0a0a', crown: true, eyeCol: '#ff3a2a' };
const BRAHMA = { skin: '#e8b070', robe: '#c0283a', robe2: '#e0a030', crown: true, beard: true };
const RAM = { skin: '#4a7ac8', robe: '#f2b53a', robe2: '#e0a030', crown: true };
const LAKSHMAN = { skin: '#f0c08e', robe: '#e8a020', robe2: '#c0602a', crown: true };
const VIBHISHAN = { skin: '#7a6a5a', robe: '#2a4a8a', robe2: '#1a2a5a', crown: true };
window.TOPLINE = 'रावण का बेटा, {इंद्रजीत} 😱';

function heads(x, y, s) { const hy = y - 168 * s; for (const [dx, dy] of [[-44, 8], [44, 8], [0, -48]]) { ell(x + dx * s, hy + dy * s, 18 * s, 20 * s, BRAHMA.skin); ell(x + dx * s + 6 * s, hy + dy * s - 2 * s, 2.5 * s, 3 * s, '#2a1a10'); } }
function bow(x, y, s = 1, f = 1, pull = 0) { c.save(); c.translate(x, y); c.scale(s * f, s); c.strokeStyle = '#b07a3a'; c.lineWidth = 7; c.beginPath(); c.arc(0, 0, 60, -1.2, 1.2); c.stroke(); c.strokeStyle = '#ddd'; c.lineWidth = 2; c.beginPath(); c.moveTo(Math.cos(-1.2) * 60, Math.sin(-1.2) * 60); c.lineTo(-pull * 30, 0); c.lineTo(Math.cos(1.2) * 60, Math.sin(1.2) * 60); c.stroke(); c.restore(); }
function ropes(x, y, s, col = '#c9a070', t = 0, snake = false) { c.save(); c.strokeStyle = col; c.lineWidth = 6 * s; for (let i = 0; i < 4; i++) { const yy = y - (60 + i * 26) * s; c.beginPath(); c.ellipse(x, yy + (snake ? Math.sin(t * 4 + i) * 3 : 0), 34 * s, 9 * s, 0, 0, 7); c.stroke(); }
  if (snake) { ell(x + 34 * s, y - 140 * s, 8 * s, 6 * s, col); ell(x + 37 * s, y - 142 * s, 1.5 * s, 1.5 * s, '#ff3a2a'); } c.restore(); }
function havan(x, y, t, k = 1) { rr(x - 60, y - 30, 120, 30, 6, '#5a3a2a'); glow(x, y - 60, 160 * k, 'rgba(255,90,30,0.6)'); for (let i = 0; i < 3; i++) { const f = k * (1 + 0.2 * Math.sin(t * 13 + i * 2)); c.fillStyle = i % 2 ? '#ffcf5a' : '#ff5a2a'; c.beginPath(); c.moveTo(x - 36 + i * 36, y - 30); c.quadraticCurveTo(x - 50 + i * 36, y - 80 * f, x - 36 + i * 36, y - 120 * f); c.quadraticCurveTo(x - 22 + i * 36, y - 80 * f, x - 36 + i * 36, y - 30); c.fill(); } }
function arrow(x, y, f = 1, s = 1, col = '#c9a070') { c.save(); c.translate(x, y); c.scale(f * s, s); glow(0, 0, 40, 'rgba(255,230,150,0.5)'); c.strokeStyle = col; c.lineWidth = 4; c.beginPath(); c.moveTo(-60, 0); c.lineTo(20, 0); c.stroke(); c.fillStyle = '#e9edf8'; c.beginPath(); c.moveTo(34, 0); c.lineTo(18, -8); c.lineTo(18, 8); c.fill(); c.restore(); }
function shake(lt, at, amt = 12, d = 0.35) { if (lt > at && lt < at + d) c.translate((Math.random() - 0.5) * amt, (Math.random() - 0.5) * amt); }
function flash(lt, at, col = 'rgba(255,250,230,0.6)') { if (lt > at && lt < at + 0.25) { c.fillStyle = col; c.fillRect(0, 0, W, H + 400); } }
function swarga(t) { sky(t, 'swarga'); halo(360, 470, 100, t, '#ffe08a', 1); for (const [x, y, s] of [[-40, 1060, 2.2], [460, 1080, 2.4]]) cloud(x, y, s, '#d8d0f0'); }

const S = [
  { d: 5.5, draw(t, lt) { // hook: Indra captive
      swarga(t); shake(lt, 0.3, 14); figure({ ...MEGHNAD, x: 230, y: 1110, s: 1.3, armFront: -2.2, aura: 0 }); glow(230, 900, 200, 'rgba(255,40,30,0.35)'); bow(300, 900, 1.2, 1);
      figure({ ...INDRA, item: null, x: 500, y: 1110, s: 1.15, facing: -1, armFront: 0.1, armBack: 0.1, eyes: 'down' }); ropes(500, 1110, 1.15, '#c9a070'); flash(lt, 0.3, 'rgba(255,60,40,0.35)');
    }, subs: [[0, 0, ['रावण का बेटा मेघनाद, जिसने', '{इंद्र को बंदी} बना लिया!']], [0, 0, ['इसलिए उसका नाम पड़ा,', '{इंद्रजीत}।']]] },
  { d: 5.5, draw(t, lt) { // Brahma's boon
      swarga(t); figure({ ...BRAHMA, x: 480, y: 1110, s: 1.2, facing: -1, armFront: -1.4, aura: 0.4 }); heads(480, 1110, 1.2); figure({ ...MEGHNAD, x: 220, y: 1110, s: 1.2, armFront: -0.85, armBack: -0.75 });
    }, subs: [[0, 0, ['इंद्र को छुड़ाने के बदले,', 'ब्रह्मा जी ने उसे {वरदान} दिया।']]] },
  { d: 5.5, draw(t, lt) { // yagya = invincible
      sky(t, 'cave'); ground(1000, '#1a1014', '#050304'); havan(420, 1100, t, 1.1); figure({ ...MEGHNAD, x: 240, y: 1110, s: 1.2, seated: true, eyes: 'closed', armFront: -1.2 });
      c.save(); c.globalAlpha = clamp((lt - 2) / 0.5); c.font = `700 70px ${FONT}`; c.textAlign = 'center'; c.fillStyle = '#f7b742'; c.fillText('अजेय', 420, 800); c.restore();
    }, subs: [[0, 0, ['अगर वो {निकुंभिला यज्ञ} पूरा कर ले,', 'तो उसे {कोई हरा नहीं सकता!}']]] },
  { d: 5, draw(t, lt) { // nagpash
      sky(t, 'lanka'); halo(360, 430, 80, t, '#ff7a4a', 0.7); ground(1000, '#2a0e0e', '#0a0404'); shake(lt, 0.5);
      figure({ ...RAM, x: 260, y: 1110, s: 1.1, eyes: 'closed', armFront: 0.1, armBack: 0.1 }); ropes(260, 1110, 1.1, '#3a9a4a', t, true);
      figure({ ...LAKSHMAN, x: 470, y: 1110, s: 1.05, facing: -1, eyes: 'closed', armFront: 0.1, armBack: 0.1 }); ropes(470, 1110, 1.05, '#3a9a4a', t + 1, true);
    }, subs: [[0, 0, ['युद्ध में उसने राम-लक्ष्मण को', '{नागपाश} में बांध दिया।']]] },
  { d: 6, draw(t, lt) { // Vibhishan's secret
      sky(t, 'lanka'); halo(360, 430, 80, t, '#ff9a5a', 0.6); ground(1000, '#2a0e0e', '#0a0404');
      figure({ ...VIBHISHAN, x: 220, y: 1110, s: 1.15, armFront: -1.6 }); figure({ ...RAM, x: 420, y: 1110, s: 1.1, facing: -1 }); figure({ ...LAKSHMAN, x: 580, y: 1110, s: 1.05, facing: -1, item: 'spear' });
    }, subs: [[0, 0, ['तब विभीषण ने बताया,', 'उसका {राज़}।']], [0, 0, ['"उसका यज्ञ,', '{पूरा मत होने देना!}"']]] },
  { d: 6.5, draw(t, lt) { // Lakshman breaks yagya, kills him
      sky(t, 'cave'); ground(1000, '#1a1014', '#050304'); const hit = lt > 3.2;
      havan(360, 1100, t, hit ? 0.3 : 1); if (!hit) figure({ ...MEGHNAD, x: 230, y: 1110, s: 1.2, seated: true, armFront: -1.2 }); else { c.save(); c.translate(260, 1090); c.rotate(-Math.PI / 2 * clamp((lt - 3.2) / 0.4)); figure({ ...MEGHNAD, x: 0, y: 0, s: 1.1, eyes: 'closed' }); c.restore(); }
      figure({ ...LAKSHMAN, x: 560, y: 1110, s: 1.15, facing: -1, armFront: -1.6, aura: 0.4 }); bow(500, 900, 1.1, -1, lt < 3 ? 1 : 0);
      const a = clamp((lt - 2.8) / 0.4); if (a > 0 && a < 1) arrow(lerp(480, 250, a), lerp(900, 920, a), -1, 1.3); shake(lt, 3.2, 16); flash(lt, 3.2);
    }, subs: [[0, 0, ['लक्ष्मण ने गुफा में जाकर,', 'वो यज्ञ {तोड़ दिया},']], [0, 0, ['और इंद्रजीत का', '{वध} कर दिया!']]] },
  { d: 4, end: true, outro: 'ये कथा उस दोस्त को भेजिए जो राम भक्त है, और फॉलो करें कथा संस्कार।', draw(t, lt) {
      sky(t, 'night'); halo(360, 520, 120, t);
      c.save(); c.globalAlpha = ease(lt / 0.5); c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = `700 40px ${FONT}`; c.fillStyle = '#fff'; c.fillText('राम भक्त दोस्त को भेजिए 🏹', 360, 800);
      c.font = `700 58px ${FONT}`; c.fillStyle = '#f7b742'; c.fillText('Follow करें ♥', 360, 885);
      c.font = `700 26px ${FONT}`; c.fillStyle = '#ddd'; c.fillText(HANDLE.toUpperCase(), 360, 955); c.restore();
    }, subs: [] },
];
let _t = 0;
for (const sc of S) { sc.a = _t; sc.b = _t + sc.d; _t = sc.b; const n = sc.subs.length, slot = (sc.d - 0.4) / Math.max(n, 1);
  sc.subs.forEach((sb, i) => { sb[0] = 0.3 + i * slot; sb[1] = 0.3 + (i + 1) * slot - 0.1; }); }
window.SCENES = S; window.DURATION = _t;

window.COVER = { kicker: 'रामायण की कथा', lines: ['रावण का बेटा', 'जिसने {इंद्र} को हराया'], bg: [0, 2],
  draw() { swarga(3); figure({ ...MEGHNAD, x: 230, y: 1110, s: 1.3, armFront: -2.2 }); glow(230, 900, 200, 'rgba(255,40,30,0.35)'); bow(300, 900, 1.2, 1); figure({ ...INDRA, item: null, x: 500, y: 1110, s: 1.15, facing: -1, armFront: 0.1, armBack: 0.1, eyes: 'down' }); ropes(500, 1110, 1.15); } };

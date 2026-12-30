// Story: Hiranyakashipu's boon and how Narasimha bypassed every condition (Bhagavata Purana 7.3, 7.8)
THEMES.ember = ['#1a0b0f', '#4a1a1c', '#6b2a22'];
THEMES.dusk = ['#140a14', '#4a1a2a', '#c0502a'];
THEMES.cosmic = ['#0a0a1e', '#24184a', '#4a2a6a'];
const HIRANYA = { skin: '#7a4a3a', robe: '#5a0a0a', robe2: '#2a0a0a', crown: true, eyeCol: '#ff3a2a', item: 'gada' };
const PRAHLAD = { skin: '#f0c08e', robe: '#f2c030', robe2: '#e0a020', hair: 'topknot' };
const NARSIMHA = { skin: '#e8a040', robe: '#f2c030', robe2: '#c0602a', crown: true };
const BRAHMA = { skin: '#e8b070', robe: '#c0283a', robe2: '#e0a030', crown: true, beard: true };
window.TOPLINE = 'मौत से बचने का {वरदान} 😱';

function lionHead(x, y, s, f = 1, roar = 0) { const hx = x + 4 * s * f, hy = y - 168 * s; c.save(); for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; ell(hx + Math.cos(a) * 30 * s, hy + Math.sin(a) * 32 * s, 18 * s, 18 * s, '#c0641a'); }
  ell(hx, hy, 28 * s, 30 * s, '#e8a040'); ell(hx + 10 * s * f, hy + 10 * s, 14 * s, 11 * s, '#f6d090'); ell(hx + 16 * s * f, hy + 4 * s, 5 * s, 4 * s, '#4a2a1a'); ell(hx + 4 * s * f, hy - 8 * s, 4 * s, 4 * s, '#2a1a10'); ell(hx + 16 * s * f, hy - 8 * s, 4 * s, 4 * s, '#2a1a10');
  if (roar) ell(hx + 10 * s * f, hy + 18 * s, 10 * s, 8 * s * roar, '#6a1010'); crown(0, 0, 0); c.restore(); c.save(); c.translate(hx, hy - 30 * s); c.scale(s, s); crown(0, 18, 22); c.restore(); }
function narsimha(x, y, s, o = {}) { glow(x, y - 130 * s, 220 * s, 'rgba(255,170,60,0.45)'); figure({ ...NARSIMHA, x, y, s, ...o }); lionHead(x, y, s, o.facing || 1, o.roar || 0); }
function pillar(x, crack = 0) { rr(x - 50, 420, 100, 690, 8, '#6a4a5a'); rr(x - 64, 400, 128, 34, 6, GOLD2); rr(x - 64, 1086, 128, 30, 6, GOLD2);
  if (crack > 0) { c.save(); c.strokeStyle = '#ffd27a'; c.lineWidth = 6; c.shadowColor = '#ffb040'; c.shadowBlur = 25; c.beginPath(); c.moveTo(x, 440); for (let i = 1; i <= 8; i++) c.lineTo(x + (i % 2 ? 22 : -22) * crack, 440 + i * 80 * crack); c.stroke(); c.restore(); glow(x, 760, 300 * crack, 'rgba(255,190,80,0.6)'); } }
function door(x) { c.fillStyle = '#3a2430'; rr(x - 170, 560, 30, 560, 4, '#3a2430'); rr(x + 140, 560, 30, 560, 4, '#3a2430'); rr(x - 190, 530, 380, 50, 8, GOLD2); rr(x - 200, 1090, 400, 26, 6, '#8a6a4a'); }
function shake(lt, at, amt = 14, d = 0.4) { if (lt > at && lt < at + d) c.translate((Math.random() - 0.5) * amt, (Math.random() - 0.5) * amt); }
function flash(lt, at, col = 'rgba(255,250,230,0.6)') { if (lt > at && lt < at + 0.25) { c.fillStyle = col; c.fillRect(0, 0, W, H + 400); } }
function hall(t, th = 'ember') { sky(t, th); ground(1000, '#2a1418', '#0a0406'); }
function cross(x, y, k) { if (k <= 0) return; c.save(); c.globalAlpha = k; c.strokeStyle = '#ff4a3a'; c.lineWidth = 10; c.beginPath(); c.moveTo(x - 30, y - 30); c.lineTo(x + 30, y + 30); c.moveTo(x + 30, y - 30); c.lineTo(x - 30, y + 30); c.stroke(); c.restore(); }
function tag(txt, x, y, k) { if (k <= 0) return; c.save(); c.globalAlpha = k; c.font = `700 38px ${FONT}`; c.textAlign = 'center'; const w = c.measureText(txt).width + 30; rr(x - w / 2, y - 30, w, 52, 14, 'rgba(10,6,14,0.75)'); c.fillStyle = '#ffd27a'; c.fillText(txt, x, y + 8); c.restore(); }

const S = [
  { d: 5, draw(t, lt) { // hook
      hall(t, 'dusk'); halo(360, 470, 90, t, '#ff8a4a', 0.9); shake(lt, 2.4, 16); narsimha(360, 1110, 1.35, { armFront: -2.4, armBack: -2.2, roar: lt > 2.4 ? 1 : 0, aura: 0.3 }); flash(lt, 2.4, 'rgba(255,170,60,0.45)');
    }, subs: [[0, 0, ['एक राक्षस ने ऐसा वरदान मांगा,', 'कि {मौत भी हार जाए!}']], [0, 0, ['पर भगवान ने,', '{हर शर्त तोड़} दी!']]] },
  { d: 7, draw(t, lt) { // the boon list
      sky(t, 'cosmic'); halo(360, 470, 100, t, '#ffe08a', 1); ground(1000, '#1a1430', '#08060e');
      figure({ ...BRAHMA, x: 520, y: 1110, s: 1.1, facing: -1, armFront: -1.4, aura: 0.4 }); figure({ ...HIRANYA, x: 220, y: 1110, s: 1.2, armFront: -1.6 });
      const L = ['न दिन, न रात', 'न अंदर, न बाहर', 'न इंसान, न जानवर', 'न धरती, न आकाश']; L.forEach((l, i) => tag(l, 360, 560 + i * 70, clamp((lt - 0.6 - i * 1.2) / 0.3)));
    }, subs: [[0, 0, ['हिरण्यकशिपु ने ब्रह्मा से मांगा,', '{न दिन में मरूं, न रात में},']], [0, 0, ['{न अंदर, न बाहर},', '{न इंसान से, न जानवर से!}']]] },
  { d: 4.5, draw(t, lt) { // Prahlad
      hall(t); figure({ ...HIRANYA, x: 240, y: 1110, s: 1.25, armFront: -1.8, mouth: 1 }); figure({ ...PRAHLAD, x: 500, y: 1110, s: 0.8, facing: -1, armFront: -0.85, armBack: -0.75, eyes: 'closed', aura: 0.5 });
    }, subs: [[0, 0, ['पर उसका अपना बेटा {प्रह्लाद},', '{विष्णु का भक्त} निकला।']]] },
  { d: 6, draw(t, lt) { // strikes pillar, Narsimha emerges
      hall(t); const k = clamp((lt - 2.6) / 0.6); pillar(450, k);
      if (k < 1) figure({ ...HIRANYA, x: 220, y: 1110, s: 1.2, armFront: lt > 1.8 ? -1.4 : -2.8, mouth: 1 }); shake(lt, 2.4, 20, 0.6); flash(lt, 2.6, 'rgba(255,190,80,0.6)');
      if (k >= 1) { narsimha(450, 1110, 1.25, { facing: -1, armFront: -2.2, armBack: -2.0, roar: 1 }); figure({ ...HIRANYA, x: 200, y: 1110, s: 1.15, armFront: -2.4, armBack: -2.2, mouth: 1 }); }
    }, subs: [[0, 0, ['उसने खंभे पर गदा मारी,', '{"कहां है तेरा विष्णु?"}']], [0, 0, ['खंभा फटा, और प्रकट हुए {नरसिंह},', '{न इंसान, न जानवर!}']]] },
  { d: 7, draw(t, lt) { // each condition broken
      hall(t, 'dusk'); halo(360, 520, 70, t, '#ff7a3a', 0.6); door(360); narsimha(360, 1110, 1.2, { seated: true, armFront: -1.6, armBack: -1.2, aura: 0.4 });
      c.save(); c.translate(400, 1000); c.rotate(-1.3); figure({ ...HIRANYA, item: null, x: 0, y: 0, s: 0.8, eyes: 'closed' }); c.restore();
      const L = [['संध्या', 'न दिन, न रात'], ['दहलीज़', 'न अंदर, न बाहर'], ['गोद', 'न धरती, न आकाश'], ['नाखून', 'न कोई अस्त्र']]; L.forEach(([a, b], i) => tag(`${a} = ${b}`, 360, 470 + i * 64, clamp((lt - 0.5 - i * 1.2) / 0.3)));
    }, subs: [[0, 0, ['{संध्या} के समय, {दहलीज़} पर,', 'अपनी {गोद} में रखकर,']], [0, 0, ['{नाखूनों} से,', 'उसका अंत कर दिया!']]] },
  { d: 4, end: true, outro: 'ये कथा उस दोस्त को भेजिए जो विष्णु भक्त है, और फॉलो करें कथा संस्कार।', draw(t, lt) {
      sky(t, 'night'); halo(360, 520, 120, t);
      c.save(); c.globalAlpha = ease(lt / 0.5); c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = `700 40px ${FONT}`; c.fillStyle = '#fff'; c.fillText('विष्णु भक्त दोस्त को भेजिए 🦁', 360, 800);
      c.font = `700 58px ${FONT}`; c.fillStyle = '#f7b742'; c.fillText('Follow करें ♥', 360, 885);
      c.font = `700 26px ${FONT}`; c.fillStyle = '#ddd'; c.fillText(HANDLE.toUpperCase(), 360, 955); c.restore();
    }, subs: [] },
];
let _t = 0;
for (const sc of S) { sc.a = _t; sc.b = _t + sc.d; _t = sc.b; const n = sc.subs.length, slot = (sc.d - 0.4) / Math.max(n, 1);
  sc.subs.forEach((sb, i) => { sb[0] = 0.3 + i * slot; sb[1] = 0.3 + (i + 1) * slot - 0.1; }); }
window.SCENES = S; window.DURATION = _t;

window.COVER = { kicker: 'भागवत पुराण की कथा', lines: ['मौत से बचने का', '{वरदान} भी हारा!'], bg: [0, 2],
  draw() { hall(3, 'dusk'); narsimha(360, 1110, 1.4, { armFront: -2.4, armBack: -2.2, roar: 1, aura: 0.3 }); } };

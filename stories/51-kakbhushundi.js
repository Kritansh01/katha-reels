// Story: Kakbhushundi, the crow who told Garuda the Ram katha (Ramcharitmanas, Uttar Kand)
THEMES.cosmic = ['#0a0618', '#1c1040', '#3a1a4a'];
THEMES.battle = ['#1a0808', '#3a1010', '#6a2a1a'];
THEMES.blue = ['#0a1430', '#1a2a5a', '#3a4a8a'];
THEMES.forest = ['#0a1420', '#16303c', '#22424a'];
const RAM = { skin: '#4a7ac8', robe: '#f2b53a', robe2: '#e0a030', crown: true };
const GARUDA = { skin: '#e8a060', robe: '#c0283a', robe2: '#f2b53a', crown: true };
const LOMASH = { skin: '#e8b88a', robe: '#f4f1e0', robe2: '#e8a020', hair: 'bun', beard: true };
const BRAHMIN = { skin: '#e8b88a', robe: '#f4f1e0', robe2: '#c08040', hair: 'topknot' };
const BAL_RAM = { skin: '#4a7ac8', robe: '#f2b53a', robe2: '#e0a030', crown: true };
const NAMASTE = { armFront: -0.85, armBack: -0.75 };

function crow(x, y, s = 1, t = 0, f = 1, fly = false) { c.save(); c.translate(x, y); c.scale(s * f, s); const flap = fly ? Math.sin(t * 14) : 0.15; glow(10, -10, 110, 'rgba(200,210,255,0.35)');
  c.fillStyle = '#2a2e3c'; c.beginPath(); c.moveTo(-40, 0); c.lineTo(-70, 14); c.lineTo(-64, -4); c.fill();
  ell(0, 0, 44, 26, '#3a3e50'); c.save(); c.rotate(-0.4 - flap * 0.8); ell(-6, -18, 40, 14, '#262a38'); c.restore();
  ell(38, -20, 20, 18, '#3a3e50'); c.fillStyle = '#5a5a5a'; c.beginPath(); c.moveTo(54, -24); c.lineTo(78, -16); c.lineTo(54, -12); c.fill();
  ell(44, -24, 4, 4, '#fff'); ell(45, -24, 2, 2, '#000');
  if (!fly) { c.strokeStyle = '#3a3a3a'; c.lineWidth = 3; c.beginPath(); c.moveTo(-6, 22); c.lineTo(-10, 44); c.moveTo(8, 22); c.lineTo(6, 44); c.stroke(); }
  c.restore(); }
function wings(x, y, s, t, k = 1) { c.save(); c.globalAlpha = k; c.translate(x, y); c.scale(s, s); const fl = Math.sin(t * 4) * 0.08;
  for (const d of [-1, 1]) { c.save(); c.scale(d, 1); c.rotate(-fl); c.fillStyle = '#d0802a'; c.beginPath(); c.moveTo(10, -120); c.quadraticCurveTo(140, -220, 190, -80); c.quadraticCurveTo(120, -110, 20, -70); c.fill();
    c.fillStyle = '#f2b53a'; c.beginPath(); c.moveTo(14, -110); c.quadraticCurveTo(110, -180, 150, -100); c.quadraticCurveTo(90, -110, 20, -80); c.fill(); c.restore(); } c.restore(); }
function garuda(o) { wings(o.x, o.y, o.s, o.t || 0); figure({ ...GARUDA, ...o }); }
function nilParvat(t) { sky(t, 'blue'); halo(560, 400, 70, t, '#ffe3a0', 0.8); kailash(360, 1000, 460, 560); c.fillStyle = 'rgba(60,90,200,0.35)'; c.fillRect(0, 0, W, H + 400); tree(360, 470, 1.1); ground(1000, '#1a2240', '#080a18'); }
function snakes(x, y, t, k = 1) { c.save(); c.globalAlpha = k; c.strokeStyle = '#2a6a3a'; c.lineWidth = 9; for (let i = 0; i < 4; i++) { c.beginPath(); const yy = y - 40 - i * 34;
  for (let a = 0; a <= 30; a++) { const xx = x - 40 + a * 80 / 30; c.lineTo(xx, yy + Math.sin(a * 0.9 + t * 3 + i) * 6); } c.stroke(); } c.restore(); }
function galaxies(t, k) { if (k <= 0) return; const r = rng(4); c.save(); c.globalAlpha = k; for (let i = 0; i < 16; i++) { const x = r() * 720, y = 200 + r() * 800, s = 20 + r() * 50;
  c.save(); c.translate(x, y); c.rotate(t * 0.4 + i); glow(0, 0, s * 1.6, `rgba(${150 + r() * 100 | 0},${120 + r() * 100 | 0},255,0.5)`); ell(0, 0, s, s * 0.35, 'rgba(255,240,220,0.6)'); ell(0, 0, s * 0.25, s * 0.25, '#fff8e0'); c.restore(); } c.restore(); }
function lightning(x1, y1, x2, y2, k, seed = 1) { if (k <= 0) return; const r = rng(seed + Math.floor(k * 6));
  c.save(); c.globalAlpha = Math.min(1, k); glow(x2, y2, 140, 'rgba(255,120,80,0.55)');
  c.strokeStyle = '#fff0e0'; c.lineWidth = 6; c.shadowColor = '#ff7040'; c.shadowBlur = 20; c.beginPath(); c.moveTo(x1, y1);
  for (let i = 1; i < 8; i++) { const tt = i / 8; c.lineTo(lerp(x1, x2, tt) + (r() - 0.5) * 40, lerp(y1, y2, tt) + (r() - 0.5) * 40); }
  c.lineTo(x2, y2); c.stroke(); c.restore(); }
function flash(lt, at, col = 'rgba(255,250,230,0.55)') { if (lt > at && lt < at + 0.3) { c.fillStyle = col; c.fillRect(0, 0, W, H + 400); } }
function bigText(txt, k, y = 520, size = 100) { if (k <= 0) return; c.save(); c.globalAlpha = ease(Math.min(1, k)); c.textAlign = 'center'; c.textBaseline = 'middle';
  glow(360, y, 240, 'rgba(255,200,90,0.4)'); c.font = `700 ${size}px ${FONT}`; c.lineWidth = 14; c.strokeStyle = 'rgba(20,8,4,0.9)'; c.strokeText(txt, 360, y); c.fillStyle = '#f7b742'; c.fillText(txt, 360, y); c.restore(); }
function ashram(t) { sky(t, 'forest'); halo(560, 430, 80, t, '#ffd27a', 0.9); hills(960, '#152a30', 120, 0, 5); ground(1000, '#1a2a22', '#0a120e'); tree(70, 1010, 1.2); tree(660, 1010, 1); }

const S = [
  { d: 7, draw(t, lt) { // hook
      nilParvat(t); crow(360, 1040, 1.6, t); glow(380, 1000, 160, 'rgba(255,220,140,0.3)');
      if (lt > 3.4) { c.save(); c.globalAlpha = ease((lt - 3.4) / 0.6); garuda({ x: 560, y: 1110, s: 0.9, facing: -1, ...NAMASTE, t }); c.restore(); }
    }, subs: [[0, 0, ['एक {कौआ}, जिसने कई युगों में', '{बार-बार रामायण} होते देखी!']], [0, 0, ['और जिससे स्वयं {गरुड़ जी} ने', 'राम कथा सुनी।'], null, 0.6]] },
  { d: 7, draw(t, lt) { // nagpash
      sky(t, 'battle'); halo(360, 420, 80, t, '#ff7a4a', 0.7); ground(1000, '#3a1010', '#100404');
      figure({ ...RAM, x: 260, y: 1110, s: 1.2, armFront: 0.1, armBack: -0.1 }); snakes(260, 1000, t, 1 - clamp((lt - 3.5) / 0.6));
      if (lt > 2.5) { c.save(); c.globalAlpha = ease((lt - 2.5) / 0.6); garuda({ x: 520, y: 1110, s: 1.0, facing: -1, armFront: lt > 4 ? -0.4 : -1.3, t }); c.restore(); }
      if (lt > 4.4) { c.save(); c.font = `700 80px ${FONT}`; c.fillStyle = '#f7b742'; c.textAlign = 'center'; c.fillText('?', 560, 800); c.restore(); }
    }, subs: [[0, 0, ['युद्ध में, नागपाश में बंधे', '{श्री राम} को गरुड़ ने छुड़ाया।']], [0, 0, ['पर मन में {संदेह} जागा,', '"क्या ये सच में भगवान हैं?"'], null, 0.4]] },
  { d: 6, draw(t, lt) { // sent to the crow
      nilParvat(t); const k = clamp(lt / 3);
      garuda({ x: lerp(760, 540, k), y: lerp(900, 1110, k), s: 0.95, facing: -1, armFront: -0.6, t }); crow(250, 1040, 1.4, t);
    }, subs: [[0, 0, ['शिव जी ने उन्हें भेजा,', '{नील पर्वत} पर रहने वाले']], [0, 0, ['एक बूढ़े {कौए} के पास।']]] },
  { d: 6, draw(t, lt) { // who he is
      nilParvat(t); crow(360, 1040, 1.7, t); bigText('काकभुशुंडि', clamp((lt - 0.8) / 0.5), 640, 96);
    }, subs: [[0, 0, ['वो थे {काकभुशुंडि},', 'जो युगों से राम कथा सुना रहे थे।']]] },
  { d: 6.5, draw(t, lt) { // past birth, argument with Lomash
      ashram(t); figure({ ...LOMASH, x: 500, y: 1100, s: 1.15, seated: true, facing: -1, armFront: lt > 3 ? -1.6 : -0.8, aura: 0.2 });
      figure({ ...BRAHMIN, x: 220, y: 1110, s: 1.05, armFront: -1.5 + 0.4 * Math.sin(lt * 5) });
    }, subs: [[0, 0, ['पिछले जन्म में वो एक {ब्राह्मण} थे,']], [0, 0, ['और {लोमश ऋषि} से', 'हठ करके बहस कर बैठे।']]] },
  { d: 6.5, draw(t, lt) { // curse, becomes crow
      ashram(t); const hit = 3.6, tr = clamp((lt - hit) / 0.4);
      figure({ ...LOMASH, x: 500, y: 1110, s: 1.15, facing: -1, armFront: -1.8, aura: lt > hit ? 0.35 : 0.1 });
      if (tr < 1) { c.save(); c.globalAlpha = 1 - tr; figure({ ...BRAHMIN, x: 220, y: 1110, s: 1.05, armFront: -0.3, eyes: 'down' }); c.restore(); }
      if (tr > 0) { c.save(); c.globalAlpha = tr; crow(220, 1060, 1.3, t); c.restore(); }
      lightning(460, 880, 240, 980, lt > hit - 0.3 ? 1 - (lt - hit + 0.3) / 2 : 0, 4); flash(lt, hit);
    }, subs: [[0, 0, ['क्रोधित ऋषि ने श्राप दिया,', '"जा, तू {कौआ} बन जा!"'], null, 0.6]] },
  { d: 7, draw(t, lt) { // accepted with a smile, blessings
      ashram(t); figure({ ...LOMASH, x: 480, y: 1100, s: 1.15, seated: true, facing: -1, armFront: -1.4, aura: 0.4 });
      crow(240, 1060, 1.3, t); glow(250, 1020, 140, `rgba(255,220,140,${0.4 * clamp((lt - 3) / 0.6)})`);
      if (lt > 3.4) { c.save(); c.globalAlpha = ease((lt - 3.4) / 0.5); c.textAlign = 'center'; c.font = `700 52px ${FONT}`; c.fillStyle = '#f7b742'; c.fillText('राम', 360, 760); c.restore(); }
    }, subs: [[0, 0, ['पर उसने श्राप भी', '{मुस्कुराकर} स्वीकार कर लिया।']], [0, 0, ['प्रसन्न ऋषि ने उसे दिया {राम मंत्र},', 'और इच्छा मृत्यु का वरदान।']]] },
  { d: 6.5, draw(t, lt) { // playing with baby Ram, enters mouth
      sky(t, 'night'); halo(360, 440, 80, t, '#ffd27a', 0.9); ground(1010, '#2a1c30', '#0e0a12');
      figure({ ...BAL_RAM, x: 360, y: 1110, s: 1.0, armFront: lt < 3 ? -1.8 + 0.4 * Math.sin(lt * 4) : -0.5, aura: 0.4 });
      const k = clamp((lt - 3) / 1.5); if (k < 1) crow(lerp(560, 375, ease(k)), lerp(900, 870, k) - (1 - k) * 40 * Math.abs(Math.sin(lt * 3)), lerp(1.0, 0.2, ease(k)), t, -1, true);
    }, subs: [[0, 0, ['एक दिन बाल रूप {श्री राम} के', 'साथ खेलते हुए...']], [0, 0, ['वो उनके {मुख में}', 'चला गया!']]] },
  { d: 6, draw(t, lt) { // countless universes
      sky(t, 'cosmic'); galaxies(t, clamp(lt / 1)); crow(360, 820 + Math.sin(t * 2) * 20, 0.8, t, 1, true);
      bigText('अनगिनत ब्रह्मांड', clamp((lt - 2.2) / 0.5), 480, 76);
    }, subs: [[0, 0, ['और वहाँ उसने देखे,', '{अनगिनत ब्रह्मांड!}'], null, 0.6]] },
  { d: 6.5, draw(t, lt) { // Garuda's doubt removed
      nilParvat(t); crow(240, 1040, 1.4, t); garuda({ x: 520, y: 1110, s: 1.0, facing: -1, ...NAMASTE, aura: 0.2 + 0.4 * clamp((lt - 3) / 1), t });
    }, subs: [[0, 0, ['ये कथा सुनकर गरुड़ जी का', '{संदेह} हमेशा के लिए मिट गया।']], [0, 0, ['भक्ति के आगे', '{ज्ञान का अहंकार} भी झुक गया।']]] },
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

window.COVER = { kicker: 'रामचरितमानस की कथा', lines: ['इस कौए ने सुनाई', 'गरुड़ को {राम कथा!}'], bg: [0, 2],
  draw() { nilParvat(3); crow(250, 1040, 1.5, 3); garuda({ x: 530, y: 1110, s: 1.0, facing: -1, ...NAMASTE, aura: 0.3, t: 3 }); } };

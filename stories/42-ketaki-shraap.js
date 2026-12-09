// Story: the Ketaki flower's curse, Brahma, Vishnu and the endless pillar of fire (Shiva Purana, Vidyeshvara Samhita)
THEMES.cosmic = ['#0a0618', '#1c1040', '#3a1a4a'];
const BRAHMA = { skin: '#e8b888', robe: '#c0392b', robe2: '#e8a020', crown: true, beard: true };
const VISHNU = { skin: '#4a7ac8', robe: '#e8b020', robe2: '#f4d060', crown: true, item: 'gada' };
const NAMASTE = { armFront: -0.85, armBack: -0.75 };

function pillar(t, k = 1, x = 360) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k);
  const w = 70 + 8 * Math.sin(t * 9); glow(x, 640, 360, 'rgba(255,130,40,0.45)');
  const g = c.createLinearGradient(x - w, 0, x + w, 0); g.addColorStop(0, 'rgba(255,90,20,0)'); g.addColorStop(0.25, '#ff7a2a'); g.addColorStop(0.5, '#fff2b0'); g.addColorStop(0.75, '#ff7a2a'); g.addColorStop(1, 'rgba(255,90,20,0)');
  const top = lerp(1100, -200, ease(k)); c.fillStyle = g; c.fillRect(x - w, top, w * 2, 1600);
  const r = rng(7); for (let i = 0; i < 16; i++) { const y = ((r() * 1400 - t * (180 + r() * 120)) % 1400 + 1400) % 1400 - 100, dx = (r() - 0.5) * w * 2.6;
    if (y > top) ell(x + dx, y, 6, 12, 'rgba(255,220,120,0.7)'); }
  c.restore(); }
function swan(x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s);
  const fl = Math.sin(t * 8) * 0.5; ell(0, 0, 60, 26, '#f4f4f8');
  c.save(); c.translate(-10, -10); c.rotate(-0.6 + fl); ell(-40, -10, 50, 16, '#e6e6f0'); c.restore();
  c.strokeStyle = '#f4f4f8'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(48, -6); c.quadraticCurveTo(80, -30, 66, -66); c.stroke(); c.lineCap = 'butt';
  ell(70, -70, 13, 11, '#f4f4f8'); c.fillStyle = '#f2a33a'; c.beginPath(); c.moveTo(80, -72); c.lineTo(100, -66); c.lineTo(80, -64); c.fill(); ell(72, -73, 2.5, 2.5, '#111'); c.restore(); }
function ketaki(x, y, s = 1, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  glow(0, -20, 70, 'rgba(255,250,210,0.35)');
  for (let i = -3; i <= 3; i++) { c.save(); c.rotate(i * 0.22); c.fillStyle = i % 2 ? '#f6efc8' : '#fffbe6'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-11, -40, 0, -78); c.quadraticCurveTo(11, -40, 0, 0); c.fill(); c.restore(); }
  rr(-4, -4, 8, 34, 3, '#4a7a3a'); c.restore(); }
function shivling(x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s);
  ell(0, -10, 120, 30, '#3a3f55'); rr(-110, -30, 220, 20, 10, '#4a5068'); rr(110, -28, 60, 14, 7, '#4a5068');
  rr(-48, -150, 96, 130, 48, '#2c3044'); c.strokeStyle = '#e8e8f0'; c.lineWidth = 5; for (const dy of [-110, -98, -86]) { c.beginPath(); c.moveTo(-34, dy); c.lineTo(34, dy); c.stroke(); }
  ell(0, -98, 7, 7, '#d23b3b');
  for (const [dx, col] of [[-70, '#e05a2a'], [-40, '#f2b53a'], [40, '#e05a2a'], [72, '#f2b53a']]) ell(dx, -32, 14, 9, col);
  c.restore(); }
function heavens(t) { sky(t, 'cosmic'); for (const [x, y, s] of [[-50, 1060, 2.2], [460, 1080, 2.4], [180, 1110, 2]]) cloud(x, y, s, '#4a3a6a'); }
function crossMark(x, y, k) { if (k <= 0) return; c.save(); c.globalAlpha = k; c.strokeStyle = '#ff3a3a'; c.lineWidth = 14; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x - 50, y - 50); c.lineTo(x + 50, y + 50); c.moveTo(x + 50, y - 50); c.lineTo(x - 50, y + 50); c.stroke(); c.restore(); }
function lightning(x1, y1, x2, y2, k, seed = 1) { if (k <= 0) return; const r = rng(seed + Math.floor(k * 6));
  c.save(); c.globalAlpha = Math.min(1, k); glow(x2, y2, 140, 'rgba(180,220,255,0.6)');
  c.strokeStyle = '#e8f4ff'; c.lineWidth = 6; c.shadowColor = '#8fd1ff'; c.shadowBlur = 20; c.beginPath(); c.moveTo(x1, y1);
  for (let i = 1; i < 8; i++) { const tt = i / 8; c.lineTo(lerp(x1, x2, tt) + (r() - 0.5) * 40, lerp(y1, y2, tt) + (r() - 0.5) * 40); }
  c.lineTo(x2, y2); c.stroke(); c.restore(); }

const S = [
  { d: 6, draw(t, lt) { // hook: the flower that is never offered
      sky(t, 'night'); glow(360, 820, 320, 'rgba(255,200,110,0.3)'); ground(1000, '#1a1d2e', '#07080f');
      diya(150, 1040, t); diya(570, 1040, t + 1); shivling(360, 1040, 1.15);
      const k = ease((lt - 0.4) / 1.2), bounce = lt > 2.4 ? ease((lt - 2.4) / 0.6) : 0;
      ketaki(lerp(360, 560, bounce), lerp(500, 860, k) - Math.sin(bounce * Math.PI) * 90, 1.1, bounce * 1.2);
      crossMark(560, 760, clamp((lt - 3) / 0.3));
    }, subs: [[0, 0, ['एक फूल ने भगवान के सामने', '{झूठ} बोला...'], null, 0.6], [0, 0, ['और आज तक वो', '{शिव जी पर नहीं चढ़ता।}']]] },
  { d: 4, draw(t, lt) { // Brahma vs Vishnu
      heavens(t); halo(360, 470, 80, t);
      const a = 0.4 * Math.sin(lt * 4);
      figure({ ...BRAHMA, x: 190, y: 1090, s: 1.15, armFront: -1.4 + a, aura: 0.2 });
      figure({ ...VISHNU, x: 530, y: 1090, s: 1.15, facing: -1, armFront: -0.3, armBack: -1.4 - a, aura: 0.2 });
    }, subs: [[0, 0, ['ब्रह्मा और विष्णु में विवाद हुआ,', '{कौन श्रेष्ठ} है?']]] },
  { d: 4, draw(t, lt) { // the endless pillar of fire
      heavens(t); pillar(t, lt / 1.2);
      const back = ease(lt / 0.8);
      figure({ ...BRAHMA, x: 160 - back * 20, y: 1090, s: 1.1, armFront: -2.2, armBack: -2.0 });
      figure({ ...VISHNU, x: 560 + back * 20, y: 1090, s: 1.1, facing: -1, armFront: -0.3, armBack: -2.2 });
    }, subs: [[0, 0, ['तभी प्रकट हुआ, आग का एक', '{अनंत स्तंभ।}']]] },
  { d: 8, draw(t, lt) { // the search, up and down
      sky(t, 'cosmic'); pillar(t, 1, 360);
      const up = ease(lt / 7);
      swan(170, lerp(1000, 420, up), 1, t); figure({ ...BRAHMA, x: 160, y: lerp(980, 400, up), s: 0.85, seated: true, aura: 0.15 });
      c.save(); c.globalAlpha = 1 - up * 0.6; figure({ ...VISHNU, x: 560, y: lerp(900, 1300, up), s: 0.95, facing: -1, armFront: -2.6, armBack: -2.6 }); c.restore();
    }, subs: [[0, 0, ['शर्त लगी: जो इसका {अंत} ढूँढेगा,', 'वही श्रेष्ठ।']], [0, 0, ['विष्णु नीचे गए, ब्रह्मा ऊपर।', 'पर अंत {किसी को नहीं} मिला।']]] },
  { d: 8, draw(t, lt) { // Brahma and the Ketaki flower
      sky(t, 'cosmic'); for (const [x, y, s] of [[-40, 1000, 2], [480, 1040, 2.2]]) cloud(x, y, s, '#3a2a5a'); pillar(t, 1, 470);
      swan(190, 920, 1, t); figure({ ...BRAHMA, x: 180, y: 900, s: 0.95, seated: true, armFront: lt > 1.6 ? -1.5 : -0.3 });
      const k = ease(lt / 1.6); ketaki(lerp(470, 330, k), lerp(380, 740, k) + Math.sin(t * 3) * 6, 1, Math.sin(t * 2) * 0.2);
      if (lt > 4) { c.save(); c.globalAlpha = clamp((lt - 4) / 0.4); c.textAlign = 'center'; c.font = `700 40px ${FONT}`; rr(60, 560, 300, 100, 22, 'rgba(20,10,40,0.75)'); c.fillStyle = '#fff';
        c.fillText('"अंत देख लिया!"', 210, 622); c.restore(); }
    }, subs: [[0, 0, ['ऊपर ब्रह्मा को मिला', 'एक {केतकी का फूल।}']], [0, 0, ['उन्होंने उससे {झूठी गवाही} दिलवाई:', '"ब्रह्मा ने अंत देख लिया।"'], null, 0.6]] },
  { d: 9, draw(t, lt) { // Mahadev appears and curses
      sky(t, 'cosmic'); pillar(t, 1 - ease((lt - 0.8) / 1.2) * 0.6, 360);
      const k = ease(lt / 1.2); figure({ ...SHIVA, x: 360, y: 1110, s: lerp(0.6, 1.35, k), aura: 0.5 * k, t, armFront: lt > 4 ? -1.6 : undefined });
      figure({ ...BRAHMA, x: 130, y: 1110, s: 0.9, ...NAMASTE }); figure({ ...VISHNU, x: 600, y: 1110, s: 0.9, facing: -1, ...NAMASTE, item: null });
      const fall = ease((lt - 4.6) / 1.4); ketaki(560, lerp(720, 1040, fall), 0.9, fall * 1.4);
      lightning(400, 830, 560, 690 + fall * 300, lt > 4.4 ? 1 - (lt - 4.4) / 1.6 : 0, 5);
      if (lt > 4.4 && lt < 4.7) { c.fillStyle = 'rgba(220,240,255,0.4)'; c.fillRect(0, 0, W, H + 400); }
    }, subs: [[0, 0, ['तभी स्तंभ से प्रकट हुए', '{महादेव।}']], [0, 0, ['झूठ के लिए उन्होंने', 'केतकी को {श्राप} दिया:']], [0, 0, ['"तुम मेरी पूजा में', '{कभी नहीं चढ़ोगी।}"']]] },
  { d: 3, end: true, outro: 'फॉलो करें, कथा संस्कार।', draw(t, lt) {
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

window.COVER = { kicker: 'शिव पुराण की अनसुनी कथा', lines: ['शिव जी पर क्यों', 'नहीं चढ़ता {ये फूल}?'], bg: [0, 2],
  draw() { sky(3, 'night'); glow(360, 1000, 340, 'rgba(255,200,110,0.3)'); ground(1040, '#1a1d2e', '#07080f');
    diya(110, 1060, 3); diya(610, 1060, 4); shivling(290, 1060, 1.1);
    ketaki(540, 900, 1.5, 0.35); crossMark(560, 830, 0.9); } };

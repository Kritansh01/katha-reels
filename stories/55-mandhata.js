// Story: King Yuvanashva drinks the consecrated water and gives birth to Mandhata (Mahabharata, Vana Parva ch. 126; Vishnu Purana 4.2)
THEMES.royal = ['#140c26', '#30204a', '#4a2a48'];
THEMES.ember = ['#1a0b0f', '#4a1a1c', '#6b2a22'];
THEMES.swarga = ['#1a1236', '#3a2a66', '#6a4a8a'];
THEMES.golden = ['#1a1006', '#4a2e10', '#8a5a1a'];
const YUVANASHVA = { skin: '#f0c08e', robe: '#6a2a7a', robe2: '#e0b040', crown: true };
const RISHI = { skin: '#e8b88a', robe: '#f4f1e0', robe2: '#e8a020', hair: 'bun', beard: true };
const RISHI2 = { skin: '#e0b088', robe: '#f0e0c0', robe2: '#c08040', hair: 'bun', beard: true };
const MANDHATA = { skin: '#f0c08e', robe: '#c0283a', robe2: '#f2b53a', crown: true, item: 'spear' };
const RAM = { skin: '#4a7ac8', robe: '#f2b53a', robe2: '#e0a030', crown: true };
const NAMASTE = { armFront: -0.85, armBack: -0.75 };

function pillars(col = '#3a2448') { for (const x of [40, 680]) { rr(x - 22, 520, 44, 600, 6, col); rr(x - 32, 510, 64, 22, 4, GOLD2); rr(x - 32, 1080, 64, 22, 4, GOLD2); } }
function palace(t, night = false) { sky(t, night ? 'night' : 'royal'); if (!night) halo(360, 440, 80, t, '#ffd27a', 0.8); else ell(560, 300, 36, 36, 'rgba(230,236,255,0.85)'); pillars(); ground(1000, '#2a1c30', '#0e0a12'); }
function havan(x, y, t) { rr(x - 50, y - 30, 100, 30, 6, '#7a4a2a'); glow(x, y - 50, 90, 'rgba(255,150,50,0.6)');
  for (let i = 0; i < 3; i++) { const f = 1 + 0.2 * Math.sin(t * 13 + i * 2); c.fillStyle = i ? '#ffcf5a' : '#ff8a3a'; c.beginPath(); c.moveTo(x - 30 + i * 30, y - 30); c.quadraticCurveTo(x - 40 + i * 30, y - 60 * f, x - 30 + i * 30, y - 80 * f); c.quadraticCurveTo(x - 20 + i * 30, y - 60 * f, x - 30 + i * 30, y - 30); c.fill(); } }
function kalash(x, y, s = 1, glowK = 0.5) { c.save(); c.translate(x, y); c.scale(s, s); if (glowK) glow(0, -40, 90, `rgba(140,200,255,${glowK})`);
  ell(0, -34, 34, 34, '#c98a2a'); rr(-16, -84, 32, 22, 6, '#c98a2a'); ell(0, -86, 22, 7, '#e0a030'); for (const a of [-0.5, 0, 0.5]) ell(Math.sin(a) * 18, -100, 6, 16, '#3a9a4a', a); ell(0, -112, 12, 12, '#d0a040'); c.restore(); }
function baby(x, y, s = 1, glowK = 0.6) { c.save(); c.translate(x, y); c.scale(s, s); glow(0, -10, 90, `rgba(255,230,160,${glowK})`); ell(0, 0, 30, 20, '#f4f1e0'); ell(-26, -6, 16, 16, '#f0c08e'); ell(-30, -8, 2, 2, '#2a1a10'); c.restore(); }
function finger(x, y, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); glow(x, y, 80, 'rgba(255,240,180,0.7)'); c.strokeStyle = '#f2c9a0'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + 80, y - 60); c.lineTo(x, y); c.stroke();
  for (let i = 0; i < 3; i++) { const p = (Date.now ? 0 : 0); } c.restore(); }
function drops(x, y, t, k) { if (k <= 0) return; c.save(); c.globalAlpha = k; for (let i = 0; i < 3; i++) { const p = (t * 1.3 + i / 3) % 1; ell(x - p * 10, y + p * 20, 4, 5, 'rgba(250,250,240,0.9)'); } c.restore(); }
function bigText(txt, k, y = 520, size = 100) { if (k <= 0) return; c.save(); c.globalAlpha = ease(Math.min(1, k)); c.textAlign = 'center'; c.textBaseline = 'middle';
  glow(360, y, 240, 'rgba(255,200,90,0.4)'); c.font = `700 ${size}px ${FONT}`; c.lineWidth = 14; c.strokeStyle = 'rgba(20,8,4,0.9)'; c.strokeText(txt, 360, y); c.fillStyle = '#f7b742'; c.fillText(txt, 360, y); c.restore(); }
function flash(lt, at, col = 'rgba(255,250,230,0.6)') { if (lt > at && lt < at + 0.3) { c.fillStyle = col; c.fillRect(0, 0, W, H + 400); } }
function earth(x, y, r, t) { const g = c.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r); g.addColorStop(0, '#6ac0e0'); g.addColorStop(1, '#1a4a7a'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
  ell(x - r * 0.3 + Math.sin(t * 0.3) * 4, y - r * 0.1, r * 0.35, r * 0.2, '#3a9a5a'); ell(x + r * 0.3, y + r * 0.3, r * 0.25, r * 0.15, '#3a9a5a'); }

const S = [
  { d: 7, draw(t, lt) { // hook
      const m = ease((lt - 3.4) / 0.6);
      if (m < 1) { palace(t); figure({ ...YUVANASHVA, x: 360, y: 1110, s: 1.25, armFront: -1.2, armBack: -1.0, aura: 0.3 }); baby(400, 900, 1.0); }
      if (m > 0) { c.save(); c.globalAlpha = m; sky(t, 'swarga'); halo(360, 470, 100, t, '#ffe08a', 1.1); for (const [x, y, s] of [[-40, 1060, 2.2], [460, 1080, 2.4]]) cloud(x, y, s, '#d8d0f0');
        figure({ ...INDRA, x: 470, y: 1110, s: 1.2, facing: -1, armFront: -1.4, aura: 0.4 }); baby(330, 930, 1.0); finger(320, 920, 1); c.restore(); }
    }, subs: [[0, 0, ['एक {राजा} ने खुद,', 'एक बच्चे को {जन्म} दिया!']], [0, 0, ['और उसे दूध पिलाया,', 'स्वयं {इंद्र देव} ने!'], null, 0.6]] },
  { d: 6.5, draw(t, lt) { // childless king, yajna
      palace(t); figure({ ...YUVANASHVA, x: 360, y: 1060, s: 0.95, ...NAMASTE, eyes: 'down' }); havan(360, 1130, t); figure({ ...RISHI, x: 180, y: 1100, s: 1.05, seated: true, armFront: -1.2 }); figure({ ...RISHI2, x: 540, y: 1100, s: 1.05, seated: true, facing: -1, armFront: -1.2 });
    }, subs: [[0, 0, ['इक्ष्वाकु वंश के राजा {युवनाश्व}', 'की कोई संतान नहीं थी।']], [0, 0, ['ऋषियों ने उनके लिए', 'एक महान {यज्ञ} किया।']]] },
  { d: 5.5, draw(t, lt) { // consecrated water
      palace(t, true); kalash(360, 1060, 1.2, 0.6 + 0.2 * Math.sin(lt * 3)); figure({ ...RISHI, x: 180, y: 1100, s: 1.05, armFront: -1.2 });
    }, subs: [[0, 0, ['मंत्रों से पवित्र किया हुआ {जल},', 'रानी के लिए एक कलश में रखा गया।']]] },
  { d: 7.5, draw(t, lt) { // the king drinks
      palace(t, true); const k = clamp((lt - 1.5) / 2.5), drink = lt > 4;
      figure({ ...YUVANASHVA, x: lerp(620, 420, clamp(lt / 2)), y: 1110, s: 1.1, facing: -1, walk: lt < 2 ? lt * 6 : null, armFront: drink ? -2.5 : -0.5, mouth: true });
      if (!drink) kalash(lerp(320, 360, k), 1060, 1.1, 0.5); else kalash(400, 870, 0.7, 0.4);
    }, subs: [[0, 0, ['पर आधी रात को,', 'राजा को बहुत {प्यास} लगी...']], [0, 0, ['और अनजाने में, वो जल', '{वो खुद पी गए!}'], null, 0.6]] },
  { d: 6.5, draw(t, lt) { // rishis shocked
      palace(t); figure({ ...RISHI, x: 180, y: 1110, s: 1.05, armFront: -2.4, armBack: -2.2 }); figure({ ...RISHI2, x: 320, y: 1110, s: 1.0, armFront: -1.8 });
      figure({ ...YUVANASHVA, x: 540, y: 1110, s: 1.1, facing: -1, armFront: -0.4, eyes: 'down' }); kalash(620, 1100, 0.7, 0);
    }, subs: [[0, 0, ['सुबह ऋषि {हैरान} रह गए,']], [0, 0, ['"राजन, अब ये गर्भ', '{आपको} धारण करना होगा!"'], null, 0.6]] },
  { d: 6.5, draw(t, lt) { // birth
      palace(t); const b = clamp((lt - 2.6) / 0.6);
      figure({ ...YUVANASHVA, x: 300, y: 1110, s: 1.15, armFront: -0.6, aura: 0.3 + 0.5 * b }); glow(300, 940, 220 * (0.4 + b), `rgba(255,240,190,${0.3 + 0.4 * b})`);
      if (b > 0) baby(lerp(320, 480, b), lerp(950, 1020, b), 1.0, 0.8); flash(lt, 2.6);
    }, subs: [[0, 0, ['समय पूरा होने पर, राजा की {कोख}', 'से दिव्य प्रकाश फूटा...']], [0, 0, ['और एक तेजस्वी {बालक}', 'प्रकट हुआ!'], null, 0.4]] },
  { d: 4.5, draw(t, lt) { // who will feed him
      palace(t); figure({ ...YUVANASHVA, x: 220, y: 1110, s: 1.1, armFront: -1.2 }); figure({ ...RISHI, x: 560, y: 1110, s: 1.05, facing: -1, armFront: -0.8 }); baby(380, 1030, 1.0);
      c.save(); c.globalAlpha = clamp((lt - 1) / 0.4); c.font = `700 80px ${FONT}`; c.fillStyle = '#f7b742'; c.textAlign = 'center'; c.fillText('?', 380, 880); c.restore();
    }, subs: [[0, 0, ['पर सवाल ये था, बिना माँ के', 'इसे {दूध} कौन पिलाएगा?']]] },
  { d: 8, draw(t, lt) { // Indra's finger
      sky(t, 'swarga'); halo(360, 470, 100, t, '#ffe08a', 1.1); for (const [x, y, s] of [[-40, 1060, 2.2], [460, 1080, 2.4]]) cloud(x, y, s, '#d8d0f0');
      const k = ease(lt / 1); c.save(); c.globalAlpha = k; figure({ ...INDRA, x: 470, y: 1110, s: 1.2, facing: -1, armFront: lt > 2 ? -1.4 : -0.6, aura: 0.4 }); c.restore();
      baby(330, 930, 1.0); finger(320, 920, clamp((lt - 2) / 0.5)); drops(310, 930, t, clamp((lt - 2.6) / 0.5));
    }, subs: [[0, 0, ['तभी {इंद्र देव} आए, और बालक के', 'मुख में अपनी {उंगली} दे दी।']], [0, 0, ['उंगली से अमृत बहने लगा,', '"मां धाता", {ये मुझे पिएगा।}']]] },
  { d: 4.5, draw(t, lt) { // name
      sky(t, 'swarga'); halo(360, 470, 100, t, '#ffe08a', 1.1); baby(360, 980, 1.3); bigText('मांधाता', clamp((lt - 0.6) / 0.5), 700, 110);
    }, subs: [[0, 0, ['इसीलिए बालक का नाम पड़ा,', '{मांधाता।}']]] },
  { d: 7, draw(t, lt) { // chakravarti, ancestor of Ram
      sky(t, 'golden'); halo(360, 430, 90, t, '#ffd27a', 1); earth(560, 700, 80, t); ground(1010, '#4a2e10', '#1a1006');
      figure({ ...MANDHATA, x: 260, y: 1110, s: 1.25, armFront: -1.6, aura: 0.4 });
      c.save(); c.globalAlpha = 0.7 * clamp((lt - 3.4) / 0.6); figure({ ...RAM, x: 540, y: 1110, s: 1.0, facing: -1, ...NAMASTE, aura: 0.5 }); c.restore();
    }, subs: [[0, 0, ['बड़ा होकर मांधाता बना,', 'पूरी पृथ्वी का {चक्रवर्ती सम्राट},']], [0, 0, ['और इसी वंश में आगे', 'जन्मे {श्री राम!}']]] },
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

window.COVER = { kicker: 'महाभारत की अनसुनी कथा', lines: ['राजा ने खुद', 'दिया {जन्म!}'], bg: [0, 2],
  draw() { palace(3); figure({ ...YUVANASHVA, x: 330, y: 1110, s: 1.3, armFront: -1.2, armBack: -1.0, aura: 0.4 }); baby(375, 890, 1.1); } };

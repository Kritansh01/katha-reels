// Story: Upamanyu asks for milk, Shiva gives him the ocean of milk (Mahabharata, Anushasana Parva; Shiva Purana)
THEMES.forest = ['#0a1420', '#16303c', '#22424a'];
THEMES.kailash = ['#0a1024', '#1a2a4a', '#3a4a6a'];
THEMES.ksheer = ['#1a2240', '#4a5a8a', '#c8d4f0'];
const BOY = { skin: '#e8b88a', robe: '#e8a020', robe2: '#d9472b', hair: 'topknot', baby: true };
const MOTHER = { skin: '#e8b88a', robe: '#7a4a8a', robe2: '#a070b0', hair: 'long' };
const INDRA_ON = { ...INDRA };
const NAMASTE = { armFront: -0.85, armBack: -0.75 };
const ARMS_UP = { armFront: -3.0, armBack: -3.05 };

function hut(x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s);
  rr(-80, -110, 160, 110, 6, '#7a5230'); rr(-24, -70, 48, 70, 20, '#2a180c');
  c.fillStyle = '#c9a24a'; c.beginPath(); c.moveTo(-110, -100); c.lineTo(0, -190); c.lineTo(110, -100); c.fill(); c.restore(); }
function forest(t, sun = true) { sky(t, 'forest'); if (sun) halo(560, 430, 80, t, '#ffd27a', 0.9); hills(960, '#152a30', 120, 0, 5); ground(1000, '#1a2a22', '#0a120e'); tree(70, 1010, 1.2); tree(660, 1010, 1); }
function home(t) { forest(t); hut(470, 1010, 1.1); }
function bowl(x, y, k = 0, col = '#f8f6f0') { ell(x, y, 34, 12, '#8a5a2a'); c.beginPath(); c.moveTo(x - 34, y); c.quadraticCurveTo(x, y + 40, x + 34, y); c.fillStyle = '#8a5a2a'; c.fill(); ell(x, y, 28, 8, col); }
function tears(x, y, t) { for (let i = 0; i < 2; i++) { const p = (t * 1.2 + i * 0.5) % 1; ell(x + i * 4, y + p * 40, 3, 5, `rgba(170,210,255,${1 - p})`); } }
function milkOcean(y, t, k = 1) { c.save(); c.globalAlpha = Math.min(1, k); const g = c.createLinearGradient(0, y, 0, H); g.addColorStop(0, '#fbfaf4'); g.addColorStop(1, '#d8dcef'); c.fillStyle = g; c.fillRect(0, y, W, H + 400 - y);
  c.strokeStyle = 'rgba(160,170,210,0.5)'; c.lineWidth = 3; for (let i = 0; i < 12; i++) { const yy = y + 16 + i * 26, sh = (i * 97 + t * 40) % 220; c.beginPath(); for (let x = -40 + sh - 220; x < W + 40; x += 220) { c.moveTo(x, yy); c.quadraticCurveTo(x + 20, yy - 7, x + 40, yy); c.quadraticCurveTo(x + 60, yy + 7, x + 80, yy); } c.stroke(); } c.restore(); }
function elephant(x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); const col = '#eef0f8';
  rr(-110, -150, 200, 120, 50, col); for (const lx of [-90, -50, 20, 60]) rr(lx, -60, 30, 60, 10, col);
  ell(100, -150, 55, 50, col); ell(78, -150, 34, 44, '#dfe2f0'); c.strokeStyle = col; c.lineWidth = 22; c.lineCap = 'round'; c.beginPath(); c.moveTo(135, -130); c.quadraticCurveTo(160, -60, 140, -20); c.stroke();
  c.strokeStyle = '#fff8e8'; c.lineWidth = 7; c.beginPath(); c.moveTo(128, -112); c.lineTo(158, -100); c.stroke(); ell(115, -165, 5, 5, '#2a2a3a');
  rr(-70, -170, 120, 24, 8, '#c0283a'); rr(-70, -150, 120, 6, 3, GOLD); c.restore(); }
function seasons(t, lt) { const ph = Math.floor(lt * 1.4) % 3; if (ph === 1) { const r = rng(7); for (let i = 0; i < 40; i++) { const x = r() * 720, y = (r() * 1280 + t * 500) % 1280; c.strokeStyle = 'rgba(170,200,255,0.5)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 6, y + 22); c.stroke(); } }
  if (ph === 2) { const r = rng(8); for (let i = 0; i < 30; i++) ell(r() * 720, (r() * 1280 + t * 80) % 1280, 4, 4, 'rgba(255,255,255,0.8)'); } }
function flash(lt, at, col = 'rgba(255,250,230,0.55)') { if (lt > at && lt < at + 0.3) { c.fillStyle = col; c.fillRect(0, 0, W, H + 400); } }
function bigText(txt, k, y = 520, size = 100) { if (k <= 0) return; c.save(); c.globalAlpha = ease(Math.min(1, k)); c.textAlign = 'center'; c.textBaseline = 'middle';
  glow(360, y, 240, 'rgba(255,200,90,0.4)'); c.font = `700 ${size}px ${FONT}`; c.lineWidth = 14; c.strokeStyle = 'rgba(20,8,4,0.9)'; c.strokeText(txt, 360, y); c.fillStyle = '#f7b742'; c.fillText(txt, 360, y); c.restore(); }

const S = [
  { d: 7, draw(t, lt) { // hook
      const m = ease((lt - 3.4) / 0.6);
      if (m < 1) { home(t); figure({ ...MOTHER, x: 520, y: 1110, s: 1.05, facing: -1, armFront: -1.0 }); figure({ ...BOY, x: 260, y: 1110, s: 0.75, armFront: -1.6 }); bowl(338, 1000); }
      if (m > 0) { c.save(); c.globalAlpha = m; sky(t, 'ksheer'); halo(360, 440, 100, t, '#fff4d0', 1.1); milkOcean(900, t);
        figure({ ...SHIVA, x: 470, y: 900, s: 1.05, facing: -1, armFront: -1.5, aura: 0.5 }); figure({ ...BOY, x: 230, y: 900, s: 0.8, ...ARMS_UP, aura: 0.3 }); c.restore(); }
    }, subs: [[0, 0, ['एक गरीब बालक ने माँ से', 'बस थोड़ा सा {दूध} माँगा था...']], [0, 0, ['और महादेव ने उसे दे दिया,', '{दूध का पूरा सागर!}'], null, 0.6]] },
  { d: 6.5, draw(t, lt) { // tasted milk somewhere
      sky(t, 'night'); halo(560, 430, 70, t, '#ffd27a', 0.8); ground(1000, '#2a2030', '#0c0a10'); hut(180, 1000, 0.9);
      figure({ ...BOY, x: 400, y: 1110, s: 0.8, armFront: -1.9, armBack: 0.2, mouth: true }); bowl(430, 960 - 10 * Math.sin(lt * 3));
      figure({ ...MOTHER, x: 600, y: 1110, s: 1.0, facing: -1, armFront: -0.6 });
    }, subs: [[0, 0, ['ऋषि पुत्र {उपमन्यु} ने एक बार', 'किसी के घर दूध पिया।']], [0, 0, ['घर आकर बोला,', '"माँ, मुझे भी {दूध} दो!"']]] },
  { d: 6, draw(t, lt) { // flour water
      home(t); const k = clamp(lt / 2.5);
      figure({ ...MOTHER, x: 520, y: 1110, s: 1.05, facing: -1, armFront: -1.1, eyes: 'down' });
      bowl(lerp(450, 340, k), 1000 - 30 * Math.sin(k * Math.PI), 0, '#e8e2d0');
      figure({ ...BOY, x: 260, y: 1110, s: 0.75, armFront: -1.3 });
    }, subs: [[0, 0, ['घर में दूध था ही नहीं।', 'माँ ने {आटा पानी में घोलकर}']], [0, 0, ['उसे दूध बताकर', 'दे दिया।'], null, 0.4]] },
  { d: 6.5, draw(t, lt) { // not milk
      home(t);
      figure({ ...MOTHER, x: 520, y: 1110, s: 1.05, facing: -1, armFront: lt > 3 ? -2.5 : -0.4, armBack: lt > 3 ? -2.4 : 0.1, eyes: 'down' }); if (lt > 3) tears(530, 880, t);
      figure({ ...BOY, x: 260, y: 1110, s: 0.75, armFront: lt < 2 ? -1.9 : -0.4 }); bowl(lt < 2 ? 300 : 210, lt < 2 ? 940 : 1100);
    }, subs: [[0, 0, ['बालक ने चखा, और बोला,', '"माँ, ये {दूध नहीं} है!"'], null, 0.4], [0, 0, ['माँ रो पड़ीं, "बेटा, हम {गरीब} हैं,', 'दूध तो बस महादेव ही दे सकते हैं।"']]] },
  { d: 6.5, draw(t, lt) { // tapasya
      sky(t, 'kailash'); halo(360, 440, 80, t, '#ffe3a0', 0.8); kailash(360, 960, 420, 520); ground(1000, '#1a2230', '#080a10');
      seasons(t, lt); figure({ ...BOY, x: 360, y: 1100, s: 0.95, seated: true, ...NAMASTE, eyes: 'closed', aura: 0.3 + 0.1 * Math.sin(lt * 2) });
      c.save(); c.globalAlpha = 0.85; c.textAlign = 'center'; c.font = `700 46px ${FONT}`; c.fillStyle = '#f7b742'; c.fillText('ॐ नमः शिवाय', 360, 690); c.restore();
    }, subs: [[0, 0, ['उसी दिन से उपमन्यु ने', 'शिव जी का {घोर तप} शुरू कर दिया।']]] },
  { d: 7.5, draw(t, lt) { // Shiva comes as Indra
      sky(t, 'kailash'); halo(560, 420, 80, t, '#ffe3a0', 0.8); ground(1000, '#1a2230', '#080a10');
      const k = ease(lt / 1.2); elephant(lerp(760, 470, k), 1100, 1.0); figure({ ...INDRA_ON, x: lerp(740, 450, k), y: 940, s: 0.9, facing: -1, armFront: -1.3, aura: 0.3 });
      figure({ ...BOY, x: 160, y: 1100, s: 0.85, seated: true, ...NAMASTE, eyes: lt > 1.5 ? null : 'closed' });
    }, subs: [[0, 0, ['परीक्षा लेने, शिव जी', '{इंद्र} का रूप धरकर आए।']], [0, 0, ['"शिव को छोड़ो,', 'मैं तुम्हें {सब कुछ} दूँगा!"']]] },
  { d: 5.5, draw(t, lt) { // refusal
      sky(t, 'kailash'); halo(560, 420, 80, t, '#ffe3a0', 0.8); ground(1000, '#1a2230', '#080a10');
      elephant(470, 1100, 1.0); figure({ ...INDRA_ON, x: 450, y: 940, s: 0.9, facing: -1, armFront: -0.6 });
      figure({ ...BOY, x: 180, y: 1110, s: 0.85, armFront: -2.2, aura: 0.25 + 0.2 * clamp(lt / 1) });
    }, subs: [[0, 0, ['बालक गरजा, "मुझे शिव के सिवा', '{कुछ नहीं} चाहिए!"'], null, 0.5]] },
  { d: 5, draw(t, lt) { // reveal
      const rv = ease((lt - 0.6) / 0.6); sky(t, 'kailash'); glow(450, 800, 420, `rgba(255,230,170,${0.5 * rv})`); halo(450, 640, 90, t, '#fff0c0', rv); ground(1000, '#1a2230', '#080a10');
      if (rv < 1) { c.save(); c.globalAlpha = 1 - rv; elephant(470, 1100, 1.0); figure({ ...INDRA_ON, x: 450, y: 940, s: 0.9, facing: -1 }); c.restore(); }
      if (rv > 0) { c.save(); c.globalAlpha = rv; figure({ ...SHIVA, x: 450, y: 1110, s: 1.2, facing: -1, armFront: -1.5, aura: 0.6 }); c.restore(); }
      figure({ ...BOY, x: 180, y: 1100, s: 0.85, seated: true, ...NAMASTE }); flash(lt, 0.6);
    }, subs: [[0, 0, ['तभी इंद्र के रूप से', 'प्रकट हुए, {स्वयं महादेव!}']]] },
  { d: 6, draw(t, lt) { // ocean of milk
      sky(t, 'ksheer'); halo(360, 440, 100, t, '#fff4d0', 1.1); milkOcean(lerp(1300, 900, ease(lt / 1.5)), t);
      figure({ ...SHIVA, x: 470, y: 900, s: 1.05, facing: -1, armFront: -1.5, aura: 0.5 }); figure({ ...BOY, x: 230, y: 900, s: 0.8, ...ARMS_UP, aura: 0.3 });
      bigText('क्षीर सागर', clamp((lt - 2) / 0.5), 640);
    }, subs: [[0, 0, ['और उस बालक को दे दिया,', 'दूध का पूरा {क्षीर सागर!}'], null, 0.6]] },
  { d: 6, draw(t, lt) { // Krishna diksha
      sky(t, 'night'); halo(360, 470, 90, t, '#ffd27a', 0.9); ground(1010, '#1a2030', '#080a10');
      figure({ skin: '#e8b88a', robe: '#f4f1e0', robe2: '#e8a020', hair: 'bun', beard: true, x: 230, y: 1100, s: 1.1, seated: true, armFront: -1.4, aura: 0.3 });
      figure({ skin: '#4a7ac8', robe: '#f2b53a', robe2: '#f4d060', crown: true, x: 480, y: 1100, s: 1.1, seated: true, facing: -1, ...NAMASTE, aura: 0.3 });
    }, subs: [[0, 0, ['आगे चलकर इसी उपमन्यु ने', 'स्वयं {श्री कृष्ण} को']], [0, 0, ['{शिव मंत्र} की दीक्षा दी।']]] },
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

window.COVER = { kicker: 'शिव पुराण की कथा', lines: ['दूध माँगा, मिला', '{दूध का सागर!}'], bg: [0, 2],
  draw() { sky(3, 'ksheer'); halo(560, 720, 70, 3, '#fff4d0', 1.0); milkOcean(1000, 3);
    figure({ ...SHIVA, x: 470, y: 1000, s: 1.1, facing: -1, armFront: -1.5, aura: 0.5 }); figure({ ...BOY, x: 230, y: 1000, s: 0.85, ...ARMS_UP, aura: 0.3 }); } };

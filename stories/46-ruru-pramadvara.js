// Story: Ruru gives half his life to revive Pramadvara (Mahabharata, Adi Parva, Paulom Parva)
THEMES.forest = ['#0a1420', '#16303c', '#22424a'];
THEMES.wed = ['#1a0c1e', '#3a1a36', '#6a2a3a'];
THEMES.grief = ['#06080f', '#121a26', '#1c2630'];
THEMES.swarga = ['#1a1236', '#3a2a66', '#6a4a8a'];
const RURU = { skin: '#f0c08e', robe: '#f4f1e0', robe2: '#e8a020', hair: 'topknot' };
const PRAMADVARA = { skin: '#f6d0aa', robe: '#d04a7a', robe2: '#f07aa0', hair: 'long' };
const SAKHI = { skin: '#e8b88a', robe: '#3a8a6a', robe2: '#5ab08a', hair: 'long' };
const RISHI = { skin: '#e8b88a', robe: '#f4f1e0', robe2: '#e8a020', hair: 'bun', beard: true };
const DOOT = { skin: '#f6e0c0', robe: '#f4f1e0', robe2: '#e0c060', crown: true };
const NAMASTE = { armFront: -0.85, armBack: -0.75 };
const ARMS_UP = { armFront: -3.0, armBack: -3.05 };

function hut(x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s);
  rr(-80, -110, 160, 110, 6, '#7a5230'); rr(-24, -70, 48, 70, 20, '#2a180c');
  c.fillStyle = '#c9a24a'; c.beginPath(); c.moveTo(-110, -100); c.lineTo(0, -190); c.lineTo(110, -100); c.fill(); c.restore(); }
function forest(t, th = 'forest', sun = true) { sky(t, th); if (sun) halo(560, 430, 80, t, '#ffd27a', 0.9); hills(960, '#152a30', 120, 0, 5); ground(1000, '#1a2a22', '#0a120e'); tree(70, 1010, 1.2); tree(660, 1010, 1); }
function lying(o, k) { c.save(); c.translate(o.x, o.y); c.rotate(-1.5 * k); c.translate(-o.x, -o.y); figure(o); c.restore(); }
function snake(x, y, s, t, k = 1, strike = 0) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = '#2a5a2a'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(-120, 0);
  for (let i = 0; i <= 12; i++) { const xx = -120 + i * 10; c.lineTo(xx, Math.sin(i * 0.9 + t * 5) * 10 * (1 - i / 14)); }
  const hx = 0 + strike * 40, hy = -30 - strike * 30; c.quadraticCurveTo(0, -10, hx, hy); c.stroke();
  c.strokeStyle = '#4a8a3a'; c.lineWidth = 4; c.setLineDash([6, 10]); c.beginPath(); c.moveTo(-110, 0); for (let i = 0; i <= 11; i++) c.lineTo(-110 + i * 10, Math.sin(i * 0.9 + t * 5) * 10 * (1 - i / 14)); c.stroke(); c.setLineDash([]);
  ell(hx + 6, hy - 4, 16, 11, '#2a5a2a'); ell(hx + 10, hy - 8, 3, 3, '#ffd24a');
  if (Math.sin(t * 9) > 0) { c.strokeStyle = '#d0303a'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(hx + 20, hy - 2); c.lineTo(hx + 32, hy - 2); c.lineTo(hx + 37, hy - 7); c.moveTo(hx + 32, hy - 2); c.lineTo(hx + 37, hy + 3); c.stroke(); }
  c.restore(); }
function petals(t, n = 16, seed = 4) { const r = rng(seed); for (let i = 0; i < n; i++) { const x0 = r() * 720, sp = 40 + r() * 50, ph = r() * 30;
  const y = ((t * sp + ph * 40) % 900) + 300, x = x0 + Math.sin(t * 1.5 + i) * 30; ell(x, y, 7, 4, i % 3 ? '#f48a3a' : '#ffd24a', t + i); } }
function lifeStream(x1, y1, x2, y2, t, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k);
  for (let i = 0; i < 26; i++) { const p = ((t * 0.6 + i / 26) % 1), x = lerp(x1, x2, p), y = lerp(y1, y2, p) - Math.sin(p * Math.PI) * 120;
    glow(x, y, 26, 'rgba(255,210,120,0.6)'); ell(x, y, 5, 5, '#fff4c8'); } c.restore(); }
function flash(lt, at, col = 'rgba(255,250,230,0.5)') { if (lt > at && lt < at + 0.3) { c.fillStyle = col; c.fillRect(0, 0, W, H + 400); } }
function tears(x, y, t) { for (let i = 0; i < 2; i++) { const p = (t * 1.2 + i * 0.5) % 1; ell(x + i * 4, y + p * 40, 3, 5, `rgba(170,210,255,${1 - p})`); } }
function bigText(txt, k, y = 520, size = 96) { if (k <= 0) return; c.save(); c.globalAlpha = ease(Math.min(1, k)); c.textAlign = 'center'; c.textBaseline = 'middle';
  glow(360, y, 240, 'rgba(255,200,90,0.4)'); c.font = `700 ${size}px ${FONT}`; c.lineWidth = 14; c.strokeStyle = 'rgba(20,8,4,0.9)'; c.strokeText(txt, 360, y); c.fillStyle = '#f7b742'; c.fillText(txt, 360, y); c.restore(); }

const S = [
  { d: 7, draw(t, lt) { // hook
      forest(t, 'grief', false); c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(0, 0, W, H + 400);
      const rise = ease((lt - 4) / 1.5);
      lying({ ...PRAMADVARA, x: 430, y: 1080, s: 1.0, eyes: 'closed', armFront: 0.2 }, 1 - rise);
      figure({ ...RURU, x: 220, y: 1100, s: 1.1, seated: true, armFront: lt > 2 ? -1.4 : -0.6, armBack: lt > 2 ? -1.2 : 0.1, aura: lt > 2 ? 0.35 : 0 });
      lifeStream(230, 880, 430, 960, t, clamp((lt - 2) / 0.6) * (1 - rise));
      if (lt < 2) tears(232, 860, t);
    }, subs: [[0, 0, ['एक युवक ने अपनी मरी हुई पत्नी को', '{वापस लाने} के लिए...']], [0, 0, ['अपनी {आधी उम्र} दे दी!'], null, 0.6]] },
  { d: 5.5, draw(t, lt) { // Pramadvara, daughter of Menaka
      forest(t); hut(520, 1010, 0.95);
      figure({ ...RISHI, x: 230, y: 1100, s: 1.05, armFront: -1.0, aura: 0.15 });
      figure({ ...PRAMADVARA, x: 380, y: 1110, s: 0.95, facing: -1, ...NAMASTE });
      c.save(); c.globalAlpha = 0.5 * clamp(lt / 1.5); for (const [x, y, s] of [[60, 330, 1], [440, 280, 1.2]]) cloud(x, y, s, '#d8d0f0'); c.restore();
    }, subs: [[0, 0, ['प्रमद्वरा, अप्सरा {मेनका} की पुत्री थी,', 'जिसे एक ऋषि ने पाल-पोसकर बड़ा किया।']]] },
  { d: 4.5, draw(t, lt) { // engagement
      sky(t, 'wed'); halo(360, 450, 80, t, '#ffb06a', 0.8); petals(t); ground(1010, '#3a1a24', '#100608');
      figure({ ...RURU, x: 230, y: 1110, s: 1.05, ...NAMASTE }); figure({ ...PRAMADVARA, x: 490, y: 1110, s: 1.0, facing: -1, ...NAMASTE });
    }, subs: [[0, 0, ['उसका विवाह तय हुआ,', '{भृगु वंश} के युवक रुरु से।']]] },
  { d: 6.5, draw(t, lt) { // snake bite
      forest(t); const hit = 3.6, k = clamp(lt / 3);
      figure({ ...SAKHI, x: 560, y: 1110, s: 0.95, facing: -1, armFront: lt > hit ? -1.9 : -0.8, walk: lt < hit ? lt * 6 : null });
      figure({ ...PRAMADVARA, x: lerp(120, 330, k), y: 1110, s: 1.0, walk: k < 1 ? lt * 7 : null, armFront: lt > hit ? -2.2 : -0.6, armBack: lt > hit ? -2.0 : 0.2 });
      snake(430, 1100, 0.9, t, clamp((lt - 1.5) / 0.6), lt > hit - 0.2 ? clamp((lt - hit + 0.2) / 0.2) : 0); flash(lt, hit, 'rgba(255,60,60,0.35)');
    }, subs: [[0, 0, ['विवाह से कुछ दिन पहले,', 'सखियों के साथ खेलते हुए...']], [0, 0, ['उसका पैर एक {विषैले सांप} पर पड़ गया!'], null, 0.5]] },
  { d: 4.5, draw(t, lt) { // death
      forest(t, 'grief', false); const fall = ease(lt / 1.2);
      lying({ ...PRAMADVARA, x: 360, y: 1090, s: 1.05, eyes: fall > 0.6 ? 'closed' : null, armFront: 0.2 }, fall);
      figure({ ...SAKHI, x: 560, y: 1110, s: 0.95, facing: -1, armFront: -2.6, armBack: -2.4 });
    }, subs: [[0, 0, ['और विष से, उसकी', '{वहीं मृत्यु} हो गई।'], null, 0.6]] },
  { d: 6.5, draw(t, lt) { // Ruru grieves
      forest(t, 'grief', false); ell(560, 300, 40, 40, 'rgba(220,230,255,0.85)');
      figure({ ...RURU, x: 360, y: 1100, s: 1.2, seated: true, ...ARMS_UP }); tears(374, 870, t);
    }, subs: [[0, 0, ['रुरु वन में जाकर', 'फूट-फूटकर {रोने} लगे।']], [0, 0, ['"अगर मेरे तप में बल है,', 'तो मेरी प्रमद्वरा {जीवित हो!}"']]] },
  { d: 6.5, draw(t, lt) { // the messenger
      forest(t, 'grief', false); const k = ease(lt / 1);
      c.save(); c.globalAlpha = k; glow(500, 700, 260, 'rgba(255,230,160,0.55)'); cloud(390, 1000, 1.6, '#e8e0f8');
      figure({ ...DOOT, x: 500, y: lerp(1050, 990, k), s: 1.1, facing: -1, armFront: -1.2, aura: 0.6 }); c.restore();
      figure({ ...RURU, x: 220, y: 1100, s: 1.1, seated: true, ...NAMASTE });
    }, subs: [[0, 0, ['तभी आकाश से एक', '{देवदूत} उतरे।']], [0, 0, ['"मरे हुए लौटते नहीं...', 'पर एक {उपाय} है।"']]] },
  { d: 4.5, draw(t, lt) { // half your life
      sky(t, 'swarga'); glow(360, 560, 320, 'rgba(255,220,140,0.35)');
      bigText('आधी आयु', clamp((lt - 0.8) / 0.5), 560, 110);
      figure({ ...DOOT, x: 360, y: 1110, s: 1.15, armFront: -1.6, aura: 0.4 });
    }, subs: [[0, 0, ['"अपनी {आधी आयु}', 'उसे दान कर दो।"'], null, 0.5]] },
  { d: 7.5, draw(t, lt) { // he agrees, she lives
      forest(t); const rise = ease((lt - 3.2) / 1.5);
      lying({ ...PRAMADVARA, x: 450, y: 1090, s: 1.05, eyes: rise > 0.5 ? null : 'closed', armFront: 0.2 }, 1 - rise);
      figure({ ...RURU, x: 210, y: 1100, s: 1.1, armFront: -1.5, armBack: -1.2, aura: 0.4 });
      lifeStream(240, 900, 450, 960, t, clamp(lt / 0.6) * (1 - rise * 0.8)); flash(lt, 3.2);
      if (rise > 0.6) petals(t, 12, 9);
    }, subs: [[0, 0, ['रुरु ने एक पल भी नहीं सोचा,', 'और {हाँ} कह दी।']], [0, 0, ['धर्मराज की आज्ञा से, प्रमद्वरा', '{फिर से जीवित} हो उठी!'], null, 0.6]] },
  { d: 5, draw(t, lt) { // moral
      sky(t, 'wed'); halo(360, 450, 80, t, '#ffb06a', 0.9); petals(t); ground(1010, '#3a1a24', '#100608');
      figure({ ...RURU, x: 270, y: 1110, s: 1.15, armFront: -0.6 }); figure({ ...PRAMADVARA, x: 440, y: 1110, s: 1.1, facing: -1, armFront: -0.6 });
      bigText('सच्चा प्रेम', clamp((lt - 2) / 0.5), 640);
    }, subs: [[0, 0, ['सच्चा प्रेम, अपना', '{आधा जीवन} भी दे देता है।']]] },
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

window.COVER = { kicker: 'महाभारत की अनसुनी कथा', lines: ['पत्नी के लिए', 'दे दी {आधी उम्र!}'], bg: [0, 2],
  draw() { forest(3, 'grief', false); lying({ ...PRAMADVARA, x: 500, y: 1080, s: 1.1, eyes: 'closed', armFront: 0.2 }, 1);
    figure({ ...RURU, x: 170, y: 1100, s: 1.2, seated: true, armFront: -1.4, armBack: -1.2, aura: 0.4 }); lifeStream(190, 860, 400, 980, 3, 1); } };

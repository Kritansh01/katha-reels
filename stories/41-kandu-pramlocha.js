// Story: Rishi Kandu and the apsara Pramlocha, 907 years in "one evening" (Vishnu Purana 1.15)
THEMES.river = ['#0a1626', '#183450', '#2a5068'];
THEMES.swarga = ['#1a1236', '#3a2a66', '#6a4a8a'];
THEMES.sandhya = ['#24102e', '#6a2a44', '#d0703a'];
const KANDU = { skin: '#d9a77a', robe: '#e07b2a', robe2: '#e8a020', hair: 'topknot', beard: true };
const PRAMLOCHA = { skin: '#f2c9a0', robe: '#c23a6a', robe2: '#e87aa0', hair: 'long' };
const ARMS_UP = { armFront: -3.0, armBack: -3.05 };
const NAMASTE = { armFront: -0.85, armBack: -0.75 };

function riverbank(t, th = 'river', sun = true) {
  sky(t, th); if (sun) halo(520, 430, 80, t, th === 'sandhya' ? '#ff9a4a' : '#ffd27a', 0.9);
  hills(900, '#132838', 90, 0, 3); water(930, t); ground(1010, '#2a3a24', '#0c140c');
  for (const [x, s] of [[70, 1.2], [650, 1]]) tree(x, 1020, s);
}
function seasonTree(x, y, s, col) { rr(x - 9 * s, y - 90 * s, 18 * s, 90 * s, 4, '#3a2a1e');
  if (!col) { c.strokeStyle = '#3a2a1e'; c.lineWidth = 5 * s; for (const a of [-0.7, 0, 0.7]) { c.beginPath(); c.moveTo(x, y - 80 * s); c.lineTo(x + Math.sin(a) * 60 * s, y - 80 * s - Math.cos(a) * 60 * s); c.stroke(); } return; }
  [[0, -130, 60], [-44, -104, 44], [44, -104, 44]].forEach(([dx, dy, r]) => ell(x + dx * s, y + dy * s, r * s, r * s, col)); }
function hut(x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s);
  rr(-80, -110, 160, 110, 6, '#7a5230'); rr(-24, -70, 48, 70, 20, '#2a180c');
  c.fillStyle = '#c9a24a'; c.beginPath(); c.moveTo(-110, -100); c.lineTo(0, -190); c.lineTo(110, -100); c.fill(); c.restore(); }
function swargaThrone(t, shake) {
  sky(t, 'swarga'); halo(360, 460, 95, t, '#ffe08a', 0.9);
  for (const [x, y, s] of [[-40, 700, 1.6], [520, 650, 1.4], [200, 1040, 2.2], [-60, 1060, 2], [500, 1050, 2.1]]) cloud(x, y, s, '#d8d0f0');
  for (const x of [80, 640]) { rr(x - 22, 560, 44, 470, 6, '#e8e0f8'); rr(x - 32, 548, 64, 20, 4, GOLD2); }
  const j = shake ? Math.sin(t * 60) * 7 * shake : 0;
  c.save(); c.translate(j, 0); rr(260, 880, 200, 160, 14, '#7a2a5a'); rr(240, 860, 240, 30, 10, GOLD2); c.restore(); return j;
}
function petals(t, n = 18, seed = 4) { const r = rng(seed); for (let i = 0; i < n; i++) { const x0 = r() * 720, sp = 40 + r() * 50, ph = r() * 30;
  const y = ((t * sp + ph * 40) % 900) + 300, x = x0 + Math.sin(t * 1.5 + i) * 30; ell(x, y, 7, 4, i % 3 ? '#f48aa8' : '#ffd0dc', t + i); } }
function skyCycle(t, speed, y0 = 980) { // sun and moon racing across the sky = time passing
  for (const [ph, col, r] of [[0, '#ffd27a', 46], [Math.PI, '#e8eefc', 36]]) { const a = t * speed + ph, x = 360 - Math.cos(a) * 330, y = y0 - Math.sin(a) * 520;
    if (y < y0) { glow(x, y, r * 3, col === '#ffd27a' ? 'rgba(255,200,90,0.45)' : 'rgba(200,220,255,0.35)'); ell(x, y, r, r, col); } } }
function hourglass(x, y, s, k, t) { c.save(); c.translate(x, y); c.scale(s, s);
  rr(-70, -150, 140, 16, 6, GOLD2); rr(-70, 134, 140, 16, 6, GOLD2);
  c.fillStyle = 'rgba(220,235,255,0.18)'; c.strokeStyle = 'rgba(230,240,255,0.7)'; c.lineWidth = 4;
  c.beginPath(); c.moveTo(-56, -134); c.quadraticCurveTo(-56, -30, -6, 0); c.quadraticCurveTo(-56, 30, -56, 134); c.lineTo(56, 134); c.quadraticCurveTo(56, 30, 6, 0); c.quadraticCurveTo(56, -30, 56, -134); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#f2b53a'; const top = 1 - k; // sand
  if (top > 0.02) { c.beginPath(); c.moveTo(-50 * top, -14 - 100 * top); c.lineTo(50 * top, -14 - 100 * top); c.lineTo(4, -8); c.lineTo(-4, -8); c.fill(); }
  if (k > 0.02) { c.beginPath(); c.moveTo(-52, 130); c.quadraticCurveTo(0, 130 - 110 * k, 52, 130); c.fill(); }
  if (k < 0.99) rr(-2, -8, 4, 136, 2, `rgba(242,181,58,${0.7 + 0.3 * Math.sin(t * 20)})`);
  c.restore(); }
function bigText(txt, sub, k, y = 560) { if (k <= 0) return; c.save(); c.globalAlpha = ease(Math.min(1, k)); c.textAlign = 'center'; c.textBaseline = 'middle';
  glow(360, y, 240, 'rgba(255,200,90,0.45)'); c.font = `700 190px ${FONT}`; c.lineWidth = 14; c.strokeStyle = 'rgba(20,8,4,0.85)';
  c.strokeText(txt, 360, y); c.fillStyle = '#f7b742'; c.fillText(txt, 360, y);
  c.font = `700 44px ${FONT}`; c.lineWidth = 8; c.strokeText(sub, 360, y + 130); c.fillStyle = '#fff'; c.fillText(sub, 360, y + 130); c.restore(); }
function laughLines(x, y, t, k) { if (k <= 0) return; c.save(); c.globalAlpha = k; c.strokeStyle = '#ffd0dc'; c.lineWidth = 4; c.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const a = -0.5 + i * 0.5, r = 40 + 6 * Math.sin(t * 12 + i); c.beginPath(); c.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); c.lineTo(x + Math.cos(a) * (r + 22), y + Math.sin(a) * (r + 22)); c.stroke(); } c.restore(); }

const S = [
  { d: 7, draw(t, lt) { // hook: one evening = 907 years
      sky(t, 'night'); skyCycle(lt, 2.2 + lt * 0.8); hills(960, '#141a30', 110, 0, 2); ground(1000, '#151a2a', '#07090f');
      figure({ ...KANDU, x: 360, y: 1090, s: 1.1, seated: true, ...ARMS_UP, aura: 0.3 });
      bigText('907', 'साल', (lt - 3.6) / 0.5, 520);
    }, subs: [[0, 0, ['एक ऋषि को लगा,', 'बस {एक शाम} बीती है...'], null, 0.6], [0, 0, ['पर असल में बीत चुके थे,', '{नौ सौ सात साल!}']]] },
  { d: 5.5, draw(t, lt) { // Kandu's tapasya on the Gomti
      riverbank(t); hut(590, 1020, 0.8);
      figure({ ...KANDU, x: 300, y: 1095, s: 1.15, seated: true, ...ARMS_UP, aura: 0.35 + 0.1 * Math.sin(lt * 2) });
    }, subs: [[0, 0, ['गोमती नदी के किनारे, {महर्षि कण्डु}', 'घोर तपस्या कर रहे थे।'], 'गोमती नदी के किनारे, महर्षि कंडु घोर तपस्या कर रहे थे।']] },
  { d: 4.5, draw(t, lt) { // Indra's throne shakes
      const j = swargaThrone(t, clamp(lt / 0.6));
      c.save(); c.translate(j, 0); figure({ ...INDRA, x: 360, y: 1040, s: 1.15, seated: true, armFront: -0.4 + Math.sin(t * 40) * 0.15 * clamp(lt), armBack: 0.2 }); c.restore();
    }, subs: [[0, 0, ['उनके तप से', '{इंद्र का सिंहासन} डोलने लगा।']]] },
  { d: 5, draw(t, lt) { // Indra sends Pramlocha
      swargaThrone(t, 0);
      figure({ ...INDRA, x: 360, y: 1040, s: 1.1, seated: true, armFront: -1.5 * ease(lt / 0.6) });
      const k = ease((lt - 1.2) / 0.8);
      figure({ ...PRAMLOCHA, x: lerp(820, 560, k), y: 1110, s: 1.05, facing: -1, walk: k < 1 ? lt * 10 : null, ...(k >= 1 ? NAMASTE : {}), aura: 0.25 });
    }, subs: [[0, 0, ['इंद्र ने तप भंग करने भेजी,', 'अप्सरा {प्रम्लोचा।}']]] },
  { d: 6, draw(t, lt) { // the sage forgets his tapasya
      riverbank(t); hut(590, 1020, 0.8); petals(t, 16);
      const k = ease((lt - 1.4) / 0.8);
      figure({ ...KANDU, x: 240, y: 1095, s: 1.1, seated: true, armFront: lerp(-3.0, -0.3, k), armBack: lerp(-3.05, 0.1, k), aura: 0.35 * (1 - k) });
      figure({ ...PRAMLOCHA, x: lerp(780, 500, ease(lt / 1.2)), y: 1110, s: 1.05, facing: -1, walk: lt < 1.2 ? lt * 9 : null, aura: 0.2 });
    }, subs: [[0, 0, ['ऋषि उसकी सुंदरता में ऐसे खोए,', 'कि {तप ही भूल गए।}']]] },
  { d: 4, draw(t, lt) { // days, months, years pass
      sky(t, 'night'); skyCycle(lt, 5); ground(1000, '#1a2a22', '#0a120e');
      const seasons = ['#2f6b3a', '#d07a2a', null, '#3f8a4a', '#e0a0c0', '#2f6b3a', '#c06a2a'];
      seasonTree(500, 1010, 1.3, seasons[Math.floor(lt * 2.2) % seasons.length]);
      figure({ ...KANDU, x: 230, y: 1095, s: 1, seated: true, ...NAMASTE }); figure({ ...PRAMLOCHA, x: 340, y: 1095, s: 0.95, seated: true, facing: -1 });
      c.save(); c.textAlign = 'center'; c.font = `700 64px ${FONT}`; c.fillStyle = '#f7b742'; c.lineWidth = 8; c.strokeStyle = 'rgba(20,8,4,0.8)';
      const yrs = String(Math.floor(Math.pow(clamp(lt / 3.6), 1.6) * 900)); c.strokeText(yrs + ' साल', 360, 560); c.fillText(yrs + ' साल', 360, 560); c.restore();
    }, subs: [[0, 0, ['दिन, महीने, साल...', '{बीतते गए।}']]] },
  { d: 7.5, draw(t, lt) { // she asks to return, he says stay
      riverbank(t); hut(600, 1020, 0.8);
      figure({ ...PRAMLOCHA, x: 470, y: 1110, s: 1.05, facing: -1, armFront: lt < 3.4 ? -2.6 : -0.3, aura: 0.15 });
      figure({ ...KANDU, x: 230, y: 1100, s: 1.05, armFront: lt > 3.4 ? -1.5 : -0.2 });
      if (lt < 3.4) { c.save(); c.globalAlpha = 0.6; for (const [x, y, s] of [[380, 560, 1.2], [470, 520, 1]]) cloud(x, y, s, '#d8d0f0'); c.restore(); }
    }, subs: [[0, 0, ['प्रम्लोचा ने कई बार', '{स्वर्ग लौटने} की अनुमति माँगी,']], [0, 0, ['पर ऋषि हर बार कहते,', '"{थोड़ा और} रुको।"']]] },
  { d: 6, draw(t, lt) { // one evening he rises for sandhya
      riverbank(t, 'sandhya'); hut(600, 1020, 0.8); diya(150, 1060, t); diya(560, 1070, t + 1);
      const up = ease((lt - 0.6) / 0.4);
      if (up < 1) figure({ ...KANDU, x: 260, y: 1100, s: 1.05, seated: true, facing: 1 });
      else figure({ ...KANDU, x: 260, y: 1100, s: 1.1, armFront: -1.3 });
      figure({ ...PRAMLOCHA, x: 470, y: 1100, s: 1, seated: true, facing: -1 });
    }, subs: [[0, 0, ['फिर एक शाम', 'ऋषि अचानक उठे:']], [0, 0, ['"{संध्या} का समय हो गया,', 'मुझे पूजा करनी है।"']]] },
  { d: 7, draw(t, lt) { // she laughs
      riverbank(t, 'sandhya', false); diya(150, 1060, t);
      figure({ ...KANDU, x: 240, y: 1100, s: 1.1, armFront: -1.3 });
      const lk = clamp((lt - 0.3) / 0.3) * (lt < 3 ? 1 : 0.5);
      c.save(); c.translate(480, 1100 + Math.sin(t * 18) * 3 * lk); figure({ ...PRAMLOCHA, x: 0, y: 0, s: 1.05, facing: -1, armFront: -1.0 - 0.3 * lk, armBack: -0.6 }); c.restore();
      laughLines(470, 900, t, lk);
    }, subs: [[0, 0, ['प्रम्लोचा {हँस पड़ी।}'], null, 0.6], [0, 0, ['"आज की संध्या? आपको पता भी है,', 'कितना समय बीत गया?"']]] },
  { d: 5.5, draw(t, lt) { // the reveal
      sky(t, 'sandhya'); ground(1000, '#3a1a20', '#120608');
      bigText('907', 'साल, 6 महीने, 3 दिन', (lt - 0.2) / 0.5, 520);
      figure({ ...KANDU, x: 360, y: 1110, s: 1.15, armFront: -2.2 * ease((lt - 1.5) / 0.3), armBack: -2.0 * ease((lt - 1.5) / 0.3) });
      if (lt > 1.5 && lt < 1.8) { c.fillStyle = 'rgba(255,250,220,0.45)'; c.fillRect(0, 0, W, H + 400); }
    }, subs: [[0, 0, ['"{नौ सौ सात साल,}', 'छह महीने और तीन दिन।"'], null, 0.6]] },
  { d: 6, draw(t, lt) { // stunned
      sky(t, 'night'); glow(360, 700, 320, 'rgba(120,140,220,0.25)');
      hourglass(360, 600, 1.3, clamp(0.55 + lt / 8), t); ground(1000, '#151a2a', '#07090f');
      figure({ ...KANDU, x: 360, y: 1110, s: 1.15, seated: true, armFront: -0.4, armBack: -0.3 });
    }, subs: [[0, 0, ['ऋषि {सन्न} रह गए।']], [0, 0, ['जीवन का सबसे कीमती समय,', 'बस {मोह में बह} गया।']]] },
  { d: 8, draw(t, lt) { // farewell, and back to tapasya
      riverbank(t);
      const go = ease((lt - 1.2) / 2.4);
      c.save(); c.globalAlpha = 1 - go * 0.9; figure({ ...PRAMLOCHA, x: lerp(500, 600, go), y: lerp(1100, 560, go), s: lerp(1, 0.6, go), facing: -1, ...NAMASTE, aura: 0.3 }); c.restore();
      const sit = ease((lt - 4) / 0.6);
      if (sit < 1) figure({ ...KANDU, x: 250, y: 1100, s: 1.05, ...NAMASTE });
      else figure({ ...KANDU, x: 250, y: 1095, s: 1.1, seated: true, ...ARMS_UP, aura: 0.25 + 0.25 * ease((lt - 4.6) / 1.5) });
    }, subs: [[0, 0, ['उन्होंने स्वयं को धिक्कारा,', 'प्रम्लोचा को विदा किया,']], [0, 0, ['और फिर से', '{तप में लीन} हो गए।']]] },
  { d: 7, draw(t, lt) { // moral
      sky(t, 'night'); glow(360, 640, 300, 'rgba(255,200,110,0.25)');
      hourglass(360, 640, 1.25, clamp(lt / 7), t); ground(1010, '#151a2a', '#07090f');
    }, subs: [[0, 0, ['{सीख:} समय किसी के लिए', 'नहीं रुकता।']], [0, 0, ['ध्यान भटका, तो साल', '{पल भर में} बीत जाते हैं।']]] },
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

window.COVER = { kicker: 'विष्णु पुराण की अनसुनी कथा', lines: ['{907 साल}', 'की एक शाम!'], bg: [0, 2],
  draw() { sky(3, 'sandhya'); halo(520, 470, 80, 3, '#ff9a4a'); hills(1080, '#2a1428', 90, 0, 3); ground(1120, '#3a1a20', '#120608');
    hourglass(360, 1010, 0.9, 0.7, 0);
    figure({ ...KANDU, x: 170, y: 1200, s: 1.15, seated: true, ...ARMS_UP, aura: 0.35 });
    figure({ ...PRAMLOCHA, x: 560, y: 1210, s: 1.1, facing: -1, ...NAMASTE, aura: 0.25 }); } };

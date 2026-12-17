// Story: Jambavan, from Vamana's time to Ram and Krishna (Valmiki Ramayana Bala 17, Kishkindha 66; Bhagavata Purana 10.56)
THEMES.cosmic = ['#0a0618', '#1c1040', '#3a1a4a'];
THEMES.sea = ['#0a1626', '#183450', '#2a5068'];
THEMES.cave = ['#05040a', '#100c16', '#1a1420'];
THEMES.swarga = ['#1a1236', '#3a2a66', '#6a4a8a'];
const JAMBAVAN = { skin: '#5a3a24', robe: '#8a5a2a', robe2: '#c0903a', head: 'monkey', ear: '#4a2e1c', muzzle: '#b08a6a', crown: false };
const OLD_JAMBAVAN = { ...JAMBAVAN, skin: '#6a5040', muzzle: '#d8c8b8', ear: '#5a4030' };
const VAMANA = { skin: '#4a7ac8', robe: '#f2b53a', robe2: '#f4d060', crown: true };
const KRISHNA = { skin: '#4a7ac8', robe: '#f2b53a', robe2: '#f4d060', crown: true };
const RAM = { skin: '#4a7ac8', robe: '#f2b53a', robe2: '#e0a030', crown: true };
const JAMBAVATI = { skin: '#c89a70', robe: '#c2283a', robe2: '#e0485a', hair: 'long' };
const VANAR = { skin: '#c98a5a', robe: '#8a4a2a', robe2: '#c07040', head: 'monkey', crown: false };
const NAMASTE = { armFront: -0.85, armBack: -0.75 };

function staff(x, y) { c.strokeStyle = '#8a5a2a'; c.lineWidth = 6; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 6, y - 170); c.stroke(); }
function giant(t, k = 1) { c.save(); c.globalAlpha = k; glow(360, 600, 500, 'rgba(120,160,255,0.35)');
  figure({ ...VAMANA, x: 360, y: 1120, s: 2.6, armFront: -2.6, armBack: -0.5, aura: 0.5 }); c.restore(); }
function earthBall(x, y, r) { const g = c.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r); g.addColorStop(0, '#6ac0e0'); g.addColorStop(1, '#1a4a7a'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
  ell(x - r * 0.3, y - r * 0.1, r * 0.35, r * 0.2, '#3a9a5a'); ell(x + r * 0.3, y + r * 0.3, r * 0.25, r * 0.15, '#3a9a5a'); }
function orbit(t, lt, count = true) { const a = lt * 5, x = 360 + Math.cos(a) * 300, y = 860 + Math.sin(a) * 110, front = Math.sin(a) > 0;
  return { x, y, front, f: Math.cos(a + Math.PI / 2) > 0 ? 1 : -1, n: Math.min(21, 1 + Math.floor(lt * 5 / 6.283 * 4)) }; }
function bigText(txt, k, y = 520, size = 100) { if (k <= 0) return; c.save(); c.globalAlpha = ease(Math.min(1, k)); c.textAlign = 'center'; c.textBaseline = 'middle';
  glow(360, y, 240, 'rgba(255,200,90,0.4)'); c.font = `700 ${size}px ${FONT}`; c.lineWidth = 14; c.strokeStyle = 'rgba(20,8,4,0.9)'; c.strokeText(txt, 360, y); c.fillStyle = '#f7b742'; c.fillText(txt, 360, y); c.restore(); }
function gem(x, y, t, s = 1) { glow(x, y, 80 * s, 'rgba(255,90,90,0.6)'); c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#ff4a5a'; c.beginPath(); c.moveTo(0, -24); c.lineTo(18, -6); c.lineTo(0, 24); c.lineTo(-18, -6); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,220,220,0.8)'; c.beginPath(); c.moveTo(0, -24); c.lineTo(6, -6); c.lineTo(-6, -6); c.fill(); c.restore(); }
function caveBg(t) { sky(t, 'cave'); c.fillStyle = '#1e1824'; c.fillRect(0, 0, W, H + 400);
  c.fillStyle = '#0c0a10'; c.beginPath(); c.moveTo(0, 380); c.quadraticCurveTo(360, 160, 720, 380); c.lineTo(720, 0); c.lineTo(0, 0); c.fill(); ground(1000, '#2a2230', '#0c0a10'); }
function dayCounter(n, y = 560) { c.save(); c.textAlign = 'center'; c.font = `700 56px ${FONT}`; c.lineWidth = 8; c.strokeStyle = 'rgba(8,8,20,0.9)'; const s = n + ' दिन...';
  c.strokeText(s, 360, y); c.fillStyle = '#f7b742'; c.fillText(s, 360, y); c.restore(); }
function clash(x, y, t, k) { if (k <= 0) return; c.save(); c.globalAlpha = k; for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28 + t * 2; c.strokeStyle = '#ffe08a'; c.lineWidth = 4; c.beginPath(); c.moveTo(x + Math.cos(a) * 20, y + Math.sin(a) * 20); c.lineTo(x + Math.cos(a) * 60, y + Math.sin(a) * 60); c.stroke(); } c.restore(); }
function flash(lt, at, col = 'rgba(255,250,230,0.5)') { if (lt > at && lt < at + 0.3) { c.fillStyle = col; c.fillRect(0, 0, W, H + 400); } }

const S = [
  { d: 7, draw(t, lt) { // hook
      const m = ease((lt - 3.2) / 0.6);
      if (m < 1) { sky(t, 'night'); halo(360, 460, 80, t, '#ffd27a', 0.8); ground(1010, '#1a2030', '#080a10'); figure({ ...OLD_JAMBAVAN, x: 340, y: 1110, s: 1.3, armFront: -0.5 }); staff(400, 1100); }
      if (m > 0) { c.save(); c.globalAlpha = m; sky(t, 'cosmic'); giant(t); const o = orbit(t, lt); figure({ ...JAMBAVAN, x: o.x, y: o.y + 200, s: 0.8, facing: o.f, walk: lt * 12 }); c.restore(); }
    }, subs: [[0, 0, ['ये वीर इतने प्राचीन थे, कि इन्होंने', '{वामन भगवान} की परिक्रमा की थी...']], [0, 0, ['और {श्री कृष्ण} से', 'युद्ध भी किया!'], null, 0.6]] },
  { d: 6.5, draw(t, lt) { // who
      sky(t, 'swarga'); halo(360, 470, 100, t, '#ffe08a', 1); for (const [x, y, s] of [[-40, 1050, 2.2], [460, 1060, 2.4]]) cloud(x, y, s, '#d8d0f0');
      figure({ ...JAMBAVAN, x: 360, y: 1110, s: 1.3, armFront: -1.2, aura: 0.4 * clamp(lt / 1) });
    }, subs: [[0, 0, ['ये हैं ऋक्षराज {जाम्बवान},', 'भालुओं के राजा।']], [0, 0, ['इनका जन्म हुआ था,', 'ब्रह्मा जी की {जम्हाई} से!']]] },
  { d: 6, draw(t, lt) { // Vamana grows
      sky(t, 'cosmic'); const g = ease(lt / 2.5); earthBall(170, 360, 50);
      if (g < 0.4) figure({ ...VAMANA, x: 360, y: 1110, s: 0.8 + g * 2, ...NAMASTE, aura: 0.4 }); else giant(t, clamp((g - 0.3) / 0.3));
    }, subs: [[0, 0, ['सतयुग में, जब {वामन भगवान} ने', 'विराट रूप धरकर']], [0, 0, ['{तीन पग} में', 'तीनों लोक नाप लिए...']]] },
  { d: 6.5, draw(t, lt) { // 21 parikrama
      sky(t, 'cosmic'); const o = orbit(t, lt);
      if (!o.front) figure({ ...JAMBAVAN, x: o.x, y: o.y + 200, s: 0.8, facing: o.f, walk: lt * 12 });
      giant(t); if (o.front) figure({ ...JAMBAVAN, x: o.x, y: o.y + 200, s: 0.8, facing: o.f, walk: lt * 12 });
      bigText(o.n + ' परिक्रमा', clamp((lt - 0.4) / 0.4), 380, 76);
    }, subs: [[0, 0, ['तब युवा जाम्बवान ने पलक झपकते', 'उनकी {21 परिक्रमा} कर डालीं!'], null, 0.5]] },
  { d: 7, draw(t, lt) { // treta, the sea
      sky(t, 'sea'); halo(560, 420, 70, t, '#ff9a4a', 0.8); water(880, t); ground(1040, '#3a3424', '#14100a');
      for (const [x, f] of [[80, 1], [600, -1], [520, -1]]) figure({ ...VANAR, x, y: 1130, s: 0.85, facing: f, armFront: -0.4 });
      figure({ ...OLD_JAMBAVAN, x: 230, y: 1130, s: 1.0, armFront: -0.3 }); staff(280, 1125);
      figure({ ...HANUMAN, x: 390, y: 1130, s: 1.0, facing: -1, seated: true, armFront: -0.3, eyes: 'down' });
    }, subs: [[0, 0, ['फिर आया {त्रेता युग।}']], [0, 0, ['सीता की खोज में, वानर सेना', '{समुद्र} किनारे हार मानकर बैठ गई।']]] },
  { d: 6, draw(t, lt) { // old and weak
      sky(t, 'sea'); water(880, t); ground(1040, '#3a3424', '#14100a');
      figure({ ...OLD_JAMBAVAN, x: 300, y: 1130, s: 1.25, armFront: -0.9, eyes: 'down' }); staff(360, 1125);
    }, subs: [[0, 0, ['बूढ़े जाम्बवान बोले, "अब मुझमें', 'पहले जैसी {शक्ति} नहीं रही..."'], null, 0.4]] },
  { d: 7, draw(t, lt) { // reminds Hanuman
      sky(t, 'sea'); halo(560, 420, 70, t, '#ff9a4a', 0.8); water(880, t); ground(1040, '#3a3424', '#14100a');
      figure({ ...OLD_JAMBAVAN, x: 180, y: 1130, s: 1.0, armFront: -1.6 }); staff(230, 1125);
      const g = ease((lt - 2) / 2.5); figure({ ...HANUMAN, x: 450, y: 1130, s: 1.0 + g * 0.5, facing: -1, armFront: g > 0.5 ? -2.8 : -0.4, armBack: g > 0.5 ? -2.6 : 0.1, aura: 0.2 + g * 0.6, t });
    }, subs: [[0, 0, ['और उन्होंने {हनुमान} को', 'उनकी भूली हुई शक्तियाँ याद दिलाईं।']], [0, 0, ['और हनुमान', '{लंका} की ओर उड़ चले!']]] },
  { d: 7.5, draw(t, lt) { // dvapar, Syamantaka fight
      caveBg(t); gem(360, 640, t, 1); const k = Math.sin(lt * 4);
      figure({ ...KRISHNA, x: 250 + k * 14, y: 1110, s: 1.15, armFront: -1.6, aura: 0.4 }); figure({ ...JAMBAVAN, x: 470 - k * 14, y: 1110, s: 1.25, facing: -1, armFront: -1.7 });
      clash(360, 900, t, clamp((lt - 1) / 0.4)); flash(lt, 4.5);
    }, subs: [[0, 0, ['फिर {द्वापर युग} में,', 'स्यमंतक मणि के लिए...']], [0, 0, ['वे स्वयं {श्री कृष्ण} से', 'युद्ध कर बैठे!']]] },
  { d: 7, draw(t, lt) { // 28 days, recognition
      caveBg(t); const n = 1 + Math.floor(clamp(lt / 3) * 27), rec = ease((lt - 3.6) / 0.8);
      if (rec < 1) { const k = Math.sin(lt * 4) * (1 - rec); figure({ ...KRISHNA, x: 250 + k * 14, y: 1110, s: 1.15, armFront: -1.6, aura: 0.4 }); clash(360, 900, t, 1 - rec); dayCounter(n); }
      if (rec > 0) { c.save(); c.globalAlpha = rec; glow(250, 800, 300, 'rgba(255,220,140,0.5)'); halo(250, 720, 60, t, '#ffe08a', 0.9); figure({ ...RAM, x: 250, y: 1110, s: 1.2, armFront: -1.3, aura: 0.6 }); c.restore(); }
      figure({ ...JAMBAVAN, x: 470, y: 1110, s: 1.25, facing: -1, ...(rec > 0.3 ? NAMASTE : { armFront: -1.7 }), seated: rec > 0.6 });
    }, subs: [[0, 0, ['{28 दिन} तक युद्ध चला।']], [0, 0, ['फिर उन्होंने पहचाना,', '"ये तो {मेरे प्रभु राम} हैं!"'], null, 0.6]] },
  { d: 6.5, draw(t, lt) { // gives the gem and his daughter
      caveBg(t); glow(360, 800, 400, 'rgba(255,220,140,0.3)');
      figure({ ...KRISHNA, x: 500, y: 1110, s: 1.15, facing: -1, armFront: -1.2, aura: 0.4 });
      figure({ ...JAMBAVAN, x: 170, y: 1110, s: 1.15, armFront: -1.3 }); figure({ ...JAMBAVATI, x: 330, y: 1110, s: 1.0, ...NAMASTE });
      gem(lerp(240, 420, clamp(lt / 2.5)), 880, t, 0.7);
    }, subs: [[0, 0, ['उन्होंने मणि और अपनी पुत्री', '{जाम्बवती}, कृष्ण को सौंप दी।']], [0, 0, ['सतयुग से द्वापर तक,', 'ऐसे थे {चिरंजीवी जाम्बवान!}']]] },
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

window.COVER = { kicker: 'रामायण से महाभारत तक', lines: ['राम के साथी, जिन्होंने', '{कृष्ण से युद्ध} किया!'], bg: [0, 2],
  draw() { caveBg(3); gem(360, 760, 3, 0.9); figure({ ...KRISHNA, x: 240, y: 1110, s: 1.25, armFront: -1.6, aura: 0.4 }); figure({ ...JAMBAVAN, x: 480, y: 1110, s: 1.35, facing: -1, armFront: -1.7 }); clash(360, 890, 3, 1); } };

// Story: why Tulsi is never offered to Ganesha (Brahma Vaivarta Purana, Ganapati Khanda; popular telling)
THEMES.river = ['#0a1626', '#183450', '#2a5068'];
THEMES.ember = ['#1a0b0f', '#4a1a1c', '#6b2a22'];
THEMES.wed = ['#1a0c1e', '#3a1a36', '#6a2a3a'];
const TULSI = { skin: '#f2c9a0', robe: '#2e7d4f', robe2: '#5ab08a', hair: 'long' };
const RIDDHI = { skin: '#f2c9a0', robe: '#c2283a', robe2: '#e0485a', hair: 'long' };
const SIDDHI = { skin: '#f2c9a0', robe: '#d08a20', robe2: '#f0b040', hair: 'long' };
const ASURA = { skin: '#4a3a6a', robe: '#2a1a3a', robe2: '#8a2a2a', crown: true };
const NAMASTE = { armFront: -0.85, armBack: -0.75 };

function riverbank(t, th = 'river') { sky(t, th); halo(540, 420, 80, t, th === 'ember' ? '#ff7a4a' : '#ffd27a', 0.9); hills(880, '#132838', 90, 0, 3); water(900, t); ground(1040, '#2a3a24', '#0c140c');
  for (const x of [60, 680]) tree(x, 1050, 1.1); }
function tulsiPlant(x, y, s = 1, k = 1) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.translate(x, y); c.scale(s, s);
  rr(-46, -50, 92, 50, 6, '#b0603a'); rr(-52, -58, 104, 14, 4, '#c8784a'); c.strokeStyle = '#3a6a2a'; c.lineWidth = 4;
  for (const a of [-0.5, -0.2, 0.1, 0.4]) { c.beginPath(); c.moveTo(0, -56); c.lineTo(Math.sin(a) * 70, -56 - Math.cos(a) * 110); c.stroke(); }
  const r = rng(3); for (let i = 0; i < 40; i++) { const a = (r() - 0.5) * 1.2, d = 30 + r() * 90; ell(Math.sin(a) * d, -56 - Math.cos(a) * d, 9, 5, i % 3 ? '#3a9a4a' : '#5ab05a', a + 1); }
  for (let i = 0; i < 4; i++) ell(Math.sin(-0.5 + i * 0.3) * 70, -170 - Math.cos(i) * 6, 4, 14, '#7a4a8a'); c.restore(); }
function lightning(x1, y1, x2, y2, k, seed = 1) { if (k <= 0) return; const r = rng(seed + Math.floor(k * 6));
  c.save(); c.globalAlpha = Math.min(1, k); glow(x2, y2, 140, 'rgba(255,120,80,0.55)');
  c.strokeStyle = '#fff0e0'; c.lineWidth = 6; c.shadowColor = '#ff7040'; c.shadowBlur = 20; c.beginPath(); c.moveTo(x1, y1);
  for (let i = 1; i < 8; i++) { const tt = i / 8; c.lineTo(lerp(x1, x2, tt) + (r() - 0.5) * 40, lerp(y1, y2, tt) + (r() - 0.5) * 40); }
  c.lineTo(x2, y2); c.stroke(); c.restore(); }
function flash(lt, at, col = 'rgba(255,240,230,0.5)') { if (lt > at && lt < at + 0.3) { c.fillStyle = col; c.fillRect(0, 0, W, H + 400); } }
function tears(x, y, t) { for (let i = 0; i < 2; i++) { const p = (t * 1.2 + i * 0.5) % 1; ell(x + i * 4, y + p * 40, 3, 5, `rgba(170,210,255,${1 - p})`); } }
function petals(t, n = 14, seed = 4) { const r = rng(seed); for (let i = 0; i < n; i++) { const x0 = r() * 720, sp = 40 + r() * 50, ph = r() * 30;
  const y = ((t * sp + ph * 40) % 900) + 300, x = x0 + Math.sin(t * 1.5 + i) * 30; ell(x, y, 7, 4, i % 3 ? '#f48a3a' : '#ffd24a', t + i); } }
function crossMark(x, y, k) { if (k <= 0) return; c.save(); c.globalAlpha = k; c.strokeStyle = '#ff3a3a'; c.lineWidth = 14; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x - 70, y - 70); c.lineTo(x + 70, y + 70); c.moveTo(x + 70, y - 70); c.lineTo(x - 70, y + 70); c.stroke(); c.restore(); }
function bigText(txt, k, y = 520, size = 100) { if (k <= 0) return; c.save(); c.globalAlpha = ease(Math.min(1, k)); c.textAlign = 'center'; c.textBaseline = 'middle';
  glow(360, y, 240, 'rgba(255,200,90,0.4)'); c.font = `700 ${size}px ${FONT}`; c.lineWidth = 14; c.strokeStyle = 'rgba(20,8,4,0.9)'; c.strokeText(txt, 360, y); c.fillStyle = '#f7b742'; c.fillText(txt, 360, y); c.restore(); }
function ganeshSeated(x, s = 1.15, o = {}) { figure({ ...GANESH, x, y: 1110, s, seated: true, ...NAMASTE, eyes: 'closed', aura: 0.3, ...o }); }

const S = [
  { d: 7, draw(t, lt) { // hook
      riverbank(t); ganeshSeated(470, 1.15, { facing: -1, eyes: null, armFront: -0.4, armBack: 0.1 });
      tulsiPlant(200, 1110, 1.0); crossMark(200, 960, clamp((lt - 2) / 0.4));
    }, subs: [[0, 0, ['गणेश जी को कभी', '{तुलसी} क्यों नहीं चढ़ाई जाती?']], [0, 0, ['इसके पीछे है,', 'एक {श्राप} की कहानी!'], null, 0.5]] },
  { d: 5, draw(t, lt) { // Ganesha meditating
      riverbank(t); ganeshSeated(360, 1.25);
    }, subs: [[0, 0, ['एक बार युवा गणेश जी, गंगा तट पर', '{ध्यान} में बैठे थे।']]] },
  { d: 6, draw(t, lt) { // Tulsi arrives
      riverbank(t); ganeshSeated(480); const k = clamp(lt / 3);
      figure({ ...TULSI, x: lerp(-40, 220, k), y: 1110, s: 1.05, walk: k < 1 ? lt * 7 : null, armFront: -0.5 });
    }, subs: [[0, 0, ['वहाँ से गुज़रीं {तुलसी},', 'धर्मध्वज राजा की पुत्री,']], [0, 0, ['जो योग्य {वर} की', 'खोज में थीं।']]] },
  { d: 6, draw(t, lt) { // proposal
      riverbank(t); ganeshSeated(480, 1.15, { eyes: lt > 2.6 ? null : 'closed' }); figure({ ...TULSI, x: 220, y: 1110, s: 1.05, armFront: -1.4 });
      if (lt > 1) { const r = rng(2); c.save(); c.globalAlpha = clamp((lt - 1) / 0.5); for (let i = 0; i < 5; i++) { const p = (t * 0.5 + r()) % 1; c.fillStyle = '#ff6a8a'; c.font = `28px ${FONT}`; c.fillText('♥', 250 + r() * 60, 860 - p * 120); } c.restore(); }
    }, subs: [[0, 0, ['गणेश जी का रूप देखकर, उन्होंने', 'उनसे {विवाह का प्रस्ताव} रख दिया।']]] },
  { d: 6, draw(t, lt) { // refusal
      riverbank(t); figure({ ...GANESH, x: 480, y: 1110, s: 1.15, facing: -1, armFront: -1.3 }); figure({ ...TULSI, x: 220, y: 1110, s: 1.05, armFront: -0.3, eyes: lt > 3 ? 'down' : null });
    }, subs: [[0, 0, ['गणेश जी बोले, "मैं', '{ब्रह्मचारी} हूँ...']], [0, 0, ['मैं विवाह', '{नहीं} करूँगा।"'], null, 0.5]] },
  { d: 6.5, draw(t, lt) { // Tulsi's curse
      riverbank(t, 'ember'); const hit = 3.2;
      figure({ ...GANESH, x: 480, y: 1110, s: 1.15, facing: -1, armFront: -0.3 }); figure({ ...TULSI, x: 220, y: 1110, s: 1.05, armFront: -1.8, aura: lt > hit ? 0.35 : 0.1 });
      lightning(260, 880, 460, 920, lt > hit ? 1 - (lt - hit) / 2.5 : 0, 2); flash(lt, hit);
    }, subs: [[0, 0, ['अपमान से आहत तुलसी ने', '{श्राप} दे दिया,']], [0, 0, ['"तुम्हारे एक नहीं,', '{दो विवाह} होंगे!"'], null, 0.6]] },
  { d: 8, draw(t, lt) { // Ganesha's counter-curse
      riverbank(t, 'ember'); const hit = 2.0;
      figure({ ...GANESH, x: 480, y: 1110, s: 1.15, facing: -1, armFront: -1.8, aura: lt > hit ? 0.4 : 0.15 }); figure({ ...TULSI, x: 220, y: 1110, s: 1.05, armFront: -0.3 });
      lightning(440, 900, 250, 920, lt > hit ? 1 - (lt - hit) / 2.5 : 0, 5); flash(lt, hit);
      c.save(); c.globalAlpha = 0.85 * clamp((lt - 4.6) / 0.5); figure({ ...ASURA, x: 120, y: 760, s: 0.7, armFront: -1.0 }); c.restore(); tulsiPlant(330, 760, 0.6, clamp((lt - 5.8) / 0.5));
    }, subs: [[0, 0, ['गणेश जी ने भी कहा,', '"तुम्हारा विवाह एक {असुर} से होगा,']], [0, 0, ['और तुम एक', '{पौधा} बन जाओगी!"'], null, 0.6]] },
  { d: 7.5, draw(t, lt) { // apology and blessing
      riverbank(t); figure({ ...GANESH, x: 480, y: 1110, s: 1.15, facing: -1, armFront: -1.4, aura: 0.4 });
      figure({ ...TULSI, x: 220, y: 1100, s: 1.05, seated: true, ...NAMASTE, eyes: 'down' }); if (lt < 3) tears(232, 880, t);
      c.save(); c.globalAlpha = clamp((lt - 3.5) / 0.6); halo(200, 440, 60, t, '#ffe08a', 0.8); figure({ skin: '#4a7ac8', robe: '#f2b53a', robe2: '#f4d060', crown: true, x: 200, y: 700, s: 0.7, armFront: -1.2, aura: 0.5 }); c.restore();
    }, subs: [[0, 0, ['तुलसी रो पड़ीं,', 'और {क्षमा} माँगी।']], [0, 0, ['गणेश जी बोले, "तुम {विष्णु जी}', 'को सबसे प्रिय रहोगी..."']]] },
  { d: 5.5, draw(t, lt) { // never in my worship
      riverbank(t); figure({ ...GANESH, x: 470, y: 1110, s: 1.2, facing: -1, armFront: -1.4, aura: 0.3 });
      tulsiPlant(200, 1110, 1.0); crossMark(200, 960, clamp((lt - 2.2) / 0.4));
    }, subs: [[0, 0, ['"पर मेरी पूजा में,', '{तुलसी कभी नहीं} चढ़ेगी।"'], null, 0.6]] },
  { d: 7, draw(t, lt) { // both curses came true
      sky(t, 'wed'); halo(360, 440, 80, t, '#ffb06a', 0.8); petals(t); ground(1010, '#3a1a24', '#100608');
      figure({ ...RIDDHI, x: 200, y: 1110, s: 1.0, ...NAMASTE }); figure({ ...GANESH, x: 360, y: 1110, s: 1.15, armFront: -1.0, aura: 0.3 }); figure({ ...SIDDHI, x: 520, y: 1110, s: 1.0, facing: -1, ...NAMASTE });
    }, subs: [[0, 0, ['आगे चलकर तुलसी का विवाह', 'असुर {शंखचूड़} से हुआ...']], [0, 0, ['और गणेश जी के हुए दो विवाह,', '{रिद्धि और सिद्धि} से।']]] },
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

window.COVER = { kicker: 'ब्रह्मवैवर्त पुराण की कथा', lines: ['गणेश जी को तुलसी', 'क्यों {नहीं चढ़ती?}'], bg: [0, 2],
  draw() { riverbank(3); figure({ ...GANESH, x: 480, y: 1110, s: 1.25, facing: -1, armFront: -1.4, aura: 0.3 }); tulsiPlant(200, 1110, 1.05); crossMark(200, 955, 1); } };

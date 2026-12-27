// Story: rishis curse young Hanuman to forget his powers until reminded; Jambavan reminds him before the ocean leap (Valmiki Ramayana, Uttara Kanda 36; Kishkindha Kanda 66-67)
THEMES.ashram = ['#0e1a1a', '#1e3a34', '#3a5a3a'];
THEMES.sea = ['#0a1428', '#1a3050', '#3a6a8a'];
THEMES.dawn = ['#1a1020', '#5a2a3a', '#d07a3a'];
const RISHI = { skin: '#e8b88a', robe: '#f4f1e0', robe2: '#e8a020', hair: 'topknot', beard: true };
const RISHI2 = { skin: '#e0b088', robe: '#f0e0c0', robe2: '#c08040', hair: 'topknot', beard: true };
const JAMBAVAN = { skin: '#3a2a1e', robe: '#6a4a2a', robe2: '#4a3a2a', head: 'monkey', muzzle: '#7a5a42', ear: '#4a3a2a', crown: false };
const VANAR = { skin: '#b07a4a', robe: '#3a6a3a', robe2: '#2a4a2a', head: 'monkey', crown: false, tail: true };
window.TOPLINE = 'हनुमान जी को {श्राप}? 😱';

function ashram(t) { sky(t, 'ashram'); halo(360, 470, 80, t, '#ffd27a', 0.8); hills(900, '#183028', 40, 0, 1); tree(90, 1010, 1.3); tree(640, 1000, 1.1); ground(990, '#2a3a24', '#0e140c'); }
function havan(x, y, t, k = 1) { rr(x - 50, y - 30, 100, 30, 6, '#7a4a2a'); glow(x, y - 50, 90 * k, 'rgba(255,150,50,0.6)'); for (let i = 0; i < 3; i++) { const f = k * (1 + 0.2 * Math.sin(t * 13 + i * 2)); c.fillStyle = i ? '#ffcf5a' : '#ff8a3a'; c.beginPath(); c.moveTo(x - 30 + i * 30, y - 30); c.quadraticCurveTo(x - 40 + i * 30, y - 60 * f, x - 30 + i * 30, y - 80 * f); c.quadraticCurveTo(x - 20 + i * 30, y - 60 * f, x - 30 + i * 30, y - 30); c.fill(); } }
function bits(x, y, t, k) { if (k <= 0) return; for (let i = 0; i < 8; i++) { const a = i * 0.8, d = k * 140; ell(x + Math.cos(a) * d, y - Math.abs(Math.sin(a)) * d * 0.8 + k * k * 60, 6, 6, i % 2 ? '#e0b040' : '#8a5a2a'); } }
function sea(t) { sky(t, 'sea'); halo(360, 470, 80, t, '#ffd27a', 0.7); water(990, t); c.fillStyle = '#c9a46a'; c.beginPath(); c.moveTo(0, 985); c.lineTo(520, 985); c.quadraticCurveTo(580, 1060, 520, 1200); c.lineTo(0, 1200); c.fill(); }
function shake(lt, at, amt = 12, d = 0.35) { if (lt > at && lt < at + d) c.translate((Math.random() - 0.5) * amt, (Math.random() - 0.5) * amt); }
function flash(lt, at, col = 'rgba(255,250,230,0.6)') { if (lt > at && lt < at + 0.25) { c.fillStyle = col; c.fillRect(0, 0, W, H + 400); } }
function bigText(txt, k, y = 520, size = 100) { if (k <= 0) return; c.save(); c.globalAlpha = ease(Math.min(1, k)); c.textAlign = 'center'; c.textBaseline = 'middle'; glow(360, y, 240, 'rgba(255,200,90,0.4)'); c.font = `700 ${size}px ${FONT}`; c.lineWidth = 14; c.strokeStyle = 'rgba(20,8,4,0.9)'; c.strokeText(txt, 360, y); c.fillStyle = '#f7b742'; c.fillText(txt, 360, y); c.restore(); }

const S = [
  { d: 5, draw(t, lt) { // hook
      sea(t); figure({ ...HANUMAN, item: null, x: 360, y: 1110, s: 1.35, seated: true, eyes: 'down', t }); c.save(); c.globalAlpha = clamp((lt - 2.4) / 0.4); c.font = `700 90px ${FONT}`; c.fillStyle = '#f7b742'; c.textAlign = 'center'; c.fillText('?', 470, 800); c.restore();
    }, subs: [[0, 0, ['हनुमान जी अपनी ही शक्तियां,', '{भूल} क्यों गए थे?']], [0, 0, ['इसके पीछे था,', '{ऋषियों का श्राप!}']]] },
  { d: 5.5, draw(t, lt) { // naughty child
      ashram(t); const x = 200 + Math.sin(lt * 2) * 140, y = 1110 - Math.abs(Math.sin(lt * 4)) * 80;
      figure({ ...RISHI, x: 560, y: 1110, s: 1.1, facing: -1, seated: true, eyes: 'closed', armFront: -1.2 }); havan(450, 1120, t); figure({ ...BAL_HANUMAN, x, y, s: 0.9, armFront: -2.4, armBack: -2.2, mouth: 1, t });
    }, subs: [[0, 0, ['बचपन में बाल हनुमान,', 'बहुत {नटखट} थे।']], [0, 0, ['ऋषियों के आश्रम में,', '{उत्पात} मचाते रहते।']]] },
  { d: 4.5, draw(t, lt) { // havoc
      ashram(t); shake(lt, 0.8, 14, 1.5); havan(420, 1120, t, 0.4); bits(420, 1080, t, clamp((lt - 0.6) / 1.2));
      figure({ ...BAL_HANUMAN, x: 300, y: 1060, s: 0.95, armFront: -2.6, armBack: -2.4, mouth: 1, t }); figure({ ...RISHI2, x: 580, y: 1110, s: 1.1, facing: -1, armFront: -2.3, armBack: -2.1, mouth: 1 });
    }, subs: [[0, 0, ['यज्ञ की सामग्री बिखेर देते,', '{पेड़ उखाड़} देते।']]] },
  { d: 6, draw(t, lt) { // curse
      ashram(t); const k = clamp((lt - 0.8) / 0.5); figure({ ...RISHI, x: 220, y: 1110, s: 1.15, armFront: -1.6, aura: 0.4 * k }); figure({ ...RISHI2, x: 120, y: 1110, s: 1.05, armFront: -1.4 });
      glow(500, 960, 200 * k, 'rgba(150,180,255,0.45)'); figure({ ...BAL_HANUMAN, x: 500, y: 1110, s: 0.95, facing: -1, eyes: k > 0.5 ? 'down' : null, t }); flash(lt, 0.8, 'rgba(180,200,255,0.4)');
    }, subs: [[0, 0, ['तब ऋषियों ने श्राप दिया,', '{"तुम अपनी शक्ति भूल जाओगे!"}']], [0, 0, ['"जब तक कोई तुम्हें', '{याद न दिलाए।}"']]] },
  { d: 6, draw(t, lt) { // ocean shore, Jambavan reminds
      sea(t); for (const [x, s] of [[60, 0.8], [150, 0.8]]) figure({ ...VANAR, x, y: 1110, s, seated: true, eyes: 'down', t });
      figure({ ...HANUMAN, item: null, x: 320, y: 1110, s: 1.15, seated: lt < 3, eyes: lt < 3 ? 'down' : null, aura: lt > 3 ? 0.6 : 0, t }); figure({ ...JAMBAVAN, x: 480, y: 1110, s: 1.1, facing: -1, armFront: lt > 3 ? -1.6 : -0.4 });
    }, subs: [[0, 0, ['बरसों बाद, समुद्र किनारे', 'सब {निराश} बैठे थे।']], [0, 0, ['तब {जाम्बवान} ने उन्हें,', 'उनकी शक्ति {याद दिलाई!}']]] },
  { d: 6, draw(t, lt) { // the leap
      sea(t); const k = clamp((lt - 0.5) / 4); const x = lerp(200, 640, k), y = lerp(1110, 1110, k) - Math.sin(k * Math.PI) * 300;
      glow(x, y - 150, 260, 'rgba(255,200,110,0.5)'); figure({ ...HANUMAN, x, y, s: 1.1 + Math.sin(k * Math.PI) * 0.3, armFront: -2.8, armBack: -2.7, aura: 0.6, t }); bigText('जय बजरंगबली', clamp((lt - 4) / 0.5), 560, 76); shake(lt, 0.5, 16);
    }, subs: [[0, 0, ['और हनुमान जी ने, {सौ योजन का समुद्र}', 'एक छलांग में पार कर लिया!']]] },
  { d: 4, end: true, outro: 'ये कथा उस दोस्त को भेजिए जो हनुमान भक्त है, और फॉलो करें कथा संस्कार।', draw(t, lt) {
      sky(t, 'night'); halo(360, 520, 120, t);
      c.save(); c.globalAlpha = ease(lt / 0.5); c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = `700 40px ${FONT}`; c.fillStyle = '#fff'; c.fillText('हनुमान भक्त दोस्त को भेजिए 🚩', 360, 800);
      c.font = `700 58px ${FONT}`; c.fillStyle = '#f7b742'; c.fillText('Follow करें ♥', 360, 885);
      c.font = `700 26px ${FONT}`; c.fillStyle = '#ddd'; c.fillText(HANDLE.toUpperCase(), 360, 955); c.restore();
    }, subs: [] },
];
let _t = 0;
for (const sc of S) { sc.a = _t; sc.b = _t + sc.d; _t = sc.b; const n = sc.subs.length, slot = (sc.d - 0.4) / Math.max(n, 1);
  sc.subs.forEach((sb, i) => { sb[0] = 0.3 + i * slot; sb[1] = 0.3 + (i + 1) * slot - 0.1; }); }
window.SCENES = S; window.DURATION = _t;

window.COVER = { kicker: 'रामायण की कथा', lines: ['हनुमान जी को', 'क्यों मिला {श्राप?}'], bg: [0, 2],
  draw() { sea(3); figure({ ...HANUMAN, item: null, x: 360, y: 1110, s: 1.4, seated: true, eyes: 'down', t: 3 }); } };

// Story: How Dashagriva got the name "Ravana" (Valmiki Ramayana, Uttara Kanda 16)
THEMES.ember = ['#1a0b0f', '#4a1a1c', '#6b2a22'];
THEMES.cosmic = ['#0a0a1e', '#24184a', '#4a2a6a'];
const RAVAN = { skin: '#a87a90', robe: '#3a0a3a', robe2: '#1a0a1a', crown: true, eyeCol: '#ff4a2a' };
window.TOPLINE = 'रावण का {असली नाम} 😱';
function tenHeads(x, y, s, f = 1) { const hy = y - 168 * s; for (let i = 4; i >= 1; i--) for (const sd of [-1, 1]) { const hx = x + sd * i * 34 * s; ell(hx, hy + i * 4 * s, 22 * s, 24 * s, '#8a5a74'); ell(hx - 6 * s, hy - 2 * s + i * 4 * s, 3 * s, 3 * s, '#ff4a2a'); ell(hx + 6 * s, hy - 2 * s + i * 4 * s, 3 * s, 3 * s, '#ff4a2a'); rr(hx - 14 * s, hy - 30 * s + i * 4 * s, 28 * s, 10 * s, 3 * s, GOLD2); } }
function ravan(x, y, s, o = {}) { tenHeads(x, y, s); figure({ ...RAVAN, x, y, s, ...o }); }
function mountain(x, y, w, h) { c.fillStyle = '#4a4a6a'; c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x - w * 0.15, y - h); c.lineTo(x + w * 0.05, y - h * 0.85); c.lineTo(x + w * 0.2, y - h * 1.05); c.lineTo(x + w / 2, y); c.fill();
  c.fillStyle = '#eef2ff'; c.beginPath(); c.moveTo(x - w * 0.25, y - h * 0.7); c.lineTo(x - w * 0.15, y - h); c.lineTo(x + w * 0.05, y - h * 0.85); c.lineTo(x + w * 0.2, y - h * 1.05); c.lineTo(x + w * 0.3, y - h * 0.75); c.lineTo(x + w * 0.1, y - h * 0.65); c.lineTo(x - w * 0.05, y - h * 0.72); c.fill(); }
function shake(lt, at, amt = 14, d = 0.4) { if (lt > at && lt < at + d) c.translate((Math.random() - 0.5) * amt, (Math.random() - 0.5) * amt); }
function flash(lt, at, col = 'rgba(255,250,230,0.6)') { if (lt > at && lt < at + 0.25) { c.fillStyle = col; c.fillRect(0, 0, W, H + 400); } }
function tag(txt, x, y, k, col = '#ffd27a') { if (k <= 0) return; c.save(); c.globalAlpha = k; c.font = `700 44px ${FONT}`; c.textAlign = 'center'; const w = c.measureText(txt).width + 34; rr(x - w / 2, y - 34, w, 60, 14, 'rgba(10,6,14,0.78)'); c.fillStyle = col; c.fillText(txt, x, y + 10); c.restore(); }
function sword(x, y, k) { if (k <= 0) return; c.save(); c.globalAlpha = k; glow(x, y, 160, 'rgba(200,220,255,0.6)'); c.translate(x, y); c.rotate(-0.5); rr(-6, -170, 12, 170, 4, '#dfe8ff'); c.fillStyle = '#dfe8ff'; c.beginPath(); c.moveTo(-6, -170); c.quadraticCurveTo(30, -150, 6, -200); c.fill(); rr(-30, 0, 60, 12, 4, GOLD2); rr(-6, 12, 12, 50, 4, '#6a3a1a'); c.restore(); }

const S = [
  { d: 5, draw(t, lt) { // hook
      sky(t, 'ember'); ground(1000, '#2a1418', '#0a0406'); ravan(360, 1110, 1.3, { armFront: -2.4, armBack: -2.2, mouth: 1 }); tag('रावण = ?', 360, 520, clamp((lt - 1.5) / 0.3)); shake(lt, 1.5, 12);
    }, subs: [[0, 0, ['रावण का असली नाम', '{रावण} था ही नहीं!']], [0, 0, ['ये नाम उसे {भगवान शिव} ने दिया,', '{एक सज़ा के बाद!}']]] },
  { d: 4.5, draw(t, lt) {
      sky(t, 'cosmic'); halo(360, 470, 90, t, '#ffe08a', 0.7); ground(1000, '#1a1430', '#08060e'); ravan(360, 1110, 1.2, { armFront: -1.0 }); tag('दशग्रीव', 360, 560, clamp((lt - 0.5) / 0.3));
    }, subs: [[0, 0, ['उसका नाम था {दशग्रीव},', 'यानी दस गर्दनों वाला।']]] },
  { d: 6.5, draw(t, lt) { // lifts Kailash
      sky(t, 'night'); const up = clamp((lt - 1.5) / 2) * 40; c.save(); c.translate(0, -up); mountain(360, 960, 620, 340); figure({ ...SHIVA, x: 340, y: 670, s: 0.5, seated: true, eyes: 'closed', aura: 0.5 }); c.restore();
      ground(1000, '#1a1430', '#08060e'); ravan(360, 1110, 1.15, { armFront: -2.9, armBack: -2.9 }); shake(lt, 1.5, 10, 2);
    }, subs: [[0, 0, ['घमंड में उसने {कैलाश पर्वत} ही,', 'उठाना शुरू कर दिया!']]] },
  { d: 6.5, draw(t, lt) { // toe press, roar
      sky(t, 'night'); mountain(360, 1040, 680, 380); figure({ ...SHIVA, x: 340, y: 715, s: 0.55, seated: true, eyes: 'closed', aura: 0.7 });
      const k = clamp((lt - 1.2) / 0.3); ell(380, 980, 30, 14, '#f0c08e'); glow(380, 1000, 200 * k, 'rgba(160,200,255,0.5)'); shake(lt, 1.3, 22, 1.2); flash(lt, 1.3, 'rgba(180,210,255,0.5)');
      tenHeads(360, 1230, 0.9); ell(360, 1080, 70, 26, '#3a0a3a'); tag('😱 चीख!', 560, 480, clamp((lt - 2) / 0.3), '#ff6a5a');
    }, subs: [[0, 0, ['शिव ने बस {पैर का अंगूठा} दबाया,', 'और वो पर्वत के नीचे दब गया!']], [0, 0, ['दर्द से उसकी {चीख}', 'तीनों लोकों में गूंज उठी!']]] },
  { d: 7, draw(t, lt) { // name + sword
      sky(t, 'cosmic'); halo(360, 470, 100, t, '#cfe0ff', 1); ground(1000, '#1a1430', '#08060e'); figure({ ...SHIVA, x: 520, y: 1110, s: 1.05, facing: -1, armFront: -1.3, aura: 0.5 });
      ravan(230, 1110, 1.0, { armFront: -0.9, armBack: -0.8, eyes: 'down' }); tag('रावण = जिसने रुलाया', 360, 560, clamp((lt - 0.5) / 0.3)); sword(470, 760, clamp((lt - 3.8) / 0.4));
    }, subs: [[0, 0, ['शिव ने कहा, तूने तीनों लोकों को रुलाया,', 'अब से तेरा नाम {रावण} होगा!']], [0, 0, ['और प्रसन्न होकर दी,', '{चंद्रहास तलवार}!']]] },
  { d: 4, end: true, outro: 'ये कथा उस दोस्त को भेजिए जो शिव भक्त है, और फॉलो करें कथा संस्कार।', draw(t, lt) {
      sky(t, 'night'); halo(360, 520, 120, t);
      c.save(); c.globalAlpha = ease(lt / 0.5); c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = `700 40px ${FONT}`; c.fillStyle = '#fff'; c.fillText('शिव भक्त दोस्त को भेजिए 🔱', 360, 800);
      c.font = `700 58px ${FONT}`; c.fillStyle = '#f7b742'; c.fillText('Follow करें ♥', 360, 885);
      c.font = `700 26px ${FONT}`; c.fillStyle = '#ddd'; c.fillText(HANDLE.toUpperCase(), 360, 955); c.restore();
    }, subs: [] },
];
let _t = 0;
for (const sc of S) { sc.a = _t; sc.b = _t + sc.d; _t = sc.b; const n = sc.subs.length, slot = (sc.d - 0.4) / Math.max(n, 1);
  sc.subs.forEach((sb, i) => { sb[0] = 0.3 + i * slot; sb[1] = 0.3 + (i + 1) * slot - 0.1; }); }
window.SCENES = S; window.DURATION = _t;

window.COVER = { kicker: 'वाल्मीकि रामायण', lines: ['रावण का असली नाम', '{रावण} नहीं था!'], bg: [0, 2],
  draw() { sky(3, 'ember'); ground(1000, '#2a1418', '#0a0406'); ravan(360, 1110, 1.3, { armFront: -2.4, armBack: -2.2, mouth: 1 }); } };

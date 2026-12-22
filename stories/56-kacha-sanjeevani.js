// Story: Kacha learns Mrita-Sanjeevani from inside Shukracharya's belly (Mahabharata, Adi Parva ch. 76-77)
THEMES.ashram = ['#0e1a1a', '#1e3a34', '#3a5a3a'];
THEMES.ember = ['#1a0b0f', '#4a1a1c', '#6b2a22'];
THEMES.swarga = ['#1a1236', '#3a2a66', '#6a4a8a'];
THEMES.war = ['#1a0808', '#4a1410', '#7a2a14'];
const SHUKRA = { skin: '#e8b88a', robe: '#f4f1e0', robe2: '#e0e0d0', hair: 'topknot', beard: true, belly: true };
const KACHA = { skin: '#f0c08e', robe: '#e8a020', robe2: '#e07a20', hair: 'topknot' };
const DEVAYANI = { skin: '#f2c9a0', robe: '#d0487a', robe2: '#e06a90', hair: 'long' };
const ASURA = { skin: '#4a3a5a', robe: '#8a1a1a', robe2: '#5a1010', crown: true, item: 'gada' };
const BRIHASPATI = { skin: '#f0c08e', robe: '#f2c030', robe2: '#e0a020', hair: 'bun', beard: true };

function ashram(t, night = false) { sky(t, night ? 'night' : 'ashram'); if (!night) halo(360, 430, 80, t, '#ffd27a', 0.8); else ell(560, 300, 36, 36, 'rgba(230,236,255,0.85)');
  hills(900, '#183028', 40, 0, 1); tree(90, 1010, 1.3); tree(640, 1000, 1.1);
  c.fillStyle = '#5a3a1e'; c.beginPath(); c.moveTo(470, 900); c.lineTo(560, 830); c.lineTo(650, 900); c.fill(); rr(490, 900, 140, 80, 4, '#7a5a3a'); ground(990, '#2a3a24', '#0e140c'); }
function bellyGlow(x, y, s, k, t, mini = true) { if (k <= 0) return; const bx = x + 4 * s, by = y - 77 * s; c.save(); c.globalAlpha = k;
  glow(bx, by, 90 * s, 'rgba(255,220,120,0.8)'); if (mini) { const b = Math.sin(t * 3) * 2; ell(bx, by - 10 * s + b, 6 * s, 6 * s, '#e8a020'); rr(bx - 5 * s, by - 4 * s + b, 10 * s, 16 * s, 4, '#e8a020'); } c.restore(); }
function fire(x, y, t, k = 1) { glow(x, y - 50, 120 * k, 'rgba(255,120,40,0.6)'); for (let i = 0; i < 4; i++) { const f = k * (1 + 0.2 * Math.sin(t * 13 + i * 2)); c.fillStyle = i % 2 ? '#ffcf5a' : '#ff7a2a'; c.beginPath(); c.moveTo(x - 45 + i * 30, y); c.quadraticCurveTo(x - 60 + i * 30, y - 60 * f, x - 45 + i * 30, y - 100 * f); c.quadraticCurveTo(x - 30 + i * 30, y - 60 * f, x - 45 + i * 30, y); c.fill(); } }
function cup(x, y, s = 1, k = 0) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#c98a2a'; c.beginPath(); c.moveTo(-26, -40); c.lineTo(26, -40); c.lineTo(14, 0); c.lineTo(-14, 0); c.fill(); rr(-4, 0, 8, 14, 2, '#c98a2a'); rr(-16, 12, 32, 6, 3, '#c98a2a'); ell(0, -40, 26, 6, '#8a2a4a');
  if (k > 0) for (let i = 0; i < 8; i++) { const p = (k + i / 8) % 1; ell(-30 + i * 8, -80 + p * 40, 3, 3, `rgba(120,120,120,${1 - p})`); } c.restore(); }
function bigText(txt, k, y = 520, size = 100) { if (k <= 0) return; c.save(); c.globalAlpha = ease(Math.min(1, k)); c.textAlign = 'center'; c.textBaseline = 'middle';
  glow(360, y, 240, 'rgba(255,200,90,0.4)'); c.font = `700 ${size}px ${FONT}`; c.lineWidth = 14; c.strokeStyle = 'rgba(20,8,4,0.9)'; c.strokeText(txt, 360, y); c.fillStyle = '#f7b742'; c.fillText(txt, 360, y); c.restore(); }
function flash(lt, at, col = 'rgba(255,250,230,0.6)') { if (lt > at && lt < at + 0.3) { c.fillStyle = col; c.fillRect(0, 0, W, H + 400); } }
function lying(o, x, y) { c.save(); c.translate(x, y); c.rotate(-Math.PI / 2); figure({ ...o, x: 0, y: 0, eyes: 'closed' }); c.restore(); }
function bubble(x, y, txt, k) { if (k <= 0) return; c.save(); c.globalAlpha = k; rr(x - 110, y - 40, 220, 70, 30, 'rgba(255,250,235,0.95)'); c.beginPath(); c.moveTo(x - 10, y + 30); c.lineTo(x + 10, y + 60); c.lineTo(x + 20, y + 30); c.fill();
  c.font = `700 38px ${FONT}`; c.fillStyle = '#4a1a10'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, x, y - 5); c.restore(); }

const S = [
  { d: 7, draw(t, lt) { // hook: Kacha bursts out of the guru
      ashram(t, true); const b = clamp((lt - 3.3) / 0.5);
      if (b < 1) { figure({ ...SHUKRA, x: 360, y: 1110, s: 1.3, armFront: -0.3, armBack: 0.3, eyes: 'closed' }); bellyGlow(360, 1110, 1.3, 1, t); }
      if (b > 0) { flash(lt, 3.3); lying(SHUKRA, 250, 1090); figure({ ...KACHA, x: lerp(380, 470, b), y: 1110, s: 1.2, facing: -1, armFront: -1.6, aura: 0.6 }); glow(330, 1040, 160 * b, 'rgba(160,255,200,0.5)'); }
    }, subs: [[0, 0, ['एक शिष्य, अपने ही {गुरु का पेट}', 'चीरकर बाहर निकला!']], [0, 0, ['और फिर उसी पल,', 'गुरु को {ज़िंदा} कर दिया!'], null, 0.6]] },
  { d: 7.5, draw(t, lt) { // war, asuras revive
      sky(t, 'war'); halo(360, 420, 80, t, '#ff9a5a', 0.7); ground(1000, '#3a1a10', '#0e0604');
      const up = clamp((lt - 3.6) / 0.8);
      if (up < 1) { c.save(); c.globalAlpha = 1 - up; lying(ASURA, 200, 1080); lying(ASURA, 480, 1085); c.restore(); }
      if (up > 0) { c.save(); c.globalAlpha = up; glow(250, 950, 160, 'rgba(160,255,200,0.5)'); glow(520, 950, 160, 'rgba(160,255,200,0.5)'); figure({ ...ASURA, x: 250, y: 1110, s: 1.1, armFront: -2 }); figure({ ...ASURA, x: 520, y: 1110, s: 1.1, facing: -1, armFront: -2 }); c.restore(); }
    }, subs: [[0, 0, ['देवताओं और असुरों के युद्ध में,', 'असुर मरकर भी {जी उठते} थे।']], [0, 0, ['क्योंकि असुर गुरु {शुक्राचार्य} के पास थी,', '{मृत संजीवनी} विद्या।']]] },
  { d: 7.5, draw(t, lt) { // Kacha goes, Devayani
      ashram(t); const w = clamp(lt / 2.5);
      figure({ ...SHUKRA, x: 200, y: 1110, s: 1.15, armFront: -1.0 });
      figure({ ...KACHA, x: lerp(700, 430, w), y: 1110, s: 1.05, facing: -1, walk: w < 1 ? lt * 6 : null, ...(w >= 1 ? { armFront: -0.85, armBack: -0.75 } : {}) });
      const d = clamp((lt - 3.8) / 0.6); if (d > 0) { c.save(); c.globalAlpha = d; figure({ ...DEVAYANI, x: 600, y: 1110, s: 1.0, facing: -1, armFront: -0.6 }); glow(600, 900, 60, 'rgba(255,140,180,0.5)'); c.restore(); }
    }, subs: [[0, 0, ['तब देवगुरु बृहस्पति के पुत्र {कच},', 'शिष्य बनकर उनके आश्रम पहुंचे।']], [0, 0, ['शुक्राचार्य की बेटी {देवयानी},', 'कच से प्रेम करने लगी।']]] },
  { d: 7.5, draw(t, lt) { // killed twice, revived
      ashram(t); const r = clamp((lt - 4) / 0.7);
      if (r < 1) { lying(KACHA, 330, 1090); figure({ ...ASURA, x: 560, y: 1110, s: 1.1, facing: -1, armFront: -1.2 }); }
      else { figure({ ...KACHA, x: 380, y: 1110, s: 1.05, facing: -1, aura: 0.5 }); }
      figure({ ...DEVAYANI, x: 150, y: 1110, s: 1.0, armFront: -1.6, eyes: r < 1 ? 'closed' : null });
      if (r > 0) { glow(380, 960, 170, `rgba(160,255,200,${0.6 * (1 - Math.abs(r - 0.5))})`); flash(lt, 4); figure({ ...SHUKRA, x: 600, y: 1110, s: 1.1, facing: -1, armFront: -1.4, aura: 0.3 }); }
    }, subs: [[0, 0, ['ये बात असुरों को खटकी,', 'उन्होंने कच को {दो बार} मार डाला।']], [0, 0, ['पर दोनों बार देवयानी के कहने पर,', 'गुरु ने उसे {जीवित} कर दिया।']]] },
  { d: 9, draw(t, lt) { // burnt, ashes in wine, guru drinks
      if (lt < 3) { sky(t, 'ember'); ground(1000, '#3a1a10', '#0e0604'); fire(360, 1080, t, 1.2); figure({ ...ASURA, x: 150, y: 1110, s: 1.05, armFront: -1.6 }); figure({ ...ASURA, x: 580, y: 1110, s: 1.05, facing: -1, armFront: -1.6 }); }
      else if (lt < 6) { ashram(t, true); figure({ ...ASURA, x: 230, y: 1110, s: 1.1, armFront: -1.4, mouth: true }); cup(400, 1000, 1.2, (lt - 3) / 2); }
      else { ashram(t, true); figure({ ...SHUKRA, x: 360, y: 1110, s: 1.2, armFront: -2.6, eyes: 'closed' }); cup(392, 900, 0.8); }
    }, subs: [[0, 0, ['तीसरी बार असुरों ने कच को', '{जलाकर राख} कर दिया,']], [0, 0, ['और वो राख, गुरु की', '{मदिरा} में मिला दी!']], [0, 0, ['शुक्राचार्य अनजाने में,', '{वो मदिरा पी गए!}'], null, 0.4]] },
  { d: 7.5, draw(t, lt) { // voice from the belly
      ashram(t, true); figure({ ...DEVAYANI, x: 160, y: 1110, s: 1.0, armFront: -1.8, eyes: 'closed' });
      figure({ ...SHUKRA, x: 450, y: 1110, s: 1.2, facing: -1, armFront: lt < 3.5 ? -2.2 : -0.2, mouth: lt < 3.5 ? 1 : 0 });
      if (lt > 0.8 && lt < 3.5) bubble(440, 760, 'कच!', clamp((lt - 0.8) / 0.3));
      bellyGlow(450, 1110, -1.2 * -1, clamp((lt - 3.6) / 0.4), t); if (lt > 4) bubble(470, 860, 'गुरुदेव...', clamp((lt - 4) / 0.3));
    }, subs: [[0, 0, ['देवयानी फिर रोने लगी।', 'गुरु ने पुकारा, {"कच!"}']], [0, 0, ['तो आवाज़ आई,', '{गुरु के पेट के अंदर से!}'], null, 0.4]] },
  { d: 8, draw(t, lt) { // teaches inside
      ashram(t, true); figure({ ...SHUKRA, x: 360, y: 1110, s: 1.3, eyes: 'closed', armFront: -0.6, armBack: 0.4, aura: 0.3 });
      bellyGlow(360, 1110, 1.3, 1, t); const k = clamp((lt - 4) / 0.6);
      if (k > 0) { c.save(); c.globalAlpha = k; for (let i = 0; i < 6; i++) { const a = t * 1.5 + i; c.font = `700 34px ${FONT}`; c.fillStyle = '#9affc8'; c.textAlign = 'center'; c.fillText('ॐ', 365 + Math.cos(a) * 160, 900 + Math.sin(a) * 120); } c.restore(); }
    }, subs: [[0, 0, ['अगर कच बाहर आता,', 'तो {गुरु मर जाते।}']], [0, 0, ['इसलिए गुरु ने पेट के अंदर ही,', 'उसे {संजीवनी विद्या} सिखा दी।']]] },
  { d: 8, draw(t, lt) { // bursts out, revives guru
      ashram(t, true); const b = clamp((lt - 1.2) / 0.5), r = clamp((lt - 4.5) / 0.8);
      if (b < 1) { figure({ ...SHUKRA, x: 360, y: 1110, s: 1.3, eyes: 'closed' }); bellyGlow(360, 1110, 1.3, 1, t, false); }
      else if (r < 1) lying(SHUKRA, 230, 1090);
      flash(lt, 1.2); flash(lt, 4.5, 'rgba(180,255,210,0.5)');
      if (b > 0) figure({ ...KACHA, x: lerp(380, 480, b), y: 1110, s: 1.15, facing: -1, armFront: r > 0 ? -1.5 : -0.4, aura: 0.3 + 0.4 * r });
      if (r > 0) { glow(260, 950, 220 * r, 'rgba(160,255,200,0.55)'); figure({ ...SHUKRA, x: 250, y: 1110, s: 1.2, armFront: -1.2, aura: 0.4 * r }); }
    }, subs: [[0, 0, ['कच गुरु का पेट चीरकर', '{बाहर निकला,}']], [0, 0, ['और उसी विद्या से, गुरु को', '{फिर से जीवित} कर दिया!']]] },
  { d: 7.5, draw(t, lt) { // rule + devas get vidya
      if (lt < 3.7) { ashram(t); figure({ ...SHUKRA, x: 300, y: 1110, s: 1.25, armFront: -2.6, aura: 0.3, mouth: 1 }); cup(540, 1090, 1.1); c.strokeStyle = '#e03030'; c.lineWidth = 10; c.beginPath(); c.arc(540, 1050, 60, 0, 7); c.moveTo(498, 1008); c.lineTo(582, 1092); c.stroke(); }
      else { sky(t, 'swarga'); halo(360, 470, 100, t, '#ffe08a', 1.1); for (const [x, y, s] of [[-40, 1060, 2.2], [460, 1080, 2.4]]) cloud(x, y, s, '#d8d0f0');
        figure({ ...INDRA, x: 520, y: 1110, s: 1.1, facing: -1, armFront: -1.2 }); figure({ ...KACHA, x: 260, y: 1110, s: 1.1, armFront: -1.6, aura: 0.6 }); bigText('संजीवनी', clamp((lt - 4) / 0.5), 700, 100); }
    }, subs: [[0, 0, ['उस दिन से शुक्राचार्य ने, ब्राह्मणों', 'के लिए {मदिरा} वर्जित कर दी।']], [0, 0, ['और देवताओं को मिल गई,', '{संजीवनी विद्या!}']]] },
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

window.COVER = { kicker: 'महाभारत की अनसुनी कथा', lines: ['गुरु के पेट से', 'निकला {शिष्य!}'], bg: [0, 2],
  draw() { ashram(3, true); figure({ ...SHUKRA, x: 330, y: 1110, s: 1.35, eyes: 'closed', armFront: -0.4 }); bellyGlow(330, 1110, 1.35, 1, 3); } };

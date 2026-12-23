// Story: Kaal Bhairav cuts Brahma's fifth head, wanders with the skull till Kashi (Kapal Mochan), becomes Kotwal of Kashi (Shiva Purana, Shatarudra Samhita; Kashi Khanda)
THEMES.ember = ['#1a0b0f', '#4a1a1c', '#6b2a22'];
THEMES.cosmic = ['#0a0a1e', '#24184a', '#4a2a6a'];
THEMES.dawn = ['#1a1020', '#5a2a3a', '#d07a3a'];
const BRAHMA = { skin: '#e8b070', robe: '#c0283a', robe2: '#e0a030', crown: true, beard: true };
const BHAIRAV = { skin: '#2e3448', robe: '#1a1a1a', robe2: '#8a1a1a', hair: 'bun', item: 'trident', eyeCol: '#ff3a2a' };
window.TOPLINE = 'शिव ने काटा {ब्रह्मा का सिर} 😱';

function heads(x, y, s, n = 5, k = 1) { // extra heads around Brahma's main head
  const hy = y - 168 * s, pos = [[-44, 8], [44, 8], [0, -48], [-22, -34]].slice(0, n - 1);
  pos.forEach(([dx, dy], i) => { if (i === 2 && k < 1) { c.save(); c.globalAlpha = k; }
    ell(x + dx * s, hy + dy * s, 18 * s, 20 * s, BRAHMA.skin); ell(x + dx * s + 6 * s, hy + dy * s - 2 * s, 2.5 * s, 3 * s, '#2a1a10');
    c.fillStyle = '#eee'; c.beginPath(); c.moveTo(x + (dx - 14) * s, hy + (dy + 4) * s); c.quadraticCurveTo(x + dx * s, hy + (dy + 40) * s, x + (dx + 14) * s, hy + (dy + 4) * s); c.fill();
    if (i === 2 && k < 1) c.restore(); }); }
function skull(x, y, s = 1, glowK = 0.4) { c.save(); c.translate(x, y); c.scale(s, s); if (glowK) glow(0, 0, 60, `rgba(255,60,40,${glowK})`); ell(0, 0, 20, 18, '#efe8d8'); rr(-12, 10, 24, 12, 4, '#efe8d8');
  ell(-7, -2, 5, 6, '#2a1a1a'); ell(7, -2, 5, 6, '#2a1a1a'); ell(0, 8, 2, 3, '#2a1a1a'); c.restore(); }
function bhairav(x, y, s, o = {}) { figure({ ...BHAIRAV, x, y, s, aura: 0, ...o }); glow(x, y - 120 * s, 170 * s, 'rgba(255,60,30,0.35)'); }
function kashi(t) { sky(t, 'dawn'); halo(360, 560, 90, t, '#ffb060', 1);
  for (const [x, h] of [[90, 200], [230, 260], [520, 240], [650, 180]]) { rr(x - 40, 960 - h, 80, h, 4, '#6a3a2a'); c.fillStyle = '#8a4a2a'; c.beginPath(); c.moveTo(x - 40, 960 - h); c.lineTo(x, 960 - h - 70); c.lineTo(x + 40, 960 - h); c.fill(); rr(x - 3, 960 - h - 100, 6, 30, 2, '#e0a030'); }
  for (let i = 0; i < 4; i++) rr(0, 960 + i * 18, W, 18, 0, i % 2 ? '#7a5a3a' : '#8a6a4a'); water(1032, t); }
function dog(x, y, s = 1, f = 1) { c.save(); c.translate(x, y); c.scale(s * f, s); ell(0, -30, 34, 16, '#2a2a2a'); rr(-28, -24, 8, 26, 3, '#2a2a2a'); rr(18, -24, 8, 26, 3, '#2a2a2a'); ell(36, -48, 14, 12, '#2a2a2a'); ell(46, -44, 8, 6, '#2a2a2a'); ell(32, -60, 5, 9, '#2a2a2a'); ell(40, -50, 2, 2, '#ff3a2a');
  c.strokeStyle = '#2a2a2a'; c.lineWidth = 5; c.beginPath(); c.moveTo(-32, -34); c.quadraticCurveTo(-50, -50, -44, -62); c.stroke(); c.restore(); }
function shake(lt, at, amt = 10) { if (lt > at && lt < at + 0.35) c.translate((Math.random() - 0.5) * amt, (Math.random() - 0.5) * amt); }
function flash(lt, at, col = 'rgba(255,250,230,0.6)') { if (lt > at && lt < at + 0.25) { c.fillStyle = col; c.fillRect(0, 0, W, H + 400); } }

const S = [
  { d: 5.5, draw(t, lt) { // hook
      sky(t, 'ember'); halo(360, 430, 80, t, '#ff7a4a', 0.8); ground(1000, '#3a1410', '#0e0604'); shake(lt, 0.2, 14);
      bhairav(250, 1110, 1.25, { armFront: -2.3, armBack: 0.2 }); figure({ ...BRAHMA, x: 520, y: 1110, s: 1.1, facing: -1, armFront: -1.6, armBack: -1.4, mouth: 1 }); heads(520, 1110, 1.1, 4);
      skull(300, 850 + Math.sin(t * 2) * 6, 1.3); flash(lt, 0.2, 'rgba(255,80,40,0.4)');
    }, subs: [[0, 0, ['भगवान शिव ने, ब्रह्मा जी का', '{एक सिर} काट दिया था!']], [0, 0, ['और उस पाप से, उन्हें भी', '{भटकना} पड़ा!']]] },
  { d: 5, draw(t, lt) { // five heads, ego
      sky(t, 'cosmic'); halo(360, 470, 110, t, '#ffd27a', 1); figure({ ...BRAHMA, x: 360, y: 1110, s: 1.35, armFront: -1.0, armBack: -0.6, aura: 0.4 }); heads(360, 1110, 1.35, 5);
    }, subs: [[0, 0, ['पहले ब्रह्मा जी के', '{पांच सिर} होते थे।']], [0, 0, ['एक दिन उनके पांचवें सिर ने,', '{अहंकार} में शिव का अपमान किया।']]] },
  { d: 4.5, draw(t, lt) { // Bhairav appears
      sky(t, 'ember'); halo(360, 470, 100, t, '#ff5a3a', 1.2); ground(1000, '#3a1410', '#0e0604'); const k = ease(lt / 0.8); shake(lt, 0.5, 16);
      c.save(); c.globalAlpha = k; glow(360, 900, 300 * k, 'rgba(255,60,30,0.5)'); bhairav(360, 1110, 1.4, { armFront: -1.4, armBack: -1.2 }); c.restore(); flash(lt, 0.5, 'rgba(255,90,40,0.5)');
    }, subs: [[0, 0, ['शिव के क्रोध से प्रकट हुए,', '{काल भैरव!}']]] },
  { d: 4.5, draw(t, lt) { // the cut
      sky(t, 'ember'); ground(1000, '#3a1410', '#0e0604'); const cut = lt > 1.6; shake(lt, 1.6, 18);
      bhairav(230, 1110, 1.2, { armFront: cut ? -0.6 : -2.6 }); figure({ ...BRAHMA, x: 500, y: 1110, s: 1.1, facing: -1, armFront: -1.6, armBack: -1.4, eyes: cut ? 'closed' : null }); heads(500, 1110, 1.1, cut ? 4 : 5);
      if (cut) skull(lerp(500, 300, clamp((lt - 1.6) / 0.5)), lerp(870, 920, clamp((lt - 1.6) / 0.5)), 1.2); flash(lt, 1.6);
    }, subs: [[0, 0, ['भैरव ने अपने नाखून से, उनका', '{पांचवां सिर} काट दिया।']]] },
  { d: 5.5, draw(t, lt) { // stuck to hand
      sky(t, 'ember'); halo(360, 430, 80, t, '#ff7a4a', 0.6); ground(1000, '#3a1410', '#0e0604');
      bhairav(360, 1110, 1.35, { armFront: -1.3 + Math.sin(t * 6) * 0.25, eyes: 'down' }); skull(440 + Math.sin(t * 6) * 10, 905, 1.3, 0.6 + 0.3 * Math.sin(t * 5));
    }, subs: [[0, 0, ['पर ये था {ब्रह्महत्या} का पाप!']], [0, 0, ['वो सिर भैरव के हाथ से', '{चिपक गया!}']]] },
  { d: 5.5, draw(t, lt) { // wandering
      sky(t, 'night'); halo(560, 380, 40, t, '#e0e8ff', 0.5); hills(960, '#1a1a2a', 60, t * 40, 2); ground(1000, '#1a1418', '#060406');
      const x = 120 + ((lt * 70) % 560); bhairav(x, 1110, 1.15, { walk: lt * 6, armFront: -1.2 }); skull(x + 60, 935, 1.1, 0.5);
    }, subs: [[0, 0, ['भैरव कपाल लेकर', '{तीनों लोकों} में भटकते रहे,']], [0, 0, ['पर वो सिर हाथ से', '{छूटा ही नहीं।}']]] },
  { d: 6, draw(t, lt) { // Kashi, skull falls
      kashi(t); const f = clamp((lt - 2.2) / 0.7);
      bhairav(lerp(200, 330, clamp(lt / 2)), 960, 1.15, { walk: lt < 2 ? lt * 6 : null, armFront: f > 0 ? -0.2 : -1.2, aura: 0.3 * f });
      skull(lerp(lerp(260, 390, clamp(lt / 2)), 430, f), lerp(790, 1000, f * f), 1.1, 0.5 * (1 - f)); if (f >= 1) glow(430, 1000, 120, 'rgba(255,220,140,0.5)'); flash(lt, 2.9, 'rgba(255,240,200,0.4)');
    }, subs: [[0, 0, ['आखिर जब वो {काशी} पहुंचे,', 'सिर {अपने आप} गिर गया!']], [0, 0, ['वो जगह आज कहलाती है,', '{कपाल मोचन तीर्थ।}']]] },
  { d: 6, draw(t, lt) { // kotwal of Kashi
      kashi(t); bhairav(330, 960, 1.25, { armFront: -1.6, armBack: 0.2 }); dog(480, 960, 1.1, -1); glow(330, 820, 200, 'rgba(255,200,110,0.35)');
    }, subs: [[0, 0, ['तभी से काल भैरव,', '{काशी के कोतवाल} हैं।']], [0, 0, ['कमेंट में लिखिए,', '{जय काल भैरव} 🙏']]] },
  { d: 4, end: true, outro: 'ये कथा उस दोस्त को भेजिए जो महादेव का भक्त है, और फॉलो करें कथा संस्कार।', draw(t, lt) {
      sky(t, 'night'); halo(360, 520, 120, t);
      c.save(); c.globalAlpha = ease(lt / 0.5); c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = `700 40px ${FONT}`; c.fillStyle = '#fff'; c.fillText('महादेव के भक्त दोस्त को भेजिए 🔱', 360, 800);
      c.font = `700 58px ${FONT}`; c.fillStyle = '#f7b742'; c.fillText('Follow करें ♥', 360, 885);
      c.font = `700 26px ${FONT}`; c.fillStyle = '#ddd'; c.fillText(HANDLE.toUpperCase(), 360, 955); c.restore();
    }, subs: [] },
];
let _t = 0;
for (const sc of S) { sc.a = _t; sc.b = _t + sc.d; _t = sc.b; const n = sc.subs.length, slot = (sc.d - 0.4) / Math.max(n, 1);
  sc.subs.forEach((sb, i) => { sb[0] = 0.3 + i * slot; sb[1] = 0.3 + (i + 1) * slot - 0.1; }); }
window.SCENES = S; window.DURATION = _t;

window.COVER = { kicker: 'शिव पुराण की कथा', lines: ['शिव ने क्यों काटा', '{ब्रह्मा का सिर?}'], bg: [0, 2],
  draw() { sky(3, 'ember'); ground(1000, '#3a1410', '#0e0604'); bhairav(250, 1110, 1.3, { armFront: -2.3 }); figure({ ...BRAHMA, x: 520, y: 1110, s: 1.15, facing: -1, armFront: -1.6, armBack: -1.4 }); heads(520, 1110, 1.15, 4); skull(300, 850, 1.3); } };

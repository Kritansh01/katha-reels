// Story: Krishna's departure, hunter Jara's arrow (Mahabharata, Mausala Parva ch. 4; Bhagavata 11.30). Jara = Bali reborn is a popular tradition (stated as "मान्यता है").
THEMES.forest = ['#0c1a14', '#1e3a2a', '#4a5a2a'];
THEMES.dusk2 = ['#1a1020', '#4a2a3a', '#b0602a'];
const KRISHNA = { skin: '#3a6ac8', robe: '#f2c030', robe2: '#e0a020', crown: true };
const JARA = { skin: '#6a4a2a', robe: '#5a3a1a', robe2: '#3a2a10', hair: 'topknot' };
const BALI = { skin: '#c9a060', robe: '#8a1a1a', robe2: '#e0a020', head: 'monkey', tail: true, crown: true };
const RAM = { skin: '#4a7ac8', robe: '#f2b53a', robe2: '#e0a030', crown: true };
window.TOPLINE = 'कृष्ण को लगा {तीर} 😱';

function peepal(x, y, s = 1) { rr(x - 16 * s, y - 220 * s, 32 * s, 220 * s, 8, '#4a3220'); for (const [dx, dy, r] of [[0, -300, 120], [-110, -240, 90], [110, -240, 90], [-60, -340, 80], [70, -350, 80]]) ell(x + dx * s, y + dy * s, r * s, r * s * 0.8, '#1f5a32'); }
function feather(x, y, s = 1) { ell(x, y, 8 * s, 18 * s, '#2a8a5a', 0.3); ell(x + 2 * s, y - 4 * s, 5 * s, 6 * s, '#1a3a9a'); ell(x + 2 * s, y - 4 * s, 2 * s, 3 * s, '#f2c030'); }
function krishna(x, y, s, o = {}) { figure({ ...KRISHNA, x, y, s, ...o }); if (!o.lying) feather(x + 10 * s * (o.facing || 1), y - 215 * s, s); }
function lying(o, x, y, s = 1) { c.save(); c.translate(x, y); c.rotate(-Math.PI / 2); figure({ ...o, x: 0, y: 0, s, eyes: 'closed' }); c.restore(); }
function bow(x, y, s = 1, f = 1, pull = 0) { c.save(); c.translate(x, y); c.scale(s * f, s); c.strokeStyle = '#8a5a2a'; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, 60, -1.2, 1.2); c.stroke();
  c.strokeStyle = '#ddd'; c.lineWidth = 2; c.beginPath(); c.moveTo(Math.cos(-1.2) * 60, Math.sin(-1.2) * 60); c.lineTo(-pull * 30, 0); c.lineTo(Math.cos(1.2) * 60, Math.sin(1.2) * 60); c.stroke(); c.restore(); }
function arrow(x, y, f = 1, s = 1) { c.save(); c.translate(x, y); c.scale(f * s, s); c.strokeStyle = '#c9a070'; c.lineWidth = 4; c.beginPath(); c.moveTo(-60, 0); c.lineTo(20, 0); c.stroke(); c.fillStyle = '#d9dde8'; c.beginPath(); c.moveTo(34, 0); c.lineTo(18, -8); c.lineTo(18, 8); c.fill(); c.restore(); }
function deer(x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); ell(0, -50, 40, 20, '#b07a3a'); for (const dx of [-26, -14, 18, 30]) rr(dx - 3, -36, 6, 36, 2, '#b07a3a'); ell(44, -76, 12, 10, '#b07a3a'); rr(36, -72, 10, 22, 3, '#b07a3a'); c.strokeStyle = '#8a5a2a'; c.lineWidth = 3; c.beginPath(); c.moveTo(42, -84); c.lineTo(36, -104); c.moveTo(48, -84); c.lineTo(56, -102); c.stroke(); c.restore(); }
function shake(lt, at, amt = 12) { if (lt > at && lt < at + 0.35) c.translate((Math.random() - 0.5) * amt, (Math.random() - 0.5) * amt); }
function flash(lt, at, col = 'rgba(255,250,230,0.6)') { if (lt > at && lt < at + 0.25) { c.fillStyle = col; c.fillRect(0, 0, W, H + 400); } }
function forest(t, th = 'forest') { sky(t, th); halo(360, 470, 80, t, '#ffb060', 0.7); hills(950, '#14301e', 50, 0, 3); tree(80, 1000, 1.2); tree(650, 990, 1.0); ground(990, '#1e3a1e', '#08120a'); }

const S = [
  { d: 5, draw(t, lt) { // hook
      forest(t, 'dusk2'); peepal(250, 1000, 1); lying(KRISHNA, 330, 1080, 1.05); const a = clamp((lt - 0.3) / 0.5);
      arrow(lerp(720, 350, a), 1080, -1, 1.2); if (a >= 1) { glow(335, 1080, 90, 'rgba(255,60,40,0.6)'); } shake(lt, 0.8); flash(lt, 0.8, 'rgba(255,80,60,0.35)');
    }, subs: [[0, 0, ['श्री कृष्ण के शरीर त्याग की वजह,', 'बना {एक शिकारी का तीर!}']], [0, 0, ['और वो शिकारी था,', '{पिछले जन्म का बाली!}']]] },
  { d: 4.5, draw(t, lt) { // Krishna under peepal
      forest(t); peepal(330, 1000, 1.1); krishna(360, 1110, 1.15, { seated: true, eyes: 'closed', aura: 0.5 });
    }, subs: [[0, 0, ['यदुवंश के अंत के बाद, कृष्ण', 'वन में {ध्यान} में बैठे थे।']]] },
  { d: 5, draw(t, lt) { // hunter sees foot as deer
      forest(t); figure({ ...JARA, x: 520, y: 1110, s: 1.15, facing: -1, armFront: -1.5 }); bow(450, 960, 1.1, -1, 0.3);
      c.save(); c.globalAlpha = 0.85; ell(200, 860, 130, 110, 'rgba(255,255,255,0.12)'); deer(190, 920, 1.3); c.restore();
    }, subs: [[0, 0, ['तभी {जरा} नाम के शिकारी को,', 'उनका पैर {हिरण} जैसा दिखा।']]] },
  { d: 4.5, draw(t, lt) { // shoots
      forest(t); figure({ ...JARA, x: 560, y: 1110, s: 1.15, facing: -1, armFront: -1.5 }); bow(490, 960, 1.1, -1, lt < 1 ? 1 : 0);
      const a = clamp((lt - 1) / 0.5); if (a > 0) lying(KRISHNA, 260, 1080, 1.0); if (a > 0) arrow(lerp(470, 280, a), lerp(960, 1080, a), -1, 1.2); if (a >= 1) glow(262, 1080, 80, 'rgba(255,60,40,0.6)'); shake(lt, 1.5);
    }, subs: [[0, 0, ['उसने तीर चलाया, जो कृष्ण के', '{पैर के तलवे} में लगा।']]] },
  { d: 6, draw(t, lt) { // Jara = Bali, Ram hid behind tree
      sky(t, 'dusk2'); halo(360, 470, 80, t, '#ffb060', 0.7); ground(990, '#2a2a1a', '#0a0a06');
      if (lt < 2.6) { figure({ ...JARA, x: 360, y: 1110, s: 1.2, ...{ armFront: -0.8 }, eyes: 'down' }); const k = clamp((lt - 1) / 0.6); c.save(); c.globalAlpha = k; glow(360, 920, 220, 'rgba(255,200,110,0.5)'); figure({ ...BALI, x: 360, y: 1110, s: 1.2 }); c.restore(); }
      else { tree(220, 1010, 1.6); figure({ ...RAM, x: 200, y: 1110, s: 1.05 }); bow(250, 950, 1, 1, 1); arrow(lerp(300, 520, clamp((lt - 3) / 0.4)), 950, 1); figure({ ...BALI, x: 560, y: 1110, s: 1.1, facing: -1, armFront: -0.4 }); }
    }, subs: [[0, 0, ['मान्यता है, जरा पिछले जन्म में', '{वानरराज बाली} था,']], [0, 0, ['जिसे राम अवतार में,', '{पेड़ के पीछे से} मारा गया था।']]] },
  { d: 5.5, draw(t, lt) { // Krishna blesses, departs
      forest(t, 'dusk2'); peepal(300, 1000, 1); krishna(330, 1110, 1.15, { seated: true, armFront: -1.4, aura: 0.6 + 0.3 * clamp(lt / 4) }); figure({ ...JARA, x: 560, y: 1110, s: 1.05, facing: -1, armFront: -0.85, armBack: -0.75, eyes: 'down' });
      glow(330, 900, 300 * clamp((lt - 2.5) / 2), 'rgba(255,240,190,0.6)');
    }, subs: [[0, 0, ['कृष्ण ने उसे {क्षमा} कर दिया,']], [0, 0, ['और भगवान भी, {कर्म के फल} से', 'नहीं बचे।']]] },
  { d: 4, end: true, outro: 'ये कथा उस दोस्त को भेजिए जो कृष्ण भक्त है, और फॉलो करें कथा संस्कार।', draw(t, lt) {
      sky(t, 'night'); halo(360, 520, 120, t);
      c.save(); c.globalAlpha = ease(lt / 0.5); c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = `700 40px ${FONT}`; c.fillStyle = '#fff'; c.fillText('कृष्ण भक्त दोस्त को भेजिए 🦚', 360, 800);
      c.font = `700 58px ${FONT}`; c.fillStyle = '#f7b742'; c.fillText('Follow करें ♥', 360, 885);
      c.font = `700 26px ${FONT}`; c.fillStyle = '#ddd'; c.fillText(HANDLE.toUpperCase(), 360, 955); c.restore();
    }, subs: [] },
];
let _t = 0;
for (const sc of S) { sc.a = _t; sc.b = _t + sc.d; _t = sc.b; const n = sc.subs.length, slot = (sc.d - 0.4) / Math.max(n, 1);
  sc.subs.forEach((sb, i) => { sb[0] = 0.3 + i * slot; sb[1] = 0.3 + (i + 1) * slot - 0.1; }); }
window.SCENES = S; window.DURATION = _t;

window.COVER = { kicker: 'महाभारत की कथा', lines: ['कृष्ण को किसने', 'मारा {तीर?}'], bg: [0, 2],
  draw() { forest(3, 'dusk2'); peepal(250, 1000, 1); lying(KRISHNA, 330, 1080, 1.05); arrow(350, 1080, -1, 1.2); glow(335, 1080, 90, 'rgba(255,60,40,0.6)'); figure({ ...JARA, x: 580, y: 1110, s: 1.1, facing: -1, armFront: -1.5 }); bow(510, 960, 1.05, -1); } };

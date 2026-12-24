// Story: Ashwatthama's night raid, Brahmastra on Uttara's womb, Krishna removes his gem and curses him to wander 3000 years with festering wounds (Mahabharata, Sauptika Parva ch. 8, 16). "Still alive" is a popular belief (stated as मान्यता).
THEMES.fog = ['#06080c', '#141a22', '#2a3038'];
THEMES.ember = ['#1a0b0f', '#4a1a1c', '#6b2a22'];
THEMES.blood = ['#12040a', '#3a0a14', '#6a1418'];
const ASHWA = { skin: '#d8a878', robe: '#3a2a3a', robe2: '#1a1418', hair: 'topknot', item: 'spear' };
const KRISHNA = { skin: '#3a6ac8', robe: '#f2c030', robe2: '#e0a020', crown: true };
window.TOPLINE = 'आज भी {ज़िंदा} है ये योद्धा? 😨';

function gem(x, y, s, k = 1, wound = 0) { const hx = x + 6 * s, hy = y - 192 * s; if (k > 0) { glow(hx, hy, 50 * s, `rgba(120,220,255,${0.7 * k})`); ell(hx, hy, 6 * s, 7 * s, `rgba(180,240,255,${k})`); }
  if (wound > 0) { glow(hx, hy, 60 * s, `rgba(255,30,30,${0.6 * wound})`); ell(hx, hy, 8 * s, 6 * s, `rgba(140,10,10,${wound})`); } }
function fog(t, y = 1000, a = 0.35) { for (let i = 0; i < 6; i++) { const x = ((t * 18 + i * 150) % 900) - 120; ell(x, y - (i % 3) * 40, 220, 50, `rgba(200,210,230,${a * 0.5})`); } }
function moon(t) { glow(560, 480, 150, 'rgba(220,230,255,0.35)'); ell(560, 480, 44, 44, '#e8ecf4'); ell(575, 470, 40, 40, 'rgba(6,8,12,0.25)'); }
function tents(t) { for (const [x, s] of [[120, 1], [360, 1.2], [600, 1]]) { c.fillStyle = '#2a2420'; c.beginPath(); c.moveTo(x - 90 * s, 990); c.lineTo(x, 990 - 150 * s); c.lineTo(x + 90 * s, 990); c.fill(); c.fillStyle = '#0a0806'; c.beginPath(); c.moveTo(x - 20 * s, 990); c.lineTo(x, 990 - 70 * s); c.lineTo(x + 20 * s, 990); c.fill(); } }
function deadTrees() { c.strokeStyle = '#0c0e12'; c.lineCap = 'round'; for (const [x, s] of [[70, 1.3], [660, 1.1], [520, 0.8]]) { c.lineWidth = 16 * s; c.beginPath(); c.moveTo(x, 1000); c.lineTo(x, 1000 - 300 * s); c.stroke(); c.lineWidth = 7 * s; c.beginPath(); c.moveTo(x, 1000 - 200 * s); c.lineTo(x - 60 * s, 1000 - 280 * s); c.moveTo(x, 1000 - 240 * s); c.lineTo(x + 70 * s, 1000 - 320 * s); c.moveTo(x, 1000 - 120 * s); c.lineTo(x + 50 * s, 1000 - 170 * s); c.stroke(); } c.lineCap = 'butt'; }
function astra(x, y, k, t) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k * 2); for (let i = 0; i < 10; i++) glow(x - i * 26, y + i * 4, 60 - i * 4, `rgba(255,${140 - i * 10},40,0.5)`); c.strokeStyle = '#fff2c0'; c.lineWidth = 6; c.beginPath(); c.moveTo(x - 70, y + 10); c.lineTo(x + 20, y); c.stroke(); c.restore(); }
function shake(lt, at, amt = 12, d = 0.35) { if (lt > at && lt < at + d) c.translate((Math.random() - 0.5) * amt, (Math.random() - 0.5) * amt); }
function flash(lt, at, col = 'rgba(255,250,230,0.6)') { if (lt > at && lt < at + 0.25) { c.fillStyle = col; c.fillRect(0, 0, W, H + 400); } }
function night(t) { sky(t, 'fog'); moon(t); deadTrees(); ground(1000, '#12161a', '#040506'); }

const S = [
  { d: 5, draw(t, lt) { // hook: wounded figure in fog
      night(t); const k = ease(lt / 1.2); c.save(); c.globalAlpha = k;
      figure({ ...ASHWA, item: null, x: 360, y: 1110, s: 1.35, walk: lt * 3, armFront: 0.1, eyes: 'down' }); gem(360, 1110, 1.35, 0, 0.7 + 0.3 * Math.sin(t * 4)); c.restore(); fog(t, 1080, 0.3);
    }, subs: [[0, 0, ['महाभारत का एक योद्धा,', 'क्या {आज भी ज़िंदा} है?']], [0, 0, ['जिसके माथे का घाव,', '{कभी नहीं भरता!}']]] },
  { d: 5, draw(t, lt) { // who he is, gem
      sky(t, 'ember'); halo(360, 430, 80, t, '#ffb060', 0.7); ground(1000, '#2a1a14', '#0a0604');
      figure({ ...ASHWA, x: 360, y: 1110, s: 1.35, armFront: -0.4, aura: 0.2 }); gem(360, 1110, 1.35, 0.8 + 0.2 * Math.sin(t * 3));
    }, subs: [[0, 0, ['ये है गुरु द्रोण का बेटा,', '{अश्वत्थामा}।']], [0, 0, ['जन्म से उसके माथे पर थी,', 'एक {दिव्य मणि}।']]] },
  { d: 4.5, draw(t, lt) { // night raid
      sky(t, 'blood'); moon(t); tents(t); ground(990, '#1a0a0a', '#050202'); const x = lerp(-40, 330, clamp(lt / 1.5));
      figure({ ...ASHWA, item: null, x, y: 1110, s: 1.2, walk: lt < 1.5 ? lt * 7 : null, armFront: lt > 1.5 ? -2.4 : 0.1, eyeCol: '#ff3a2a' }); gem(x, 1110, 1.2, 1);
      if (lt > 1.7) { glow(420, 940, 200, 'rgba(255,40,30,0.35)'); } shake(lt, 1.8, 14); flash(lt, 1.8, 'rgba(200,20,20,0.35)');
    }, subs: [[0, 0, ['युद्ध के बाद, उसने रात में', 'सोते हुए {पांडव पुत्रों} को मार डाला।']]] },
  { d: 4.5, draw(t, lt) { // brahmastra
      sky(t, 'ember'); halo(360, 430, 80, t, '#ff7a4a', 0.8); ground(1000, '#2a1410', '#0a0604'); figure({ ...ASHWA, x: 200, y: 1110, s: 1.2, armFront: -1.6, eyeCol: '#ff3a2a' }); gem(200, 1110, 1.2, 1);
      const a = clamp((lt - 0.6) / 1.4); astra(lerp(260, 720, a), lerp(940, 900, a), a, t); shake(lt, 0.6, 16, 1.2);
    }, subs: [[0, 0, ['फिर उत्तरा के {गर्भ} पर,', 'चला दिया {ब्रह्मास्त्र!}']]] },
  { d: 6, draw(t, lt) { // Krishna removes gem, curse
      sky(t, 'ember'); halo(360, 430, 80, t, '#ffd27a', 0.8); ground(1000, '#2a1a14', '#0a0604'); const g = clamp((lt - 1) / 0.6);
      figure({ ...KRISHNA, x: 520, y: 1110, s: 1.25, facing: -1, armFront: -1.6, aura: 0.6 }); figure({ ...ASHWA, item: null, x: 230, y: 1110, s: 1.15, armFront: -0.3, eyes: 'down' });
      gem(230, 1110, 1.15, 1 - g, g); if (g > 0) { const mx = lerp(237, 470, g), my = lerp(902, 890, g); glow(mx, my, 50, 'rgba(120,220,255,0.7)'); ell(mx, my, 8, 9, '#b4f0ff'); } flash(lt, 3.4, 'rgba(255,240,200,0.4)');
    }, subs: [[0, 0, ['तब कृष्ण ने उसकी {मणि} निकाल ली,']], [0, 0, ['और श्राप दिया, {तीन हज़ार साल}', 'तक भटकने का!']]] },
  { d: 6, draw(t, lt) { // still wandering
      night(t); const x = 80 + ((lt * 50) % 520); figure({ ...ASHWA, item: null, x, y: 1110, s: 1.15, walk: lt * 4, armFront: 0.1, eyes: 'down' }); gem(x, 1110, 1.15, 0, 0.8 + 0.2 * Math.sin(t * 4)); fog(t, 1080, 0.3);
    }, subs: [[0, 0, ['शरीर पर ऐसे घाव,', 'जो {कभी नहीं भरेंगे}।']], [0, 0, ['मान्यता है, वो आज भी', '{जंगलों में भटकता} है...']]] },
  { d: 4, end: true, outro: 'ये कथा उस दोस्त को भेजिए जिसे महाभारत पसंद है, और फॉलो करें कथा संस्कार।', draw(t, lt) {
      sky(t, 'fog'); moon(t);
      c.save(); c.globalAlpha = ease(lt / 0.5); c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = `700 40px ${FONT}`; c.fillStyle = '#fff'; c.fillText('महाभारत प्रेमी दोस्त को भेजिए 🏹', 360, 800);
      c.font = `700 58px ${FONT}`; c.fillStyle = '#f7b742'; c.fillText('Follow करें ♥', 360, 885);
      c.font = `700 26px ${FONT}`; c.fillStyle = '#ddd'; c.fillText(HANDLE.toUpperCase(), 360, 955); c.restore();
    }, subs: [] },
];
let _t = 0;
for (const sc of S) { sc.a = _t; sc.b = _t + sc.d; _t = sc.b; const n = sc.subs.length, slot = (sc.d - 0.4) / Math.max(n, 1);
  sc.subs.forEach((sb, i) => { sb[0] = 0.3 + i * slot; sb[1] = 0.3 + (i + 1) * slot - 0.1; }); }
window.SCENES = S; window.DURATION = _t;

window.COVER = { kicker: 'महाभारत का रहस्य', lines: ['आज भी ज़िंदा', 'है {अश्वत्थामा?}'], bg: [0, 2],
  draw() { night(3); figure({ ...ASHWA, item: null, x: 360, y: 1110, s: 1.4, armFront: 0.1, eyes: 'down' }); gem(360, 1110, 1.4, 0, 1); fog(3, 1080, 0.3); } };

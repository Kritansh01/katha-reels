// Story: Krishna leads Kalyavan to the sleeping king Muchukund (Bhagavata Purana 10.51)
THEMES.battle = ['#1a0808', '#3a1010', '#6a2a1a'];
THEMES.cave = ['#05040a', '#100c16', '#1a1420'];
THEMES.dawn = ['#141030', '#3a2a5a', '#c0704a'];
const KRISHNA = { skin: '#4a7ac8', robe: '#f2b53a', robe2: '#f4d060', crown: true };
const KALYAVAN = { skin: '#8a5a3a', robe: '#3a3a3a', robe2: '#8a2a1a', crown: true, item: 'spear' };
const MUCHUKUND = { skin: '#e8b88a', robe: '#7a2a3a', robe2: '#c0a040', crown: true, beard: true };
const NAMASTE = { armFront: -0.85, armBack: -0.75 };

function lying(o, k) { c.save(); c.translate(o.x, o.y); c.rotate(-1.5 * k); c.translate(-o.x, -o.y); figure(o); c.restore(); }
function caveBg(t, lit = 0) { sky(t, 'cave'); c.fillStyle = '#1e1824'; c.fillRect(0, 0, W, H + 400);
  c.fillStyle = '#0c0a10'; c.beginPath(); c.moveTo(0, 380); c.quadraticCurveTo(360, 160, 720, 380); c.lineTo(720, 0); c.lineTo(0, 0); c.fill();
  const r = rng(3); for (let i = 0; i < 9; i++) { const x = r() * 720; c.fillStyle = '#100c14'; c.beginPath(); c.moveTo(x - 20, 300 + r() * 40); c.lineTo(x, 380 + r() * 90); c.lineTo(x + 20, 300 + r() * 40); c.fill(); }
  ground(1000, '#2a2230', '#0c0a10'); if (lit > 0) glow(360, 800, 500, `rgba(255,120,40,${0.5 * lit})`); }
function caveMouth(x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#3a3040'; c.beginPath(); c.moveTo(-260, 0); c.quadraticCurveTo(-240, -420, 0, -460); c.quadraticCurveTo(240, -420, 260, 0); c.fill();
  c.fillStyle = '#06050a'; c.beginPath(); c.moveTo(-130, 0); c.quadraticCurveTo(-120, -260, 0, -280); c.quadraticCurveTo(120, -260, 130, 0); c.fill(); c.restore(); }
function mountains(t) { sky(t, 'dawn'); halo(560, 420, 70, t, '#ff9a4a', 0.8); hills(900, '#241a34', 200, 0, 2); hills(980, '#1a1426', 120, 80, 7); ground(1010, '#2a2030', '#0c0a10'); }
function army(t, k, x0 = 0) { if (k <= 0) return; c.save(); c.globalAlpha = k; const r = rng(5);
  for (let row = 0; row < 3; row++) for (let i = 0; i < 12; i++) { const x = x0 + i * 64 + row * 30 + (r() - 0.5) * 14, y = 900 + row * 40, b = Math.sin(t * 6 + i + row) * 3;
    c.fillStyle = row === 2 ? '#2a1010' : '#1a0808'; rr(x - 10, y - 60 + b, 20, 50, 6, c.fillStyle); ell(x, y - 70 + b, 10, 10, c.fillStyle);
    c.strokeStyle = '#5a3a2a'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + 14, y - 10 + b); c.lineTo(x + 14, y - 110 + b); c.stroke(); } c.restore(); }
function pitambar(x, y, w, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = '#f2c040'; c.beginPath(); c.moveTo(x - w / 2, y);
  for (let i = 0; i <= 8; i++) c.lineTo(x - w / 2 + i * w / 8, y - 34 - (i % 2) * 8); c.lineTo(x + w / 2, y + 10); c.lineTo(x - w / 2, y + 10); c.fill();
  c.strokeStyle = '#c0801a'; c.lineWidth = 4; c.beginPath(); c.moveTo(x - w / 2, y - 6); c.lineTo(x + w / 2, y - 6); c.stroke(); c.restore(); }
function headAt(x, y, s, k) { const th = -1.5 * k, L = 160 * s; return [x + L * Math.sin(th), y - L * Math.cos(th)]; }
function fireEyes(x, y, k) { if (k <= 0) return; glow(x, y, 120 * k, 'rgba(255,120,40,0.8)'); }
function flames(x, y, t, k, s = 1) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); glow(x, y - 100 * s, 220 * s, 'rgba(255,110,30,0.6)');
  for (let i = 0; i < 7; i++) { const f = 1 + 0.25 * Math.sin(t * 13 + i * 2), dx = (i - 3) * 22 * s; c.fillStyle = i % 2 ? '#ffcf5a' : '#ff6a2a';
    c.beginPath(); c.moveTo(x + dx - 26 * s, y); c.quadraticCurveTo(x + dx - 30 * s, y - 120 * s * f, x + dx, y - (200 - Math.abs(i - 3) * 30) * s * f); c.quadraticCurveTo(x + dx + 30 * s, y - 120 * s * f, x + dx + 26 * s, y); c.fill(); } c.restore(); }
function ash(x, y, t, k) { if (k <= 0) return; const r = rng(11); c.save(); c.globalAlpha = Math.min(1, k); ell(x, y, 70, 14, '#3a3434');
  for (let i = 0; i < 20; i++) { const p = (t * 0.4 + r()) % 1; ell(x + (r() - 0.5) * 120 + Math.sin(t + i) * 10, y - p * 300, 3, 3, `rgba(160,150,150,${1 - p})`); } c.restore(); }
function flash(lt, at, col = 'rgba(255,230,200,0.55)') { if (lt > at && lt < at + 0.3) { c.fillStyle = col; c.fillRect(0, 0, W, H + 400); } }
function bigText(txt, k, y = 520, size = 100) { if (k <= 0) return; c.save(); c.globalAlpha = ease(Math.min(1, k)); c.textAlign = 'center'; c.textBaseline = 'middle';
  glow(360, y, 240, 'rgba(255,170,80,0.4)'); c.font = `700 ${size}px ${FONT}`; c.lineWidth = 14; c.strokeStyle = 'rgba(20,8,4,0.9)'; c.strokeText(txt, 360, y); c.fillStyle = '#f7b742'; c.fillText(txt, 360, y); c.restore(); }
function sleeper(t, cover = 0, eyes = 'closed') { lying({ ...MUCHUKUND, x: 300, y: 1060, s: 1.05, eyes, armFront: 0.2 }, 1); pitambar(215, 1046, 190, cover);
  if (eyes === 'closed' && cover <= 0) { c.save(); c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 2); c.font = `700 34px ${FONT}`; c.fillStyle = '#c8d0ff'; c.fillText('z', 450, 930 - (t * 20 % 30)); c.fillText('Z', 480, 890 - (t * 20 % 30)); c.restore(); } }

const S = [
  { d: 7, draw(t, lt) { // hook
      caveBg(t, lt > 3.8 ? 1 : 0.15); const kick = 2.6, wake = 3.8;
      sleeper(t, 1, lt > wake ? null : 'closed');
      if (lt < wake + 0.8) figure({ ...KALYAVAN, item: null, x: lerp(560, 470, clamp(lt / 2)), y: 1100, s: 1.1, facing: -1, armFront: lt > kick ? -1.2 : -0.4, walk: lt < 2 ? lt * 6 : null });
      fireEyes(...headAt(300, 1060, 1.05, 1), clamp((lt - wake) / 0.3)); flames(470, 1100, t, clamp((lt - wake) / 0.3) * (1 - clamp((lt - wake - 1.6) / 0.6)));
      ash(470, 1100, t, clamp((lt - wake - 1.4) / 0.5)); flash(lt, wake);
    }, subs: [[0, 0, ['जो भी इस राजा की नींद तोड़ता,', 'वो {भस्म} हो जाता...']], [0, 0, ['और कृष्ण अपने दुश्मन को', '{उसी के पास} ले गए!'], null, 0.6]] },
  { d: 7, draw(t, lt) { // Kalyavan attacks Mathura
      sky(t, 'battle'); halo(360, 420, 80, t, '#ff7a4a', 0.7); ground(1000, '#3a1010', '#100404');
      army(t, clamp(lt / 0.8), -40); figure({ ...KALYAVAN, x: 360, y: 1130, s: 1.3, armFront: -1.6, aura: 0.2 });
    }, subs: [[0, 0, ['यवन राजा {कालयवन} ने', 'मथुरा पर हमला कर दिया।']], [0, 0, ['उसे वरदान था, कोई {यदुवंशी}', 'उसे मार नहीं सकता।']]] },
  { d: 6, draw(t, lt) { // Krishna comes out unarmed and runs
      mountains(t); const run = clamp((lt - 2.4) / 3.4);
      figure({ ...KRISHNA, x: lerp(300, 820, run), y: 1100, s: 1.1, facing: 1, walk: run > 0 ? lt * 10 : null, armFront: run > 0 ? null : 0.5, armBack: run > 0 ? null : -0.5, aura: 0.3 });
      figure({ ...KALYAVAN, x: lerp(80, 520, run), y: 1100, s: 1.15, walk: run > 0 ? lt * 10 : null, armFront: -1.4 });
    }, subs: [[0, 0, ['तब श्री कृष्ण {निहत्थे}', 'बाहर आए...']], [0, 0, ['और रणभूमि से', '{भागने} लगे!']]] },
  { d: 6.5, draw(t, lt) { // chase into the cave
      mountains(t); caveMouth(480, 1010, 1); const k = clamp(lt / 3.2);
      if (k < 0.95) figure({ ...KRISHNA, x: lerp(200, 480, k), y: 1100 - k * 30, s: lerp(1.0, 0.6, k), walk: lt * 10, aura: 0.3 });
      figure({ ...KALYAVAN, x: lerp(-60, 300, clamp(lt / 5)), y: 1100, s: 1.15, walk: lt * 9, armFront: -1.4, mouth: true });
    }, subs: [[0, 0, ['कालयवन हँसता हुआ', 'उनके पीछे दौड़ा।']], [0, 0, ['कृष्ण एक {पहाड़ की गुफा}', 'में घुस गए।']]] },
  { d: 7.5, draw(t, lt) { // who was in the cave
      caveBg(t, 0); glow(300, 960, 260, 'rgba(120,140,255,0.2)'); sleeper(t, 0);
      c.save(); c.globalAlpha = 0.45 * clamp((lt - 3.6) / 0.6); for (let i = 0; i < 3; i++) figure({ ...INDRA, x: 120 + i * 240, y: 620, s: 0.7, armFront: -1.4 }); c.restore();
    }, subs: [[0, 0, ['उस गुफा में सो रहे थे', 'इक्ष्वाकु वंश के राजा {मुचुकुंद},']], [0, 0, ['जिन्होंने युगों तक', '{देवताओं} के लिए युद्ध लड़ा था।']]] },
  { d: 8, draw(t, lt) { // the boon
      sky(t, 'night'); halo(360, 440, 90, t, '#ffe08a', 0.9); ground(1010, '#1a2030', '#080a10');
      figure({ ...INDRA, x: 520, y: 1110, s: 1.1, facing: -1, armFront: -1.3, aura: 0.3 }); figure({ ...MUCHUKUND, x: 220, y: 1110, s: 1.1, ...NAMASTE, eyes: lt > 4 ? 'closed' : null });
      fireEyes(229, 902, 0.6 * clamp((lt - 4.5) / 0.5));
    }, subs: [[0, 0, ['वरदान में उन्होंने बस', '{गहरी नींद} माँगी थी,']], [0, 0, ['और ये, कि जो उन्हें जगाए,', 'वो उनकी {दृष्टि से भस्म} हो जाए।'], null, 0.5]] },
  { d: 6.5, draw(t, lt) { // pitambar
      caveBg(t, 0); const k = ease((lt - 0.6) / 1.2); sleeper(t, k);
      const hide = clamp((lt - 3.6) / 0.8);
      figure({ ...KRISHNA, x: lerp(470, 640, hide), y: 1100, s: 1.05, facing: -1, armFront: k < 1 ? -1.1 : -0.3, aura: 0.3, eyes: null });
      if (hide > 0) { c.fillStyle = '#100c14'; c.beginPath(); c.moveTo(600, 1010); c.lineTo(640, 640); c.lineTo(720, 600); c.lineTo(720, 1120); c.lineTo(590, 1120); c.fill(); }
    }, subs: [[0, 0, ['कृष्ण ने अपना {पीतांबर}', 'सोते राजा पर डाल दिया...']], [0, 0, ['और खुद {छिप} गए।']]] },
  { d: 6.5, draw(t, lt) { // the kick
      caveBg(t, 0); sleeper(t, 1); const kick = 3.8;
      figure({ ...KALYAVAN, item: null, x: lerp(640, 480, clamp(lt / 2.5)), y: 1100, s: 1.1, facing: -1, walk: lt < 2.5 ? lt * 6 : null, armFront: lt > kick - 0.3 ? -1.3 : -0.5, mouth: lt > 2.5 });
      flash(lt, kick, 'rgba(255,255,255,0.4)');
    }, subs: [[0, 0, ['अंधेरे में कालयवन ने सोचा,', 'यही {कृष्ण} है...']], [0, 0, ['और उसे ज़ोर से', '{लात} मार दी!'], null, 0.5]] },
  { d: 7, draw(t, lt) { // wake and burn
      const wake = 1.0; caveBg(t, clamp((lt - wake) / 0.4));
      lying({ ...MUCHUKUND, x: 300, y: 1060, s: 1.05, eyes: lt > wake ? null : 'closed', eyeCol: lt > wake ? '#ff5a2a' : null, armFront: 0.2 }, 1 - 0.6 * ease((lt - wake) / 0.8)); pitambar(215, 1046, 190, 1 - clamp((lt - wake) / 0.5));
      fireEyes(...headAt(300, 1060, 1.05, 1 - 0.6 * ease((lt - wake) / 0.8)), clamp((lt - wake) / 0.3)); const burn = clamp((lt - 2.8) / 0.3);
      if (lt < 4.6) figure({ ...KALYAVAN, item: null, x: 500, y: 1100, s: 1.1, facing: -1, armFront: -2.4, armBack: -2.2 });
      flames(500, 1100, t, burn * (1 - clamp((lt - 4.6) / 0.6))); ash(500, 1100, t, clamp((lt - 4.4) / 0.5)); flash(lt, 2.8);
    }, subs: [[0, 0, ['मुचुकुंद की {आँखें खुलीं}...']], [0, 0, ['और कालयवन', '{वहीं भस्म} हो गया!'], null, 0.6]] },
  { d: 6.5, draw(t, lt) { // darshan
      caveBg(t, 0); glow(430, 780, 420, 'rgba(255,220,140,0.45)'); halo(440, 720, 70, t, '#ffe08a', 0.8);
      figure({ ...KRISHNA, x: 440, y: 1100, s: 1.2, facing: -1, armFront: -1.6, armBack: -0.4, aura: 0.6 });
      figure({ ...MUCHUKUND, x: 210, y: 1100, s: 1.05, seated: true, ...NAMASTE });
      bigText('बिना शस्त्र', clamp((lt - 3.4) / 0.5), 430);
    }, subs: [[0, 0, ['फिर कृष्ण ने मुचुकुंद को', '{दर्शन} दिए।']], [0, 0, ['बिना शस्त्र उठाए,', '{शत्रु का अंत!}']]] },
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

window.COVER = { kicker: 'भागवत पुराण की कथा', lines: ['जिसे जगाया,', 'वो {भस्म} हो गया!'], bg: [0, 2],
  draw() { caveBg(3, 1); lying({ ...MUCHUKUND, x: 280, y: 1060, s: 1.1, eyeCol: '#ff5a2a', armFront: 0.2 }, 0.4); fireEyes(...headAt(280, 1060, 1.1, 0.4), 1);
    flames(520, 1100, 3, 1, 1.1); } };

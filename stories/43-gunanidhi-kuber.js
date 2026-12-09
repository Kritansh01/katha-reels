// Story: Gunanidhi the thief becomes Kubera (Shiva Purana, Rudra Samhita, Srishti Khanda 17-19)
THEMES.temple = ['#0c0818', '#22163a', '#3a2440'];
THEMES.golden = ['#1a1006', '#4a2e10', '#8a5a1a'];
const GUNANIDHI = { skin: '#c98a5a', robe: '#5a3a7a', robe2: '#8a6aa0' };
const FATHER = { skin: '#d9a77a', robe: '#f4f1e0', robe2: '#d8d2c0', hair: 'topknot', beard: true };
const GUARD = { skin: '#a8724a', robe: '#7a2a2a', robe2: '#b08a3a', item: 'spear' };
const YAMDOOT = { skin: '#3a3a4e', robe: '#16161e', robe2: '#3a1a1a' };
const GANA = { skin: '#9aa8c0', robe: '#6a4a2a', robe2: '#a07a4a', hair: 'bun', item: 'trident' };
const KUBER = { skin: '#e0b080', robe: '#e0a020', robe2: '#f4d060', crown: true, belly: true };
const NAMASTE = { armFront: -0.85, armBack: -0.75 };

function shivling(x, y, s = 1, lit = 0) { c.save(); c.translate(x, y); c.scale(s, s);
  if (lit) glow(0, -80, 260, `rgba(255,200,110,${0.5 * lit})`);
  ell(0, -10, 120, 30, '#3a3f55'); rr(-110, -30, 220, 20, 10, '#4a5068'); rr(110, -28, 60, 14, 7, '#4a5068');
  rr(-48, -150, 96, 130, 48, '#2c3044'); c.strokeStyle = '#e8e8f0'; c.lineWidth = 5; for (const dy of [-110, -98, -86]) { c.beginPath(); c.moveTo(-34, dy); c.lineTo(34, dy); c.stroke(); }
  ell(0, -98, 7, 7, '#d23b3b'); for (const [dx, col] of [[-70, '#e05a2a'], [-40, '#f2b53a'], [40, '#e05a2a'], [72, '#f2b53a']]) ell(dx, -32, 14, 9, col);
  c.restore(); }
function templeOutside(t) { sky(t, 'temple'); crescent(560, 300, 50);
  c.fillStyle = '#1a1226'; c.beginPath(); c.moveTo(180, 1010); c.lineTo(180, 700); c.lineTo(250, 700); c.quadraticCurveTo(360, 380, 470, 700); c.lineTo(540, 700); c.lineTo(540, 1010); c.fill();
  rr(340, 395, 40, 18, 4, GOLD2); c.strokeStyle = '#d23b3b'; c.lineWidth = 3; c.beginPath(); c.moveTo(360, 395); c.lineTo(360, 340); c.stroke();
  c.fillStyle = '#d23b3b'; c.beginPath(); c.moveTo(360, 340); c.lineTo(400, 352); c.lineTo(360, 364); c.fill();
  rr(320, 850, 80, 160, 40, '#3a2a14'); glow(360, 930, 90, 'rgba(255,170,60,0.4)'); ground(1010, '#1a1626', '#07060c'); }
function templeInside(t) { sky(t, 'temple'); for (const x of [60, 660]) { rr(x - 24, 420, 48, 620, 6, '#2a2030'); rr(x - 34, 410, 68, 20, 4, GOLD2); } ground(1020, '#241a2a', '#0a070c'); }
function crescent(x, y, r) { glow(x, y, r * 3, 'rgba(220,230,255,0.3)'); c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.clip(); c.beginPath(); c.arc(x, y, r, 0, 7); c.arc(x + r * 0.45, y - r * 0.2, r * 0.9, 0, 7); c.fillStyle = '#eef2ff'; c.fill('evenodd'); c.restore(); }
function bigDiya(x, y, t, flame, s = 1) { c.save(); c.translate(x, y); c.scale(s, s);
  if (flame > 0) glow(0, -30, 150 * flame + 30, `rgba(255,170,60,${0.3 + 0.4 * flame})`);
  ell(0, 0, 40, 14, '#b5651d'); ell(0, -6, 34, 8, '#8a4a14');
  const f = flame * (1 + 0.12 * Math.sin(t * 17)); if (f > 0.02) { c.fillStyle = '#ffcf5a'; c.beginPath(); c.moveTo(18, -14 - 56 * f); c.quadraticCurveTo(32, -18, 18, -8); c.quadraticCurveTo(4, -18, 18, -14 - 56 * f); c.fill(); }
  c.restore(); }
function dice(x, y, t, k) { const b = Math.abs(Math.sin(t * 7)) * 30 * k; rr(x - 18, y - 18 - b, 36, 36, 6, '#f4f1e0'); for (const [dx, dy] of [[-8, -8], [8, 8], [0, 0]]) ell(x + dx, y + dy - b, 3.5, 3.5, '#a01e1e'); }
function coinRain(t, k, n = 30, seed = 2) { if (k <= 0) return; const r = rng(seed); c.save(); c.globalAlpha = Math.min(1, k);
  for (let i = 0; i < n; i++) { const x = r() * 720, sp = 160 + r() * 160, y = ((t * sp + r() * 900) % 900) + 240; ell(x, y, 11, 11 * Math.abs(Math.cos(t * 5 + i)) + 2, GOLD); } c.restore(); }
function treasure(x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); ell(0, -30, 60, 46, '#b07a2a'); rr(-34, -86, 68, 16, 6, '#8a5a1a');
  for (let i = 0; i < 9; i++) ell(-36 + (i % 5) * 18, -78 - Math.floor(i / 5) * 12, 10, 6, GOLD); c.restore(); }
function sack(x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); ell(0, -24, 30, 26, '#8a6a3a'); rr(-10, -56, 20, 12, 4, '#6a4a22'); c.restore(); }
function house(x, y) { rr(x - 120, y - 200, 240, 200, 8, '#7a5230'); c.fillStyle = '#9a3a2a'; c.beginPath(); c.moveTo(x - 150, y - 190); c.lineTo(x, y - 300); c.lineTo(x + 150, y - 190); c.fill(); rr(x - 34, y - 120, 68, 120, 30, '#2a180c'); }
function lying(o, k) { c.save(); c.translate(o.x, o.y); c.rotate(-1.5 * k); c.translate(-o.x, -o.y); figure(o); c.restore(); }

const S = [
  { d: 7, draw(t, lt) { // hook: thief, then Kubera
      const m = ease((lt - 3.6) / 0.6);
      if (m < 1) { templeOutside(t); figure({ ...GUNANIDHI, x: lerp(80, 300, clamp(lt / 3)), y: 1110, s: 1.05, walk: lt * 6, armFront: -0.5 }); sack(lerp(110, 330, clamp(lt / 3)), 1010, 0.7); }
      if (m > 0) { c.save(); c.globalAlpha = m; sky(t, 'golden'); halo(360, 470, 110, t, '#ffd27a', 1.2); coinRain(t, 1); ground(1010, '#4a2e10', '#1a1006');
        treasure(570, 1110, 1); figure({ ...KUBER, x: 330, y: 1110, s: 1.25, armFront: -1.2, aura: 0.5 }); c.restore(); }
    }, subs: [[0, 0, ['जो चोर {शिव मंदिर} में', 'चोरी करने घुसा था...'], null, 0.6], [0, 0, ['वही आगे चलकर बना', '{धन का देवता, कुबेर।}']]] },
  { d: 6, draw(t, lt) { // Gunanidhi gambles
      sky(t, 'night'); glow(360, 940, 240, 'rgba(255,170,60,0.3)'); ground(1000, '#1e1a26', '#08070c'); diya(360, 1000, t);
      rr(230, 1000, 260, 70, 10, '#5a3a1a'); dice(320, 990, t, 1); dice(400, 985, t + 0.4, 1);
      figure({ ...GUNANIDHI, x: 170, y: 1100, s: 1.05, seated: true, armFront: -1.3 + Math.sin(t * 7) * 0.3 });
      figure({ ...GUNANIDHI, x: 560, y: 1100, s: 1, seated: true, facing: -1, robe: '#2a4a3a', robe2: '#4a6a5a', armFront: -1.0 });
      for (let i = 0; i < 5; i++) ell(260 + i * 50, 1050, 10, 5, GOLD);
    }, subs: [[0, 0, ['उसका नाम था {गुणनिधि।}']], [0, 0, ['एक ब्राह्मण का बेटा,', 'पर {जुआरी और चोर।}']]] },
  { d: 4, draw(t, lt) { // thrown out
      sky(t, 'night'); hills(980, '#141a30', 90, 0, 2); ground(1000, '#151a2a', '#07090f'); house(520, 1010);
      figure({ ...FATHER, x: 470, y: 1110, s: 1.1, facing: -1, armFront: -0.25, armBack: -1.5 });
      const k = clamp((lt - 0.6) / 3); figure({ ...GUNANIDHI, x: lerp(320, 40, k), y: 1110, s: 1, facing: -1, walk: lt * 7, armFront: 0.2 });
    }, subs: [[0, 0, ['पिता ने उसे', '{घर से निकाल} दिया।']]] },
  { d: 5, draw(t, lt) { // hungry, to the temple
      templeOutside(t); const k = clamp(lt / 4.5);
      figure({ ...GUNANIDHI, x: lerp(-40, 330, k), y: 1110, s: 1, walk: k < 1 ? lt * 5 : null, armFront: 0.4, armBack: 0.5 });
    }, subs: [[0, 0, ['भूखा-प्यासा, वो रात को', 'एक शिव मंदिर पहुँचा,']], [0, 0, ['{भोग चुराने।}']]] },
  { d: 3.5, draw(t, lt) { // Mahashivratri
      templeInside(t); crescent(360, 330, 46); shivling(360, 1040, 1.1, 0.5); bigDiya(200, 1060, t, 0.9, 0.8); bigDiya(520, 1060, t + 1, 0.9, 0.8);
      c.save(); c.globalAlpha = ease(lt / 0.6); c.textAlign = 'center'; c.font = `700 70px ${FONT}`; c.lineWidth = 10; c.strokeStyle = 'rgba(20,8,4,0.85)';
      c.strokeText('महाशिवरात्रि', 360, 560); c.fillStyle = '#f7b742'; c.fillText('महाशिवरात्रि', 360, 560); c.restore();
    }, subs: [[0, 0, ['उस रात थी', '{महाशिवरात्रि।}']]] },
  { d: 9, draw(t, lt) { // the dying lamp, the torn cloth
      templeInside(t); const fix = ease((lt - 5.6) / 0.8); const flame = lt < 5.6 ? 0.35 + 0.15 * Math.sin(lt * 9) * (1 - lt / 6) : lerp(0.25, 1.1, fix);
      c.fillStyle = `rgba(0,0,0,${0.45 * (1 - fix)})`; c.fillRect(0, 0, W, H + 400);
      shivling(520, 1030, 0.9, fix * 0.6); bigDiya(330, 1050, t, flame, 1.2);
      const tear = ease((lt - 3.4) / 0.6);
      figure({ ...GUNANIDHI, x: 200, y: 1100, s: 1.05, seated: true, armFront: lt < 3.4 ? -0.9 : lerp(-1.8, -1.2, tear), armBack: lt > 3.4 && lt < 5 ? -1.6 : 0.2 });
      if (lt > 3.4 && lt < 5.8) { c.strokeStyle = '#8a6aa0'; c.lineWidth = 6; c.beginPath(); c.moveTo(250, 960); c.quadraticCurveTo(290, 990, 330, 1030); c.stroke(); }
    }, subs: [[0, 0, ['मंदिर का {दीया}', 'बुझने वाला था।']], [0, 0, ['अँधेरे में कुछ दिखे, इसलिए उसने अपना', '{कपड़ा फाड़कर} दीये की बाती बढ़ा दी।'], null, 0.6]] },
  { d: 4.5, draw(t, lt) { // unknowingly offered a lamp to Shiva
      templeInside(t); glow(330, 900, 480, 'rgba(255,190,90,0.55)', 0.8 + 0.2 * Math.sin(lt * 2));
      shivling(400, 1030, 1.1, 1); bigDiya(220, 1050, t, 1.1, 1.2);
      c.save(); c.globalAlpha = 0.5 * ease(lt / 1.5); c.translate(400, 500); c.rotate(t * 0.2); c.strokeStyle = '#ffe3a0'; c.lineWidth = 3;
      for (let i = 0; i < 12; i++) { c.rotate(Math.PI / 6); c.beginPath(); c.moveTo(0, 90); c.lineTo(0, 170); c.stroke(); } c.restore();
    }, subs: [[0, 0, ['अनजाने में, उसने', '{शिव जी को दीप} चढ़ा दिया।']]] },
  { d: 6, draw(t, lt) { // fast and vigil
      templeInside(t); const mx = lerp(120, 600, clamp(lt / 6)); crescent(mx, 330 - Math.sin(clamp(lt / 6) * Math.PI) * 60, 40);
      shivling(500, 1030, 0.9, 0.6); bigDiya(330, 1050, t, 1, 1);
      figure({ ...GUNANIDHI, x: 180, y: 1100, s: 1.05, seated: true, armFront: 0.3, armBack: 0.4 });
      c.save(); c.textAlign = 'center'; c.font = `700 52px ${FONT}`; c.lineWidth = 8; c.strokeStyle = 'rgba(20,8,4,0.85)';
      for (const [txt, x, at] of [['व्रत', 220, 0.6], ['जागरण', 500, 3.2]]) { const a = ease((lt - at) / 0.4); if (a > 0) { c.globalAlpha = a; c.strokeText(txt, x, 620); c.fillStyle = '#f7b742'; c.fillText(txt, x, 620); } } c.restore();
    }, subs: [[0, 0, ['भूखा था, तो {व्रत} हो गया।']], [0, 0, ['रात भर जागा, तो', '{जागरण} हो गया।']]] },
  { d: 6.5, draw(t, lt) { // caught
      templeOutside(t); const run = clamp(lt / 2.2), fallK = ease((lt - 3.8) / 0.5);
      const gx = lerp(560, 280, fallK);
      if (fallK <= 0) { figure({ ...GUNANIDHI, x: lerp(380, 520, run), y: 1110, s: 1, walk: lt * 14, armFront: -0.8 }); sack(lerp(420, 560, run), 1010, 0.6); }
      else { lying({ ...GUNANIDHI, x: 480, y: 1110, s: 1 }, fallK);
        c.save(); c.globalAlpha = 0.45 * fallK; figure({ ...GUNANIDHI, x: 470, y: 1060 - 90 * fallK, s: 1, robe: '#e8e8ff', robe2: '#ffffff', skin: '#e8e8ff' }); c.restore(); }
      figure({ ...GUARD, x: lerp(-60, 300, clamp(lt / 3)), y: 1110, s: 1.05, walk: lt < 3 ? lt * 12 : null, armFront: lt > 3 ? -1.4 : undefined });
      figure({ ...GUARD, x: lerp(780, 640, clamp(lt / 3)), y: 1115, s: 1, facing: -1, walk: lt < 3 ? lt * 12 : null });
      if (lt > 3.8 && lt < 4.2) { c.fillStyle = 'rgba(160,20,20,0.35)'; c.fillRect(0, 0, W, H + 400); }
    }, subs: [[0, 0, ['भोग लेकर भागा, तो', 'पहरेदारों ने पकड़ लिया...']], [0, 0, ['...और उसकी {मृत्यु} हो गई।']]] },
  { d: 5, draw(t, lt) { // Yamdoots vs Shiva's ganas
      sky(t, 'temple'); ground(1010, '#1a1626', '#07060c'); glow(360, 820, 260, 'rgba(200,220,255,0.3)');
      c.save(); c.globalAlpha = 0.6; figure({ ...GUNANIDHI, x: 360, y: 1090, s: 0.95, robe: '#e8e8ff', robe2: '#ffffff', skin: '#e8e8ff', ...NAMASTE }); c.restore();
      const k = ease(lt / 1.2), block = ease((lt - 1.8) / 0.5);
      for (const [dx, i] of [[0, 0], [-110, 1]]) figure({ ...YAMDOOT, x: lerp(-80, 150, k) + dx, y: 1110 + i * 8, s: 1.05, armFront: -1.2, walk: k < 1 ? lt * 10 : null });
      for (const [dx, i] of [[0, 0], [110, 1]]) figure({ ...GANA, x: lerp(820, 560, block) + dx, y: 1110 + i * 8, s: 1.1, facing: -1, aura: 0.3 * block, armBack: -1.2 });
      lightning(520, 930, 230, 960, lt > 2.4 ? 1 - (lt - 2.4) / 1.4 : 0, 4);
    }, subs: [[0, 0, ['{यमदूत} आए, पर', '{शिव के गणों} ने उन्हें रोक दिया।']]] },
  { d: 8, draw(t, lt) { // becomes Kubera
      sky(t, 'golden'); halo(360, 470, 110, t, '#ffd27a', 1.2); ground(1010, '#4a2e10', '#1a1006');
      const k = ease((lt - 3.4) / 0.8); coinRain(t, k);
      if (k < 1) { c.save(); c.globalAlpha = 1 - k; figure({ ...GUNANIDHI, x: 360, y: 1110, s: 1.1, ...NAMASTE, aura: 0.4 }); c.restore(); }
      if (k > 0) { c.save(); c.globalAlpha = k; treasure(580, 1110, 1); treasure(140, 1110, 0.8); figure({ ...KUBER, x: 360, y: 1110, s: lerp(1.0, 1.3, k), armFront: -1.2, aura: 0.6 }); c.restore(); }
      if (lt > 3.4 && lt < 3.7) { c.fillStyle = 'rgba(255,240,200,0.45)'; c.fillRect(0, 0, W, H + 400); }
    }, subs: [[0, 0, ['इस अनजानी भक्ति के फल से,', 'अगले जन्मों में']], [0, 0, ['वही गुणनिधि बना...', '{धन का देवता, कुबेर।}'], null, 0.6]] },
  { d: 6.5, draw(t, lt) { // moral
      sky(t, 'night'); glow(360, 720, 320, 'rgba(255,170,60,0.35)'); bigDiya(360, 860, t, 1.2, 2.2); ground(1010, '#151a2a', '#07090f');
    }, subs: [[0, 0, ['{सीख:} सच्चे मन से किया', 'छोटा सा कर्म भी,']], [0, 0, ['कभी {व्यर्थ नहीं} जाता।']]] },
  { d: 3.5, end: true, outro: 'ऐसी और अनसुनी कथाओं के लिए, फॉलो करें कथा संस्कार।', draw(t, lt) {
      sky(t, 'night'); halo(360, 520, 120, t);
      c.save(); c.globalAlpha = ease(lt / 0.5); c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = `700 42px ${FONT}`; c.fillStyle = '#fff'; c.fillText('ऐसी और अनसुनी कथाओं के लिए', 360, 820);
      c.font = `700 58px ${FONT}`; c.fillStyle = '#f7b742'; c.fillText('Follow करें ♥', 360, 895);
      c.font = `700 26px ${FONT}`; c.fillStyle = '#ddd'; c.fillText(HANDLE.toUpperCase(), 360, 965); c.restore();
    }, subs: [] },
];
function lightning(x1, y1, x2, y2, k, seed = 1) { if (k <= 0) return; const r = rng(seed + Math.floor(k * 6));
  c.save(); c.globalAlpha = Math.min(1, k); glow(x2, y2, 140, 'rgba(180,220,255,0.6)');
  c.strokeStyle = '#e8f4ff'; c.lineWidth = 6; c.shadowColor = '#8fd1ff'; c.shadowBlur = 20; c.beginPath(); c.moveTo(x1, y1);
  for (let i = 1; i < 8; i++) { const tt = i / 8; c.lineTo(lerp(x1, x2, tt) + (r() - 0.5) * 40, lerp(y1, y2, tt) + (r() - 0.5) * 40); }
  c.lineTo(x2, y2); c.stroke(); c.restore(); }
let _t = 0;
for (const sc of S) { sc.a = _t; sc.b = _t + sc.d; _t = sc.b; const n = sc.subs.length, slot = (sc.d - 0.4) / Math.max(n, 1);
  sc.subs.forEach((sb, i) => { sb[0] = 0.3 + i * slot; sb[1] = 0.3 + (i + 1) * slot - 0.1; }); }
window.SCENES = S; window.DURATION = _t;

window.COVER = { kicker: 'शिव पुराण की अनसुनी कथा', lines: ['चोर कैसे बना', '{धन का देवता}?'], bg: [0, 5],
  draw() { sky(3, 'golden'); halo(360, 760, 100, 3, '#ffd27a', 1.1); coinRain(3, 0.8, 22); ground(1120, '#4a2e10', '#1a1006');
    treasure(590, 1200, 1); sack(150, 1200, 1);
    figure({ ...KUBER, x: 380, y: 1200, s: 1.3, armFront: -1.2, aura: 0.6 }); } };

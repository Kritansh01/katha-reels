// Story: Rishi Mandavya curses Yama (Mahabharata, Adi Parva 107-108)
THEMES.yama = ['#14030a', '#3a0a12', '#5c1a12'];
THEMES.royal = ['#140c26', '#30204a', '#4a2a48'];
THEMES.forest = ['#0a1420', '#16303c', '#22424a'];
const MANDAVYA = { skin: '#d9a77a', robe: '#e07b2a', robe2: '#e8a020', hair: 'topknot', beard: true };
const BAL_MANDAVYA = { skin: '#e0b08a', robe: '#e07b2a', robe2: '#e8a020', hair: 'topknot' };
const THIEF = { skin: '#a8724a', robe: '#2b2b33', robe2: '#44444f' };
const SOLDIER = { skin: '#c98a5a', robe: '#8a2a2a', robe2: '#b08a3a', item: 'spear' };
const KING = { skin: '#e0b080', robe: '#6a2a8a', robe2: '#e0b040', crown: true };
const YAMA = { skin: '#3d5a7a', robe: '#8a1f1f', robe2: '#c08a2a', crown: true, item: 'gada' };
const VIDURA = { skin: '#d9a77a', robe: '#f4f1e0', robe2: '#d8d2c0', hair: 'topknot', beard: true };
const ARMS_UP = { armFront: -3.0, armBack: -3.05 };
const NAMASTE = { armFront: -0.85, armBack: -0.75 };

function hut(x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s);
  rr(-80, -110, 160, 110, 6, '#7a5230'); rr(-24, -70, 48, 70, 20, '#2a180c');
  c.fillStyle = '#c9a24a'; c.beginPath(); c.moveTo(-110, -100); c.lineTo(0, -190); c.lineTo(110, -100); c.fill();
  c.strokeStyle = 'rgba(120,80,30,0.6)'; c.lineWidth = 3; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * 25, -175 + Math.abs(i) * 22); c.lineTo(i * 34, -102); c.stroke(); }
  c.restore(); }
function sack(x, y, s = 1, coins = 0) { c.save(); c.translate(x, y); c.scale(s, s);
  ell(0, -24, 30, 26, '#8a6a3a'); rr(-10, -56, 20, 12, 4, '#6a4a22'); ell(0, -62, 14, 7, '#8a6a3a');
  for (let i = 0; i < coins; i++) ell(-30 + i * 11, -2 - (i % 2) * 6, 7, 4, GOLD);
  c.restore(); }
function pole(x, topY) { rr(x - 7, topY, 14, 1100 - topY, 4, '#6a4424'); ell(x, 1100, 26, 7, 'rgba(0,0,0,0.35)'); }
function buffalo(x, y, s = 1, f = 1) { c.save(); c.translate(x, y); c.scale(s * f, s);
  for (const lx of [-50, -25, 25, 50]) rr(lx - 7, -40, 14, 42, 5, '#1d1d24');
  ell(0, -62, 82, 40, '#26262e'); ell(78, -78, 30, 26, '#2c2c35');
  c.strokeStyle = '#d8cfb8'; c.lineWidth = 9; c.lineCap = 'round';
  c.beginPath(); c.moveTo(70, -98); c.quadraticCurveTo(40, -130, 58, -150); c.stroke();
  c.beginPath(); c.moveTo(90, -98); c.quadraticCurveTo(120, -130, 102, -150); c.stroke(); c.lineCap = 'butt';
  ell(88, -82, 4, 4, '#e03030'); ell(96, -66, 9, 6, '#3a3a44');
  c.restore(); }
function lightning(x1, y1, x2, y2, k, seed = 1) { if (k <= 0) return; const r = rng(seed + Math.floor(k * 6));
  c.save(); c.globalAlpha = Math.min(1, k); glow(x2, y2, 140, 'rgba(255,240,170,0.6)');
  c.strokeStyle = '#fff6c0'; c.lineWidth = 6; c.shadowColor = '#ffd84a'; c.shadowBlur = 20; c.beginPath(); c.moveTo(x1, y1);
  for (let i = 1; i < 8; i++) { const t = i / 8; c.lineTo(lerp(x1, x2, t) + (r() - 0.5) * 50, lerp(y1, y2, t) + (r() - 0.5) * 20); }
  c.lineTo(x2, y2); c.stroke(); c.restore(); }
function pillars(col = '#3a1c14') { for (const x of [40, 680]) { rr(x - 22, 520, 44, 600, 6, col); rr(x - 32, 510, 64, 22, 4, GOLD2); rr(x - 32, 1080, 64, 22, 4, GOLD2); } }
function yamalok(t) { sky(t, 'yama'); halo(360, 470, 95, t, '#ff7a4a', 0.9); pillars('#2a0c0c');
  ground(1000, '#2a0c0c', '#0c0304'); for (let i = 0; i < 9; i++) { const x = i * 90 + 20, fl = 0.7 + 0.3 * Math.sin(t * 8 + i * 2); glow(x, 1010, 70 * fl, 'rgba(255,90,40,0.45)'); } }
function forest(t) { sky(t, 'forest'); halo(560, 430, 80, t, '#ffd27a', 0.9); hills(960, '#152a30', 120, 0, 5); ground(1000, '#1a2a22', '#0a120e'); tree(70, 1010, 1.2); tree(660, 1010, 1); }
function palace(t, throne = true) { sky(t, 'royal'); halo(360, 470, 90, t, '#ffd27a', 0.8); pillars('#3a2448'); ground(1000, '#2a1c30', '#0e0a12');
  if (throne) { rr(260, 880, 200, 160, 14, '#6a2a2a'); rr(240, 860, 240, 30, 10, GOLD2); } }
function insect(x, y, t) { c.save(); c.translate(x, y); c.strokeStyle = '#2a4a3a'; c.lineWidth = 4; c.beginPath(); c.moveTo(-18, 0); c.lineTo(18, 0); c.stroke();
  const w = Math.sin(t * 30) * 0.3; for (const [dx, sy] of [[-4, -1], [4, -1], [-4, 1], [4, 1]]) ell(dx, sy * 10, 14, 5, 'rgba(180,230,255,0.7)', sy * (0.6 + w)); c.restore(); }
function bigText(txt, sub, k) { c.save(); c.globalAlpha = ease(k); c.textAlign = 'center'; c.textBaseline = 'middle';
  glow(360, 560, 220, 'rgba(255,200,90,0.45)'); c.font = `700 170px ${FONT}`; c.lineWidth = 14; c.strokeStyle = 'rgba(20,8,4,0.85)';
  c.strokeText(txt, 360, 560); c.fillStyle = '#f7b742'; c.fillText(txt, 360, 560);
  c.font = `700 44px ${FONT}`; c.fillStyle = '#fff'; c.fillText(sub, 360, 680); c.restore(); }

const S = [
  { d: 6.5, draw(t, lt) { // hook: the curse
      yamalok(t); buffalo(650, 1085, 0.9, -1);
      const hit = ease((lt - 2.2) / 0.4);
      c.save(); c.translate(470, 1100); c.rotate(0.12 * hit); c.translate(-470, -1100);
      figure({ ...YAMA, x: 470, y: 1100, s: 1.15, facing: -1, armFront: -0.25, armBack: lerp(0.1, -1.2, hit) }); c.restore();
      figure({ ...MANDAVYA, x: 170, y: 1100, s: 1.05, armFront: lerp(-0.3, -1.6, ease((lt - 1.2) / 0.5)), aura: 0.25 });
      lightning(230, 870, 450, 900, lt > 2 ? 1 - (lt - 2) / 2.5 : 0, 3);
    }, subs: [[0, 0, ['मृत्यु के देवता {यमराज} को', 'एक ऋषि ने {श्राप} दे दिया...']], [0, 0, ['और यमराज को धरती पर', '{इंसान बनकर} जन्म लेना पड़ा।'], null, 0.6]] },
  { d: 7, draw(t, lt) { // Mandavya meditating
      forest(t); hut(560, 1010, 1);
      figure({ ...MANDAVYA, x: 300, y: 1090, s: 1.15, seated: true, ...ARMS_UP, aura: 0.3 + 0.1 * Math.sin(lt * 2) });
    }, subs: [[0, 0, ['ये कथा है {ऋषि माण्डव्य} की।']], [0, 0, ['वे आश्रम के बाहर', '{मौन व्रत} में तपस्या कर रहे थे।']]] },
  { d: 6, draw(t, lt) { // thieves hide the loot
      forest(t); hut(560, 1010, 1);
      figure({ ...MANDAVYA, x: 220, y: 1090, s: 1, seated: true, ...ARMS_UP, aura: 0.25 });
      const k = clamp(lt / 3.2);
      for (const [i, dx] of [[0, 0], [1, 110]]) { const x = lerp(820 + dx, 470 + dx * 0.6, ease(k)), dropped = k > 0.95 && i === 0;
        figure({ ...THIEF, x, y: 1100 + i * 10, s: 0.95, facing: -1, walk: k < 1 ? lt * 14 : null, armFront: -0.6 });
        if (!dropped) sack(x - 40, 1000 + i * 10, 0.8); }
      if (k > 0.95) sack(600, 1100, 0.9, 3);
    }, subs: [[0, 0, ['तभी कुछ {चोर}', 'सैनिकों से भागते हुए आए,']], [0, 0, ['और चोरी का {धन}', 'उनके आश्रम में छिपा दिया।']]] },
  { d: 6, draw(t, lt) { // soldiers ask, the sage stays silent
      forest(t); hut(600, 1010, 0.9); sack(640, 1100, 0.8, 3);
      figure({ ...MANDAVYA, x: 200, y: 1090, s: 1.05, seated: true, ...ARMS_UP, aura: 0.25 });
      const k = ease(lt / 1.5);
      figure({ ...SOLDIER, x: lerp(760, 470, k), y: 1110, s: 1.05, facing: -1, walk: k < 1 ? lt * 12 : null, armFront: lt > 1.6 ? -1.5 : undefined });
      figure({ ...SOLDIER, x: lerp(860, 580, k), y: 1120, s: 1, facing: -1, walk: k < 1 ? lt * 12 + 1 : null });
    }, subs: [[0, 0, ['सैनिकों ने पूछा,', '"चोर किधर गए?"']], [0, 0, ['पर ऋषि {मौन} रहे।'], null, 0.5]] },
  { d: 5, draw(t, lt) { // loot found
      forest(t); hut(600, 1010, 0.9);
      figure({ ...MANDAVYA, x: 200, y: 1090, s: 1.05, seated: true, ...ARMS_UP, aura: 0.2 });
      const up = ease(lt / 0.8);
      figure({ ...SOLDIER, x: 520, y: 1110, s: 1.05, facing: -1, armFront: -2.4 * up, item: null }); sack(520, 880 - up * 40, 0.9, 4);
      figure({ ...SOLDIER, x: 380, y: 1120, s: 1, facing: -1, armFront: -1.6 * ease((lt - 1) / 0.5) });
    }, subs: [[0, 0, ['आश्रम में धन मिला, तो सैनिकों ने', 'ऋषि को भी {चोर} समझ लिया।']]] },
  { d: 4.5, draw(t, lt) { // the king's sentence
      palace(t);
      figure({ ...KING, x: 360, y: 1040, s: 1.15, seated: true, armFront: -1.5 * ease((lt - 0.8) / 0.4), aura: 0.15 });
      figure({ ...SOLDIER, x: 130, y: 1120, s: 1 }); figure({ ...SOLDIER, x: 590, y: 1120, s: 1, facing: -1 });
      if (lt > 1.4) { const fl = clamp(1 - (lt - 1.4) / 0.6); c.fillStyle = `rgba(200,20,20,${0.35 * fl})`; c.fillRect(0, 0, W, H + 400); }
    }, subs: [[0, 0, ['राजा ने सज़ा दी:', '{सूली।}'], 'राजा ने सज़ा दी... सूली।', 0.6]] },
  { d: 6, draw(t, lt) { // alive on the stake
      sky(t, 'night'); halo(360, 470, 110, t, '#ffd27a', 1.1); hills(980, '#141a30', 110, 0, 2); ground(1000, '#151a2a', '#07090f');
      glow(360, 640, 260, 'rgba(255,200,110,0.4)', 0.8 + 0.2 * Math.sin(lt * 2)); pole(360, 700);
      figure({ ...MANDAVYA, x: 360, y: 700, s: 0.95, seated: true, ...NAMASTE, aura: 0.45 });
    }, subs: [[0, 0, ['पर ऋषि सूली पर भी {जीवित} रहे,', 'और तप करते रहे।']]] },
  { d: 5.5, draw(t, lt) { // king begs forgiveness
      sky(t, 'night'); halo(360, 470, 110, t, '#ffd27a', 1.1); hills(980, '#141a30', 110, 0, 2); ground(1000, '#151a2a', '#07090f');
      glow(300, 640, 220, 'rgba(255,200,110,0.35)'); pole(300, 700);
      figure({ ...MANDAVYA, x: 300, y: 700, s: 0.9, seated: true, ...NAMASTE, aura: 0.4 });
      const k = ease(lt / 1.6);
      c.save(); c.translate(540, 1110); c.rotate(-0.18 * k); c.translate(-540, -1110);
      figure({ ...KING, x: 540, y: 1110, s: 1.05, seated: true, facing: -1, ...NAMASTE }); c.restore();
    }, subs: [[0, 0, ['राजा को सच पता चला, तो उसने', 'पैरों में गिरकर {क्षमा} माँगी।']]] },
  { d: 6, draw(t, lt) { // to Yamalok
      yamalok(t);
      const k = ease(lt / 4);
      figure({ ...MANDAVYA, x: lerp(-60, 300, k), y: 1100, s: 1.05, walk: k < 1 ? lt * 8 : null, aura: 0.2 });
      buffalo(660, 1080, 0.85, -1); figure({ ...YAMA, x: 530, y: 1100, s: 1.15, facing: -1, armFront: -0.25, aura: 0.15 });
    }, subs: [[0, 0, ['पर ऋषि के मन में', 'एक {प्रश्न} था।']], [0, 0, ['वे सीधे {यमलोक} पहुँचे।']]] },
  { d: 8, draw(t, lt) { // the question and Yama's answer (flashback)
      yamalok(t); buffalo(660, 1080, 0.85, -1);
      figure({ ...YAMA, x: 520, y: 1100, s: 1.15, facing: -1, armFront: -0.25, armBack: lt > 3.6 ? -1.3 : 0.1 });
      figure({ ...MANDAVYA, x: 230, y: 1100, s: 1.05, armFront: lt < 3.6 ? -1.3 : -0.3 });
      const fb = ease((lt - 3.8) / 0.5);
      if (fb > 0) { c.save(); c.globalAlpha = fb; c.beginPath(); c.arc(360, 560, 175, 0, 7); c.fillStyle = '#e8d6a8'; c.fill(); c.lineWidth = 8; c.strokeStyle = GOLD; c.stroke();
        c.clip(); ell(360, 690, 220, 60, '#9ab070'); figure({ ...BAL_MANDAVYA, x: 320, y: 690, s: 0.75, seated: true, armFront: -1.4 + Math.sin(lt * 5) * 0.15 });
        c.strokeStyle = '#6a8a3a'; c.lineWidth = 3; c.beginPath(); c.moveTo(358, 600); c.lineTo(410, 585); c.stroke(); insect(420, 580 + Math.sin(lt * 3) * 4, t); c.restore(); }
    }, subs: [[0, 0, ['"मुझे ये दंड', '{किस पाप} का मिला?"']], [0, 0, ['यमराज बोले, "बचपन में तुमने', 'एक {कीड़े को तिनके से} चुभोया था।"'], null, 0.6]] },
  { d: 8, draw(t, lt) { // the curse
      yamalok(t); buffalo(670, 1080, 0.85, -1);
      const hit = ease((lt - 3.2) / 0.3);
      c.save(); c.translate(540, 1100); c.rotate(0.12 * hit); c.translate(-540, -1100);
      figure({ ...YAMA, x: 530, y: 1100, s: 1.15, facing: -1, armFront: -0.25, armBack: lerp(0.1, -1.4, hit) }); c.restore();
      figure({ ...MANDAVYA, x: 220, y: 1100, s: 1.1, armFront: lt > 2.8 ? -1.7 : -0.9, aura: 0.3 + 0.3 * hit });
      lightning(290, 870, 520, 880, lt > 3 ? 1 - (lt - 3) / 3 : 0, 7);
      if (lt > 3 && lt < 3.4) { c.fillStyle = 'rgba(255,250,220,0.5)'; c.fillRect(0, 0, W, H + 400); }
    }, subs: [[0, 0, ['ऋषि क्रोधित हुए: "बचपन की नासमझी का', '{इतना बड़ा दंड?}"']], [0, 0, ['"जाओ, तुम्हें धरती पर', '{मनुष्य बनकर} जन्म लेना होगा।"']]] },
  { d: 5, draw(t, lt) { // Vidura
      palace(t, false);
      glow(360, 900, 300, 'rgba(255,210,140,0.35)', ease(lt / 1.2));
      figure({ ...VIDURA, x: 360, y: 1110, s: 1.25, ...NAMASTE, aura: 0.3 * ease(lt / 1.2) });
    }, subs: [[0, 0, ['यही यमराज, महाभारत में बने...', '{महात्मा विदुर।}'], null, 0.6]] },
  { d: 6.5, draw(t, lt) { // the rule
      forest(t);
      bigText('14', 'वर्ष', Math.min(1, (lt - 1.2) / 0.5));
      figure({ ...MANDAVYA, x: 360, y: 1110, s: 1.1, armFront: -2.3, aura: 0.35 });
      figure({ ...BAL_MANDAVYA, x: 170, y: 1110, s: 0.7 }); figure({ ...BAL_MANDAVYA, x: 560, y: 1110, s: 0.7, facing: -1, robe: '#2e7d4f' });
    }, subs: [[0, 0, ['और ऋषि ने {नियम} बनाया:']], [0, 0, ['{चौदह वर्ष} से छोटे बच्चे के कर्म को', 'पाप नहीं गिना जाएगा।']]] },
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

window.COVER = { kicker: 'महाभारत की अनसुनी कथा', lines: ['{यमराज} को भी', 'मिला था श्राप!'], bg: [0, 3],
  draw() { yamalok(3); buffalo(640, 1180, 1.1, -1);
    c.save(); c.translate(460, 1190); c.scale(1.4, 1.4); c.translate(-460, -1190); figure({ ...YAMA, x: 460, y: 1190, s: 1, facing: -1, armFront: -0.25, armBack: -1.3 }); c.restore();
    figure({ ...MANDAVYA, x: 140, y: 1190, s: 1.1, armFront: -1.6, aura: 0.4 });
    lightning(200, 950, 400, 980, 1, 3); } };

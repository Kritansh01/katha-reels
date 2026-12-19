// Story: Narada asks Vishnu what Maya is, bathes in a lake and becomes a woman (Devi Bhagavata Purana, Skandha 6, ch. 28-30)
THEMES.vaikunth = ['#0c1030', '#1e2a66', '#4a5aa8'];
THEMES.lake = ['#0a1626', '#183450', '#2a5068'];
THEMES.royal = ['#140c26', '#30204a', '#4a2a48'];
THEMES.battle = ['#1a0808', '#3a1010', '#6a2a1a'];
THEMES.wed = ['#1a0c1e', '#3a1a36', '#6a2a3a'];
const VISHNU = { skin: '#4a7ac8', robe: '#f2b53a', robe2: '#f4d060', crown: true };
const OLD_BRAHMIN = { skin: '#e8c8a8', robe: '#f4f1e0', robe2: '#c0a070', hair: 'bun', beard: true };
const SAUBHAGYA = { skin: '#f6d0aa', robe: '#d04a7a', robe2: '#f07aa0', hair: 'long' };
const KING = { skin: '#f0c08e', robe: '#6a2a7a', robe2: '#e0b040', crown: true };
const SON = { skin: '#f0c08e', robe: '#2e7d4f', robe2: '#e0a030', hair: 'topknot' };
const NAMASTE = { armFront: -0.85, armBack: -0.75 };
const ARMS_UP = { armFront: -3.0, armBack: -3.05 };

function lakeBg(t, sun = true) { sky(t, 'lake'); if (sun) halo(540, 420, 80, t, '#ffd27a', 0.9); hills(880, '#132838', 90, 0, 3); water(900, t); ground(1060, '#2a3a24', '#0c140c');
  for (const x of [60, 680]) tree(x, 1070, 1.1); }
function lotus(x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); for (const a of [-0.9, -0.45, 0, 0.45, 0.9]) { c.save(); c.rotate(a); ell(0, -16, 8, 18, '#f07aa0'); c.restore(); } ell(0, 0, 22, 6, '#2a8a4a'); c.restore(); }
function ripple(x, y, t, k) { if (k <= 0) return; c.save(); c.globalAlpha = k; c.strokeStyle = 'rgba(220,240,255,0.7)'; c.lineWidth = 3; for (let i = 0; i < 3; i++) { const r = ((t * 60 + i * 30) % 90) + 10; c.beginPath(); c.ellipse(x, y, r, r * 0.3, 0, 0, 7); c.stroke(); } c.restore(); }
function sparkle(x, y, t, k) { if (k <= 0) return; c.save(); c.globalAlpha = k; for (let i = 0; i < 16; i++) { const a = i / 16 * 6.28 + t * 2, r = 60 + 40 * Math.sin(t * 4 + i); ell(x + Math.cos(a) * r, y + Math.sin(a) * r * 1.6, 4, 4, '#fff4c8'); } glow(x, y, 160, 'rgba(255,230,170,0.5)'); c.restore(); }
function veena(x, y, s = 1) { c.save(); c.translate(x, y); c.rotate(-0.4); c.scale(s, s); rr(-4, -100, 8, 185, 3, '#8a5a2a'); ell(0, -104, 17, 17, '#c98a3a'); ell(0, 86, 24, 24, '#c98a3a'); c.restore(); }
function palace(t) { sky(t, 'royal'); halo(360, 440, 80, t, '#ffd27a', 0.8); for (const x of [40, 680]) { rr(x - 22, 520, 44, 600, 6, '#3a2448'); rr(x - 32, 510, 64, 22, 4, GOLD2); } ground(1000, '#2a1c30', '#0e0a12'); }
function petals(t, n = 14, seed = 4) { const r = rng(seed); for (let i = 0; i < n; i++) { const x0 = r() * 720, sp = 40 + r() * 50, ph = r() * 30;
  const y = ((t * sp + ph * 40) % 900) + 300, x = x0 + Math.sin(t * 1.5 + i) * 30; ell(x, y, 7, 4, i % 3 ? '#f48a3a' : '#ffd24a', t + i); } }
function tears(x, y, t) { for (let i = 0; i < 2; i++) { const p = (t * 1.2 + i * 0.5) % 1; ell(x + i * 4, y + p * 40, 3, 5, `rgba(170,210,255,${1 - p})`); } }
function lying(o, k) { c.save(); c.translate(o.x, o.y); c.rotate(-1.5 * k); c.translate(-o.x, -o.y); figure(o); c.restore(); }
function smoke(t) { const r = rng(6); c.save(); for (let i = 0; i < 10; i++) { const p = (t * 0.2 + r()) % 1; glow(r() * 720, 1000 - p * 600, 80, `rgba(60,40,40,${0.5 * (1 - p)})`); } c.restore(); }
function bigText(txt, k, y = 520, size = 100) { if (k <= 0) return; c.save(); c.globalAlpha = ease(Math.min(1, k)); c.textAlign = 'center'; c.textBaseline = 'middle';
  glow(360, y, 240, 'rgba(255,200,90,0.4)'); c.font = `700 ${size}px ${FONT}`; c.lineWidth = 14; c.strokeStyle = 'rgba(20,8,4,0.9)'; c.strokeText(txt, 360, y); c.fillStyle = '#f7b742'; c.fillText(txt, 360, y); c.restore(); }
function flash(lt, at, col = 'rgba(255,250,230,0.6)') { if (lt > at && lt < at + 0.3) { c.fillStyle = col; c.fillRect(0, 0, W, H + 400); } }

const S = [
  { d: 7, draw(t, lt) { // hook
      lakeBg(t); const tr = clamp((lt - 2.6) / 0.5); lotus(150, 980, 1); lotus(590, 1000, 0.8);
      if (tr < 1) { c.save(); c.globalAlpha = 1 - tr; figure({ ...NARADA, x: 360, y: 1060 + 40 * clamp(lt / 2.4), s: 1.1, ...NAMASTE }); c.restore(); }
      if (tr > 0) { c.save(); c.globalAlpha = tr; figure({ ...SAUBHAGYA, x: 360, y: 1080, s: 1.1, armFront: -0.6 }); c.restore(); }
      ripple(360, 1060, t, 1); sparkle(360, 900, t, tr * (1 - clamp((lt - 4.5) / 1))); flash(lt, 2.6);
    }, subs: [[0, 0, ['नारद मुनि एक सरोवर में', 'डुबकी लगाने उतरे...']], [0, 0, ['और बाहर निकले,', 'एक {सुंदर स्त्री} बनकर!'], null, 0.6]] },
  { d: 6.5, draw(t, lt) { // asking about Maya
      sky(t, 'vaikunth'); halo(470, 560, 90, t, '#ffe08a', 1); for (const [x, y, s] of [[-40, 1060, 2.2], [460, 1080, 2.4]]) cloud(x, y, s, '#d8d0f0');
      figure({ ...VISHNU, x: 480, y: 1110, s: 1.2, facing: -1, armFront: -1.0, aura: 0.5 }); figure({ ...NARADA, x: 210, y: 1110, s: 1.05, armFront: -1.4 });
    }, subs: [[0, 0, ['एक बार नारद जी ने', 'भगवान विष्णु से पूछा,']], [0, 0, ['"प्रभु, ये {माया} क्या है?', 'मुझे भी दिखाइए।"']]] },
  { d: 5.5, draw(t, lt) { // walk to the lake
      lakeBg(t); const k = clamp(lt / 4); lotus(150, 980, 1);
      figure({ ...VISHNU, x: lerp(-40, 520, k), y: 1110, s: 1.05, walk: k < 1 ? lt * 7 : null, aura: 0.3 });
      figure({ ...NARADA, x: lerp(-160, 380, k), y: 1110, s: 1.0, walk: k < 1 ? lt * 7 : null, item: null }); if (k < 1) veena(lerp(-140, 400, k), 1000, 0.6);
    }, subs: [[0, 0, ['विष्णु जी मुस्कुराए, और उन्हें', 'एक {सरोवर} के पास ले गए।']]] },
  { d: 5.5, draw(t, lt) { // bathe
      lakeBg(t); lotus(150, 980, 1); figure({ ...VISHNU, x: 600, y: 1110, s: 1.05, facing: -1, armFront: -0.6, aura: 0.3 }); veena(560, 1020, 0.7);
      figure({ ...NARADA, x: 330, y: 1060 + 30 * clamp((lt - 2) / 2), s: 1.0, ...NAMASTE, item: null }); ripple(330, 1060, t, clamp((lt - 2) / 0.5));
    }, subs: [[0, 0, ['"पहले स्नान कर आओ, नारद।"', 'नारद ने {वीणा} रखी और डुबकी लगाई।']]] },
  { d: 7, draw(t, lt) { // came out a woman, forgot everything
      lakeBg(t); lotus(150, 980, 1); const tr = ease(lt / 0.8);
      figure({ ...SAUBHAGYA, x: 330, y: 1080, s: 1.05, armFront: -0.5 + 0.2 * Math.sin(lt * 2) }); sparkle(330, 900, t, 1 - tr);
      c.save(); c.globalAlpha = 0.2; figure({ ...VISHNU, x: 600, y: 1110, s: 1.05, facing: -1 }); c.restore();
    }, subs: [[0, 0, ['पर पानी से निकली', 'एक {स्त्री}...']], [0, 0, ['जिसे याद ही नहीं था,', 'कि वो कभी {नारद} थे!'], null, 0.5]] },
  { d: 6.5, draw(t, lt) { // marriage to a king
      sky(t, 'wed'); halo(360, 450, 80, t, '#ffb06a', 0.8); petals(t); ground(1010, '#3a1a24', '#100608');
      figure({ ...KING, x: 230, y: 1110, s: 1.1, ...NAMASTE }); figure({ ...SAUBHAGYA, x: 490, y: 1110, s: 1.0, facing: -1, ...NAMASTE });
    }, subs: [[0, 0, ['वहाँ से गुज़रते एक {राजा} ने', 'उससे विवाह कर लिया।']]] },
  { d: 6, draw(t, lt) { // family
      palace(t); figure({ ...KING, x: 150, y: 1110, s: 1.05, armFront: -0.4 }); figure({ ...SAUBHAGYA, x: 300, y: 1110, s: 1.0, armFront: -0.9, aura: 0.2 });
      const n = Math.min(4, 1 + Math.floor(lt / 1.2)); for (let i = 0; i < n; i++) figure({ ...SON, x: 420 + i * 80, y: 1110, s: 0.6 + (n - i) * 0.08, facing: -1 });
    }, subs: [[0, 0, ['बरसों बीत गए। उसके', '{पुत्र और पौत्र} हुए,']], [0, 0, ['और वो पूरी तरह', '{मोह} में डूब गई।']]] },
  { d: 7, draw(t, lt) { // war, all sons die
      sky(t, 'battle'); halo(360, 420, 80, t, '#ff7a4a', 0.6); ground(1000, '#3a1010', '#100404'); smoke(t);
      for (let i = 0; i < 3; i++) lying({ ...SON, x: 400 + i * 135, y: 1100 - i * 14, s: 0.7, eyes: 'closed', armFront: 0.2 }, 1);
      figure({ ...SAUBHAGYA, x: 200, y: 1110, s: 1.05, ...ARMS_UP }); tears(212, 870, t);
    }, subs: [[0, 0, ['फिर एक {युद्ध} में', 'उसके सारे पुत्र मारे गए।']], [0, 0, ['वो {फूट-फूटकर} रोने लगी।'], null, 0.4]] },
  { d: 6.5, draw(t, lt) { // old brahmin
      lakeBg(t, false); lotus(150, 980, 1);
      figure({ ...OLD_BRAHMIN, x: 500, y: 1110, s: 1.05, facing: -1, armFront: -1.3, aura: 0.2 }); figure({ ...SAUBHAGYA, x: 250, y: 1100, s: 1.0, seated: true, armFront: -0.6, eyes: 'down' }); tears(262, 880, t);
    }, subs: [[0, 0, ['तभी एक {बूढ़े ब्राह्मण} आए,', 'और बोले,']], [0, 0, ['"दुखी मत हो, जाकर', 'इस सरोवर में {स्नान} कर लो।"']]] },
  { d: 7.5, draw(t, lt) { // back as Narada, no time passed
      lakeBg(t); lotus(150, 980, 1); const tr = clamp((lt - 1.2) / 0.5);
      if (tr < 1) { c.save(); c.globalAlpha = 1 - tr; figure({ ...SAUBHAGYA, x: 330, y: 1090, s: 1.0, ...NAMASTE }); c.restore(); }
      if (tr > 0) { c.save(); c.globalAlpha = tr; figure({ ...NARADA, x: 330, y: 1080, s: 1.05, armFront: -2.2, armBack: -0.4, item: null }); c.restore(); }
      ripple(330, 1080, t, 1); flash(lt, 1.2);
      figure({ ...VISHNU, x: 580, y: 1110, s: 1.1, facing: -1, armFront: -1.2, aura: 0.5 }); veena(540, 1000, 0.7);
    }, subs: [[0, 0, ['डुबकी लगाते ही', 'वो फिर {नारद} बन गए!'], null, 0.4], [0, 0, ['और किनारे पर विष्णु जी', 'अब भी {वीणा} पकड़े खड़े थे।']]] },
  { d: 6, draw(t, lt) { // moral
      sky(t, 'vaikunth'); halo(360, 520, 100, t, '#ffe08a', 1);
      figure({ ...VISHNU, x: 470, y: 1110, s: 1.15, facing: -1, armFront: -1.0, aura: 0.5 }); figure({ ...NARADA, x: 230, y: 1110, s: 1.05, ...NAMASTE });
      bigText('यही है माया', clamp((lt - 2.6) / 0.5), 300, 84);
    }, subs: [[0, 0, ['बरसों का वो जीवन,', 'बस {कुछ पलों} का था।']], [0, 0, ['विष्णु जी बोले,', '"नारद, {यही है माया!}"']]] },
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

window.COVER = { kicker: 'देवी भागवत पुराण की कथा', lines: ['जब नारद मुनि', 'बन गए {स्त्री!}'], bg: [0, 2],
  draw() { lakeBg(3); lotus(150, 980, 1); c.save(); c.globalAlpha = 0.55; figure({ ...NARADA, x: 230, y: 1080, s: 1.05, ...NAMASTE }); c.restore();
    figure({ ...SAUBHAGYA, x: 470, y: 1080, s: 1.1, facing: -1, armFront: -0.6 }); sparkle(350, 900, 3, 0.8); ripple(350, 1070, 3, 1); } };

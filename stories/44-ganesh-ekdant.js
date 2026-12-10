// Story: how Ganesha became Ekadanta, Parashurama's axe (Brahmanda Purana, Upasamhara Pada 41-42)
THEMES.kailash = ['#0a1024', '#1a2a4a', '#3a4a6a'];
THEMES.battle = ['#1a0808', '#3a1010', '#6a2a1a'];
const PARASHURAM = { skin: '#c98a5a', robe: '#a0461e', robe2: '#e07b2a', hair: 'topknot', beard: true };
const GANESHA2 = { ...GANESH, tusks: 2 };
const NAMASTE = { armFront: -0.85, armBack: -0.75 };

function axe(x, y, s = 1, rot = 0, glowK = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  if (glowK) glow(0, -100, 140, `rgba(255,220,140,${0.6 * glowK})`);
  rr(-5, -150, 10, 170, 4, '#7a4a22');
  c.fillStyle = '#d9dde8'; c.beginPath(); c.moveTo(4, -150); c.quadraticCurveTo(70, -150, 74, -110); c.quadraticCurveTo(70, -76, 4, -84); c.closePath(); c.fill();
  c.strokeStyle = '#9aa0b4'; c.lineWidth = 3; c.beginPath(); c.moveTo(70, -146); c.quadraticCurveTo(84, -114, 70, -80); c.stroke(); c.restore(); }
function parashuram(o) { figure({ ...PARASHURAM, ...o }); if (o.holdAxe !== false) axe(o.x + 46 * (o.facing || 1) * (o.s || 1), o.y - 20 * (o.s || 1), (o.s || 1) * 0.9, (o.facing || 1) < 0 ? -0.15 : 0.15); }
function kailashBg(t) { sky(t, 'kailash'); halo(360, 430, 80, t, '#ffe3a0', 0.8); kailash(360, 960, 420, 520); ground(1000, '#2a3450', '#0c1020'); }
function gate(x) { rr(x - 110, 560, 34, 450, 6, '#5a4a6a'); rr(x + 76, 560, 34, 450, 6, '#5a4a6a');
  c.strokeStyle = '#c98a1c'; c.lineWidth = 16; c.beginPath(); c.arc(x, 600, 110, Math.PI, 0); c.stroke(); ell(x, 488, 14, 14, GOLD); }
function flash(lt, at, col = 'rgba(255,250,220,0.5)') { if (lt > at && lt < at + 0.3) { c.fillStyle = col; c.fillRect(0, 0, W, H + 400); } }
function tuskPiece(x, y, rot) { c.save(); c.translate(x, y); c.rotate(rot); c.strokeStyle = '#fff8e8'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(16, 14); c.stroke(); c.restore(); }
function dust(t, k) { if (k <= 0) return; const r = rng(9); c.save(); c.globalAlpha = 0.5 * k; for (let i = 0; i < 14; i++) ell(200 + r() * 320, 1080 - r() * 80 - Math.sin(t * 3 + i) * 10, 30 + r() * 30, 14 + r() * 10, '#8a6a5a'); c.restore(); }
function bigText(txt, k, y = 520) { if (k <= 0) return; c.save(); c.globalAlpha = ease(Math.min(1, k)); c.textAlign = 'center'; c.textBaseline = 'middle';
  glow(360, y, 240, 'rgba(255,200,90,0.45)'); c.font = `700 130px ${FONT}`; c.lineWidth = 14; c.strokeStyle = 'rgba(20,8,4,0.85)'; c.strokeText(txt, 360, y); c.fillStyle = '#f7b742'; c.fillText(txt, 360, y); c.restore(); }
function scroll(x, y, k) { rr(x - 120, y - 70, 240, 120, 10, '#f0e2b8'); ell(x - 120, y - 10, 14, 64, '#c9a46a'); ell(x + 120, y - 10, 14, 64, '#c9a46a');
  c.strokeStyle = '#6a4a2a'; c.lineWidth = 3; for (let i = 0; i < 4; i++) { const w = 180 * clamp(k * 4 - i); if (w > 0) { c.beginPath(); c.moveTo(x - 95, y - 45 + i * 22); c.lineTo(x - 95 + w, y - 45 + i * 22); c.stroke(); } } }

const S = [
  { d: 6, draw(t, lt) { // hook: the axe flies, Ganesha does not stop it
      sky(t, 'battle'); glow(360, 820, 320, 'rgba(255,140,60,0.25)'); ground(1000, '#2a1410', '#0c0504');
      figure({ ...(lt < 3.2 ? GANESHA2 : GANESH), x: 470, y: 1100, s: 1.2, facing: -1, ...NAMASTE, aura: 0.35 });
      const k = clamp((lt - 1) / 2.2); if (k < 1) axe(lerp(-40, 430, ease(k)), lerp(760, 880, k), 1, t * 14, 0.6);
      flash(lt, 3.2); if (lt > 3.2) tuskPiece(lerp(400, 330, clamp((lt - 3.2) / 0.8)), lerp(880, 1090, ease(clamp((lt - 3.2) / 0.8))), lt * 6);
    }, subs: [[0, 0, ['परशुराम का {फरसा}', 'गणेश जी पर चला...'], null, 0.6], [0, 0, ['और उन्होंने', 'उसे {रोका नहीं।}']]] },
  { d: 4.5, draw(t, lt) { // Parashurama to Kailash
      kailashBg(t); const k = clamp(lt / 4.2);
      parashuram({ x: lerp(-60, 320, k), y: 1110, s: 1.05, walk: lt * 7, aura: 0.2 });
    }, subs: [[0, 0, ['एक बार परशुराम, महादेव से मिलने', '{कैलाश} पहुँचे।']]] },
  { d: 7, draw(t, lt) { // Ganesha at the door
      kailashBg(t); gate(470);
      c.save(); c.globalAlpha = 0.85; figure({ ...SHIVA, x: 470, y: 900, s: 0.6, seated: true, armFront: -3, armBack: -3.05, aura: 0.4, item: null }); c.restore();
      figure({ ...GANESHA2, x: 470, y: 1110, s: 1.1, facing: -1, armFront: lt > 1.4 ? -1.6 : -0.3, armBack: 0.2 });
      parashuram({ x: 170, y: 1110, s: 1.05, aura: 0.15 });
    }, subs: [[0, 0, ['पर द्वार पर खड़े थे {गणेश जी:}']], [0, 0, ['"पिताजी {ध्यान} में हैं,', 'अभी कोई नहीं जा सकता।"']]] },
  { d: 5.5, draw(t, lt) { // the fight
      sky(t, 'battle'); kailash(360, 980, 420, 480); ground(1000, '#2a1410', '#0c0504'); dust(t, clamp(lt / 1.5));
      const sh = Math.sin(t * 30) * 4;
      parashuram({ x: 220 + sh, y: 1110, s: 1.05, armFront: -1.8 + Math.sin(t * 9) * 0.4, armBack: -1.0, aura: 0.25 });
      figure({ ...GANESHA2, x: 500 - sh, y: 1110, s: 1.1, facing: -1, armFront: -1.6 + Math.sin(t * 9 + 1) * 0.4, armBack: -1.2, aura: 0.25 });
      flash(lt, 1.2, 'rgba(255,200,150,0.35)'); flash(lt, 3.0, 'rgba(255,200,150,0.35)');
    }, subs: [[0, 0, ['परशुराम {क्रोधित} हो गए,']], [0, 0, ['और दोनों में', '{युद्ध} छिड़ गया।']]] },
  { d: 4, draw(t, lt) { // the axe is thrown
      sky(t, 'battle'); ground(1000, '#2a1410', '#0c0504');
      const th = ease(lt / 0.6);
      parashuram({ x: 150, y: 1110, s: 1.05, armFront: lerp(-2.6, -1.0, th), holdAxe: false, aura: 0.3 });
      const k = clamp((lt - 0.5) / 3.4); axe(lerp(220, 460, k), lerp(860, 840, k) - Math.sin(k * Math.PI) * 80, 1.1, t * 12, 0.8);
    }, subs: [[0, 0, ['क्रोध में परशुराम ने', 'अपना {फरसा} चला दिया।']]] },
  { d: 8.5, draw(t, lt) { // recognition: the axe was Shiva's gift
      sky(t, 'night'); glow(360, 600, 360, 'rgba(120,160,255,0.25)');
      axe(330, 900, 1.6, Math.sin(t) * 0.08, 0.6 + 0.4 * Math.sin(lt * 3));
      const k = ease((lt - 3) / 0.8);
      if (k > 0) { c.save(); c.globalAlpha = k; c.beginPath(); c.arc(360, 400, 115, 0, 7); c.fillStyle = 'rgba(20,30,60,0.9)'; c.fill(); c.lineWidth = 6; c.strokeStyle = GOLD; c.stroke(); c.clip();
        figure({ ...SHIVA, x: 360, y: 510, s: 0.7, armFront: -1.4, aura: 0.5 }); c.restore(); }
      figure({ ...GANESHA2, x: 560, y: 1110, s: 1.05, facing: -1, ...NAMASTE, aura: 0.3 * k });
    }, subs: [[0, 0, ['गणेश जी उसे रोक सकते थे...']], [0, 0, ['पर उन्होंने पहचाना, ये फरसा तो', '{स्वयं महादेव} का दिया हुआ है।'], null, 0.6]] },
  { d: 7, draw(t, lt) { // accepts the blow
      sky(t, 'battle'); ground(1000, '#2a1410', '#0c0504'); const hit = 3.4;
      figure({ ...(lt < hit ? GANESHA2 : GANESH), x: 450, y: 1100, s: 1.2, facing: -1, ...NAMASTE, aura: 0.35 });
      const k = clamp(lt / hit); if (k < 1) axe(lerp(-40, 390, ease(k)), lerp(760, 880, k), 1, t * 12, 0.6);
      flash(lt, hit); if (lt > hit) tuskPiece(lerp(390, 300, clamp((lt - hit) / 0.9)), lerp(880, 1090, ease(clamp((lt - hit) / 0.9))), lt * 6);
    }, subs: [[0, 0, ['पिता के अस्त्र का', '{अपमान} न हो,']], [0, 0, ['इसलिए उन्होंने वार', '{अपने दाँत पर} सह लिया।']]] },
  { d: 6, draw(t, lt) { // Ekadanta
      sky(t, 'kailash'); ground(1000, '#2a3450', '#0c1020'); glow(360, 820, 320, 'rgba(255,200,110,0.35)');
      figure({ ...GANESH, x: 360, y: 1110, s: 1.35, armFront: -1.4, armBack: -0.4, aura: 0.5 });
      bigText('एकदंत', (lt - 2.6) / 0.5, 470);
    }, subs: [[0, 0, ['उनका एक दाँत', 'टूट गया...']], [0, 0, ['और गणेश जी कहलाए,', '{एकदंत।}'], null, 0.6]] },
  { d: 6.5, draw(t, lt) { // the tusk writes the Mahabharata
      sky(t, 'night'); glow(360, 700, 300, 'rgba(255,200,110,0.25)'); ground(1000, '#1a1d2e', '#07080f'); diya(110, 1040, t);
      figure({ ...GANESH, x: 260, y: 1100, s: 1.15, seated: true, armFront: -1.1 + Math.sin(t * 6) * 0.1, aura: 0.3 });
      scroll(500, 1000, lt / 6); tuskPiece(400 + Math.sin(t * 6) * 6, 930, 0.6);
      c.save(); c.globalAlpha = ease((lt - 2.6) / 0.5); c.textAlign = 'center'; c.font = `700 62px ${FONT}`; c.lineWidth = 10; c.strokeStyle = 'rgba(20,8,4,0.85)';
      c.strokeText('महाभारत', 360, 690); c.fillStyle = '#f7b742'; c.fillText('महाभारत', 360, 690); c.restore();
    }, subs: [[0, 0, ['और कहते हैं, इसी', '{टूटे दाँत} से']], [0, 0, ['उन्होंने लिखी थी,', '{महाभारत।}']]] },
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

window.COVER = { kicker: 'पुराणों की अनसुनी कथा', lines: ['गणेश जी {एकदंत}', 'कैसे बने?'], bg: [0, 2],
  draw() { sky(3, 'battle'); glow(400, 1000, 340, 'rgba(255,140,60,0.35)'); ground(1000, '#2a1410', '#0c0504');
    figure({ ...GANESH, x: 470, y: 1080, s: 1.3, facing: -1, ...NAMASTE, aura: 0.45 });
    axe(200, 900, 1.3, -0.7, 0.8); tuskPiece(320, 1050, 0.4); } };

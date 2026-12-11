// Story: why Shani's gaze is feared, his wife's curse (Brahma Vaivarta Purana, Ganapati Khanda)
THEMES.shani = ['#05060f', '#10142e', '#1e2448'];
THEMES.wed = ['#1a0c1e', '#3a1a36', '#6a2a3a'];
const SHANI = { skin: '#5a6aa8', robe: '#2a2a78', robe2: '#5050c0', crown: true };
const BAL_SHANI = { skin: '#5a6aa8', robe: '#2a2a78', robe2: '#5050c0' };
const WIFE = { skin: '#f2c9a0', robe: '#8a2a7a', robe2: '#c060b0', hair: 'long' };
const KRISHNA = { skin: '#4a7ac8', robe: '#f2b53a', robe2: '#f4d060', crown: true };
const NAMASTE = { armFront: -0.85, armBack: -0.75 };
const ARMS_UP = { armFront: -3.0, armBack: -3.05 };

function saturn(x, y, r, t) { glow(x, y, r * 3, 'rgba(120,130,220,0.3)'); c.save(); c.translate(x, y); c.rotate(-0.35);
  c.strokeStyle = 'rgba(200,190,150,0.8)'; c.lineWidth = r * 0.18; c.beginPath(); c.ellipse(0, 0, r * 1.9, r * 0.5, 0, Math.PI, 2 * Math.PI); c.stroke();
  const g = c.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r); g.addColorStop(0, '#d8c890'); g.addColorStop(1, '#6a5a3a'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
  c.beginPath(); c.ellipse(0, 0, r * 1.9, r * 0.5, 0, 0, Math.PI); c.stroke(); c.restore(); }
function vision(x, y, r, k, t, drawFn) { if (k <= 0) return; c.save(); c.globalAlpha = k; c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = 'rgba(20,30,70,0.9)'; c.fill(); c.lineWidth = 6; c.strokeStyle = GOLD; c.stroke(); c.clip(); drawFn(); c.restore(); }
function flute(x, y) { c.save(); c.translate(x, y); c.rotate(-0.3); rr(-50, -4, 100, 8, 4, '#c98a3a'); for (let i = 0; i < 4; i++) ell(-30 + i * 16, 0, 2, 2, '#5a3a1a'); c.restore(); }
function krishnaIn(x, y, s) { figure({ ...KRISHNA, x, y, s, armFront: -1.5, armBack: -1.3, aura: 0.4 }); flute(x + 20 * s, y - 128 * s); ell(x + 12 * s, y - 200 * s, 5 * s, 12 * s, '#2a8a5a'); }
function havan(x, y, t) { rr(x - 50, y - 30, 100, 30, 6, '#7a4a2a'); glow(x, y - 50, 90, 'rgba(255,150,50,0.6)');
  for (let i = 0; i < 3; i++) { const f = 1 + 0.2 * Math.sin(t * 13 + i * 2); c.fillStyle = i ? '#ffcf5a' : '#ff8a3a'; c.beginPath(); c.moveTo(x - 30 + i * 30, y - 30); c.quadraticCurveTo(x - 40 + i * 30, y - 60 * f, x - 30 + i * 30, y - 80 * f); c.quadraticCurveTo(x - 20 + i * 30, y - 60 * f, x - 30 + i * 30, y - 30); c.fill(); } }
function petals(t, n = 16, seed = 4) { const r = rng(seed); for (let i = 0; i < n; i++) { const x0 = r() * 720, sp = 40 + r() * 50, ph = r() * 30;
  const y = ((t * sp + ph * 40) % 900) + 300, x = x0 + Math.sin(t * 1.5 + i) * 30; ell(x, y, 7, 4, i % 3 ? '#f48a3a' : '#ffd24a', t + i); } }
function lightning(x1, y1, x2, y2, k, seed = 1) { if (k <= 0) return; const r = rng(seed + Math.floor(k * 6));
  c.save(); c.globalAlpha = Math.min(1, k); glow(x2, y2, 140, 'rgba(220,120,255,0.55)');
  c.strokeStyle = '#f4e0ff'; c.lineWidth = 6; c.shadowColor = '#c070ff'; c.shadowBlur = 20; c.beginPath(); c.moveTo(x1, y1);
  for (let i = 1; i < 8; i++) { const tt = i / 8; c.lineTo(lerp(x1, x2, tt) + (r() - 0.5) * 40, lerp(y1, y2, tt) + (r() - 0.5) * 40); }
  c.lineTo(x2, y2); c.stroke(); c.restore(); }
function palaceNight(t) { sky(t, 'shani'); for (const x of [50, 670]) { rr(x - 24, 460, 48, 580, 6, '#20244a'); rr(x - 34, 450, 68, 20, 4, GOLD2); } ground(1010, '#1a1c34', '#06070f'); }
function flash(lt, at, col = 'rgba(255,240,255,0.45)') { if (lt > at && lt < at + 0.3) { c.fillStyle = col; c.fillRect(0, 0, W, H + 400); } }
function bigText(txt, k, y = 500) { if (k <= 0) return; c.save(); c.globalAlpha = ease(Math.min(1, k)); c.textAlign = 'center'; c.textBaseline = 'middle';
  glow(360, y, 240, 'rgba(140,150,255,0.4)'); c.font = `700 110px ${FONT}`; c.lineWidth = 14; c.strokeStyle = 'rgba(8,8,20,0.9)'; c.strokeText(txt, 360, y); c.fillStyle = '#f7b742'; c.fillText(txt, 360, y); c.restore(); }

const S = [
  { d: 7, draw(t, lt) { // hook
      const sw = ease((lt - 3) / 0.5);
      if (sw < 1) { sky(t, 'shani'); saturn(360, 470, 80, t); ground(1010, '#1a1c34', '#06070f');
        figure({ ...SHANI, x: 360, y: 1110, s: 1.3, armFront: -0.3, aura: 0.15, eyeCol: '#ff5a3a' }); glow(372, 890, 40, 'rgba(255,90,60,0.5)'); }
      if (sw > 0) { c.save(); c.globalAlpha = sw; palaceNight(t);
        figure({ ...WIFE, x: 200, y: 1110, s: 1.1, armFront: -1.6, aura: 0.3 }); figure({ ...SHANI, x: 520, y: 1100, s: 1.1, seated: true, facing: -1, ...ARMS_UP, eyes: 'closed' });
        lightning(250, 880, 500, 900, lt > 3.6 ? 1 - (lt - 3.6) / 2.5 : 0, 2); c.restore(); }
    }, subs: [[0, 0, ['{शनि देव} की नज़र से', 'सब डरते हैं...'], null, 0.6], [0, 0, ['पर इसका कारण है,', 'उनकी अपनी {पत्नी का श्राप।}']]] },
  { d: 4.5, draw(t, lt) { // Krishna devotee since childhood
      sky(t, 'shani'); ground(1010, '#1a1c34', '#06070f');
      figure({ ...BAL_SHANI, x: 360, y: 1100, s: 0.95, seated: true, ...NAMASTE, eyes: 'closed', aura: 0.3 });
      vision(360, 520, 150, ease(lt / 0.8), t, () => krishnaIn(360, 650, 0.85));
    }, subs: [[0, 0, ['शनि देव बचपन से ही', '{श्री कृष्ण} के परम भक्त थे।']]] },
  { d: 5, draw(t, lt) { // marriage
      sky(t, 'wed'); halo(360, 450, 80, t, '#ffb06a', 0.8); petals(t); ground(1010, '#3a1a24', '#100608');
      havan(360, 1080, t);
      figure({ ...SHANI, x: 220, y: 1110, s: 1.05, ...NAMASTE }); figure({ ...WIFE, x: 500, y: 1110, s: 1.0, facing: -1, ...NAMASTE });
    }, subs: [[0, 0, ['बड़े होकर उनका {विवाह} हुआ,', 'गंधर्व राज चित्ररथ की पुत्री से।']]] },
  { d: 4, draw(t, lt) { // deep meditation
      palaceNight(t); glow(360, 820, 300, 'rgba(140,160,255,0.3)');
      figure({ ...SHANI, x: 360, y: 1100, s: 1.15, seated: true, ...ARMS_UP, eyes: 'closed', aura: 0.35 + 0.1 * Math.sin(lt * 2) });
      vision(360, 470, 110, 0.6, t, () => krishnaIn(360, 570, 0.6));
    }, subs: [[0, 0, ['एक दिन शनि देव', '{ध्यान में लीन} थे।']]] },
  { d: 4.5, draw(t, lt) { // the wife comes
      palaceNight(t); const k = clamp(lt / 3);
      figure({ ...SHANI, x: 470, y: 1100, s: 1.1, seated: true, facing: -1, ...ARMS_UP, eyes: 'closed', aura: 0.3 });
      figure({ ...WIFE, x: lerp(-40, 220, k), y: 1110, s: 1.05, walk: k < 1 ? lt * 7 : null, armFront: -0.9 }); diya(lerp(-10, 252, k), 1000, t);
    }, subs: [[0, 0, ['उनकी पत्नी बड़ी {आशा} से', 'उनसे मिलने आईं।']]] },
  { d: 7, draw(t, lt) { // waiting for hours
      palaceNight(t); const mk = clamp(lt / 7); c.save(); c.globalAlpha = 0.9; ell(lerp(120, 600, mk), 300 - Math.sin(mk * Math.PI) * 80, 34, 34, '#eef2ff'); c.restore();
      figure({ ...SHANI, x: 470, y: 1100, s: 1.1, seated: true, facing: -1, ...ARMS_UP, eyes: 'closed', aura: 0.3 });
      figure({ ...WIFE, x: 220, y: 1100, s: 1, seated: true, armFront: -0.3 }); diya(270, 1040, t);
      c.save(); c.textAlign = 'center'; c.font = `700 56px ${FONT}`; c.lineWidth = 8; c.strokeStyle = 'rgba(8,8,20,0.9)'; const hrs = 1 + Math.floor(mk * 5.99);
      c.strokeText(hrs + ' घंटे...', 360, 560); c.fillStyle = '#f7b742'; c.fillText(hrs + ' घंटे...', 360, 560); c.restore();
    }, subs: [[0, 0, ['वो प्रतीक्षा करती रहीं,', '{घंटों...}']], [0, 0, ['पर शनि देव ने', '{आँखें तक नहीं} खोलीं।'], null, 0.6]] },
  { d: 9, draw(t, lt) { // the curse
      palaceNight(t); const hit = 4.2;
      figure({ ...SHANI, x: 480, y: 1100, s: 1.1, seated: true, facing: -1, ...ARMS_UP, eyes: 'closed', aura: 0.2 });
      figure({ ...WIFE, x: 220, y: 1110, s: 1.1, armFront: lt > hit - 0.5 ? -1.7 : -0.3, armBack: lt > 1.5 ? -0.6 : 0.2, aura: lt > hit ? 0.35 : 0.1 });
      lightning(280, 870, 460, 900, lt > hit ? 1 - (lt - hit) / 3 : 0, 6); flash(lt, hit);
      if (lt > hit) { c.fillStyle = `rgba(80,0,60,${0.25 * clamp((lt - hit) / 0.5)})`; c.fillRect(0, 0, W, H + 400); }
    }, subs: [[0, 0, ['उपेक्षा से आहत होकर,', 'उन्होंने {श्राप} दे दिया:']], [0, 0, ['"आज से तुम जिसे भी देखोगे,', 'उसका {अनिष्ट} होगा।"'], null, 0.6]] },
  { d: 7, draw(t, lt) { // apology
      palaceNight(t);
      c.save(); c.translate(470, 1110); c.rotate(-0.15 * ease(lt / 1)); c.translate(-470, -1110); figure({ ...SHANI, x: 470, y: 1110, s: 1.1, seated: true, facing: -1, ...NAMASTE, eyes: 'down' }); c.restore();
      figure({ ...WIFE, x: 220, y: 1110, s: 1.05, facing: lt > 3.6 ? -1 : 1, armFront: lt > 3.6 ? -0.2 : -0.6 });
    }, subs: [[0, 0, ['ध्यान टूटा, तो शनि देव ने', '{क्षमा} माँगी।']], [0, 0, ['पर श्राप', '{वापस नहीं} हो सकता था।']]] },
  { d: 6, draw(t, lt) { // the lowered gaze
      sky(t, 'shani'); saturn(360, 440, 70, t); ground(1010, '#1a1c34', '#06070f');
      figure({ ...SHANI, x: 360, y: 1110, s: 1.35, armFront: -0.3, armBack: 0.2, eyes: 'down', aura: 0.3 });
      bigText('शनि दृष्टि', (lt - 2.4) / 0.5, 650);
    }, subs: [[0, 0, ['इसीलिए शनि देव आज भी', 'अपनी {दृष्टि नीचे} रखते हैं।']]] },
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

window.COVER = { kicker: 'ब्रह्मवैवर्त पुराण की कथा', lines: ['शनि देव की नज़र से', '{सब क्यों डरते} हैं?'], bg: [0, 2],
  draw() { sky(3, 'shani'); saturn(560, 880, 70, 3); ground(1000, '#1a1c34', '#06070f');
    figure({ ...SHANI, x: 330, y: 1090, s: 1.4, armFront: -0.3, aura: 0.3, eyeCol: '#ff5a3a' }); glow(343, 855, 46, 'rgba(255,90,60,0.55)'); } };

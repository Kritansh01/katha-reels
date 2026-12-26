// Story: Pippalada (son of Dadhichi) strikes Shani with his staff; Shani falls and is lamed; boon that Shani won't trouble children (Shiva Purana, Shatarudra Samhita ch. 24-25). Folk versions vary; kept to the common core.
THEMES.shani = ['#05060f', '#10142e', '#1e2448'];
THEMES.ashram = ['#0e1a1a', '#1e3a34', '#3a5a3a'];
THEMES.swarga = ['#1a1236', '#3a2a66', '#6a4a8a'];
const SHANI = { aura: 0.25, skin: '#3a3e60', robe: '#1a1a3a', robe2: '#3a3a6a', crown: true, eyeCol: '#9ad0ff' };
const PIPPAL = { skin: '#f0c08e', robe: '#e8a020', robe2: '#e07a20', hair: 'topknot' };
const PIPPAL_BAL = { ...PIPPAL };
const DADHICHI = { skin: '#e8b88a', robe: '#f4f1e0', robe2: '#e8a020', hair: 'topknot', beard: true };
window.TOPLINE = 'शनि देव {लंगड़े} क्यों हैं? 😱';

function peepal(x, y, s = 1) { rr(x - 16 * s, y - 220 * s, 32 * s, 220 * s, 8, '#4a3220'); for (const [dx, dy, r] of [[0, -300, 120], [-110, -240, 90], [110, -240, 90], [-60, -340, 80], [70, -350, 80]]) ell(x + dx * s, y + dy * s, r * s, r * s * 0.8, '#1f5a32'); }
function crow(x, y, s = 1, t = 0) { c.save(); c.translate(x, y); c.scale(s, s); const w = Math.sin(t * 10) * 14; ell(0, 0, 30, 14, '#141418'); ell(26, -8, 12, 11, '#141418'); c.fillStyle = '#e0a030'; c.beginPath(); c.moveTo(36, -8); c.lineTo(50, -4); c.lineTo(36, -2); c.fill();
  c.fillStyle = '#1e1e24'; c.beginPath(); c.moveTo(-6, -4); c.lineTo(-30, -30 + w); c.lineTo(10, -6); c.fill(); c.restore(); }
function staff(x, y, k, ang) { c.save(); c.translate(x, y); c.rotate(ang); glow(0, -100, 90 * k, 'rgba(255,210,120,0.6)'); rr(-5, -200, 10, 200, 4, '#8a5a2a'); c.restore(); }
function bolt(x1, y1, x2, y2, k) { if (k <= 0) return; c.save(); c.globalAlpha = k; c.strokeStyle = '#fff2b0'; c.lineWidth = 6; c.shadowColor = '#ffd27a'; c.shadowBlur = 20; c.beginPath(); c.moveTo(x1, y1); for (let i = 1; i < 6; i++) c.lineTo(lerp(x1, x2, i / 6) + (i % 2 ? 18 : -18), lerp(y1, y2, i / 6)); c.lineTo(x2, y2); c.stroke(); c.restore(); }
function shake(lt, at, amt = 14, d = 0.35) { if (lt > at && lt < at + d) c.translate((Math.random() - 0.5) * amt, (Math.random() - 0.5) * amt); }
function flash(lt, at, col = 'rgba(255,250,230,0.6)') { if (lt > at && lt < at + 0.25) { c.fillStyle = col; c.fillRect(0, 0, W, H + 400); } }
function shaniSky(t) { sky(t, 'shani'); glow(560, 580, 160, 'rgba(120,160,255,0.25)'); ell(560, 580, 50, 50, '#3a4a7a'); c.strokeStyle = 'rgba(180,200,255,0.6)'; c.lineWidth = 6; c.beginPath(); c.ellipse(560, 580, 90, 22, -0.3, 0, 7); c.stroke(); }
function ashram(t) { sky(t, 'ashram'); halo(360, 470, 80, t, '#ffd27a', 0.8); hills(900, '#183028', 40, 0, 1); ground(990, '#2a3a24', '#0e140c'); }

const S = [
  { d: 5, draw(t, lt) { // hook: limping Shani
      shaniSky(t); ground(1000, '#14162a', '#05060c'); const x = 160 + lt * 50; const limp = Math.abs(Math.sin(lt * 3));
      c.save(); c.translate(x, 1110 + limp * 8); c.rotate(Math.sin(lt * 3) * 0.06); figure({ ...SHANI, x: 0, y: 0, s: 1.3, walk: lt * 3, armFront: -0.3 }); c.restore(); crow(520, 900, 1.1, t);
    }, subs: [[0, 0, ['न्याय के देवता शनि,', '{लंगड़ा कर} क्यों चलते हैं?']], [0, 0, ['क्योंकि उन्हें गिराया था,', '{एक बालक} ने!']]] },
  { d: 5.5, draw(t, lt) { // Dadhichi's son Pippalad, orphan under peepal
      ashram(t); peepal(360, 1000, 1.1); figure({ ...PIPPAL_BAL, x: 360, y: 1110, s: 0.8, seated: true, eyes: 'down' });
    }, subs: [[0, 0, ['ऋषि दधीचि के पुत्र {पिप्पलाद},', 'बचपन में ही {अनाथ} हो गए।']], [0, 0, ['पीपल के नीचे पले,', 'इसलिए नाम पड़ा {पिप्पलाद}।']]] },
  { d: 5, draw(t, lt) { // learns Shani's gaze caused it
      shaniSky(t); ground(1000, '#14162a', '#05060c'); figure({ ...PIPPAL, x: 260, y: 1110, s: 1.15, armFront: -2.3, eyeCol: '#ff3a2a', aura: 0.3 });
      figure({ ...SHANI, x: 520, y: 1110, s: 1.05, facing: -1 });
    }, subs: [[0, 0, ['बड़े होकर पता चला, उनके दुखों की', 'वजह थी {शनि की दृष्टि!}']]] },
  { d: 5, draw(t, lt) { // strikes with staff
      shaniSky(t); ground(1000, '#14162a', '#05060c'); const k = clamp((lt - 1) / 0.4);
      figure({ ...PIPPAL, x: 200, y: 1110, s: 1.2, armFront: -2.4, aura: 0.5 }); staff(222, 905, 1, -0.4 + k * 1.2);
      bolt(300, 820, 560, 860, k > 0 && k < 1 ? 1 : (lt > 1.4 && lt < 1.8 ? 1 : 0)); figure({ ...SHANI, x: 540, y: 1110, s: 1.05, facing: -1, eyes: k > 0.5 ? 'closed' : null }); shake(lt, 1.4, 18); flash(lt, 1.4);
    }, subs: [[0, 0, ['क्रोध में उन्होंने अपना {ब्रह्मदंड}', 'शनि पर दे मारा!']]] },
  { d: 5, draw(t, lt) { // Shani falls, leg broken
      shaniSky(t); ground(1000, '#14162a', '#05060c'); const f = clamp(lt / 1.2);
      c.save(); c.translate(lerp(440, 360, f), lerp(700, 1110, f * f)); c.rotate(f * 0.4); figure({ ...SHANI, x: 0, y: 0, s: 1.1, eyes: 'closed', armFront: -2.6, armBack: -2.4 }); c.restore(); shake(lt, 1.2, 20, 0.5); flash(lt, 1.2, 'rgba(160,190,255,0.4)');
    }, subs: [[0, 0, ['शनि आकाश से {धरती पर गिरे},', 'और उनका {पैर टूट} गया।']]] },
  { d: 6, draw(t, lt) { // boon: no trouble to children
      sky(t, 'swarga'); halo(360, 470, 100, t, '#ffe08a', 1); ground(1000, '#2a2440', '#0a0814');
      figure({ ...PIPPAL, x: 240, y: 1110, s: 1.15, armFront: -1.4, aura: 0.4 }); figure({ ...SHANI, x: 500, y: 1110, s: 1.05, facing: -1, armFront: -0.85, armBack: -0.75, eyes: 'down' });
      c.save(); c.globalAlpha = clamp((lt - 2.8) / 0.5); for (const [x, s] of [[330, 0.55], [400, 0.5]]) figure({ ...PIPPAL, robe: '#3a9a5a', x, y: 1110, s }); c.restore();
    }, subs: [[0, 0, ['देवताओं के कहने पर उन्होंने शनि को', 'छोड़ा, एक {शर्त} पर।']], [0, 0, ['शनि कभी {छोटे बच्चों} को', 'कष्ट नहीं देंगे!']]] },
  { d: 4, end: true, outro: 'ये कथा उस दोस्त को भेजिए जिस पर शनि की साढ़े साती चल रही है, और फॉलो करें कथा संस्कार।', draw(t, lt) {
      sky(t, 'night'); halo(360, 520, 120, t);
      c.save(); c.globalAlpha = ease(lt / 0.5); c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = `700 40px ${FONT}`; c.fillStyle = '#fff'; c.fillText('साढ़े साती वाले दोस्त को भेजिए 🪐', 360, 800);
      c.font = `700 58px ${FONT}`; c.fillStyle = '#f7b742'; c.fillText('Follow करें ♥', 360, 885);
      c.font = `700 26px ${FONT}`; c.fillStyle = '#ddd'; c.fillText(HANDLE.toUpperCase(), 360, 955); c.restore();
    }, subs: [] },
];
let _t = 0;
for (const sc of S) { sc.a = _t; sc.b = _t + sc.d; _t = sc.b; const n = sc.subs.length, slot = (sc.d - 0.4) / Math.max(n, 1);
  sc.subs.forEach((sb, i) => { sb[0] = 0.3 + i * slot; sb[1] = 0.3 + (i + 1) * slot - 0.1; }); }
window.SCENES = S; window.DURATION = _t;

window.COVER = { kicker: 'शिव पुराण की कथा', lines: ['शनि देव क्यों', 'हैं {लंगड़े?}'], bg: [0, 2],
  draw() { shaniSky(3); ground(1000, '#14162a', '#05060c'); figure({ ...SHANI, x: 330, y: 1110, s: 1.35, armFront: -0.3, walk: 1 }); crow(540, 900, 1.1, 3); } };

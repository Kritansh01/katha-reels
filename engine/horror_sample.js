// Horror style sample (silhouettes with glowing eyes, blood moon, fog, vignette + grain). Set window.MOOD = "horror" for the dark drone + heartbeat bed.
THEMES.blood = ['#050304', '#1a0608', '#4a0a0c'];
THEMES.teal = ['#020607', '#06171a', '#123033'];
window.TOPLINE = 'मौत के बाद {13 दिन} 😨';
function moon(x, y, r, col) { glow(x, y, r * 3.5, col.replace('1)', '0.35)')); ell(x, y, r, r, col); }
function sil(o) { c.save(); c.filter = 'brightness(0)'; figure(o); c.restore(); }
function eyes(x, y, s, col = '#ff2a1a', k = 1) { glow(x, y, 26 * s, 'rgba(255,40,20,0.8)'); ell(x - 7 * s, y, 4 * s, 2.5 * s, col); ell(x + 9 * s, y, 4 * s, 2.5 * s, col); }
function deadTree(x, s) { c.strokeStyle = '#000'; c.lineCap = 'round'; c.lineWidth = 18 * s; c.beginPath(); c.moveTo(x, 1010); c.lineTo(x + 10 * s, 1010 - 330 * s); c.stroke(); c.lineWidth = 7 * s; for (const [a, b, cx, cy] of [[200, -70, 260, -60], [250, 60, 300, 90], [130, 50, 170, 70]]) { c.beginPath(); c.moveTo(x, 1010 - a * s); c.quadraticCurveTo(x + b * s, 1010 - cx * s, x + b * 1.4 * s, 1010 - (cx + 30) * s); c.stroke(); } }
function fog(t, y, a) { for (let i = 0; i < 7; i++) { const x = ((t * 22 + i * 140) % 980) - 160; const g = c.createRadialGradient(x, y, 0, x, y, 260); g.addColorStop(0, `rgba(160,170,180,${a})`); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.save(); c.translate(x, y); c.scale(1, 0.35); c.translate(-x, -y); c.fillRect(x - 260, y - 260, 520, 520); c.restore(); } }
function river(t) { const g = c.createLinearGradient(0, 1010, 0, 1300); g.addColorStop(0, '#3a0406'); g.addColorStop(1, '#120102'); c.fillStyle = g; c.fillRect(0, 1010, W, 600); c.strokeStyle = 'rgba(255,60,40,0.25)'; c.lineWidth = 2; for (let i = 0; i < 6; i++) { c.beginPath(); const yy = 1030 + i * 22; for (let x = 0; x <= W; x += 20) c.lineTo(x, yy + Math.sin(x / 40 + t * 2 + i) * 3); c.stroke(); } }
function grade(t) { const v = c.createRadialGradient(360, 640, 200, 360, 640, 760); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.85)'); c.fillStyle = v; c.fillRect(0, 0, W, H + 400);
  const r = rng(Math.floor(t * 24)); for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(255,255,255,${r() * 0.06})`; c.fillRect(r() * W, r() * (H + 200), 2, 2); } }
const S = [{ d: 6, draw(t, lt) {
  sky(t, 'blood'); moon(470, 560, 70, 'rgba(200,40,30,1)'); deadTree(80, 1.2); deadTree(640, 0.9); ground(1000, '#000', '#000'); river(t);
  // ferry with the soul and yamdoot
  c.fillStyle = '#000'; c.beginPath(); c.moveTo(220, 1050); c.lineTo(560, 1050); c.lineTo(520, 1090); c.lineTo(250, 1090); c.fill();
  sil({ x: 470, y: 1050, s: 1.3, facing: -1, armFront: -1.2, crown: true, item: 'gada' }); eyes(462, 1050 - 168 * 1.3, 1.3);
  c.save(); c.globalAlpha = 0.55; figure({ skin: '#cfe0ff', robe: '#cfe0ff', robe2: '#cfe0ff', x: 300, y: 1050, s: 1.0, eyes: 'closed', aura: 0.4 }); c.restore();
  fog(t, 1030, 0.22); grade(t);
}, subs: [[0.3, 5, ['मरने के बाद आत्मा को,', '{वैतरणी नदी} पार करनी पड़ती है...']]] }];
let _t = 0; for (const sc of S) { sc.a = _t; sc.b = _t + sc.d; _t = sc.b; } window.SCENES = S; window.DURATION = _t;

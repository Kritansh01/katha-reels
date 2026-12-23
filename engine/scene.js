// Flat-vector mythology reel renderer. renderFrame(t) draws one frame at time t (seconds).
const W = 720, H = 1280;
const cv = document.getElementById('c');
const c = cv.getContext('2d');
const HANDLE = window.HANDLE || '@YOURHANDLE';
const FONT = '"Hind", sans-serif';

// ---------- helpers ----------
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, k) => a + (b - a) * k;
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const R = rng(7);
const STARS = Array.from({ length: 140 }, () => ({ x: R() * W, y: R() * H * 0.75, r: R() * 1.6 + 0.3, p: R() * 6 }));
const PETALS = Array.from({ length: 40 }, () => ({ x: R() * W, d: R() * 4, s: 0.6 + R() * 0.8, w: R() * 6 }));
function ell(x, y, rx, ry, fill, rot = 0) { c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); c.fillStyle = fill; c.fill(); }
function rr(x, y, w, h, r, fill) { c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = fill; c.fill(); }
function glow(x, y, r, col, a = 1) { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); c.globalAlpha = a; c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); c.globalAlpha = 1; }

// ---------- environment ----------
const THEMES = {
  night: ['#0b1026', '#1a2550', '#24365f'],
  ember: ['#1a0b0f', '#4a1a1c', '#6b2a22'],
  dusk: ['#120c24', '#3a1f4a', '#7a3b4a'],
};
function sky(t, th) {
  const [a, b, d] = THEMES[th];
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(0.55, b); g.addColorStop(1, d);
  c.fillStyle = g; c.fillRect(0, 0, W, H + 400);
  for (const s of STARS) { c.globalAlpha = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 2 + s.p)); ell(s.x, s.y, s.r, s.r, '#fff6d8'); }
  c.globalAlpha = 1;
}
function halo(x, y, r, t, warm = '#ffd27a', bright = 1) {
  glow(x, y, r * 3.2, 'rgba(255,190,90,0.35)', bright);
  c.save(); c.translate(x, y); c.rotate(t * 0.12);
  c.fillStyle = 'rgba(255,214,140,0.55)';
  for (let i = 0; i < 24; i++) { c.rotate(Math.PI * 2 / 24); const L = i % 2 ? 1.55 : 1.85; c.beginPath(); c.moveTo(-4, r * 1.15); c.lineTo(0, r * L); c.lineTo(4, r * 1.15); c.fill(); }
  c.restore();
  c.strokeStyle = 'rgba(255,220,150,0.45)'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, r * 1.12, 0, 7); c.stroke();
  const g = c.createRadialGradient(x, y, r * 0.1, x, y, r); g.addColorStop(0, '#fff7d6'); g.addColorStop(0.6, warm); g.addColorStop(1, 'rgba(240,150,60,0.85)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
}
function cloud(x, y, s, col = '#2a2f45') { [[0, 0, 40], [38, -12, 46], [80, 0, 38], [40, 12, 40]].forEach(([dx, dy, r]) => ell(x + dx * s, y + dy * s, r * s, r * s * 0.8, col)); }
function kailash(x, y, w, h) {
  c.fillStyle = '#1b2240'; c.beginPath(); c.moveTo(x - w, y); c.lineTo(x, y - h); c.lineTo(x + w, y); c.fill();
  c.fillStyle = '#141a33'; c.beginPath(); c.moveTo(x, y - h); c.lineTo(x + w, y); c.lineTo(x + w * 0.2, y); c.fill();
  c.fillStyle = '#e8eefc'; c.beginPath(); c.moveTo(x, y - h); c.lineTo(x - w * 0.32, y - h * 0.68); c.lineTo(x - w * 0.12, y - h * 0.74); c.lineTo(x, y - h * 0.64); c.lineTo(x + w * 0.14, y - h * 0.72); c.lineTo(x + w * 0.32, y - h * 0.68); c.fill();
}
function hills(y, col, amp, off, seed) { c.fillStyle = col; c.beginPath(); c.moveTo(0, H + 400); for (let x = 0; x <= W + 20; x += 20) c.lineTo(x, y - amp * (0.5 + 0.5 * Math.sin((x + off) / 90 + seed)) - amp * 0.4 * Math.sin((x + off) / 37 + seed * 2)); c.lineTo(W, H + 400); c.fill(); }
function ground(y, col1, col2) { const g = c.createLinearGradient(0, y, 0, H); g.addColorStop(0, col1); g.addColorStop(1, col2); c.fillStyle = g; c.fillRect(0, y, W, H + 400 - y); }
function water(y, t, off = 0) {
  const g = c.createLinearGradient(0, y, 0, H); g.addColorStop(0, '#22406e'); g.addColorStop(1, '#0d1a33'); c.fillStyle = g; c.fillRect(0, y, W, H + 400 - y);
  c.strokeStyle = 'rgba(160,200,255,0.18)'; c.lineWidth = 2;
  for (let i = 0; i < 18; i++) { const yy = y + 14 + i * 22, sh = ((i * 97 + off + t * 30) % 260); c.beginPath(); for (let x = -40 + sh - 260; x < W + 40; x += 260) { c.moveTo(x, yy); c.quadraticCurveTo(x + 15, yy - 5, x + 30, yy); c.quadraticCurveTo(x + 45, yy + 5, x + 60, yy); } c.stroke(); }
}
function tree(x, y, s) { rr(x - 7 * s, y - 70 * s, 14 * s, 70 * s, 4, '#3a2a1e'); [[0, -100, 46], [-34, -80, 34], [34, -80, 34]].forEach(([dx, dy, r]) => ell(x + dx * s, y + dy * s, r * s, r * s, '#2f6b3a')); const r2 = rng(Math.floor(x)); for (let i = 0; i < 14; i++) ell(x + (r2() - 0.5) * 100 * s, y + (-120 + r2() * 70) * s, 3 * s, 3 * s, '#f0a43a'); }
function diya(x, y, t) { glow(x, y - 14, 50, 'rgba(255,170,60,0.55)'); ell(x, y, 18, 7, '#b5651d'); const f = 1 + 0.15 * Math.sin(t * 17); c.fillStyle = '#ffcf5a'; c.beginPath(); c.moveTo(x, y - 28 * f); c.quadraticCurveTo(x + 8, y - 10, x, y - 4); c.quadraticCurveTo(x - 8, y - 10, x, y - 28 * f); c.fill(); }

// ---------- characters ----------
const GOLD = '#f2b53a', GOLD2 = '#c98a1c';
function crown(y, w = 24, h = 26) { c.fillStyle = GOLD; c.beginPath(); c.moveTo(-w, y); c.lineTo(-w * 0.8, y - h * 0.6); c.lineTo(-w * 0.4, y - h * 0.4); c.lineTo(0, y - h); c.lineTo(w * 0.4, y - h * 0.4); c.lineTo(w * 0.8, y - h * 0.6); c.lineTo(w, y); c.fill(); ell(0, y - h * 0.45, 4, 4, '#d23b3b'); rr(-w, y - 4, w * 2, 7, 3, GOLD2); }
function figure(o) {
  const s = o.s || 1, f = o.facing || 1, ph = o.walk || 0, sw = o.walk != null ? Math.sin(ph) : 0;
  c.save(); c.translate(o.x, o.y + (o.walk != null ? -Math.abs(Math.cos(ph)) * 3 : 0)); c.scale(s * f, s);
  if (o.aura) glow(0, -120, 170, 'rgba(255,200,110,' + o.aura + ')');
  ell(0, 2, 40, 7, 'rgba(0,0,0,0.3)');
  const skin = o.skin, robe = o.robe, robe2 = o.robe2 || robe;
  if (o.tail) { const w = Math.sin((o.t || 0) * 3) * 10; c.strokeStyle = skin; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(-14, o.seated ? -30 : -62); c.bezierCurveTo(-70, -40, -90 + w, -150, -48 + w, -190); c.quadraticCurveTo(-30 + w, -205, -40 + w, -175); c.stroke(); c.lineCap = 'butt'; }
  if (o.hair === 'long') { const hy0 = (o.seated ? -118 : -142) - 26; rr(-27, hy0 - 12, 54, 96, 22, '#1d1414'); }
  if (o.seated) { ell(0, -18, 52, 20, robe2); ell(-30, -8, 12, 7, skin); ell(30, -8, 12, 7, skin); }
  else for (const k of [-1, 1]) { c.save(); c.translate(k * 10, -62); c.rotate(k * sw * 0.38); rr(-8, 0, 16, 56, 7, robe2); ell(4, 60, 11, 6, skin); c.restore(); }
  const top = o.seated ? -118 : -142, bot = o.seated ? -28 : -55;
  // back arm
  c.save(); c.translate(-20, top + 12); c.rotate(o.armBack ?? (0.15 - sw * 0.3)); rr(-6, 0, 12, 58, 6, skin); c.restore();
  rr(-25, top, 50, bot - top, 14, o.belly ? skin : robe);
  if (o.belly) ell(4, bot - 22, 30, 26, skin);
  // sash + belt
  c.strokeStyle = robe; c.lineWidth = 9; c.beginPath(); c.moveTo(-20, top + 6); c.lineTo(20, bot - 6); c.stroke();
  rr(-27, bot - 12, 54, 12, 5, GOLD2);
  ell(0, top + 6, 22, 6, GOLD); // necklace
  // front arm
  c.save(); c.translate(18, top + 12); c.rotate(o.armFront ?? (-0.15 + sw * 0.3)); rr(-6, 0, 12, 58, 6, skin); ell(0, 60, 8, 8, skin); ell(0, 22, 7, 4, GOLD); c.restore();
  if (o.item === 'trident') { c.strokeStyle = '#c9ccd6'; c.lineWidth = 5; c.beginPath(); c.moveTo(48, 0); c.lineTo(48, top - 90); c.stroke(); c.beginPath(); c.moveTo(34, top - 112); c.quadraticCurveTo(36, top - 88, 48, top - 88); c.quadraticCurveTo(60, top - 88, 62, top - 112); c.moveTo(48, top - 90); c.lineTo(48, top - 122); c.stroke(); ell(48, top - 70, 9, 6, '#7a4a2a'); }
  if (o.item === 'spear') { c.strokeStyle = '#8a5a2a'; c.lineWidth = 5; c.beginPath(); c.moveTo(44, 10); c.lineTo(44, top - 80); c.stroke(); c.fillStyle = '#d9dde8'; c.beginPath(); c.moveTo(44, top - 120); c.lineTo(54, top - 88); c.lineTo(44, top - 78); c.lineTo(34, top - 88); c.fill(); }
  if (o.item === 'vajra') { c.save(); c.translate(18, top + 12); c.rotate(o.armFront ?? 0); c.translate(0, 62); c.fillStyle = GOLD; rr(-5, -34, 10, 68, 4, GOLD); for (const k of [-1, 1]) { c.beginPath(); c.moveTo(0, k * 30); c.lineTo(-14, k * 46); c.lineTo(0, k * 62); c.lineTo(14, k * 46); c.closePath(); c.fill(); } ell(0, 0, 9, 9, '#d23b3b'); c.restore(); }
  if (o.item === 'gada') { c.save(); c.translate(18, top + 12); c.rotate(o.armFront ?? 0); c.translate(0, 58); rr(-4, -10, 8, 80, 3, '#b07a2a'); ell(0, 86, 22, 24, GOLD); ell(0, 86, 12, 14, GOLD2); c.restore(); }
  if (o.item === 'veena') { c.save(); c.translate(-6, top + 50); c.rotate(-0.55); rr(-4, -100, 8, 185, 3, '#8a5a2a'); ell(0, -104, 17, 17, '#b5651d'); ell(0, 86, 22, 22, '#b5651d'); c.strokeStyle = '#f4e2b0'; c.lineWidth = 1; for (const dx of [-2, 2]) { c.beginPath(); c.moveTo(dx, -90); c.lineTo(dx, 80); c.stroke(); } c.restore(); }
  const hy = top - 26;
  if (o.head === 'monkey') {
    ell(-24, hy, 10, 12, o.ear || '#e9b98a'); ell(24, hy, 10, 12, o.ear || '#e9b98a');
    ell(0, hy, 24, 25, skin);
    ell(4, hy + 9, 17, 13, o.muzzle || '#f6d9b4'); ell(-6, hy - 3, 9, 8, o.muzzle || '#f6d9b4'); ell(12, hy - 3, 9, 8, o.muzzle || '#f6d9b4');
    ell(-5, hy - 3, 3, 3.5, '#2a1a10'); ell(12, hy - 3, 3, 3.5, '#2a1a10');
    c.strokeStyle = '#7a3a1a'; c.lineWidth = 2.5; c.beginPath(); c.arc(5, hy + 9, o.mouth ? 9 : 7, 0.2, Math.PI - 0.2); c.stroke(); if (o.mouth) ell(5, hy + 14, 8, 6 * o.mouth, '#6a1f1f');
    ell(3, hy - 14, 2.5, 5, '#d23b3b');
    if (o.crown !== false) crown(hy - 18, 18, o.baby ? 14 : 24);
  } else if (o.head === 'elephant') {
    ell(-26, hy + 2, 22, 30, o.ear || '#f0b8a0'); ell(26, hy + 2, 22, 30, o.ear || '#f0b8a0');
    ell(0, hy, 28, 28, skin);
    c.strokeStyle = skin; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(6, hy + 10); c.quadraticCurveTo(20, hy + 46, 6, hy + 58); c.quadraticCurveTo(-4, hy + 64, -2, hy + 54); c.stroke();
    c.strokeStyle = '#fff8e8'; c.lineWidth = 5; c.beginPath(); c.moveTo(14, hy + 14); c.lineTo(24, hy + 24); if (o.tusks === 2) { c.moveTo(-12, hy + 14); c.lineTo(-24, hy + 26); } c.stroke(); c.lineCap = 'butt';
    ell(12, hy - 4, 3, 3.5, '#2a1a10'); ell(0, hy - 16, 3, 5, '#d23b3b');
    c.save(); crown(hy - 18, 20, 28); c.restore();
  } else {
    ell(0, hy, 22, 24, skin);
    if (o.eyes === 'closed') { c.strokeStyle = '#2a1a10'; c.lineWidth = 2.5; c.beginPath(); c.arc(9, hy - 3, 4, 0.2, Math.PI - 0.2); c.stroke(); }
    else ell(9, o.eyes === 'down' ? hy + 2 : hy - 2, 3, o.eyes === 'down' ? 2.2 : 3.5, o.eyeCol || '#2a1a10');
    if (o.beard) { c.fillStyle = '#eee'; c.beginPath(); c.moveTo(-18, hy + 4); c.quadraticCurveTo(0, hy + 54, 18, hy + 4); c.fill(); }
    ell(0, hy - 13, 3, 3, '#d23b3b');
    if (o.hair === 'bun') { ell(0, hy - 22, 22, 10, '#2a1c14'); ell(0, hy - 38, 13, 16, '#2a1c14'); c.strokeStyle = '#f4f1e0'; c.lineWidth = 3; c.beginPath(); c.arc(-6, hy - 42, 9, 2.2, 4.4); c.stroke(); c.strokeStyle = '#8fd1ff'; c.lineWidth = 3; c.beginPath(); c.moveTo(4, hy - 52); c.quadraticCurveTo(14, hy - 70, 4, hy - 82); c.stroke(); }
    else if (o.hair === 'long') { ell(0, hy - 18, 22, 10, '#1d1414'); crown(hy - 20, 16, 18); }
    else if (o.hair === 'topknot') { ell(0, hy - 18, 21, 9, '#2a1c14'); ell(0, hy - 34, 10, 12, '#2a1c14'); rr(-11, hy - 26, 22, 5, 2, GOLD2); }
    else if (o.crown) crown(hy - 18, 20, 24);
    else ell(0, hy - 18, 20, 10, '#2a1c14');
  }
  c.restore();
}
const SHIVA = { skin: '#6f9fd8', robe: '#c46a2b', robe2: '#e8b27a', hair: 'bun', item: 'trident' };
const PARVATI = { skin: '#f2c9a0', robe: '#c2283a', robe2: '#e0485a', hair: 'long' };
const GANESH = { skin: '#f4a98a', ear: '#f7c3ac', robe: '#e8a020', robe2: '#d9472b', head: 'elephant', belly: true };
const HANUMAN = { skin: '#d9874a', robe: '#e0462b', robe2: '#e8a020', head: 'monkey', tail: true, item: 'gada' };
const BAL_HANUMAN = { skin: '#e0955a', robe: '#e0462b', robe2: '#e0462b', head: 'monkey', tail: true, baby: true };
const INDRA = { skin: '#f2c9a0', robe: '#f4f1e0', robe2: '#e0b040', crown: true, item: 'vajra' };
const ANJANA = { skin: '#c98a5a', robe: '#2e7d4f', robe2: '#3f9a63', hair: 'long' };
const NARADA = { skin: '#f2c9a0', robe: '#f4f1e0', robe2: '#e8a020', hair: 'topknot', item: 'veena' };
const KARTIK = { skin: '#f0c08e', robe: '#2e7d4f', robe2: '#e0a030', crown: true, item: 'spear' };
function mouse(x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); ell(0, -12, 20, 13, '#8b8fa3'); ell(18, -18, 10, 9, '#8b8fa3'); ell(16, -27, 5, 6, '#c9a0b0'); ell(22, -19, 2, 2, '#111'); c.strokeStyle = '#8b8fa3'; c.lineWidth = 3; c.beginPath(); c.moveTo(-20, -10); c.quadraticCurveTo(-40, -4, -36, -24); c.stroke(); c.restore(); }
function peacock(x, y, t, s = 1, f = 1, rider = true) {
  c.save(); c.translate(x, y); c.scale(s * f, s);
  // trailing tail
  for (let i = 0; i < 9; i++) { const a = -0.35 + i * 0.09 + Math.sin(t * 3 + i) * 0.02; c.save(); c.rotate(Math.PI + a); ell(110, 0, 120, 16, i % 2 ? '#1f7a5a' : '#2a9a6e'); ell(205, 0, 12, 9, '#1f6fb2'); ell(205, 0, 6, 5, '#f2c84a'); c.restore(); }
  ell(0, 0, 56, 30, '#1f6fb2');
  c.strokeStyle = '#1f6fb2'; c.lineWidth = 18; c.lineCap = 'round'; c.beginPath(); c.moveTo(36, -6); c.quadraticCurveTo(66, -30, 60, -66); c.stroke(); c.lineCap = 'butt';
  ell(62, -72, 14, 13, '#1f6fb2'); ell(66, -75, 3, 3, '#fff'); c.fillStyle = GOLD; c.beginPath(); c.moveTo(74, -72); c.lineTo(90, -68); c.lineTo(74, -64); c.fill();
  for (let i = -1; i <= 1; i++) { c.strokeStyle = '#1f6fb2'; c.lineWidth = 2; c.beginPath(); c.moveTo(60 + i * 4, -84); c.lineTo(58 + i * 8, -100); c.stroke(); ell(58 + i * 8, -101, 3, 3, GOLD); }
  if (rider) { c.save(); c.scale(0.82, 0.82); figure({ ...KARTIK, x: -6, y: -14, seated: true, armFront: -1.1 }); c.restore(); }
  const flap = Math.sin(t * 9) * 0.6; c.save(); c.translate(-6, -8); c.rotate(-0.4 + flap); ell(-36, 0, 46, 15, '#174f86'); c.restore();
  c.restore();
}

// ---------- subtitles / branding ----------
function subtitle(lines, k, y = 1085) {
  if (k <= 0) return;
  c.font = `700 34px ${FONT}`; const lh = 48;
  const ws = lines.map(l => l.replace(/[{}]/g, '')).map(l => c.measureText(l).width);
  const bw = Math.max(...ws) + 44, bh = lines.length * lh + 22;
  const sc = 0.94 + 0.06 * ease(k);
  c.save(); c.globalAlpha = ease(k); c.translate(W / 2, y); c.scale(sc, sc);
  c.beginPath(); c.roundRect(-bw / 2, -bh / 2, bw, bh, 10); c.fillStyle = 'rgba(14,12,22,0.86)'; c.fill(); c.strokeStyle = 'rgba(255,255,255,0.14)'; c.lineWidth = 1.5; c.stroke();
  c.textBaseline = 'middle'; c.textAlign = 'left';
  lines.forEach((l, i) => {
    let x = -ws[i] / 2; const yy = -bh / 2 + 11 + lh * (i + 0.5) + 3;
    l.split(/(\{[^}]*\})/).filter(Boolean).forEach(seg => { const hi = seg[0] === '{'; const txt = seg.replace(/[{}]/g, ''); c.fillStyle = hi ? '#f7b742' : '#ffffff'; c.fillText(txt, x, yy); x += c.measureText(txt).width; });
  });
  c.restore();
}
// fixed headline at the top for the whole reel (trend style): window.TOPLINE = 'text {highlight}'
function topline(l, y = 165) {
  c.save(); c.font = `700 48px ${FONT}`; c.lineJoin = 'round'; c.textBaseline = 'middle'; c.textAlign = 'left';
  const tw = c.measureText(l.replace(/[{}]/g, '')).width; rr(360 - tw / 2 - 24, y - 40, tw + 48, 80, 16, 'rgba(10,6,14,0.72)');
  const segs = l.split(/(\{[^}]*\})/).filter(Boolean); let x = 360 - tw / 2;
  for (const seg of segs) { const hi = seg[0] === '{', txt = seg.replace(/[{}]/g, ''); c.strokeStyle = 'rgba(10,6,4,0.95)'; c.lineWidth = 10; c.strokeText(txt, x, y);
    c.fillStyle = hi ? '#f7b742' : '#ffffff'; c.fillText(txt, x, y); x += c.measureText(txt).width; }
  c.restore();
}
function watermark(x = 610, y = 330) {
  c.save(); c.globalAlpha = 0.9; c.strokeStyle = '#fff'; c.lineWidth = 2.5; c.beginPath(); c.roundRect(x - 13, y - 13, 26, 26, 7); c.stroke(); c.beginPath(); c.arc(x, y, 6, 0, 7); c.stroke(); ell(x + 7.5, y - 7.5, 1.8, 1.8, '#fff');
  c.font = `700 13px ${FONT}`; c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText(HANDLE.toUpperCase(), x, y + 30); c.restore();
}


// ---------- voiceover timing ----------
const plain = lines => lines.join(' ').replace(/[{}]/g, '');
window.narration = function () {
  const out = [];
  for (const sc of window.SCENES) { for (const sb of sc.subs) out.push(sb[3] || plain(sb[2])); if (sc.outro) out.push(sc.outro); }
  return out;
};
// items for a one-take narration: subtitle entry = [s0, s1, lines, spokenText?, pauseAfter?]
window.narrationItems = function () {
  const out = [];
  for (const sc of window.SCENES) { for (const sb of sc.subs) out.push({ text: sb[3] || plain(sb[2]), pause: sb[4] || 0 }); if (sc.outro) out.push({ text: sc.outro, pause: 0 }); }
  return out;
};
// Lay scenes on a one-take timeline [{start,end}] (seconds, before the cover). Hard cuts between scenes.
window.applyTimeline = function (tl) {
  const S = window.SCENES; let k = 0; const first = [], last = [];
  for (const sc of S) { const n = sc.subs.length + (sc.outro ? 1 : 0); first.push(k); last.push(k + n - 1); k += n; }
  const starts = S.map((sc, i) => i === 0 ? 0 : Math.max(tl[last[i - 1]].end + 0.05, tl[first[i]].start - 0.3));
  const endAll = tl[tl.length - 1].end + 1.6;
  S.forEach((sc, i) => {
    const nominal = sc.b - sc.a, a = starts[i], b = i + 1 < S.length ? starts[i + 1] : endAll;
    sc.subs = sc.subs.map((sb, j) => { const it = first[i] + j, nx = it + 1 < tl.length ? tl[it + 1].start : endAll;
      return [tl[it].start - a - 0.05, Math.min(nx - 0.08, tl[it].end + 0.7) - a, sb[2]]; });
    sc.a = a; sc.b = b; sc.warp = nominal / (b - a); sc.cut = true;
  });
  window.DURATION = endAll;
  return { duration: endAll + window.coverDur(), voiceAt: window.coverDur() };
};
// Re-time scenes so each subtitle lasts as long as its spoken line; animations are stretched to fit.
window.applyTiming = function (durs) {
  let k = 0, cursor = 0; const place = [];
  for (const sc of window.SCENES) {
    const nominal = sc.b - sc.a; let local = 0.35; const subs = [];
    for (const sb of sc.subs) { const d = durs[k]; place.push({ i: k++, start: cursor + local }); subs.push([local, local + d + 0.15, sb[2]]); local += d + 0.35; }
    if (sc.outro) { place.push({ i: k, start: cursor + 0.5 }); local = Math.max(local, durs[k++] + 1.2); }
    const len = Math.max(local + 0.2, 1.5, nominal * (sc.minFrac ?? 0.65));
    sc.a = cursor; sc.b = cursor + len; sc.subs = subs; sc.warp = nominal / len; cursor += len;
  }
  window.DURATION = cursor;
  const cd = window.coverDur(); place.forEach(p => p.start += cd);
  return { place, duration: cursor + cd };
};

// ---------- cover / thumbnail (first COVER_DUR seconds of the video) ----------
const COVER_DUR = 0.5;
window.coverDur = () => (window.COVER ? COVER_DUR : 0);
window.totalDuration = () => window.DURATION + window.coverDur();
function drawCover() {
  const cv = window.COVER; c.save();
  if (cv.draw) cv.draw(); else { const [si, slt] = cv.bg, sc = window.SCENES[si]; c.save(); c.translate(0, -180); sc.draw(5 + slt, slt); c.restore(); }
  // darken the top so the title pops
  const g = c.createLinearGradient(0, 150, 0, 640); g.addColorStop(0, 'rgba(8,6,14,0.8)'); g.addColorStop(0.7, 'rgba(8,6,14,0.45)'); g.addColorStop(1, 'rgba(8,6,14,0)');
  c.fillStyle = g; c.fillRect(0, 0, W, 640);
  c.textAlign = 'center'; c.textBaseline = 'middle';
  // kicker pill
  c.font = `700 30px ${FONT}`; const kw = c.measureText(cv.kicker).width + 44;
  c.beginPath(); c.roundRect(360 - kw / 2, 268, kw, 52, 26); c.fillStyle = '#f7b742'; c.fill();
  c.fillStyle = '#2a120a'; c.fillText(cv.kicker, 360, 296);
  // title lines with {highlight}
  c.font = `700 84px ${FONT}`; c.lineJoin = 'round';
  cv.lines.forEach((l, i) => {
    const y = 410 + i * 104, segs = l.split(/(\{[^}]*\})/).filter(Boolean), clean = l.replace(/[{}]/g, '');
    let x = 360 - c.measureText(clean).width / 2; c.textAlign = 'left';
    for (const seg of segs) { const hi = seg[0] === '{', txt = seg.replace(/[{}]/g, '');
      c.strokeStyle = 'rgba(10,6,4,0.9)'; c.lineWidth = 12; c.strokeText(txt, x, y);
      c.fillStyle = hi ? '#f7b742' : '#ffffff'; c.fillText(txt, x, y); x += c.measureText(txt).width; }
    c.textAlign = 'center';
  });
  c.font = `700 24px ${FONT}`; c.fillStyle = 'rgba(255,255,255,0.9)'; c.textAlign = 'center'; c.fillText(HANDLE.toUpperCase(), 360, 1150);
  c.restore();
}

window.renderFrame = function (t) {
  if (t < window.coverDur()) { drawCover(); return; }
  t -= window.coverDur();
  const SCENES = window.SCENES;
  const sc = SCENES.find(s => t >= s.a && t < s.b) || SCENES[SCENES.length - 1];
  const lt = t - sc.a, len = sc.b - sc.a;
  c.save();
  const [z0, z1] = sc.zoom || [1.0, 1.1], [fx, fy] = sc.focus || [360, 700], z = lerp(z0, z1, ease(lt / len));
  c.translate(fx, fy); c.scale(z, z); c.translate(-fx, -fy);
  if (!sc.end) c.translate(0, -180);
  sc.draw(t, lt * (sc.warp || 1));
  c.restore();
  for (const [s0, s1, lines] of sc.subs) if (lt >= s0 && lt < s1) subtitle(lines, Math.min((lt - s0) / 0.25, (s1 - lt) / 0.2));
  if (!sc.end) watermark();
  if (!sc.end && window.TOPLINE) topline(window.TOPLINE);
  // fade transitions
  const last = sc === SCENES[SCENES.length - 1];
  const f = sc.cut ? (last ? (len - lt) / 0.6 : 1) : Math.min(lt / 0.3, (len - lt) / 0.3);
  if (f < 1) { c.fillStyle = `rgba(0,0,0,${1 - clamp(f)})`; c.fillRect(0, 0, W, H); }
};

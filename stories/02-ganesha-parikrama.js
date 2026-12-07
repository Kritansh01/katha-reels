// Story #2: Ganesha's parikrama
// ---------- scenes ----------
// Each: [start, end, draw(lt, t), subtitles: [[start, end, lines]]]
function kailashBase(t, lt) {
  sky(t, 'night'); cloud(60 + t * 6, 170, 0.9); cloud(470 - t * 4, 240, 0.7);
  halo(360, 470, 95, t);
  kailash(360, 900, 420, 520); kailash(90, 900, 220, 260); kailash(660, 900, 200, 240);
  ground(880, '#1c2238', '#0b0e1a');
}
function parents(x, y, t, s = 1, bless = 0) {
  rr(x - 150 * s, y - 14 * s, 300 * s, 26 * s, 10, '#3b3550');
  figure({ ...PARVATI, x: x + 60 * s, y, s: s * 0.95, seated: true, facing: -1, aura: 0.25, armFront: -0.2 - bless * 1.6 });
  figure({ ...SHIVA, x: x - 60 * s, y, s, seated: true, aura: 0.25, armFront: -0.3 - bless * 1.7 });
}
window.SCENES = [
  { a: 0, b: 4.6, draw(t, lt) {
      kailashBase(t, lt); parents(360, 960, t);
      figure({ ...GANESH, x: 150, y: 1100, s: 1.05, walk: null }); mouse(80, 1110, 0.9);
      figure({ ...KARTIK, x: 575, y: 1100, s: 1.05, facing: -1 }); peacock(670, 1080, t, 0.45, -1, false);
      diya(250, 975, t); diya(470, 975, t);
    }, subs: [[0.3, 4.4, ['एक दिन शिव-पार्वती ने', 'अपने दोनों पुत्रों की {परीक्षा ली।}']]] },
  { a: 4.6, b: 9.2, zoom: [1.08, 1.22], focus: [360, 860 - 180], draw(t, lt) {
      kailashBase(t, lt); parents(360, 960, t, 1, ease((lt - 0.4) / 0.6) * 0.5);
      figure({ ...GANESH, x: 150, y: 1100, s: 1.05 }); figure({ ...KARTIK, x: 575, y: 1100, s: 1.05, facing: -1 });
    }, subs: [[0.15, 2.35, ['"जो सबसे पहले', '{पूरे संसार की परिक्रमा} करेगा,']], [2.4, 4.5, ['वही {विजेता} होगा।"']]] },
  { a: 9.2, b: 13.6, draw(t, lt) {
      sky(t, 'dusk'); halo(560, 440, 80, t, '#ffc070');
      const off = lt * 260;
      cloud(((900 - lt * 160) % 1100) - 200, 420, 1.1, '#3a2c4e'); cloud(((500 - lt * 120) % 1100) - 200 + 300, 300, 0.8, '#3a2c4e');
      hills(860, '#2b1f3d', 140, off * 0.4, 1); hills(930, '#1e1630', 90, off * 0.8, 3);
      water(930, t, off);
      const k = lt / 4.4; const px = lerp(800, -260, ease(k * 0.95)), py = 650 + Math.sin(lt * 3) * 18 - k * 60;
      peacock(px, py, t, 1.15, -1, true);
    }, subs: [[0.25, 4.2, ['कार्तिकेय तुरंत अपने', '{मोर} पर उड़ चले।']]] },
  { a: 13.6, b: 18.4, draw(t, lt) {
      sky(t, 'ember'); halo(360, 480, 95, t);
      hills(900, '#2a1216', 120, 0, 2); ground(880, '#2a1614', '#0f0807');
      tree(90, 900, 1); tree(640, 900, 0.9);
      const cx = 360, cy = 1010, rx = 250, ry = 70; const a = Math.PI * 0.5 + (lt / 4.6) * Math.PI * 2;
      const gx = cx + Math.cos(a) * rx, gy = cy + Math.sin(a) * ry, behind = Math.sin(a) < 0, dir = -Math.sin(a) >= 0 ? 1 : -1;
      c.strokeStyle = 'rgba(255,200,120,0.18)'; c.setLineDash([6, 10]); c.lineWidth = 3; c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, 7); c.stroke(); c.setLineDash([]);
      const g = { ...GANESH, x: gx, y: gy, s: behind ? 0.82 : 1, walk: lt * 9, facing: -dir };
      if (behind) figure(g);
      parents(360, 990, t, 0.95);
      if (!behind) figure(g);
    }, subs: [[0.2, 4.5, ['पर गणेश जी ने', '{माता-पिता की परिक्रमा} की।']]] },
  { a: 18.4, b: 23.4, zoom: [1.0, 1.08], focus: [360, 900 - 180], draw(t, lt) {
      kailashBase(t, lt);
      glow(360, 880, 380, 'rgba(255,190,90,0.25)', ease(lt / 1.5));
      parents(360, 960, t, 1, ease((lt - 0.3) / 0.8));
      c.save(); c.translate(330, 1175); c.rotate(-0.12 * ease(lt / 0.8)); c.translate(-330, -1175);
      figure({ ...GANESH, x: 330, y: 1175, s: 1.05, armFront: -1.2, armBack: -1.0, aura: 0.3 }); c.restore();
      mouse(215, 1185, 0.9);
      const kx = lerp(900, 560, ease((lt - 1.6) / 1.6)); peacock(kx, 1110 - 40 * (1 - ease((lt - 1.6) / 1.6)), t, 0.6, -1, true);
      for (const p of PETALS) { const yy = ((lt * 140 * p.s + p.d * 300) % 1400) - 120; c.globalAlpha = ease(lt / 1); ell(p.x + Math.sin(lt * 2 + p.w) * 20, yy, 6, 3.5, '#f39a2e', lt * 2 + p.w); } c.globalAlpha = 1;
    }, subs: [[0.3, 2.5, ['क्योंकि उनके लिए']], [2.55, 4.9, ['{माता-पिता ही पूरा संसार} थे।']]] },
  { a: 23.4, b: 26, end: true, draw(t, lt) {
      sky(t, 'night'); halo(360, 520, 120, t);
      c.save(); c.globalAlpha = ease(lt / 0.5); c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = `700 46px ${FONT}`; c.fillStyle = '#fff'; c.fillText('ऐसी और कथाओं के लिए', 360, 820);
      c.font = `700 58px ${FONT}`; c.fillStyle = '#f7b742'; c.fillText('Follow करें ♥', 360, 895);
      c.font = `700 26px ${FONT}`; c.fillStyle = '#ddd'; c.fillText(HANDLE.toUpperCase(), 360, 965); c.restore();
    }, subs: [] },
];
window.DURATION = 26;

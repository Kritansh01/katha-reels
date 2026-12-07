// Story #2 (1 minute): Ganesha's parikrama and the divine fruit
function kailashBase(t) {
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
function mango(x, y, s = 1) {
  glow(x, y, 70 * s, 'rgba(255,210,90,0.6)');
  c.save(); c.translate(x, y); c.scale(s, s); c.rotate(0.3);
  ell(0, 0, 22, 28, '#f6b733'); ell(-6, -8, 8, 10, 'rgba(255,255,255,0.35)'); ell(12, -30, 13, 5, '#3f9a4a', -0.5);
  c.restore();
}
function bubble(x, y, txt, k) {
  if (k <= 0) return; c.save(); c.globalAlpha = ease(k);
  ell(x - 70, y + 90, 8, 8, '#f4f1e0'); ell(x - 45, y + 60, 13, 13, '#f4f1e0');
  ell(x, y, 62, 50, '#f4f1e0');
  c.font = `700 64px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#c2283a'; c.fillText(txt, x, y + 4);
  c.restore();
}
function bigNumber(txt, k) {
  c.save(); c.globalAlpha = ease(k); c.font = `700 120px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.lineWidth = 12; c.strokeStyle = 'rgba(20,8,4,0.85)'; c.strokeText(txt, 360, 520); c.fillStyle = '#f7b742'; c.fillText(txt, 360, 520); c.restore();
}
function petals(lt) { for (const p of PETALS) { const yy = ((lt * 140 * p.s + p.d * 300) % 1400) - 120; c.globalAlpha = ease(lt / 1); ell(p.x + Math.sin(lt * 2 + p.w) * 20, yy + 180, 6, 3.5, '#f39a2e', lt * 2 + p.w); } c.globalAlpha = 1; }
const NAMASTE = { armFront: -0.85, armBack: -0.75 };

const S = [
  // 1. Narada arrives on Kailash with a divine fruit
  { d: 6, draw(t, lt) {
      kailashBase(t); parents(300, 960, t);
      const k = ease(lt / 2.6), nx = lerp(820, 560, k);
      figure({ ...NARADA, x: nx, y: 1100, s: 1.05, facing: -1, walk: k < 1 ? lt * 8 : null, armFront: lt > 3 ? -1.4 : undefined });
      if (lt > 3) mango(nx - 70, 905 + Math.sin(lt * 3) * 4, 1);
    }, subs: [[0, 0, ['एक दिन {नारद मुनि} कैलाश पहुँचे,']], [0, 0, ['और शिव जी को एक {दिव्य फल} भेंट किया।']]] },
  // 2. both sons want the fruit
  { d: 4, draw(t, lt) {
      kailashBase(t);
      mango(360, 820 + Math.sin(lt * 3) * 8, 1.4);
      const r = ease(lt / 1.2);
      figure({ ...GANESH, x: 190, y: 1100, s: 1.1, armFront: lerp(0, -1.9, r) }); mouse(90, 1110, 0.9);
      figure({ ...KARTIK, x: 540, y: 1100, s: 1.1, facing: -1, armFront: lerp(0, -1.9, r) });
    }, subs: [[0, 0, ['{गणेश} और {कार्तिकेय},', 'दोनों को वो फल चाहिए था।']]] },
  // 3. Shiva sets the challenge
  { d: 8, zoom: [1.08, 1.25], focus: [360, 680], draw(t, lt) {
      kailashBase(t); parents(360, 960, t, 1, ease((lt - 0.5) / 0.6) * 0.5);
      mango(360, 760, 0.8);
      figure({ ...GANESH, x: 150, y: 1100, s: 1.05 }); figure({ ...KARTIK, x: 575, y: 1100, s: 1.05, facing: -1 });
    }, subs: [[0, 0, ['तब शिव जी ने कहा,']], [0, 0, ['"जो सबसे पहले', '{पूरे संसार के तीन चक्कर} लगाएगा,']], [0, 0, ['फल {उसी का} होगा।"']]] },
  // 4. Kartikeya takes off on his peacock
  { d: 5, draw(t, lt) {
      kailashBase(t);
      figure({ ...GANESH, x: 170, y: 1100, s: 1.05, facing: 1 }); mouse(80, 1110, 0.9);
      const k = ease((lt - 1.2) / 3.5);
      peacock(lerp(470, 980, k), lerp(1060, 420, k) + Math.sin(lt * 5) * 6 * k, t, 0.8, 1, true);
    }, subs: [[0, 0, ['कार्तिकेय तुरंत अपने {मोर} पर बैठे,']], [0, 0, ['और आकाश में {उड़ चले।}']]] },
  // 5. flying over seas, mountains and forests
  { d: 5, draw(t, lt) {
      sky(t, 'dusk'); halo(560, 440, 80, t, '#ffc070');
      const off = lt * 260;
      cloud(((900 - lt * 160) % 1100) - 200, 420, 1.1, '#3a2c4e');
      hills(860, '#2b1f3d', 140, off * 0.4, 1); hills(930, '#1e1630', 90, off * 0.8, 3);
      water(930, t, off);
      const k = lt / 5; peacock(lerp(820, -260, ease(k * 0.95)), 650 + Math.sin(lt * 3) * 18 - k * 60, t, 1.15, -1, true);
    }, subs: [[0, 0, ['समुद्र, पर्वत, जंगल...', 'वे सब {पार करते गए।}']]] },
  // 6. Ganesha thinks
  { d: 5, draw(t, lt) {
      kailashBase(t);
      figure({ ...GANESH, x: 300, y: 1100, s: 1.15, seated: true, armFront: -0.6 + Math.sin(lt * 2) * 0.1 });
      mouse(430, 1105, 1.1);
      bubble(470, 760, lt < 2.6 ? '?' : '!', Math.min(lt / 0.4, 1));
    }, subs: [[0, 0, ['उधर गणेश जी ने', 'अपने छोटे-से {मूषक} को देखा,']], [0, 0, ['और कुछ {सोचने} लगे।']]] },
  // 7. Ganesha bows to his parents
  { d: 5, draw(t, lt) {
      kailashBase(t); parents(360, 960, t);
      c.save(); c.translate(590, 1130); c.rotate(-0.15 * ease(lt / 0.8)); c.translate(-590, -1130);
      figure({ ...GANESH, x: 590, y: 1130, s: 1.05, facing: -1, ...NAMASTE }); c.restore();
      mouse(670, 1140, 0.9);
    }, subs: [[0, 0, ['फिर उन्होंने {माता-पिता को प्रणाम} किया,']]] },
  // 8. three parikramas
  { d: 7, draw(t, lt) {
      sky(t, 'ember'); halo(360, 480, 95, t);
      hills(900, '#2a1216', 120, 0, 2); ground(880, '#2a1614', '#0f0807');
      tree(90, 900, 1); tree(640, 900, 0.9);
      const loops = clamp(lt / 6.6) * 3, a = Math.PI * 0.5 + loops * Math.PI * 2;
      const cx = 360, cy = 1010, rx = 250, ry = 70;
      const gx = cx + Math.cos(a) * rx, gy = cy + Math.sin(a) * ry, behind = Math.sin(a) < 0, dir = -Math.sin(a) >= 0 ? 1 : -1;
      c.strokeStyle = 'rgba(255,200,120,0.18)'; c.setLineDash([6, 10]); c.lineWidth = 3; c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, 7); c.stroke(); c.setLineDash([]);
      const g = { ...GANESH, x: gx, y: gy, s: behind ? 0.82 : 1, walk: lt * 9, facing: -dir };
      if (behind) figure(g);
      parents(360, 990, t, 0.95);
      if (!behind) figure(g);
      const n = Math.min(3, Math.floor(loops) + 1); bigNumber(['१', '२', '३'][n - 1], Math.min(1, (loops % 1) / 0.15 + (loops >= 3 ? 1 : 0)));
    }, subs: [[0, 0, ['और उनके चारों ओर', '{तीन परिक्रमा} कर लीं।']]] },
  // 9. Shiva asks why
  { d: 5, zoom: [1.05, 1.15], focus: [360, 700], draw(t, lt) {
      kailashBase(t); parents(360, 960, t, 1, 0.35);
      figure({ ...GANESH, x: 590, y: 1130, s: 1.05, facing: -1, ...NAMASTE });
    }, subs: [[0, 0, ['शिव जी ने पूछा,', '"तुमने {संसार का चक्कर} क्यों नहीं लगाया?"']]] },
  // 10. Ganesha's answer
  { d: 5, draw(t, lt) {
      kailashBase(t);
      glow(360, 880, 380, 'rgba(255,190,90,0.3)', ease(lt / 1.5));
      parents(360, 960, t);
      figure({ ...GANESH, x: 580, y: 1130, s: 1.1, facing: -1, aura: 0.25 + 0.2 * ease(lt / 2), ...NAMASTE });
    }, subs: [[0, 0, ['गणेश जी बोले,', '"{माता-पिता ही} मेरा पूरा संसार हैं।"']]] },
  // 11. blessing, the fruit, Kartikeya returns
  { d: 7, draw(t, lt) {
      kailashBase(t);
      glow(360, 880, 380, 'rgba(255,190,90,0.3)');
      parents(360, 960, t, 1, ease((lt - 0.3) / 0.8));
      figure({ ...GANESH, x: 150, y: 1130, s: 1.05, aura: 0.35, armFront: -1.6 });
      const mk = ease((lt - 0.8) / 1.4); mango(lerp(300, 215, mk), lerp(840, 990, mk), 0.9);
      const kk = ease((lt - 3.4) / 1.6);
      if (lt > 3.4) peacock(lerp(900, 620, kk), lerp(700, 1090, kk), t, 0.55, -1, kk < 1);
      if (kk >= 1) figure({ ...KARTIK, x: 570, y: 1130, s: 0.95, facing: -1, ...NAMASTE });
      petals(lt);
    }, subs: [[0, 0, ['शिव-पार्वती {प्रसन्न} हुए,', 'और फल {गणेश जी} को मिला।']], [0, 0, ['कार्तिकेय लौटे, तो उन्होंने भी', 'ये {सत्य} माना।']]] },
  // 12. the moral
  { d: 5, draw(t, lt) {
      sky(t, 'night'); halo(360, 560, 150, t, '#ffd27a', 1.3);
      glow(360, 1000, 300, 'rgba(255,200,110,0.3)');
      parents(360, 1000, t, 0.85, 0.6);
      figure({ ...GANESH, x: 560, y: 1140, s: 0.95, facing: -1, aura: 0.3, ...NAMASTE });
      petals(lt);
    }, subs: [[0, 0, ['{माता-पिता की सेवा} ही', 'सबसे बड़ा तीर्थ है।']]] },
  // end card
  { d: 3, end: true, outro: 'ऐसी और कथाओं के लिए, फॉलो करें कथा संस्कार।', draw(t, lt) {
      sky(t, 'night'); halo(360, 520, 120, t);
      c.save(); c.globalAlpha = ease(lt / 0.5); c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = `700 46px ${FONT}`; c.fillStyle = '#fff'; c.fillText('ऐसी और कथाओं के लिए', 360, 820);
      c.font = `700 58px ${FONT}`; c.fillStyle = '#f7b742'; c.fillText('Follow करें ♥', 360, 895);
      c.font = `700 26px ${FONT}`; c.fillStyle = '#ddd'; c.fillText(HANDLE.toUpperCase(), 360, 965); c.restore();
    }, subs: [] },
];
// lay scenes out end to end; without a voiceover each subtitle gets an equal share of its scene
let _t = 0;
for (const sc of S) {
  sc.a = _t; sc.b = _t + sc.d; _t = sc.b;
  const n = sc.subs.length, slot = (sc.d - 0.4) / Math.max(n, 1);
  sc.subs.forEach((sb, i) => { sb[0] = 0.3 + i * slot; sb[1] = 0.3 + (i + 1) * slot - 0.1; });
}
window.SCENES = S;
window.DURATION = _t;

window.COVER = { kicker: 'गणेश जी की कथा', lines: ['{बिना दौड़े} कैसे', 'जीते गणेश जी?'], bg: [10, 2],
  draw() {
    sky(5, 'ember'); halo(360, 820, 150, 2, '#ffd27a', 1.3);
    hills(1120, '#2a1216', 90, 0, 2); ground(1100, '#2a1614', '#0f0807');
    peacock(600, 700, 2, 0.5, 1, true);
    c.save(); c.translate(360, 1230); c.scale(1.45, 1.45); c.translate(-360, -1230);
    figure({ ...GANESH, x: 360, y: 1230, s: 1, aura: 0.4, armFront: -1.9 }); c.restore();
    mango(450, 905, 1.3); mouse(220, 1235, 1.2);
  } };

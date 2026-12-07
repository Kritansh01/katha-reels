// Story #5: Bal Hanuman swallows the sun (and how he got the name Hanuman)
THEMES.dawn = ['#2a1440', '#b34a3a', '#f0a050'];
THEMES.dark = ['#05060c', '#0c0d18', '#141625'];

function vajra(x, y, rot, s = 1) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  glow(0, 0, 70, 'rgba(255,230,140,0.6)');
  rr(-5, -34, 10, 68, 4, GOLD); c.fillStyle = GOLD;
  for (const k of [-1, 1]) { c.beginPath(); c.moveTo(0, k * 30); c.lineTo(-14, k * 46); c.lineTo(0, k * 62); c.lineTo(14, k * 46); c.closePath(); c.fill(); }
  ell(0, 0, 9, 9, '#d23b3b'); c.restore();
}
function flyer(x, y, rot, t, extra = {}) {
  c.save(); c.translate(x, y); c.rotate(rot);
  c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 3;
  for (let i = 0; i < 5; i++) { const xx = -40 + i * 18, y0 = 90 + ((t * 400 + i * 37) % 60), L = 30 + (i % 3) * 14; c.beginPath(); c.moveTo(xx, y0); c.lineTo(xx, y0 + L); c.stroke(); }
  figure({ ...BAL_HANUMAN, x: 0, y: 60, s: 0.9, armFront: -2.9, armBack: -2.7, t, ...extra });
  c.restore();
}
function forest(t) { hills(940, '#1c1530', 120, 0, 4); ground(1000, '#1f1a1a', '#0a0808'); tree(80, 1010, 1.1); tree(650, 1010, 1); tree(560, 990, 0.7); }

window.SCENES = [
  { a: 0, b: 4.5, draw(t, lt) {
      sky(t, 'night'); glow(560, 380, 120, 'rgba(220,230,255,0.25)'); ell(560, 380, 38, 38, '#e8ecf8'); ell(575, 372, 34, 34, '#0f1530');
      forest(t);
      figure({ ...ANJANA, x: 230, y: 1090, seated: true, s: 0.95, armFront: 0.4 });
      const rub = Math.sin(lt * 6) * 0.25;
      figure({ ...BAL_HANUMAN, x: 430, y: 1090, s: 0.85, seated: true, facing: -1, armFront: -0.9 + rub, t });
    }, subs: [[0.3, 4.3, ['बचपन में एक सुबह,', '{बाल हनुमान} को ज़ोर की भूख लगी।']]] },

  { a: 4.5, b: 9, draw(t, lt) {
      sky(t, 'dawn');
      const sy = lerp(1000, 640, ease(lt / 2.2));
      halo(500, sy, 90, t, '#ff7a3a', 1.2);
      forest(t);
      const point = ease((lt - 1.8) / 0.6);
      figure({ ...BAL_HANUMAN, x: 250, y: 1090, s: 0.95, armFront: lerp(-0.2, -2.3, point), mouth: point, t });
    }, subs: [[0.2, 2.35, ['उगता हुआ {लाल सूरज} देखकर,']], [2.4, 4.4, ['उन्हें लगा ये कोई {पका हुआ फल} है!']]] },

  { a: 9, b: 13.5, draw(t, lt) {
      sky(t, 'dawn');
      halo(560, lerp(520, 470, lt / 4.5), lerp(80, 130, lt / 4.5), t, '#ff8a3a', 1.2);
      for (let i = 0; i < 5; i++) cloud(((i * 170 + 40) % 760) - 60, ((lt * 260 + i * 260) % 1300) + 100, 0.9, 'rgba(255,220,200,0.35)');
      const k = ease(lt / 4.5);
      flyer(lerp(150, 330, k), lerp(1150, 860, k) + Math.sin(lt * 4) * 10, 0.6, t);
    }, subs: [[0.25, 4.3, ['एक छलाँग लगाई,', 'और {आकाश में उड़ चले!}']]] },

  { a: 13.5, b: 18.5, draw(t, lt) {
      const gulp = ease((lt - 1.6) / 1.0), dark = ease((lt - 2.4) / 0.8);
      sky(t, 'dawn');
      const hx = lerp(200, 250, ease(lt / 1.6)), hy = 900;
      const mx = hx + 30, my = hy - 150;
      if (gulp < 1) halo(lerp(480, mx, gulp), lerp(560, my, gulp), lerp(170, 6, gulp), t, '#ff9a3a', 1.3);
      c.fillStyle = `rgba(3,4,10,${0.85 * dark})`; c.fillRect(0, 0, W, H + 400);
      if (dark > 0) glow(hx, hy - 120, 200, 'rgba(255,170,70,0.5)', dark);
      flyer(hx, hy, 0.25, t, { mouth: gulp < 1 ? Math.min(1, lt / 1.2) : 0.3, aura: 0.35 * dark });
    }, subs: [[0.2, 2.5, ['और उस {सूर्य को निगल लिया!}']], [2.6, 4.9, ['पूरी सृष्टि में {अँधेरा} छा गया।']]] },

  { a: 18.5, b: 23.5, draw(t, lt) {
      sky(t, 'dark');
      const out = ease((lt - 2.4) / 1.2);
      if (out > 0) halo(lerp(260, 520, out), lerp(760, 520, out), lerp(6, 90, out), t, '#ffb84a', out);
      // Indra on a cloud
      cloud(410, 700, 1.4, '#cfd4e6'); cloud(470, 690, 1.1, '#e4e8f4');
      const throwK = ease((lt - 0.5) / 0.6);
      figure({ ...INDRA, x: 520, y: 690, s: 0.95, facing: -1, armFront: lerp(-0.3, -2.6, throwK) + ease((lt - 1.1) / 0.2) * 1.6, item: lt < 1.2 ? 'vajra' : null, aura: 0.3 });
      // vajra flight and hit
      const fk = clamp((lt - 1.2) / 0.7);
      if (lt >= 1.2 && fk < 1) vajra(lerp(470, 280, fk), lerp(560, 760, fk), lt * 14, 0.9);
      const hit = lt >= 1.9;
      if (hit) { const fl = clamp(1 - (lt - 1.9) / 0.4); c.fillStyle = `rgba(255,250,220,${0.8 * fl})`; c.fillRect(0, 0, W, H + 400); }
      const fall = ease((lt - 1.9) / 1.6);
      flyer(240 - fall * 40, 860 + fall * 260, 0.25 + fall * 1.8, t, { mouth: 0 });
    }, subs: [[0.2, 2.4, ['तब देवराज इंद्र ने', '{वज्र} चला दिया,']], [2.5, 4.9, ['जो उनकी {हनु} (ठुड्डी) पर लगा।'], 'जो उनकी हनु, यानी ठुड्डी पर लगा।']] },

  { a: 23.5, b: 28, draw(t, lt) {
      sky(t, 'dawn'); halo(360, 520, 100, t, '#ffd27a', 1.2);
      forest(t);
      glow(360, 980, 300, 'rgba(255,200,110,0.35)', ease(lt / 1.2));
      figure({ ...BAL_HANUMAN, x: 360, y: 1090, s: 1.05, aura: 0.35, armFront: -1.2, armBack: -1.1, t });
      figure({ ...INDRA, x: 560, y: 1090, s: 0.9, facing: -1, armFront: -1.6, item: null });
      figure({ ...ANJANA, x: 170, y: 1090, s: 0.9, armFront: -1.0 });
      for (const p of PETALS) { const yy = ((lt * 140 * p.s + p.d * 300) % 1400) - 120; c.globalAlpha = ease(lt / 1); ell(p.x + Math.sin(lt * 2 + p.w) * 20, yy + 180, 6, 3.5, '#f39a2e', lt * 2 + p.w); } c.globalAlpha = 1;
    }, subs: [[0.3, 4.3, ['तभी से उनका नाम पड़ा,', '{हनुमान}।']]] },

  { a: 28, b: 30.5, end: true, outro: 'ऐसी और कथाओं के लिए, फॉलो करें कथा संस्कार।', draw(t, lt) {
      sky(t, 'night'); halo(360, 520, 120, t);
      c.save(); c.globalAlpha = ease(lt / 0.5); c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = `700 46px ${FONT}`; c.fillStyle = '#fff'; c.fillText('ऐसी और कथाओं के लिए', 360, 820);
      c.font = `700 58px ${FONT}`; c.fillStyle = '#f7b742'; c.fillText('Follow करें ♥', 360, 895);
      c.font = `700 26px ${FONT}`; c.fillStyle = '#ddd'; c.fillText(HANDLE.toUpperCase(), 360, 965); c.restore();
    }, subs: [] },
];
window.DURATION = 30.5;
// cover: background from scene 3 (flight to the sun), 3.5s in
window.COVER = { kicker: 'बाल हनुमान की कथा', lines: ['जब {सूर्य} को ही', 'निगल गए हनुमान!'], bg: [2, 3.5],
  draw() {
    sky(5, 'dawn'); halo(490, 830, 160, 2, '#ff8a3a', 1.4);
    cloud(40, 1080, 1.2, 'rgba(255,220,200,0.35)'); cloud(500, 1150, 1, 'rgba(255,220,200,0.3)');
    c.save(); c.translate(0, 150); c.scale(1.5, 1.5); flyer(110, 500, 0.7, 2, { mouth: 1 }); c.restore();
  } };

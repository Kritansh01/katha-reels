// Story: Vishnu worships Shiva with 1000 lotuses, one hidden by Shiva; Vishnu offers his lotus-like eye; receives Sudarshana, called Kamalanayana (Shiva Purana, Koti Rudra Samhita ch. 34-35)
THEMES.kailash = ['#0a1024', '#1a2a50', '#3a4a7a'];
THEMES.ember = ['#1a0b0f', '#4a1a1c', '#6b2a22'];
THEMES.dawn = ['#1a1020', '#5a2a3a', '#d07a3a'];
const VISHNU = { skin: '#4a7ac8', robe: '#f2b53a', robe2: '#f4d060', crown: true };
const DAITYA = { skin: '#4a3a5a', robe: '#8a1a1a', robe2: '#5a1010', crown: true, item: 'gada' };
window.TOPLINE = 'विष्णु ने चढ़ाई {आंख}? 😱';

function lotus(x, y, s = 1, col = '#f07aa0') { c.save(); c.translate(x, y); c.scale(s, s); for (const a of [-0.9, -0.45, 0, 0.45, 0.9]) { c.save(); c.rotate(a); ell(0, -16, 8, 18, col); c.restore(); } ell(0, 0, 22, 6, '#2a8a4a'); c.restore(); }
function linga(x, y, s = 1, t = 0) { c.save(); c.translate(x, y); c.scale(s, s); glow(0, -90, 140, 'rgba(180,200,255,0.35)'); ell(0, -8, 110, 26, '#5a5a6a'); c.fillStyle = '#4a4a5a'; c.beginPath(); c.moveTo(-110, -8); c.lineTo(130, -8); c.lineTo(110, 12); c.lineTo(-110, 12); c.fill();
  rr(-44, -150, 88, 150, 44, '#3a3a4a'); for (let i = 0; i < 3; i++) rr(-34, -120 + i * 14, 68, 5, 2, '#e8e0d0'); ell(0, -106, 6, 6, '#d23b3b'); c.restore(); }
function pile(x, y, n, t) { for (let i = 0; i < n; i++) lotus(x + ((i * 37) % 160) - 80, y - Math.floor(i / 5) * 14, 0.8); }
function chakra(x, y, r, t, k = 1) { if (k <= 0) return; c.save(); c.globalAlpha = k; glow(x, y, r * 2.4, 'rgba(255,210,100,0.6)'); c.translate(x, y); c.rotate(t * 6); c.strokeStyle = '#f7c040'; c.lineWidth = 8; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke();
  for (let i = 0; i < 12; i++) { c.save(); c.rotate(i * Math.PI / 6); c.fillStyle = '#f7c040'; c.beginPath(); c.moveTo(r - 4, -8); c.lineTo(r + 18, 0); c.lineTo(r - 4, 8); c.fill(); rr(-2, 0, 4, r, 2, '#e0a020'); c.restore(); } ell(0, 0, 12, 12, '#f2b53a'); c.restore(); }
function shake(lt, at, amt = 12, d = 0.35) { if (lt > at && lt < at + d) c.translate((Math.random() - 0.5) * amt, (Math.random() - 0.5) * amt); }
function flash(lt, at, col = 'rgba(255,250,230,0.6)') { if (lt > at && lt < at + 0.25) { c.fillStyle = col; c.fillRect(0, 0, W, H + 400); } }
function temple(t) { sky(t, 'kailash'); kailash(360, 940, 760, 360); ground(1000, '#1a2030', '#06080e'); }

const S = [
  { d: 5, draw(t, lt) { // hook
      temple(t); linga(220, 1080, 0.9, t); figure({ ...VISHNU, x: 500, y: 1110, s: 1.25, facing: -1, armFront: -2.2, eyes: 'closed', aura: 0.5 }); const k = clamp((lt - 2.4) / 0.4);
      chakra(500, 780, 60, t, k); flash(lt, 2.4);
    }, subs: [[0, 0, ['भगवान विष्णु ने, शिव जी को', 'अपनी {आंख} चढ़ा दी थी!']], [0, 0, ['और बदले में मिला,', '{सुदर्शन चक्र!}']]] },
  { d: 4.5, draw(t, lt) { // losing to daityas
      sky(t, 'ember'); halo(360, 430, 80, t, '#ff7a4a', 0.7); ground(1000, '#2a1410', '#0a0604'); shake(lt, 0.4);
      for (const [x, s] of [[430, 1.1], [580, 1.05]]) figure({ ...DAITYA, x, y: 1110, s, facing: -1, armFront: -2 }); figure({ ...VISHNU, x: 200, y: 1110, s: 1.1, armFront: -0.6, eyes: 'down' });
    }, subs: [[0, 0, ['दैत्यों से परेशान होकर विष्णु जी,', '{शिव की पूजा} करने बैठे।']]] },
  { d: 5, draw(t, lt) { // 1000 lotuses
      temple(t); linga(360, 1080, 1, t); figure({ ...VISHNU, x: 560, y: 1110, s: 1.05, facing: -1, seated: true, armFront: -1.3, eyes: 'closed' }); pile(360, 1030, Math.min(20, Math.floor(lt * 5)), t);
      lotus(lerp(530, 380, (lt * 1.5) % 1), lerp(980, 1020, (lt * 1.5) % 1), 0.9);
    }, subs: [[0, 0, ['रोज़ चढ़ाते {हज़ार कमल},', 'शिव का एक-एक नाम लेकर।']]] },
  { d: 4.5, draw(t, lt) { // Shiva hides one
      temple(t); linga(360, 1080, 1, t); pile(360, 1030, 20, t); const k = clamp((lt - 1) / 1.2);
      c.save(); c.globalAlpha = 0.85; figure({ ...SHIVA, x: 160, y: 1110, s: 1.1, armFront: -1.4, aura: 0.4 }); c.restore(); lotus(lerp(300, 180, k), lerp(1000, 900, k), 1.1); c.save(); c.globalAlpha = k; c.font = `700 40px ${FONT}`; c.fillStyle = '#9ad0ff'; c.textAlign = 'center'; c.fillText('🤫', 180, 820); c.restore();
    }, subs: [[0, 0, ['एक दिन शिव ने परीक्षा ली,', 'और {एक कमल छिपा} दिया!']]] },
  { d: 6.5, draw(t, lt) { // offers his eye (shown as light)
      temple(t); linga(300, 1080, 1, t); const k = clamp((lt - 3.2) / 1);
      figure({ ...VISHNU, x: 540, y: 1110, s: 1.15, facing: -1, seated: true, armFront: lt > 3 ? -2.6 : -1.0, eyes: lt > 3 ? 'closed' : null, aura: 0.4 });
      if (k > 0) { const x = lerp(530, 310, k), y = lerp(900, 1000, k); glow(x, y, 70, 'rgba(160,220,255,0.8)'); lotus(x, y, 1.1, '#bfe8ff'); } flash(lt, 3.2, 'rgba(200,230,255,0.4)');
    }, subs: [[0, 0, ['कमल कम पड़ा, तो विष्णु बोले,', 'मेरी आंखें भी तो {कमल जैसी} हैं।']], [0, 0, ['और उन्होंने अपनी {आंख}', 'शिव को अर्पित कर दी!']]] },
  { d: 6.5, draw(t, lt) { // Shiva gives Sudarshana
      sky(t, 'dawn'); halo(360, 470, 100, t, '#ffd27a', 1.1); kailash(360, 940, 760, 360); ground(1000, '#2a2030', '#0a0810');
      figure({ ...SHIVA, x: 220, y: 1110, s: 1.2, armFront: -1.5, aura: 0.6 }); figure({ ...VISHNU, x: 520, y: 1110, s: 1.15, facing: -1, armFront: -2.2, aura: 0.5 });
      const k = clamp((lt - 0.8) / 1); chakra(lerp(300, 505, k), lerp(880, 800, k), 50, t, k); flash(lt, 0.8);
    }, subs: [[0, 0, ['शिव प्रसन्न हुए, आंख लौटाई,', 'और दिया {सुदर्शन चक्र!}']], [0, 0, ['तभी से विष्णु कहलाए,', '{कमलनयन।}']]] },
  { d: 4, end: true, outro: 'ये कथा उस दोस्त को भेजिए जो महादेव का भक्त है, और फॉलो करें कथा संस्कार।', draw(t, lt) {
      sky(t, 'night'); halo(360, 520, 120, t);
      c.save(); c.globalAlpha = ease(lt / 0.5); c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = `700 40px ${FONT}`; c.fillStyle = '#fff'; c.fillText('महादेव के भक्त दोस्त को भेजिए 🔱', 360, 800);
      c.font = `700 58px ${FONT}`; c.fillStyle = '#f7b742'; c.fillText('Follow करें ♥', 360, 885);
      c.font = `700 26px ${FONT}`; c.fillStyle = '#ddd'; c.fillText(HANDLE.toUpperCase(), 360, 955); c.restore();
    }, subs: [] },
];
let _t = 0;
for (const sc of S) { sc.a = _t; sc.b = _t + sc.d; _t = sc.b; const n = sc.subs.length, slot = (sc.d - 0.4) / Math.max(n, 1);
  sc.subs.forEach((sb, i) => { sb[0] = 0.3 + i * slot; sb[1] = 0.3 + (i + 1) * slot - 0.1; }); }
window.SCENES = S; window.DURATION = _t;

window.COVER = { kicker: 'शिव पुराण की कथा', lines: ['विष्णु ने शिव को', 'चढ़ाई {आंख!}'], bg: [0, 2],
  draw() { temple(3); linga(220, 1080, 0.9, 3); figure({ ...VISHNU, x: 500, y: 1110, s: 1.25, facing: -1, armFront: -2.2, eyes: 'closed', aura: 0.5 }); chakra(500, 800, 50, 3, 1); } };

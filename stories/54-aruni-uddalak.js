// Story: Aruni lies in the breach of the field all night, becomes Uddalaka (Mahabharata, Adi Parva, Paushya Parva ch. 3)
THEMES.rain = ['#0a0e18', '#1a2232', '#2a3444'];
THEMES.forest = ['#0a1420', '#16303c', '#22424a'];
THEMES.dawn = ['#141030', '#3a2a5a', '#c0704a'];
const DHAUMYA = { skin: '#e8b88a', robe: '#f4f1e0', robe2: '#e8a020', hair: 'bun', beard: true };
const ARUNI = { skin: '#e8b88a', robe: '#f4f1e0', robe2: '#d08a30', hair: 'topknot' };
const SUJATA = { skin: '#f2c9a0', robe: '#2e7d4f', robe2: '#3f9a63', hair: 'long' };
const BABY = { skin: '#e8b88a', robe: '#f4f1e0', robe2: '#e8a020', hair: 'topknot' };
const NAMASTE = { armFront: -0.85, armBack: -0.75 };

function hut(x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s);
  rr(-80, -110, 160, 110, 6, '#7a5230'); rr(-24, -70, 48, 70, 20, '#2a180c');
  c.fillStyle = '#c9a24a'; c.beginPath(); c.moveTo(-110, -100); c.lineTo(0, -190); c.lineTo(110, -100); c.fill(); c.restore(); }
function ashram(t, th = 'forest') { sky(t, th); if (th !== 'rain') halo(560, 430, 80, t, '#ffd27a', 0.9); hills(960, '#152a30', 120, 0, 5); ground(1000, '#1a2a22', '#0a120e'); tree(660, 1010, 1); hut(140, 1010, 0.9); }
function rain(t, k = 1) { if (k <= 0) return; const r = rng(7); c.save(); c.globalAlpha = k; c.strokeStyle = 'rgba(170,200,255,0.55)'; c.lineWidth = 2;
  for (let i = 0; i < 70; i++) { const x = r() * 760, y = (r() * 1400 + t * 900) % 1400 - 60; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 8, y + 30); c.stroke(); } c.restore(); }
function field(t, breach = 1, flow = 1) { sky(t, 'rain'); hills(900, '#141c24', 100, 0, 4);
  c.fillStyle = '#3a4a2a'; c.fillRect(0, 960, W, H + 400 - 960); for (let i = 0; i < 8; i++) { c.strokeStyle = 'rgba(90,120,60,0.6)'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 990 + i * 30); c.lineTo(W, 990 + i * 30); c.stroke(); }
  // flooded side (left), the low embankment (middle), dry field (right)
  const g = c.createLinearGradient(0, 960, 0, 1200); g.addColorStop(0, '#2a4a6e'); g.addColorStop(1, '#16304a'); c.fillStyle = g; c.fillRect(0, 960, 250, 400);
  c.fillStyle = '#6a4a2a'; c.beginPath(); c.moveTo(200, 1110); c.quadraticCurveTo(240, 990, 340, 985); c.quadraticCurveTo(440, 990, 480, 1110); c.fill();
  if (breach > 0) { rr(300, 990, 70, 120 * breach, 8, '#1e3c5c');
    if (flow > 0) { c.save(); c.globalAlpha = flow; c.strokeStyle = 'rgba(170,210,255,0.8)'; c.lineWidth = 4; for (let i = 0; i < 6; i++) { const p = (t * 1.5 + i / 6) % 1; c.beginPath(); c.moveTo(330 + p * 260, 1060 + i * 8); c.quadraticCurveTo(350 + p * 280, 1050 + i * 8, 370 + p * 300, 1064 + i * 8); c.stroke(); }
      const g2 = c.createLinearGradient(370, 0, 720, 0); g2.addColorStop(0, 'rgba(40,80,120,0.7)'); g2.addColorStop(1, 'rgba(40,80,120,0)'); c.fillStyle = g2; c.fillRect(370, 1060, 350 * flow, 60); c.restore(); } } }
function lying(o, k) { c.save(); c.translate(o.x, o.y); c.rotate(-1.5 * k); c.translate(-o.x, -o.y); figure(o); c.restore(); }
function mudBoy(t, k = 1) { lying({ ...ARUNI, x: 440, y: 1035, s: 0.85, eyes: 'closed', armFront: 0.2 }, 1); rr(300, 1025, 150, 26, 12, 'rgba(90,60,30,0.6)'); }
function shiver(lt) { return Math.sin(lt * 40) * 1.5; }
function bigText(txt, k, y = 520, size = 100) { if (k <= 0) return; c.save(); c.globalAlpha = ease(Math.min(1, k)); c.textAlign = 'center'; c.textBaseline = 'middle';
  glow(360, y, 240, 'rgba(255,200,90,0.4)'); c.font = `700 ${size}px ${FONT}`; c.lineWidth = 14; c.strokeStyle = 'rgba(20,8,4,0.9)'; c.strokeText(txt, 360, y); c.fillStyle = '#f7b742'; c.fillText(txt, 360, y); c.restore(); }
function vedas(t, k) { if (k <= 0) return; c.save(); c.globalAlpha = k; const w = ['ऋग्', 'यजुः', 'साम', 'अथर्व']; c.textAlign = 'center'; c.font = `700 40px ${FONT}`;
  w.forEach((s, i) => { const a = i / 4 * 6.28 + t * 0.6, x = 360 + Math.cos(a) * 220, y = 560 + Math.sin(a) * 90; glow(x, y - 12, 60, 'rgba(255,210,120,0.5)'); c.fillStyle = '#f7b742'; c.fillText(s, x, y); }); c.restore(); }

const S = [
  { d: 7, draw(t, lt) { // hook
      const m = ease((lt - 3.6) / 0.6);
      if (m < 1) { field(t, 1, 0); rain(t); c.save(); c.translate(shiver(lt), 0); mudBoy(t); c.restore(); }
      if (m > 0) { c.save(); c.globalAlpha = m; sky(t, 'dawn'); halo(360, 470, 100, t, '#ffd27a', 1.1); ground(1010, '#2a2030', '#0c0a10'); vedas(t, 1); figure({ ...DHAUMYA, ...ARUNI, beard: true, hair: 'bun', x: 360, y: 1110, s: 1.25, seated: true, ...NAMASTE, aura: 0.5 }); c.restore(); }
    }, subs: [[0, 0, ['गुरु की एक आज्ञा के लिए, एक शिष्य', 'पूरी रात {पानी में लेटा} रहा!']], [0, 0, ['और वही बालक बना,', 'उपनिषदों का {महान ऋषि!}'], null, 0.6]] },
  { d: 5, draw(t, lt) { // ashram
      ashram(t); figure({ ...DHAUMYA, x: 470, y: 1100, s: 1.15, seated: true, facing: -1, armFront: -1.0, aura: 0.2 }); figure({ ...ARUNI, x: 280, y: 1100, s: 0.9, seated: true, ...NAMASTE });
    }, subs: [[0, 0, ['ऋषि {धौम्य} के आश्रम में', 'एक शिष्य था, {आरुणि}।']]] },
  { d: 7, draw(t, lt) { // the rain and the order
      ashram(t, 'rain'); rain(t); figure({ ...DHAUMYA, x: 470, y: 1110, s: 1.15, facing: -1, armFront: -1.6 }); figure({ ...ARUNI, x: 270, y: 1110, s: 0.9, ...NAMASTE });
    }, subs: [[0, 0, ['एक दिन मूसलाधार {बारिश} हुई।']], [0, 0, ['गुरु बोले, "खेत की {मेड़} टूट गई है,', 'जाकर पानी रोको।"']]] },
  { d: 6, draw(t, lt) { // tries with mud
      field(t, 1, 1); rain(t); const dig = Math.sin(lt * 6);
      figure({ ...ARUNI, x: 230, y: 1090, s: 0.9, armFront: -1.2 + dig * 0.6, armBack: -0.8 + dig * 0.4 }); ell(260 + dig * 20, 1000 - dig * 20, 14, 10, '#6a4a2a');
    }, subs: [[0, 0, ['आरुणि ने मिट्टी डाली,', 'पर पानी {रुका ही नहीं।}'], null, 0.5]] },
  { d: 6.5, draw(t, lt) { // lies down
      const down = clamp((lt - 2.8) / 0.8); field(t, 1, 1 - down); rain(t);
      if (down < 1) figure({ ...ARUNI, x: lerp(230, 320, down), y: 1090, s: 0.9, armFront: -0.3, eyes: down > 0 ? 'closed' : null });
      else { mudBoy(t); }
    }, subs: [[0, 0, ['तब उसने एक उपाय सोचा...']], [0, 0, ['और खुद {मेड़ बनकर}', 'पानी में लेट गया!'], null, 0.6]] },
  { d: 6.5, draw(t, lt) { // whole night
      field(t, 1, 0); rain(t, 0.8); const mk = clamp(lt / 6.5); ell(lerp(120, 600, mk), 300 - Math.sin(mk * Math.PI) * 80, 30, 30, 'rgba(230,236,255,0.85)');
      c.save(); c.translate(shiver(lt), 0); mudBoy(t); c.restore();
      c.save(); c.textAlign = 'center'; c.font = `700 52px ${FONT}`; c.lineWidth = 8; c.strokeStyle = 'rgba(8,8,20,0.9)'; const hrs = ['रात 9 बजे', 'रात 12 बजे', 'रात 3 बजे', 'सुबह 5 बजे'][Math.min(3, Math.floor(mk * 4))];
      c.strokeText(hrs, 360, 560); c.fillStyle = '#f7b742'; c.fillText(hrs, 360, 560); c.restore();
    }, subs: [[0, 0, ['पूरी रात बीत गई। ठंडा पानी,', 'कीचड़, पर वो {हिला तक नहीं।}']]] },
  { d: 6, draw(t, lt) { // guru searching
      sky(t, 'dawn'); halo(560, 430, 70, t, '#ff9a4a', 0.8); hills(900, '#241a34', 100, 0, 4); c.fillStyle = '#3a4a2a'; c.fillRect(0, 960, W, 400);
      c.fillStyle = '#6a4a2a'; c.beginPath(); c.moveTo(200, 1110); c.quadraticCurveTo(240, 990, 340, 985); c.quadraticCurveTo(440, 990, 480, 1110); c.fill(); mudBoy(t);
      figure({ ...DHAUMYA, x: lerp(780, 580, clamp(lt / 2.5)), y: 1110, s: 1.1, facing: -1, walk: lt < 2.5 ? lt * 6 : null, armFront: lt > 2.5 ? -2.0 : null });
    }, subs: [[0, 0, ['सुबह गुरु उसे ढूँढते हुए आए,', '"{आरुणि!} कहाँ हो, पुत्र?"']]] },
  { d: 6, draw(t, lt) { // rises and bows
      sky(t, 'dawn'); halo(560, 430, 70, t, '#ff9a4a', 0.8); hills(900, '#241a34', 100, 0, 4); c.fillStyle = '#3a4a2a'; c.fillRect(0, 960, W, 400);
      const up = ease(lt / 1.2); lying({ ...ARUNI, x: lerp(440, 360, up), y: lerp(1035, 1110, up), s: 0.9, eyes: up > 0.5 ? null : 'closed', ...(up > 0.9 ? NAMASTE : { armFront: 0.2 }) }, 1 - up);
      figure({ ...DHAUMYA, x: 560, y: 1110, s: 1.1, facing: -1, armFront: up > 0.9 ? -1.4 : -0.5, aura: 0.3 });
    }, subs: [[0, 0, ['आवाज़ सुनते ही वो {उठा},', 'और गुरु के चरणों में प्रणाम किया।']]] },
  { d: 8, draw(t, lt) { // the new name and blessing
      ashram(t); figure({ ...DHAUMYA, x: 470, y: 1110, s: 1.15, facing: -1, armFront: -1.6, aura: 0.5 });
      figure({ ...ARUNI, x: 280, y: 1110, s: 0.95, ...NAMASTE, aura: 0.3 + 0.3 * clamp((lt - 4) / 1) }); bigText('उद्दालक', clamp((lt - 2.4) / 0.5), 760, 96); vedas(t, clamp((lt - 4.6) / 0.6));
    }, subs: [[0, 0, ['गुरु ने कहा, "तुम खेत की मेड़ से उठे हो,', 'आज से तुम्हारा नाम {उद्दालक} होगा।']], [0, 0, ['और सारे {वेद} तुम्हारे भीतर', 'अपने आप प्रकाशित होंगे।"']]] },
  { d: 6, draw(t, lt) { // twist: grandfather of Ashtavakra
      ashram(t); figure({ ...DHAUMYA, ...ARUNI, beard: true, hair: 'bun', x: 230, y: 1100, s: 1.15, seated: true, armFront: -1.0, aura: 0.4 });
      figure({ ...SUJATA, x: 470, y: 1110, s: 1.0, facing: -1, armFront: -0.5 }); figure({ ...BABY, x: 580, y: 1110, s: 0.6, facing: -1 });
    }, subs: [[0, 0, ['यही उद्दालक आगे चलकर बने', 'महान ऋषि, और {अष्टावक्र} के नाना!']]] },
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

window.COVER = { kicker: 'महाभारत की अनसुनी कथा', lines: ['गुरु के लिए पूरी रात', '{पानी में लेटा} रहा!'], bg: [0, 2],
  draw() { field(3, 1, 0); rain(3); mudBoy(3); } };

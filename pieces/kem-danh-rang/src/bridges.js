// =====================================================================
//  ERAS, CAMERAS, BRIDGES — kem đánh răng (director's file; read by kit/morph.js; loads AFTER the scene files)
//  LIỀN MẠCH (owner feedback 29/11: only change screens when the screen really changes): fill → nozzle → slices → seal
//  are ONE factory machine with the tube in place, myth → thick → plug ONE flow lab: those simply continue (no bridge).
//  Shape-morphs (on the hero tube's outline) only at the two real changes of screen: hook → fill (shelf → factory) and
//  seal → myth (factory → lab). plug → reveal is the SLAM (hard cut, lab → shelf, the tube in the same place).
//  reveal → end: a soft 0.3 s dissolve (a jump forward in time on the same shelf: the tube is rolled up).
// =====================================================================
const ERA_BG = IDS.map(() => PAL.paper);
const CAMS = {};
function pieceCam(era, t) { const f = CAMS[IDS[era]]; return f ? f(t) : null; }
const TUBE_SHAPE = (g, st) => ({ P: tubeOutline({ ...g, ...st }), c: PAL.edge });
const BRIDGES = [
  { tc: ET('fill'), d: 0.5, A: () => TUBE_SHAPE(BR.hookFill.a, TUBE(ET('fill') - 0.01)), B: () => TUBE_SHAPE(BR.hookFill.b, TUBE(ET('fill') + 0.01)) },
  { tc: ET('myth'), d: 0.5, A: () => TUBE_SHAPE(BR.sealMyth.a, TUBE(ET('myth') - 0.01)), B: () => TUBE_SHAPE(BR.sealMyth.b, TUBE(ET('myth') + 0.01)) },
  { tc: ET('end'), d: 0.3, fade: true },
];
// KHÔNG ĐƠ: hairlines on white barely change the picture, so every era breathes: a slow push-in and back out (≤ 5%)
// with a small drift, identity within 0.5 s of both boundaries. "plug" keeps pushing in THROUGH the silence and
// "reveal" opens at the same zoom, so the hard cut changes the picture (x-ray lab → real shelf), not the scale.
const BREATHE = (id, z = 0.06, dy = 34) => (t) => {
  const u = seg(t, ET(id) + 0.5, EE(id) - 0.5), k = Math.sin(Math.PI * u);
  return camOf({ z: 1 + z * k, p: [540, 820], to: [540 + 14 * Math.sin(3 * Math.PI * u), 820 + dy * Math.sin(2 * Math.PI * u)] });
};
const PL_U = (t) => seg(t, ET('plug') + 0.5, SLAM);
CAMS.plug = (t) => camOf({ z: 1 + 0.06 * EZ.io(PL_U(t)), p: [540, 820], to: [540, 820 + 16 * Math.sin(2 * Math.PI * PL_U(t))] });
CAMS.reveal = (t) => { const u = seg(t, SLAM + 0.75, EE('reveal') - 0.5); return camOf({ z: lerp(1.06, 1.0, EZ.io(seg(t, SLAM, EE('reveal') - 0.5))) + 0.03 * Math.sin(Math.PI * u), p: [540, 820], to: [540 + 22 * Math.sin(3 * Math.PI * u), 820 + 36 * Math.sin(2 * Math.PI * u)] }); };
CAMS.hook = (t) => { const u = seg(t, 0, EE('hook') - 0.5), k = Math.sin(Math.PI * u); return camOf({ z: 1.0 + 0.08 * k + 0.14 * (1 - EZ.io(seg(t, 0, 3.0))), p: [540, 820], to: [540 + 26 * Math.sin(3 * Math.PI * u), 820 + 40 * Math.sin(2 * Math.PI * u)] }); };
CAMS.end = (t) => { const u = seg(t, ET('end') + 0.5, DURATION); return camOf({ z: 1 + 0.06 * EZ.io(u), p: [540, 820], to: [540 + 26 * Math.sin(3 * Math.PI * u), 820 + 36 * Math.sin(2.5 * Math.PI * u)] }); };
for (const id of IDS) if (!CAMS[id]) CAMS[id] = BREATHE(id);
// the factory opens right after the morph: a clear push-in toward the open end (where "dựng ngược / đáy để hở" happen)
CAMS.fill = (t) => { const u = seg(t, ET('fill') + 0.5, EE('fill') - 0.5), k = Math.sin(Math.PI * u); return camOf({ z: 1 + 0.13 * k, p: [540, 700], to: [540 + 30 * Math.sin(2 * Math.PI * u), 700 + 30 * k] }); };

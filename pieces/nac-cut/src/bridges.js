// =====================================================================
//  ERAS, CAMERAS, BRIDGES — nấc cụt (director's file; read by kit/morph.js; loads AFTER the scene files)
//  LIỀN MẠCH (owner feedback 29/11): dome -> full -> up -> down -> jolt -> payoff -> rate are ONE torso cut-away with
//  the diaphragm in place: they simply continue (no bridge). Shape-morphs on the hero only at the real changes of
//  screen: hook (dinner) -> dome (torso), rate -> baby (womb card), baby -> end (dinner again). payoff = hard cut (SLAM).
// =====================================================================
const ERA_BG = IDS.map(() => STYLE.paper);
const CAMS = {};
function pieceCam(era, t) { const f = CAMS[IDS[era]]; return f ? f(t) : null; }
const HSP = (p) => SP(p[0], p[1], p[2], 8);
const BRIDGES = [
  { tc: ET('dome'), d: 0.5, A: () => HSP(BR.hookDome.a), B: () => HSP(BR.hookDome.b) },
  { tc: ET('baby'), d: 0.5, A: () => HSP(BR.rateBaby.a), B: () => HSP(BR.rateBaby.b) },
  { tc: ET('end'),  d: 0.5, A: () => HSP(BR.babyEnd.a),  B: () => HSP(BR.babyEnd.b) },
];
// KHÔNG ĐƠ: every era breathes: a slow push-in and back out (≤ 5%) with a small drift, identity within 0.5 s of both
// boundaries. "jolt" keeps drifting in THROUGH the silence and "payoff" opens at the same zoom, so the hard cut changes
// the picture, not the scale.
const BREATHE = (id, z = 0.045, dy = 22) => (t) => {
  const u = seg(t, ET(id) + 0.5, EE(id) - 0.5), k = Math.sin(Math.PI * u);
  return camOf({ z: 1 + z * k, p: [540, 820], to: [540 + 14 * Math.sin(3 * Math.PI * u), 820 + dy * Math.sin(2 * Math.PI * u)] });
};
const JO_U = (t) => seg(t, ET('jolt') + 0.5, SLAM);
CAMS.jolt = (t) => camOf({ z: 1 + 0.06 * EZ.io(JO_U(t)), p: [560, 760], to: [560, 760 + 16 * Math.sin(2 * Math.PI * JO_U(t))] });
CAMS.payoff = (t) => { const u = seg(t, SLAM + 1.0, EE('payoff') - 0.5); return camOf({ z: lerp(1.06, 1.0, EZ.io(seg(t, SLAM, EE('payoff') - 0.5))), p: [560, 760], to: [560, 760 + 16 * Math.sin(2 * Math.PI * u)] }); };
CAMS.hook = (t) => { const u = seg(t, 0, EE('hook') - 0.5), k = Math.sin(Math.PI * u); return camOf({ z: 1 + 0.05 * k, p: [540, 860], to: [540 + 18 * Math.sin(3 * Math.PI * u), 860 + 30 * Math.sin(2 * Math.PI * u)] }); };
CAMS.end = (t) => { const u = seg(t, ET('end') + 0.5, DURATION); return camOf({ z: 1 + 0.06 * EZ.io(u), p: [540, 820], to: [540 + 20 * Math.sin(3 * Math.PI * u), 820 + 30 * Math.sin(2 * Math.PI * u)] }); };
for (const id of IDS) if (!CAMS[id]) CAMS[id] = BREATHE(id);

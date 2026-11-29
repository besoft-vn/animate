// =====================================================================
//  ERAS, CAMERAS, BRIDGES — lá cây đổi màu (director's file; read by kit/morph.js; loads AFTER the scene files)
//  Every boundary is a 1.0s bridge (d = 0.5) on the hero leaf, except "reveal": a hard cut on the slam.
// =====================================================================
const ERA_BG = IDS.map(() => STYLE.paper);
const CAMS = {};
function pieceCam(era, t) { const f = CAMS[IDS[era]]; return f ? f(t) : null; }
const HSP = (p) => SP(p[0], p[1], p[2], 8);
const BRIDGES = [
  { tc: ET('green'),   d: 0.5, A: () => HSP(BR.hookGreen.a),   B: () => HSP(BR.hookGreen.b) },
  { tc: ET('hidden'),  d: 0.5, A: () => HSP(BR.greenHidden.a), B: () => HSP(BR.greenHidden.b) },
  { tc: ET('renew'),   d: 0.5, A: () => HSP(BR.hiddenRenew.a), B: () => HSP(BR.hiddenRenew.b) },
  { tc: ET('signal'),  d: 0.5, A: () => HSP(BR.renewSignal.a), B: () => HSP(BR.renewSignal.b) },
  { tc: ET('drain'),   d: 0.5, A: () => HSP(BR.signalDrain.a), B: () => HSP(BR.signalDrain.b) },
  { tc: ET('red'),     d: 0.5, A: () => HSP(BR.revealRed.a),   B: () => HSP(BR.revealRed.b) },
  { tc: ET('weather'), d: 0.5, A: () => HSP(BR.redWeather.a),  B: () => HSP(BR.redWeather.b) },
  { tc: ET('end'),     d: 0.5, A: () => HSP(BR.weatherEnd.a),  B: () => HSP(BR.weatherEnd.b) },
];
// KHÔNG ĐƠ: every era breathes: a slow push-in and back out (≤ 5%) with a small drift, identity within 0.5 s of both
// boundaries. "drain" keeps pushing in THROUGH the silence and "reveal" opens at the same zoom, so the hard cut changes
// the picture (green → yellow-orange), not the scale.
const BREATHE = (id, z = 0.05, dy = 24) => (t) => {
  const u = seg(t, ET(id) + 0.5, EE(id) - 0.5), k = Math.sin(Math.PI * u);
  return camOf({ z: 1 + z * k, p: [540, 820], to: [540 + 14 * Math.sin(3 * Math.PI * u), 820 + dy * Math.sin(2 * Math.PI * u)] });
};
const DR_U = (t) => seg(t, ET('drain') + 0.5, SLAM);
CAMS.drain = (t) => camOf({ z: 1 + 0.06 * EZ.io(DR_U(t)), p: [540, 820], to: [540, 820 + 16 * Math.sin(2 * Math.PI * DR_U(t))] });
CAMS.reveal = (t) => { const u = seg(t, SLAM + 1.0, EE('reveal') - 0.5); return camOf({ z: lerp(1.06, 1.0, EZ.io(seg(t, SLAM, EE('reveal') - 0.5))), p: [540, 820], to: [540, 820 + 16 * Math.sin(2 * Math.PI * u)] }); };
CAMS.hook = (t) => { const u = seg(t, 0, EE('hook') - 0.5), k = Math.sin(Math.PI * u); return camOf({ z: 1 + 0.05 * k, p: [540, 820], to: [540 + 16 * Math.sin(3 * Math.PI * u), 820 + 24 * Math.sin(2 * Math.PI * u)] }); };
CAMS.end = (t) => { const u = seg(t, ET('end') + 0.5, DURATION); return camOf({ z: 1 + 0.04 * EZ.io(u), p: [540, 900], to: [540 + 14 * Math.sin(2 * Math.PI * u), 900 + 20 * Math.sin(1.5 * Math.PI * u)] }); };
for (const id of IDS) if (!CAMS[id]) CAMS[id] = BREATHE(id);

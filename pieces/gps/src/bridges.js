// =====================================================================
//  ERAS, CAMERAS, BRIDGES — gps (director's file; read by kit/morph.js; loads AFTER the scene files)
//  LIỀN MẠCH (DAILY 5e): travel → dist → sphere → three → err are ONE diagram (GEO in props.js): they simply continue
//  (no bridge). Shape-morphs on the hero only at the real changes of screen: hook (phone) → sats (orbit) → clock (close
//  up) → travel (diagram), and four (diagram) → end (phone again). err → four: hard cut (SLAM) in the pause.
//  Math style: the camera stays still — one slow push (≤ 3.5 %) and back inside an era, identity near boundaries,
//  no drift, no sway.
// =====================================================================
const ERA_BG = IDS.map(() => STYLE.paper);
const CAMS = {};
function pieceCam(era, t) { const f = CAMS[IDS[era]]; return f ? f(t) : null; }
const HSP = (p) => SP(p[0], p[1], p[2], 8);
const BRIDGES = [
  { tc: ET('sats'),   d: 0.5, A: () => HSP(BR.hookSats.a),    B: () => HSP(BR.hookSats.b) },
  { tc: ET('clock'),  d: 0.5, A: () => HSP(BR.satsClock.a),   B: () => HSP(BR.satsClock.b) },
  { tc: ET('travel'), d: 0.5, A: () => HSP(BR.clockTravel.a), B: () => HSP(BR.clockTravel.b) },
  { tc: ET('end'),    d: 0.5, A: () => HSP(BR.fourEnd.a),     B: () => HSP(BR.fourEnd.b) },
];
const BREATHE = (id, z = 0.03) => (t) => {
  const u = seg(t, ET(id) + 0.5, EE(id) - 0.5), k = Math.sin(Math.PI * u);
  return camOf({ z: 1 + z * k, p: [500, 800], to: [500, 800] });
};
// the diagram act keeps ONE slow push across travel..err (no per-beat breathing, so continuous joins stay seamless);
// err keeps pushing through the silence and four opens at the same zoom, then eases back.
const DG_Z = (t) => 1 + 0.035 * EZ.io(seg(t, ET('travel') + 0.5, SLAM));
for (const id of ['travel', 'dist', 'sphere', 'three', 'err']) CAMS[id] = (t) => camOf({ z: DG_Z(t), p: [480, 860], to: [480, 860] });
CAMS.four = (t) => camOf({ z: lerp(1.035, 1.0, EZ.io(seg(t, SLAM + 1.0, EE('four') - 0.5))), p: [480, 860], to: [480, 860] });
CAMS.hook = (t) => { const u = seg(t, 0, EE('hook') - 0.5); return camOf({ z: 1 + 0.03 * Math.sin(Math.PI * u), p: [500, 800], to: [500, 800] }); };
CAMS.end = (t) => { const u = seg(t, ET('end') + 0.5, DURATION); return camOf({ z: 1 + 0.035 * EZ.io(u), p: [500, 800], to: [500, 800] }); };
for (const id of IDS) if (!CAMS[id]) CAMS[id] = BREATHE(id);

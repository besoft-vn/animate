// =====================================================================
//  ERAS, CAMERAS, BRIDGES — động cơ đốt trong (director's file; read by kit/morph.js; loads AFTER the scene files)
//  LIỀN MẠCH (DAILY 5e): only TWO morphs — street → engine section, engine section → street. Every boundary between
//  parts … cam is the same engine on the same stage: no bridge, the next beat continues on the same drawing, and ONE
//  continuous camera (ENGCAM) glides between framings, so nothing jumps at a boundary. The SLAM keeps the camera too.
// =====================================================================
const ERA_BG = IDS.map(() => '#f4ecd9');
const CAMS = {};
function pieceCam(era, t) { const f = CAMS[IDS[era]]; return f ? f(t) : null; }
const CIRC = (s, c) => ({ P: ellipsePts(s[0], s[1], s[2], s[2], 0, 64), c });
const BRIDGES = [
  { tc: ET('parts'), d: 0.5, A: () => CIRC(BR.hookParts.a, COL.steelD), B: () => CIRC(BR.hookParts.b, COL.steelD) },
  { tc: ET('end'),   d: 0.5, A: () => CIRC(BR.camEnd.a, COL.steelD),    B: () => CIRC(BR.camEnd.b, COL.steelD) },
];
STYLE.post = () => grain({ n: 260 });

// ---- the engine camera: keyframed framings, cosine-eased between them; continuous through every engine era.
// A framing = { z, p (world point), to (screen point) }. BASE shows the whole engine with room for labels at the sides.
const EC = {
  base:    { z: 0.8, p: [540, 815], to: [540, 1000] },
  chamber: { z: 1.3, p: [540, 500], to: [540, 820] },
  crank:   { z: 1.12, p: [540, 1000], to: [540, 1010] },
  side:    { z: 0.72, p: [540, 815], to: [360, 1000] },
};
const ENGCAM_KEYS = () => [
  [ET('parts'), EC.base], [VE('compress', 'lần') + 0.2, EC.base],
  [VW('spark', 'bugi') - 0.2, EC.chamber], [VW('power', 'đẩy'), EC.chamber],
  [VE('power', 'mạnh') + 0.2, EC.base], [ET('crank') + 0.2, EC.base],
  [VW('crank', 'cú') - 0.2, EC.crank], [VW('crank', 'bánh') + 0.2, EC.crank],
  [ET('cam') + 0.9, EC.side], [EE('cam') - 1.6, EC.side],
  [EE('cam') - 0.6, EC.base],
];
let _eck = null;
function ENGCAM(t) {
  const K = _eck || (_eck = ENGCAM_KEYS());
  let a = K[0], b = K[0];
  for (let i = 0; i < K.length; i++) { if (K[i][0] <= t) a = K[i]; if (K[i][0] >= t) { b = K[i]; break; } b = K[i]; }
  const u = a === b ? 0 : EZ.io(seg(t, a[0], b[0])), A = a[1], Bf = b[1];
  // a slow breathing drift so held framings never freeze (≤ 1.5 %, 0 at the morph edges)
  const env = seg(t, ET('parts') + 0.5, ET('parts') + 1.5) * (1 - seg(t, EE('cam') - 1.5, EE('cam') - 0.5));
  const br = 0.022 * Math.sin(TAU * t / 4.1) * seg(t, ET('parts') + 0.5, ET('parts') + 1.5) * (1 - seg(t, EE('cam') - 1.5, EE('cam') - 0.5));
  const z = lerp(A.z, Bf.z, u) * (1 + br);
  const dr = 14 * Math.sin(TAU * t / 6.7) * env;   // a slow sideways drift too
  return camOf({ z, p: [lerp(A.p[0], Bf.p[0], u), lerp(A.p[1], Bf.p[1], u)], to: [lerp(A.to[0], Bf.to[0], u) + dr, lerp(A.to[1], Bf.to[1], u)] });
}
for (const id of ['parts', 'intake', 'compress', 'spark', 'power', 'exhaust', 'crank', 'cam']) CAMS[id] = ENGCAM;
// the street: a gentle drift; identity-ish at the morphs
CAMS.hook = (t) => { const u = seg(t, 0, EE('hook') - 0.5), k = Math.sin(Math.PI * u); return camOf({ z: 1 + 0.03 * k, p: [540, 900], to: [540, 900 + 16 * Math.sin(2 * Math.PI * u)] }); };
CAMS.end = (t) => { const u = seg(t, ET('end') + 0.5, DURATION); return camOf({ z: 1 + 0.04 * EZ.io(u), p: [540, 900], to: [540 + 12 * Math.sin(2 * Math.PI * u), 900] }); };

// =====================================================================
//  ERAS, CAMERAS, BRIDGES — máy giặt (director's file; loads AFTER the scene files)
//  Screens: A HOME (hook, end) · B SECTION (drain → force continuous; reveal) · C CLOSE-UP (myth → truth continuous).
//  Shape-morphs only on the 3 real screen changes: hook→drain (door ring → tub ring), force→myth (drum circle →
//  close-up wall circle: a zoom), reveal→end (tub ring → door ring). truth→reveal is the SLAM (hard cut).
//  Every other boundary: no bridge, the next beat continues on the same picture.
// =====================================================================
const ERA_BG = IDS.map(() => PAL.paper);
const CAMS = {};
function pieceCam(era, t) { const f = CAMS[IDS[era]]; return f ? f(t) : null; }
const RING = (cx, cy, r) => ({ P: ellipsePts(cx, cy, r, r, 0, 96), c: PAL.edge });
const BRIDGES = [
  { tc: ET('drain'), d: 0.5, A: () => RING(DRUM.cx, DRUM.cy, DOOR.r), B: () => RING(DRUM.cx, DRUM.cy, TUB.r) },
  { tc: ET('myth'),  d: 0.5, A: () => RING(DRUM.cx, DRUM.cy, DRUM.r), B: () => RING(CU.cx, CU.cy, CU.R) },
  { tc: ET('end'),   d: 0.5, A: () => RING(DRUM.cx, DRUM.cy, TUB.r),  B: () => RING(DRUM.cx, DRUM.cy, DOOR.r) },
];
// KHÔNG ĐƠ: every era breathes: a slow push-in and back (≤ 6%) with a small drift; identity within 0.5 s of both ends.
const BREATHE = (id, z = 0.06, dy = 30, p = [540, 800]) => (t) => {
  const u = seg(t, ET(id) + 0.5, EE(id) - 0.5), k = Math.sin(Math.PI * u);
  return camOf({ z: 1 + z * k, p, to: [p[0] + 14 * Math.sin(3 * Math.PI * u), p[1] + dy * Math.sin(2 * Math.PI * u)] });
};
for (const id of IDS) CAMS[id] = BREATHE(id);
// truth pushes in through the silence; reveal opens on identity (the hard cut changes the picture, not the scale)
CAMS.truth = (t) => { const u = seg(t, ET('truth') + 0.5, SLAM); return camOf({ z: 1 + 0.05 * EZ.io(u) * (1 - seg(t, SLAM - 0.45, SLAM)), p: [540, 900], to: [540, 900] }); };
CAMS.reveal = (t) => { const u = seg(t, SLAM + 0.5, EE('reveal') - 0.5), k = Math.sin(Math.PI * u); return camOf({ z: 1 + 0.05 * k, p: [530, 800], to: [530 + 16 * Math.sin(3 * Math.PI * u), 800 + 24 * Math.sin(2 * Math.PI * u)] }); };
CAMS.end = (t) => { const u = seg(t, ET('end') + 0.5, DURATION); return camOf({ z: 1 + 0.06 * EZ.io(u), p: [540, 820], to: [540 + 20 * Math.sin(3 * Math.PI * u), 820 + 30 * Math.sin(2.5 * Math.PI * u)] }); };

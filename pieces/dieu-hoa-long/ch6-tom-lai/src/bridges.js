// =====================================================================
//  ERAS, CAMERAS, BRIDGES — chapter file (GENERATED from shared/bridges.js; the chapter agent owns this copy).
//  LONG FORM RULES (LONGFORM.md §2): the chapter is ONE page (or a few regions of one big page). Eras = voice lines.
//  Default: every boundary is a plain continuation (no bridge) — the next line's drawing takes over on the same page,
//  and the camera travels across the page. Use { tc, d: 0.3, fade: true } only for a jump in time on the same page;
//  a shape morph at most once per chapter, only for a completely new screen.
//  CAMS[id] = (t) => CAM — CAMERA RULE: one-direction move per era; identity (or the SAME camera) on both sides of a
//  boundary so the page does not jump. Default: breathe(id) (≤ 4 % push, small drift).
// =====================================================================
const ERA_BG = IDS.map(() => '#f2ead8');
const CAMS = {};
function pieceCam(era, t) { const f = CAMS[IDS[era]]; return f ? f(t) : null; }
// one soft dissolve: the summary boxes → the opening layout (callback, a jump back to the first picture)
const BRIDGES = [{ tc: ET('r4'), d: 0.3, fade: true }];
// ONE camera for the whole chapter, by global time: keyframes [t, centre x, centre y, zoom] eased between.
// Every key keeps the frame inside the 1920×1080 page (centre within [960/z, 1920 - 960/z] × [540/z, 1080 - 540/z]).
const c6_CAM_K = [
  [0, 960, 540, 1.0], [0.3, 960, 540, 1.0],
  [1.8, 720, 545, 1.34], [5.6, 740, 535, 1.38],          // t1: in on the hero + remote
  [7.0, 1240, 452, 1.42], [9.9, 1236, 462, 1.45],         // t2: across to the dials
  [11.0, 1236, 650, 1.40], [13.6, 1230, 660, 1.43],       // t3: down to the run-time bars
  [15.0, 720, 575, 1.40], [18.8, 712, 585, 1.45],         // t4: back to the remote, the fan
  [20.0, 1205, 560, 1.35], [25.9, 1200, 565, 1.40],       // t5: the graphs
  [27.3, 960, 540, 1.0], [28.6, 960, 540, 1.0], [30.9, 960, 535, 1.04],   // whole page; r1 boxes, slight push
  [31.8, 742, 520, 1.30], [34.3, 746, 522, 1.32],         // r2: box 1
  [35.4, 960, 520, 1.30], [38.3, 965, 522, 1.32],         // r2: box 2
  [39.3, 1180, 520, 1.30], [42.3, 1185, 525, 1.32],       // r3: box 3
  [43.1, 960, 540, 1.0], [44.6, 990, 548, 1.03],          // whole page across the dissolve; r4
  [46.0, 1270, 570, 1.50], [48.2, 1275, 575, 1.53],       // r4: in on the outdoor unit
  [50.3, 960, 540, 1.0], [53.0, 960, 540, 1.0],           // r4b: back out along the heat's trip; r5 wipe
  [58.0, 946.6, 540, 1.03], [61.2, 946.6, 540, 1.03],     // r5: a breath about the left half (x > 1100 stays empty)
  [61.5, 960, 540, 1.0], [99, 960, 540, 1.0],
];
function c6_cam(t) {
  const K = c6_CAM_K; let i = 0; while (i + 2 < K.length && K[i + 1][0] <= t) i++;
  const a = K[i], b = K[i + 1], u = EZ.io(seg(t, a[0], b[0]));
  return camOf({ z: lerp(a[3], b[3], u), p: [lerp(a[1], b[1], u), lerp(a[2], b[2], u)], to: [960, 540] });
}
for (const id of IDS) CAMS[id] = c6_cam;
STYLE.post = () => grain({ n: 300, dark: 'rgba(60,56,52,0.07)', light: 'rgba(255,253,245,0.09)' });
for (const id of IDS) if (!CAMS[id]) CAMS[id] = () => breathe(id);

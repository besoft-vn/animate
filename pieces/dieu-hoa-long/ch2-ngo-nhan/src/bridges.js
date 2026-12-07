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
const BRIDGES = [];
STYLE.post = () => grain({ n: 300, dark: 'rgba(60,56,52,0.07)', light: 'rgba(255,253,245,0.09)' });
// ch2: ONE camera written on global time (keyframes [t, centre x, centre y, zoom], eased between), clamped so the
// frame never leaves the 1920×1080 page; every era uses it, so boundaries are continuous by construction.
const C2_KEYS = [
  [0.0, 960, 540, 1.0], [0.7, 960, 540, 1.0],
  [2.6, 730, 470, 1.2], [6.2, 730, 480, 1.24],          // m1: the room + the first bubble
  [7.4, 760, 610, 1.46], [11.9, 790, 630, 1.5],          // m2: down to the second bubble
  [13.0, 640, 545, 1.42], [15.3, 620, 555, 1.48],        // m3: in on the hero under the wind
  [16.2, 720, 525, 1.3], [17.5, 730, 520, 1.32],         // m4: back out for the red X
  [18.5, 1290, 360, 1.48], [21.7, 1300, 365, 1.52],      //     across to the two boxes
  [22.9, 860, 560, 1.3], [24.2, 820, 590, 1.42], [27.3, 800, 600, 1.46],   // m5: the hill
  [28.6, 760, 600, 1.38], [31.2, 760, 610, 1.56], [33.4, 770, 600, 1.58],  // m6: labels flip, the push
  [35.1, 1300, 720, 1.5], [38.8, 1300, 705, 1.58],       // m7: the balcony
  [39.6, 1250, 680, 1.52], [42.8, 960, 540, 1.0], [99, 960, 540, 1.0],     // m8: the trace back, pull out to the page
];
function c2_cam(t) {
  let i = 0; while (i < C2_KEYS.length - 2 && C2_KEYS[i + 1][0] <= t) i++;
  const a = C2_KEYS[i], b = C2_KEYS[i + 1], u = EZ.io(seg(t, a[0], b[0]));
  const z = Math.max(1, lerp(a[3], b[3], u)), hw = 960 / z, hh = 540 / z;
  const cx = clamp(lerp(a[1], b[1], u), hw, W - hw), cy = clamp(lerp(a[2], b[2], u), hh, H - hh);
  return camOf({ z, p: [cx, cy], to: [960, 540] });
}
for (const id of IDS) CAMS[id] = (t) => c2_cam(t);

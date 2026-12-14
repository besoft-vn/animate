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
// ONE camera for the whole chapter in global time (continuous across every era boundary by construction).
// Keys: [t, centre x, centre y, zoom, dip]; eased between keys; `dip` pulls the zoom out mid-move (a travelling arc).
// The view is clamped to the page (z ≥ 1, never past the paper's edge). A slow drift keeps the frame alive.
const c3_KEYS = [
  [0.0, 560, 400, 1.55],
  [3.6, 540, 392, 1.62],          // b1: slow push on the hand out of the window
  [7.7, 470, 360, 1.72],          // b2: lean in on the tilting hand
  [11.3, 560, 405, 1.58],         // b3: follow the air bent down behind the hand
  [17.5, 520, 420, 1.5],          // b4: ease back to hold both arrows + "Newton 3"
  [21.6, 1400, 395, 1.5, 0.22],   // b5: travel right with the morphing outline to the big wing
  [27.9, 1210, 365, 1.72],        // b6: push onto the leading edge (the angle)
  [33.6, 1380, 395, 1.42],        // b7: pull out over the whole wing and its flow
  [36.0, 520, 800, 1.7, 0.2],     // b8: travel down-left to the small plane
  [38.7, 545, 795, 1.78],         // b8: settle on it
  [42.45, 935, 760, 1.36],       // b9: pan right, the big plane joins
  [42.85, 938, 758, 1.355],       // b10: the camera stalls…
  [43.55, 960, 540, 1.0],         // …and pulls back to the whole page
  [45.1, 960, 540, 1.04],
  [47.4, 1030, 430, 1.5],         // b11: zoom onto the wing's upper surface
  [49.9, 1040, 435, 1.55],
  [51.0, 960, 540, 1.0],          // the whole page for the last half second
  [51.5, 960, 540, 1.0],
];
function c3_cam(t) {
  let k = 0; while (k < c3_KEYS.length - 2 && t > c3_KEYS[k + 1][0]) k++;
  const A = c3_KEYS[k], Bk = c3_KEYS[k + 1], u = EZ.io(seg(t, A[0], Bk[0]));
  let cx = lerp(A[1], Bk[1], u), cy = lerp(A[2], Bk[2], u), z = lerp(A[3], Bk[3], u) - (Bk[4] || 0) * Math.sin(Math.PI * u);
  const dr = 1 - seg(t, 50.2, 50.9);
  cx += dr * 16 * Math.sin(t * 0.9); cy += dr * 10 * Math.sin(t * 0.67 + 1); z *= 1 + dr * 0.014 * Math.sin(t * 0.57 + 2);
  z = Math.max(1, z);
  const hw = 960 / z, hh = 540 / z;
  cx = clamp(cx, hw, 1920 - hw); cy = clamp(cy, hh, 1080 - hh);
  return camOf({ z, p: [cx, cy], to: [960, 540] });
}
for (const id of IDS) CAMS[id] = (t) => c3_cam(t);

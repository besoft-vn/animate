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
// Keys: [t, centre x, centre y, zoom]; eased between keys; clamped to the page (z ≥ 1, never past the paper's edge).
const c5_KEYS = [
  [0.0, 711, 470, 1.35],          // v1: Bé on the Earth arc, the noon beam
  [4.9, 720, 480, 1.4],
  [8.0, 960, 560, 1.03],          // v2: pull out — the low Sun and the long beam
  [10.9, 1000, 560, 1.08],
  [11.7, 1120, 640, 1.3],         // v3: along the beam, right → left with the blue arrows
  [15.0, 980, 650, 1.35],
  [18.0, 800, 650, 1.42],         // v4: green, yellow, then the red tail at Bé's eye
  [21.6, 660, 640, 1.52],
  [22.95, 960, 540, 1.0],         // dissolve into the opening picture
  [29.9, 1014, 530, 1.06],        // v5: slow push toward the setting Sun
  [30.6, 1000, 520, 1.065],
  [33.0, 870, 470, 1.12],         // v6: drift up-left after the blue arrows
  [34.6, 700, 440, 1.28],          // v7: onto the globe card
  [37.9, 715, 445, 1.25],
  [39.4, 960, 470, 1.1],          // v8: the dusty, deepening sky
  [43.8, 985, 480, 1.14],
  [44.9, 880, 580, 1.14],         // v9: toward the gift box on the spit
  [46.6, 800, 600, 1.2],
  [48.3, 960, 540, 1.0],          // the wipe into Mars: whole page
  [50.4, 990, 540, 1.04],
  [52.3, 950, 430, 1.55],         // v10: into the loupe
  [54.8, 960, 440, 1.58],
  [56.2, 1100, 560, 1.25],         // the blue halo round the setting Sun
  [57.4, 960, 540, 1.0],          // whole page for the end
  [58.0, 960, 540, 1.0],
];
function c5_cam(t) {
  let k = 0; while (k < c5_KEYS.length - 2 && t > c5_KEYS[k + 1][0]) k++;
  const A = c5_KEYS[k], Bk = c5_KEYS[k + 1], u = EZ.io(seg(t, A[0], Bk[0]));
  let cx = lerp(A[1], Bk[1], u), cy = lerp(A[2], Bk[2], u), z = lerp(A[3], Bk[3], u);
  const dr = 1 - seg(t, 56.8, 57.4);
  cx += dr * 14 * Math.sin(t * 0.9); cy += dr * 9 * Math.sin(t * 0.67 + 1); z *= 1 + dr * 0.012 * Math.sin(t * 0.57 + 2);
  z = Math.max(1, z);
  const hw = 960 / z, hh = 540 / z;
  cx = clamp(cx, hw, 1920 - hw); cy = clamp(cy, hh, 1080 - hh);
  return camOf({ z, p: [cx, cy], to: [960, 540] });
}
for (const id of IDS) CAMS[id] = (t) => c5_cam(t);

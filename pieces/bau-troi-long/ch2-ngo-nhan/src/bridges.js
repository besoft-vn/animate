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
const c2_KEYS = [
  [0.0, 640, 514, 1.05],            // m1: Bé + bubble 1 (the whole bubble in frame)
  [5.0, 600, 520, 1.12],
  [7.6, 600, 540, 1.1],            // m2: down onto the beach as it is drawn
  [10.6, 600, 545, 1.14],
  [11.6, 960, 540, 1.02],           // m3: pull out to the whole page (beach + desert both whole)
  [14.0, 960, 540, 1.06],
  [15.0, 960, 540, 1.0],            // …pull back: the red cross on bubble 1
  [16.4, 960, 540, 1.03],
  [17.8, 600, 540, 1.1],           // m4: back on the beach
  [21.6, 610, 545, 1.15],
  [22.8, 610, 545, 1.16],           // m5: hold while the eraser rubs out bubble 1 + the beach
  [23.4, 1250, 545, 1.2],           // …pan right at the same height (Bé leaves by the left edge)
  [24.3, 1380, 360, 1.5],           // …then up to bubble 2
  [26.6, 1385, 370, 1.56],
  [28.0, 1240, 660, 1.5],           // m6: down to frame C (bubble 2 is rubbed out on the way)
  [32.6, 1250, 660, 1.55],
  [34.6, 1240, 660, 1.56],          // m7: the lens over frame C
  [36.7, 1290, 660, 1.6],
  [38.5, 960, 540, 1.0],            // …pull back: Bé puzzled, the lens slides off onto clean paper
  [39.5, 960, 540, 1.03],
  [40.7, 1320, 660, 1.6],           // m8: into the lens (frame C + lens + "không khí")
  [42.6, 1320, 662, 1.64],
  [44.3, 960, 540, 1.0],            // pull back to the whole page
  [44.9, 960, 540, 1.0],
];
function c2_cam(t) {
  let k = 0; while (k < c2_KEYS.length - 2 && t > c2_KEYS[k + 1][0]) k++;
  const A = c2_KEYS[k], Bk = c2_KEYS[k + 1], u = EZ.io(seg(t, A[0], Bk[0]));
  let cx = lerp(A[1], Bk[1], u), cy = lerp(A[2], Bk[2], u), z = lerp(A[3], Bk[3], u) - (Bk[4] || 0) * Math.sin(Math.PI * u);
  const dr = 1 - seg(t, 43.6, 44.3);
  cx += dr * 14 * Math.sin(t * 0.9); cy += dr * 9 * Math.sin(t * 0.67 + 1); z *= 1 + dr * 0.012 * Math.sin(t * 0.57 + 2);
  z = Math.max(1, z);
  const hw = 960 / z, hh = 540 / z;
  cx = clamp(cx, hw, 1920 - hw); cy = clamp(cy, hh, 1080 - hh);
  return camOf({ z, p: [cx, cy], to: [960, 540] });
}
for (const id of IDS) CAMS[id] = (t) => c2_cam(t);

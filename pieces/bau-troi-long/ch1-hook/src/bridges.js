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
// Clamped to the page (z ≥ 1, never past the paper's edge); a slow drift keeps the frame alive; z = 1 for the last 0.5 s.
const c1_KEYS = [
  [0.0, 960, 540, 1.0],
  [5.6, 905, 520, 1.07],          // h1: slow push in on Bé, the ray and the sky
  [11.0, 1060, 575, 1.1],         // h2: drift down-right with the setting Sun
  [12.7, 960, 560, 1.04],         // h3: back to the frame during the swipe
  [17.95, 900, 545, 1.13],        // h3: push in on the Moon sky
  [19.4, 960, 540, 1.03],         // h4: pull back over the three cards
  [24.4, 985, 566, 1.07],
  [29.7, 960, 600, 1.12],         // h5: push toward the bulb
  [31.5, 960, 575, 1.16],      // h6: lean toward the gift, all three cards stay whole in frame  // h6: travel right onto the gift
  [35.7, 960, 575, 1.18],
  [36.75, 960, 540, 1.0],         // the whole page for the last half second
  [40.0, 960, 540, 1.0],
];
function c1_cam(t) {
  let k = 0; while (k < c1_KEYS.length - 2 && t > c1_KEYS[k + 1][0]) k++;
  const A = c1_KEYS[k], Bk = c1_KEYS[k + 1], u = EZ.io(seg(t, A[0], Bk[0]));
  let cx = lerp(A[1], Bk[1], u), cy = lerp(A[2], Bk[2], u), z = lerp(A[3], Bk[3], u) - (Bk[4] || 0) * Math.sin(Math.PI * u);
  const dr = seg(t, 0.4, 1.2) * (1 - seg(t, 35.9, 36.6));
  cx += dr * 12 * Math.sin(t * 0.9); cy += dr * 8 * Math.sin(t * 0.67 + 1); z *= 1 + dr * 0.012 * Math.sin(t * 0.57 + 2);
  z = Math.max(1, z);
  const hw = 960 / z, hh = 540 / z;
  cx = clamp(cx, hw, 1920 - hw); cy = clamp(cy, hh, 1080 - hh);
  return camOf({ z, p: [cx, cy], to: [960, 540] });
}
for (const id of IDS) CAMS[id] = (t) => c1_cam(t);

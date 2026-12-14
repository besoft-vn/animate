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
// Keys: [t, centre x, centre y, zoom]; eased between keys; clamped to the page (z ≥ 1, view never past the paper).
const c6_KEYS = [
  [0.0, 900, 540, 1.04],
  [4.2, 873, 540, 1.10],     // r1: lean toward card 1 (all three cards stay in view)
  [5.0, 960, 540, 1.10],     // r2: pan to card 2
  [9.6, 975, 538, 1.12],
  [10.4, 1047, 540, 1.10],   // r3: pan to card 3
  [15.4, 1040, 545, 1.12],
  [16.5, 960, 540, 1.0],     // pull back: the cards are cleared, the opening picture is drawn
  [20.7, 960, 525, 1.06],    // r4: slow push on the sky
  [21.6, 920, 470, 1.15],    // r5: push toward the lost ray and Bé
  [24.8, 900, 452, 1.25],
  [27.6, 960, 540, 1.02],    // r6: pull back to the whole sunset
  [31.3, 960, 535, 1.04],
  [32.4, 960, 540, 1.02],    // r7: the picture shrinks; the left half
  [39.9, 905, 545, 1.06],
  [40.25, 960, 540, 1.0],    // the whole page for the last half second
  [40.75, 960, 540, 1.0],
];
function c6_cam(t) {
  let k = 0; while (k < c6_KEYS.length - 2 && t > c6_KEYS[k + 1][0]) k++;
  const A = c6_KEYS[k], Bk = c6_KEYS[k + 1], u = EZ.io(seg(t, A[0], Bk[0]));
  let cx = lerp(A[1], Bk[1], u), cy = lerp(A[2], Bk[2], u), z = lerp(A[3], Bk[3], u);
  const dr = 1 - seg(t, 39.9, 40.25);
  cx += dr * 12 * Math.sin(t * 0.8); cy += dr * 8 * Math.sin(t * 0.61 + 1);
  z = Math.max(1, z);
  const hw = 960 / z, hh = 540 / z;
  cx = clamp(cx, hw, 1920 - hw); cy = clamp(cy, hh, 1080 - hh);
  return camOf({ z, p: [cx, cy], to: [960, 540] });
}
for (const id of IDS) CAMS[id] = (t) => c6_cam(t);

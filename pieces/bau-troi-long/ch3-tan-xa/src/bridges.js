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
// The view is clamped to the page (z >= 1, never past the paper's edge). A slow drift keeps the frame alive.
const c3_KEYS = [
  [0.0, 760, 400, 1.45],
  [5.6, 790, 410, 1.5],            // b1: slow push on sun -> prism -> fan
  [8.0, 960, 450, 1.2],            // b2: pull back right: prism + the colours running back together
  [10.4, 960, 452, 1.21],
  [12.6, 960, 628, 1.2],           // b3: pan down onto the waves (the prism stays in view)
  [16.9, 960, 625, 1.21],
  [19.6, 1040, 598, 1.1],          // b4: pull back to the giant hair
  [21.3, 1040, 598, 1.1],
  [23.4, 640, 692, 1.75],          // b5: push into the wave box
  [27.1, 630, 690, 1.8],
  [29.1, 730, 560, 1.32, 0.22],    // b6: the page is rubbed out, follow the molecule up to its big place
  [33.2, 735, 560, 1.36],
  [38.4, 745, 560, 1.4],           // b7: slow push on the burst + "tán xạ"
  [40.6, 1200, 420, 1.45],         // b8: pan right to the pair
  [42.3, 1215, 415, 1.47],
  [44.2, 1258, 380, 1.5],          // b9: lean right onto the bars card
  [46.7, 1262, 395, 1.52],
  [48.7, 1152, 590, 1.25],          // b10: down onto the portrait
  [51.9, 1152, 592, 1.26],
  [53.9, 662, 600, 1.45, 0.12],     // b11: travel left to the dome over Bé
  [57.0, 672, 598, 1.47],
  [58.7, 960, 540, 1.0],           // b12: back to the whole page
  [61.9, 960, 540, 1.03],
  [63.8, 960, 580, 1.08],          // b13: lean onto the waves + the dome
  [66.9, 960, 578, 1.09],
  [67.4, 960, 540, 1.0],           // the whole page for the last half second
  [70.0, 960, 540, 1.0],
];
function c3_cam(t) {
  let k = 0; while (k < c3_KEYS.length - 2 && t > c3_KEYS[k + 1][0]) k++;
  const A = c3_KEYS[k], Bk = c3_KEYS[k + 1], u = EZ.io(seg(t, A[0], Bk[0]));
  let cx = lerp(A[1], Bk[1], u), cy = lerp(A[2], Bk[2], u), z = lerp(A[3], Bk[3], u) - (Bk[4] || 0) * Math.sin(Math.PI * u);
  const dr = 1 - seg(t, 66.7, 67.3);
  cx += dr * 14 * Math.sin(t * 0.9); cy += dr * 9 * Math.sin(t * 0.67 + 1); z *= 1 + dr * 0.012 * Math.sin(t * 0.57 + 2);
  z = Math.max(1, z);
  const hw = 960 / z, hh = 540 / z;
  cx = clamp(cx, hw, 1920 - hw); cy = clamp(cy, hh, 1080 - hh);
  return camOf({ z, p: [cx, cy], to: [960, 540] });
}
for (const id of IDS) CAMS[id] = (t) => c3_cam(t);

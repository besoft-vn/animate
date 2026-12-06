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
// ONE camera for the whole chapter, written in global time (so every era boundary is continuous by construction).
// Keys: [t, centre x, centre y, zoom, dip] — eased between keys; `dip` pulls the zoom out mid-move (a travelling arc).
// A slow drift rides on top so the frame never freezes; it dies away before the final whole-page view.
const c3_KEYS = [
  [0.0, 680, 425, 1.55],
  [6.1, 682, 405, 1.68],        // c1: slow push onto the spinning globe
  [9.7, 692, 335, 1.85],        // c2: lean in on the angle at the north pole
  [11.8, 672, 398, 1.42],       // c3: pull back to the whole orbit
  [15.0, 668, 405, 1.44],
  [22.3, 700, 420, 1.56],       // c4: drift over the orbit
  [25.6, 960, 400, 1.74],       // c4b: push onto the June Earth ("hạ chí")
  [29.4, 990, 392, 1.88],
  [31.5, 415, 400, 1.74, 0.12], // ... slide across the Sun to the December Earth ("đông chí")
  [34.3, 440, 425, 1.88],
  [36.1, 1500, 742, 1.70, 0.38],// c5: travel to the new region of the page (flashlight)
  [39.6, 1494, 744, 1.74],
  [44.0, 1530, 770, 1.90],
  [51.5, 1470, 735, 1.72],      // c6–c7: hold on the floor
  [52.7, 690, 820, 1.70, 0.1],  // c8: slide to the summer / winter panels
  [57.3, 700, 815, 1.74],
  [59.9, 960, 540, 1.07],        // c9: pull back to the whole page
  [61.5, 960, 540, 1.0],
];
function c3_cam(t) {
  let k = 0; while (k < c3_KEYS.length - 2 && t > c3_KEYS[k + 1][0]) k++;
  const A = c3_KEYS[k], Bk = c3_KEYS[k + 1], u = EZ.io(seg(t, A[0], Bk[0]));
  let cx = lerp(A[1], Bk[1], u), cy = lerp(A[2], Bk[2], u), z = lerp(A[3], Bk[3], u) - (Bk[4] || 0) * Math.sin(Math.PI * u);
  const dr = 1 - seg(t, 58.0, 59.6);
  cx += dr * 20 * Math.sin(t * 0.9); cy += dr * 12 * Math.sin(t * 0.67 + 1); z *= 1 + dr * 0.015 * Math.sin(t * 0.57 + 2);
  return camOf({ z, p: [cx, cy], to: [960, 540] });
}
for (const id of IDS) CAMS[id] = (t) => c3_cam(t);

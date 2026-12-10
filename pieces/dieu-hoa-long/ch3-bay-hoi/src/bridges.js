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
// ---- chapter 3: ONE camera on global time (keyframes + eased interpolation), clamped so the frame never leaves the page.
//  [t, cx, cy, z, dip] — dip pulls the zoom back a little mid-move (a travel reads as "lift and set down")
const c3_KEYS = [
  [0.0, 960, 540, 1.0],
  [0.5, 960, 540, 1.0],
  [5.0, 600, 600, 1.36],       // b1: push onto the hero with its bottle
  [7.6, 600, 560, 1.40],       // b2: the bubble on the hand
  [13.2, 700, 505, 1.58],      // b3: in on the hand, the vapour and the label
  [13.95, 640, 600, 1.46],      // b4: down to the jogging hero
  [17.3, 620, 620, 1.50],
  [19.2, 880, 700, 1.40, 0.06], // b5: travel to the flask
  [23.3, 900, 700, 1.44],
  [26.4, 1000, 700, 1.42],     // b6: slide right to the thermometers
  [29.1, 1020, 700, 1.44],
  [31.0, 1170, 340, 1.58, 0.08], // b7: up to the indoor unit
  [33.6, 1185, 340, 1.60],
  [39.6, 1200, 340, 1.64],     // b8: slow push onto the coil
  [41.4, 1170, 540, 1.25],     // b9: pull back to see the air go through and the hero below
  [45.2, 1170, 540, 1.27],
  [45.65, 1170, 540, 1.27],    // b10: the camera stops for a beat ("khựng") …
  [47.5, 1190, 520, 1.16],     // … then pulls back
  [50.0, 1500, 430, 1.38],     // b11: over to the wall and the outside
  [53.5, 1520, 430, 1.40],
  [54.25, 960, 540, 1.0],      // last beat: the whole page
];
function c3_cam(t) {
  let k = 0; while (k < c3_KEYS.length - 2 && t > c3_KEYS[k + 1][0]) k++;
  const A = c3_KEYS[k], Bk = c3_KEYS[k + 1], u = EZ.io(seg(t, A[0], Bk[0]));
  let cx = lerp(A[1], Bk[1], u), cy = lerp(A[2], Bk[2], u), z = lerp(A[3], Bk[3], u) - (Bk[4] || 0) * Math.sin(Math.PI * u);
  // a slow drift on top so the frame never freezes (off at the very start, the khựng beat, and the final pull-back)
  const dr = seg(t, 0.3, 1.2) * (1 - seg(t, 53.2, 53.6)) * (1 - 0.8 * (seg(t, 45.25, 45.35) - seg(t, 45.6, 45.8)));
  cx += dr * 14 * Math.sin(t * 0.9); cy += dr * 9 * Math.sin(t * 0.67 + 1); z *= 1 + dr * 0.012 * Math.sin(t * 0.57 + 2);
  z = Math.max(1, z);
  const hx = 960 / z, hy = 540 / z;
  cx = clamp(cx, hx, 1920 - hx); cy = clamp(cy, hy, 1080 - hy);
  return camOf({ z, p: [cx, cy], to: [960, 540] });
}
for (const id of IDS) CAMS[id] = (t) => c3_cam(t);

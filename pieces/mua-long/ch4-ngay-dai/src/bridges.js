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
// ch4: ONE camera written on the global clock (continuous across every boundary). Moves: [t0, t1, z, px, py] = glide
// over [t0, t1] to put world point (px, py) at the frame centre at zoom z; a slow global drift keeps it alive.
const c4_MOVES = [
  [0, 0, 1.5, 1390, 400],          // d1 the clock
  [3.1, 4.9, 1.15, 780, 510],       // d2 the Sun and the globe
  [9.1, 10.6, 1.2, 1225, 600],      // d3 the bars (globe still in view)
  [15.9, 17.4, 1.05, 920, 500],     // d4 up to Oslo's parallel
  [22.4, 23.9, 1.3, 1290, 700],     // d5 the polar vignette
  [28.4, 29.9, 1.4, 580, 760],      // d6 the equation
  [36.1, 37.6, 1.05, 980, 520],     // d7 globe + mini orbit (equation faded first)
  [43.1, 44.4, 1.1, 1150, 640],     // d8 the beach (globe still whole)
  [45.2, 47.9, 1.18, 1180, 660],    // d8 slow push toward the beach
  [47.9, 49.4, 1.0, 960, 540],      // d9 the whole page
  [54.9, 56.6, 1.12, 830, 560],     // d10 Uranus
  [64.5, 65.4, 1.0, 960, 540],      // breathe out: the whole page
];
function c4_cam(t) {
  let [, , z, px, py] = c4_MOVES[0];
  for (const [t0, t1, z1, x1, y1] of c4_MOVES.slice(1)) { const u = EZ.io(seg(t, t0, t1)); z = lerp(z, z1, u); px = lerp(px, x1, u); py = lerp(py, y1, u); }
  const end = 1 - seg(t, 64.5, 65.4);   // drift dies out at the end so the last frame is the plain page
  z *= 1 + 0.028 * Math.sin(t * 0.9) * end; px += 26 * Math.sin(t * 0.7) * end; py += 14 * Math.sin(t * 0.61 + 1) * end;
  return camOf({ z, p: [px, py], to: [960, 540] });
}
for (const id of IDS) CAMS[id] = (t) => c4_cam(t);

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
// ---- ch4 camera: ONE path in global time (so every era boundary is continuous). Keys [t, cx, cy, z]: the world point
//  (cx, cy) sits at the screen centre; eased between keys; z ≥ 1 and the frame is clamped inside the 1920×1080 page.
const C4_KEYS = [
  [0, 960, 540, 1.0], [0.6, 960, 540, 1.0],
  [5.5, 1031, 560, 1.08], [6.0, 1031, 560, 1.09],         // n1 a gentle push toward the outdoor unit (the tag sits on blank paper)
  [8.2, 640, 575, 1.6], [10.75, 645, 578, 1.63],          // n2 the bike pump in the room corner
  [13.0, 1260, 570, 1.55], [14.75, 1262, 574, 1.57],       // n3 the compressor
  [16.0, 1182, 600, 1.3], [20.75, 1182, 596, 1.33],       // n4 outside: the hill right of the unit
  [23.2, 1200, 590, 1.4], [26.5, 1205, 595, 1.42],        // n5 the hot coil + fan
  [29.0, 700, 762, 1.7], [32.0, 705, 760, 1.72],          // n6 the valve
  [35.6, 800, 600, 1.2], [37.75, 800, 598, 1.22],         // n7 back into the room (whole unit in frame)
  [40.2, 1047, 560, 1.1], [43.75, 1040, 560, 1.12],       // n8 both sponges
  [47.8, 960, 540, 1.05], [50.25, 960, 540, 1.0], [60, 960, 540, 1.0],   // n9 pull back to the whole page
];
function c4_cam(t) {
  const K = C4_KEYS; let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++;
  const a = K[i], b = K[i + 1], u = EZ.io(seg(t, a[0], b[0]));
  const z = Math.max(1, lerp(a[3], b[3], u)), hw = 960 / z, hh = 540 / z;
  const cx = clamp(lerp(a[1], b[1], u), hw, 1920 - hw), cy = clamp(lerp(a[2], b[2], u), hh, 1080 - hh);
  return camOf({ z, p: [cx, cy], to: [960, 540] });
}
for (const id of IDS) CAMS[id] = c4_cam;
for (const id of IDS) if (!CAMS[id]) CAMS[id] = () => breathe(id);

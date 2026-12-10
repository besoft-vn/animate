// =====================================================================
//  ERAS, CAMERAS, BRIDGES — chapter 5 "Lời giải" (owned by the chapter agent).
//  ONE camera path in GLOBAL time (every era boundary is continuous): full page on the runway callback (v1), lean on
//  the plane + thrust (v2), into the lens on the flap (v3), pull back for the nose-up (v4), follow the lift-off (v5),
//  full page for the long runway (v6), lean right on the hot runway + Sun (v7), toward the gift box (v8), the inverted
//  plane + wing (v9), right onto the downwash (v10), across to the old-theory book, and back to the full page at the end.
// =====================================================================
const ERA_BG = IDS.map(() => '#f2ead8');
// [t, zoom, centre x, centre y] — the world point at the centre of the frame; eased (io) between keys
const C5_KEYS = [
  [0, 1.0, 960, 540], [4.1, 1.02, 960, 540], [7.6, 1.12, 860, 620],
  [9.0, 1.22, 760, 545], [14.6, 1.25, 758, 545],
  [16.4, 1.15, 820, 600], [20.5, 1.18, 820, 590],
  [22.6, 1.12, 900, 600], [26.6, 1.05, 920, 520],
  [28.4, 1.0, 960, 540], [34.4, 1.02, 960, 540],
  [36.0, 1.1, 1000, 560], [40.2, 1.13, 1000, 560],
  [41.4, 1.06, 820, 580], [44.5, 1.1, 800, 560],
  [46.0, 1.03, 940, 520], [50.3, 1.06, 940, 520],
  [51.8, 1.1, 1180, 520], [55.0, 1.13, 1180, 530], [56.4, 1.1, 880, 600],
  [58.4, 1.0, 960, 540], [99, 1.0, 960, 540],
];
function c5_cam(t) {
  let i = 0; while (i < C5_KEYS.length - 2 && t >= C5_KEYS[i + 1][0]) i++;
  const a = C5_KEYS[i], b = C5_KEYS[i + 1], u = EZ.io(seg(t, a[0], b[0]));
  let z = lerp(a[1], b[1], u), cx = lerp(a[2], b[2], u), cy = lerp(a[3], b[3], u);
  // KHÔNG ĐƠ: a slow breathing drift on top (global time → never jumps at a boundary); zoom only ever pushes IN (z ≥ base),
  // and it fades out over the last second so the chapter ends on the still full page
  const dk = 1 - seg(t, DURATION - 1.4, DURATION - 0.4);
  z *= 1 + dk * 0.03 * (0.5 + 0.5 * Math.sin(TAU * t / 6.1)); cx += dk * 30 * Math.sin(TAU * t / 7.3 + 0.6) / z; cy += dk * 18 * Math.sin(TAU * t / 5.2 + 1.3) / z;
  const hw = 960 / z, hh = 540 / z;                     // keep the frame on the 1920×1080 page (never the desk)
  cx = clamp(cx, hw, 1920 - hw); cy = clamp(cy, hh, 1080 - hh);
  return camOf({ z, p: [cx, cy], to: [960, 540] });
}
const CAMS = {};
for (const id of IDS) CAMS[id] = c5_cam;
function pieceCam(era, t) { return c5_cam(t); }
const BRIDGES = [];
STYLE.post = () => grain({ n: 300, dark: 'rgba(60,56,52,0.07)', light: 'rgba(255,253,245,0.09)' });

// =====================================================================
//  ERAS, CAMERAS, BRIDGES — chapter 2 (owned by the chapter agent). ONE page, one global camera path (time-keyed),
//  so every era boundary is continuous. The frame is always kept inside the 1920×1080 page (z ≥ 1, centre clamped).
// =====================================================================
const ERA_BG = IDS.map(() => '#f2ead8');
const CAMS = {};
function pieceCam(era, t) { const f = CAMS[IDS[era]]; return f ? f(t) : null; }
const BRIDGES = [];
STYLE.post = () => grain({ n: 300, dark: 'rgba(60,56,52,0.07)', light: 'rgba(255,253,245,0.09)' });
// [t, px, py, z]: world point p at the frame centre, zoom z
const C2_KEYS = [
  [0.0,   711, 500, 1.35],   // m1 hero + thought bubble
  [3.25,  712, 470, 1.38],
  [8.2,   716, 445, 1.40],
  [9.75,  690, 420, 1.50],   // m2 the plane: thrust, lift (drifts toward the wing)
  [11.5,  700, 400, 1.68],   // m3 push toward the wing…
  [13.4, 1120, 520, 1.18],   // …then glide right: the book (wide enough to keep the plane whole)
  [19.0, 1125, 515, 1.19],   // m4
  [24.0, 1130, 510, 1.20],   // m5
  [30.5, 1135, 505, 1.21],   // m6
  [32.3, 1138, 502, 1.21],   // m7
  [33.2, 1140, 498, 1.22],   //   small push at the cross
  [38.25, 1140, 500, 1.22],  // m8
  [39.7,  520, 788, 1.85],   // m9 travel down-left to the wind tunnel (frame x 0–1040, y 495–1080: plane + book stay out)
  [44.25, 525, 790, 1.86],
  [46.4,  960, 540, 1.00],   // m10 pull back to the whole page
  [48.2,  962, 542, 1.025],
  [49.5,  960, 540, 1.00],
  [50.0,  960, 540, 1.00],
];
function c2_cam(t) {
  let i = 0; while (i < C2_KEYS.length - 2 && t >= C2_KEYS[i + 1][0]) i++;
  const a = C2_KEYS[i], b = C2_KEYS[i + 1], u = EZ.io(seg(t, a[0], b[0]));
  // KHÔNG ĐƠ over the long book stretch: a slow breathing sway (zoom + vertical drift), eased in and out
  const env = seg(t, 13.4, 14.2) * (1 - seg(t, 37.6, 38.25)), ph = (t - 13.4) * TAU / 3.2;
  const z = Math.max(1, Math.min(1.22, lerp(a[3], b[3], u) - env * 0.035 * (1 - Math.cos(ph)))), hw = 960 / z, hh = 540 / z;
  const p = [clamp(lerp(a[1], b[1], u), hw, 1920 - hw), clamp(lerp(a[2], b[2], u) + env * 26 * Math.sin(ph), hh, 1080 - hh)];
  return camOf({ z, p, to: [960, 540] });
}
for (const id of IDS) CAMS[id] = c2_cam;

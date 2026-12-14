// =====================================================================
//  ERAS, CAMERAS, BRIDGES — chapter 4 (owned by the chapter agent). ONE page, ONE camera in global time
//  (continuous across every era boundary by construction). No bridges: every boundary is a plain continuation.
// =====================================================================
const ERA_BG = IDS.map(() => '#f2ead8');
const CAMS = {};
function pieceCam(era, t) { const f = CAMS[IDS[era]]; return f ? f(t) : null; }
const BRIDGES = [];
STYLE.post = () => grain({ n: 300, dark: 'rgba(60,56,52,0.07)', light: 'rgba(255,253,245,0.09)' });
// Keys: [t, centre x, centre y, zoom, dip]; eased between keys; `dip` pulls the zoom out mid-move (a travelling arc).
// The view is clamped to the page (z ≥ 1, never past the paper's edge). A slow drift keeps the frame alive.
const c4_KEYS = [
  [0.0, 565, 392, 1.7],
  [5.0, 590, 388, 1.66],          // n1: card 1, slow drift
  [6.6, 720, 382, 1.44],          // n2: ease out to hold both cards
  [11.9, 735, 384, 1.4],
  [13.5, 860, 548, 1.15],         // n3: pull down-back over the cards + the chip
  [16.4, 860, 552, 1.17],
  [18.0, 1250, 366, 1.46, 0.1],   // n4: travel right to the cloud (card 2 stays whole at the left edge)
  [22.4, 1244, 368, 1.5],
  [24.4, 1240, 370, 1.55],        // n5: lean in on the droplet
  [26.6, 1240, 368, 1.55],
  [27.9, 1252, 360, 1.47],        // n5: ease back to show the shining cloud
  [28.4, 1254, 362, 1.46],
  [29.45, 1258, 708, 1.45],       // n6: down to the Moon panel BEFORE it is drawn (drawing starts 29.55)
  [35.8, 1258, 708, 1.45],
  [37.3, 960, 540, 1.0],          // n7: the whole page
  [39.9, 940, 560, 1.04],
  [41.4, 1006, 560, 1.06],        // n7: drift toward the sunset card
  [43.4, 1006, 560, 1.06],
  [44.0, 960, 540, 1.0],          // the whole page for the last moment
  [44.5, 960, 540, 1.0],
];
function c4_cam(t) {
  let k = 0; while (k < c4_KEYS.length - 2 && t > c4_KEYS[k + 1][0]) k++;
  const A = c4_KEYS[k], Bk = c4_KEYS[k + 1], u = EZ.io(seg(t, A[0], Bk[0]));
  let cx = lerp(A[1], Bk[1], u), cy = lerp(A[2], Bk[2], u), z = lerp(A[3], Bk[3], u) - (Bk[4] || 0) * Math.sin(Math.PI * u);
  const dr = 1 - seg(t, 43.2, 43.9);
  cx += dr * 8 * Math.sin(t * 0.9); cy += dr * 6 * Math.sin(t * 0.67 + 1); z *= 1 + dr * 0.012 * Math.sin(t * 0.57 + 2);
  z = Math.max(1, z);
  const hw = 960 / z, hh = 540 / z;
  cx = clamp(cx, hw, 1920 - hw); cy = clamp(cy, hh, 1080 - hh);
  return camOf({ z, p: [cx, cy], to: [960, 540] });
}
for (const id of IDS) CAMS[id] = (t) => c4_cam(t);

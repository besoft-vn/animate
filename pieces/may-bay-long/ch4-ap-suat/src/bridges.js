// =====================================================================
//  ERAS, CAMERAS, BRIDGES — chapter 4 (chapter agent's copy). No bridges: one page, one continuous camera.
// =====================================================================
const ERA_BG = IDS.map(() => '#f2ead8');
const CAMS = {};
function pieceCam(era, t) { const f = CAMS[IDS[era]]; return f ? f(t) : null; }
const BRIDGES = [];
STYLE.post = () => grain({ n: 300, dark: 'rgba(60,56,52,0.07)', light: 'rgba(255,253,245,0.09)' });
// ONE camera for the whole chapter in global time (continuous across every era boundary by construction).
// Keys: [t, centre x, centre y, zoom, dip]. The centre is clamped so the frame never leaves the 1920×1080 page.
const c4_KEYS = [
  [0.0, 640, 400, 1.42],
  [7.5, 640, 392, 1.55],                     // n1: slow push onto Gió under pressure
  [9.5, 1000, 400, 1.45, 0.06],              // n2: follow Gió onto the wing
  [12.7, 1000, 405, 1.50],
  [17.2, 1000, 430, 1.56],                   // n3: lean toward the underside
  [21.6, 1000, 385, 1.44],                   // n4: rise with the lift arrow
  [22.6, 1000, 385, 1.44],
  [23.9, 619, 731, 1.55, 0.08],              // n5: travel to the two boxes
  [29.9, 640, 728, 1.60],
  [31.1, 1300, 731, 1.55, 0.06],             // n6: slide right to the plan view
  [33.9, 1300, 731, 1.58],
  [36.0, 1320, 752, 1.66],                   // n7: push in on the square metre
  [38.6, 1320, 752, 1.66],
  [39.9, 1300, 380, 1.55, 0.06],             // n8: rise to the speed dials
  [44.7, 1300, 375, 1.60],
  [46.0, 960, 420, 1.45, 0.06],              // n9: back to the big wing
  [50.4, 960, 425, 1.50],
  [53.4, 960, 430, 1.47],                    // n10
  [55.0, 960, 540, 1.0],                     // pull back to the whole page
  [56.0, 960, 540, 1.0],
];
function c4_cam(t) {
  let k = 0; while (k < c4_KEYS.length - 2 && t > c4_KEYS[k + 1][0]) k++;
  const A = c4_KEYS[k], Bk = c4_KEYS[k + 1], u = EZ.io(seg(t, A[0], Bk[0]));
  let cx = lerp(A[1], Bk[1], u), cy = lerp(A[2], Bk[2], u), z = lerp(A[3], Bk[3], u) - (Bk[4] || 0) * Math.sin(Math.PI * u);
  const dr = 1 - seg(t, 53.4, 54.8);
  cx += dr * 16 * Math.sin(t * 0.9); cy += dr * 10 * Math.sin(t * 0.67 + 1); z *= 1 + dr * 0.012 * Math.sin(t * 0.57 + 2);
  z = Math.max(1, z);
  cx = clamp(cx, 960 / z, 1920 - 960 / z); cy = clamp(cy, 540 / z, 1080 - 540 / z);
  return camOf({ z, p: [cx, cy], to: [960, 540] });
}
for (const id of IDS) CAMS[id] = (t) => c4_cam(t);

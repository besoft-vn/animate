// =====================================================================
//  ERAS, CAMERAS, BRIDGES — chapter 2 "Ai cũng nghĩ thế" (chapter agent's copy).
//  ONE page, no bridges. The camera is ONE function of global time (keyframes, eased between), so it is continuous
//  across every era boundary. Each era: one travel to its region of the page, then a slow drift in the same sense.
//  m7 ends with the pull-back to the whole page.
// =====================================================================
const ERA_BG = IDS.map(() => '#f2ead8');
const CAMS = {};
function pieceCam(era, t) { const f = CAMS[IDS[era]]; return f ? f(t) : null; }
const BRIDGES = [];
STYLE.post = () => grain({ n: 300, dark: 'rgba(60,56,52,0.07)', light: 'rgba(255,253,245,0.09)' });
// [t, px, py, z]: world point p at the frame centre, zoom z
const C2_KEYS = [
  [0.0,   560, 480, 1.70],   // m1 the campfire corner
  [5.25,  600, 470, 1.62],
  [6.6,  1040, 400, 1.55],   // m2 travel right to the textbook
  [11.75, 1040, 405, 1.70],
  [13.0, 1060, 700, 1.55],   // m3 travel down to the graduates
  [17.25, 1075, 690, 1.60],
  [18.3, 1040, 420, 1.60],   // m4 back up to the textbook
  [22.0, 1040, 420, 1.68],
  [23.0,  560, 680, 1.50],   // m5 travel left to the bars + hero
  [26.25, 545, 670, 1.56],
  [27.5, 1360, 500, 1.38],   // m6 travel right to the globe
  [33.25, 1364, 512, 1.47],
  [37.85, 1366, 524, 1.40],   // m7 drift down to the stamp
  [38.85,  960, 540, 1.00],  // pull back (quick, so no half-cut framing lingers): the whole page
  [39.75,  960, 545, 0.985],
];
function c2_cam(t) {
  let i = 0; while (i < C2_KEYS.length - 2 && t >= C2_KEYS[i + 1][0]) i++;
  const a = C2_KEYS[i], b = C2_KEYS[i + 1], u = EZ.io(seg(t, a[0], b[0]));
  const z = lerp(a[3], b[3], u), p = [lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
  return camOf({ z, p, to: [960, 540] });
}
for (const id of IDS) CAMS[id] = c2_cam;

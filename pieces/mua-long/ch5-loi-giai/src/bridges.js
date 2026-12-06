// =====================================================================
//  ERAS, CAMERAS, BRIDGES — chapter 5 "Lời giải" (owned by the chapter agent).
//  ONE camera path in GLOBAL time (so every era boundary is continuous): full page for the chapter-1 callback, lean into
//  the far-point Earth (v2–v3), pull back for the balance, left (calendars), right (graph + pot), left (overhead Sun),
//  back to the full page for the chapter's ONE soft dissolve (v4: jump to the Vietnam map), map, Sài Gòn sky (bottom
//  left), Sài Gòn climate (top left), whole map (Hà Nội far from the equator), lean on Hà Nội, and a full-page breath.
// =====================================================================
const ERA_BG = IDS.map(() => '#f2ead8');
// [t, zoom, centre x, centre y] — the world point at the centre of the frame; eased (io) between keys
const C5_KEYS = [
  [0, 1.0, 960, 540], [3.9, 1.03, 960, 540], [5.4, 1.5, 1420, 480], [11.7, 1.58, 1440, 480],
  [13.0, 1.0, 960, 540], [14.1, 1.025, 990, 540], [15.3, 1.3, 590, 540], [19.8, 1.36, 590, 540],
  [21.2, 1.35, 1300, 530], [28.4, 1.4, 1310, 530], [29.8, 1.05, 940, 540], [36.7, 1.09, 930, 540],
  [37.55, 1.0, 960, 540], [38.25, 1.0, 960, 540], [39.6, 1.1, 1240, 540], [42.6, 1.16, 1270, 540],
  [43.9, 1.1, 860, 560], [49.0, 1.13, 860, 560], [50.3, 1.1, 880, 470], [57.8, 1.13, 900, 470],
  [59.2, 1.12, 1180, 540], [61.0, 1.15, 1200, 520], [62.4, 1.4, 1380, 330], [66.95, 1.46, 1380, 330],
  [68.0, 1.0, 960, 540], [99, 1.0, 960, 540],
];
function c5_cam(t) {
  let i = 0; while (i < C5_KEYS.length - 2 && t >= C5_KEYS[i + 1][0]) i++;
  const a = C5_KEYS[i], b = C5_KEYS[i + 1], u = EZ.io(seg(t, a[0], b[0]));
  let z = lerp(a[1], b[1], u), cx = lerp(a[2], b[2], u), cy = lerp(a[3], b[3], u);
  // KHÔNG ĐƠ: a slow, continuous breathing drift on top of the path (global time, so it never jumps at a boundary);
  // it fades out over the last second so the chapter ends on the still full page
  const dk = 1 - seg(t, DURATION - 1.4, DURATION - 0.3);
  z *= 1 + dk * 0.035 * Math.sin(TAU * t / 6.1); cx += dk * 34 * Math.sin(TAU * t / 7.3 + 0.6) / z; cy += dk * 20 * Math.sin(TAU * t / 5.2 + 1.3) / z;
  const hw = 960 / z, hh = 540 / z;                     // keep the frame on paper (the page runs 160 px past the frame)
  cx = clamp(cx, -160 + hw, 2080 - hw); cy = clamp(cy, -160 + hh, 1240 - hh);
  return camOf({ z, p: [cx, cy], to: [960, 540] });
}
const CAMS = {};
for (const id of IDS) CAMS[id] = c5_cam;
function pieceCam(era, t) { return c5_cam(t); }
// the chapter's one dissolve: the Hà Nội page → the Vietnam map (a jump on the same sheet), at full-page framing
const BRIDGES = [{ tc: ET('v4'), d: 0.3, fade: true }];
STYLE.post = () => grain({ n: 300, dark: 'rgba(60,56,52,0.07)', light: 'rgba(255,253,245,0.09)' });

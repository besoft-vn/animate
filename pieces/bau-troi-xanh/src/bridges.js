// =====================================================================
//  ERAS, CAMERAS, BRIDGES — bầu trời xanh (director's file; read by kit/morph.js)
//  3 shape-morphs (1.0s, d = 0.5) at the real screen changes, soft 0.6s crossfades elsewhere, "dome": a hard cut on the slam.
// =====================================================================
const ERA_BG = ['#f2ead8', '#f2ead8', '#f2ead8', '#f2ead8', '#f2ead8', '#e6eef6', '#f2ead8', '#f6e3cf', '#f6e3cf'];
const CAMS = {};                                                 // scene files may set CAMS.<id> = (t) => null | push(...)
function pieceCam(era, t) { const f = CAMS[IDS[era]]; return f ? f(t) : null; }
const HSP = (p) => SP(p[0], p[1], HR / 0.6, 8);                // STYLE.heroPts draws r * 0.6
const SUNP = (s, c) => ({ P: ellipsePts(s[0], s[1], s[2], s[2], 0, 64), c });
// LIỀN MẠCH (owner feedback 29/11: "nhiều hiệu ứng chuyển cảnh không cần thiết… chỉ làm chuyển cảnh khi đổi sang màn khác
// hoàn toàn"): shape-morphs only where the picture changes kind — outdoor sky → notebook diagrams (white), sky dome →
// back to the diagrams (violet), diagrams → the sunset sea (sunset). Diagram after diagram on the same notebook page
// (waves, air, scatter) and sunset → end on the same sea are soft crossfades.
const BRIDGES = [
  { tc: ET('white'),   d: 0.5, A: () => SUNP(BR.hookWhite.a, COL.sun), B: () => SUNP(BR.hookWhite.b, COL.sun) },
  { tc: ET('waves'), d: 0.3, fade: true },   // next diagram on the same notebook page: soft 0.6 s crossfade, no morph
  { tc: ET('air'), d: 0.3, fade: true },   // next diagram on the same notebook page: soft 0.6 s crossfade, no morph
  { tc: ET('scatter'), d: 0.3, fade: true },   // zoom onto two molecules of the same air diagram: soft 0.6 s crossfade, no morph
  { tc: ET('violet'),  d: 0.5, A: () => HSP(BR.domeViolet.a),   B: () => HSP(BR.domeViolet.b) },
  { tc: ET('sunset'),  d: 0.5, A: () => HSP(BR.violetSunset.a), B: () => HSP(BR.violetSunset.b) },
  { tc: ET('end'), d: 0.3, fade: true },   // same sunset sea, the hero just steps closer: soft 0.6 s crossfade, no morph
];
// KHUNG HÌNH GỌN: the kit's boiling page grain (1800 specks a frame) reads as noise on a phone — keep it faint
STYLE.post = () => grain({ n: 260, dark: 'rgba(60,56,52,0.08)', light: 'rgba(255,253,245,0.10)' });
// KHÔNG ĐƠ: a slow push-in (≤ 4%) on scenes with quiet stretches, so the frame always breathes. Centred on the frame,
// continuous through the bridges (kit/morph.js maps bridge shapes through each era's camera); stops at the silence.
const DRIFT = (t0, t1, z = 1.04) => (t) => camOf({ z: 1 + (z - 1) * EZ.io(seg(t, t0, t1)), p: [540, 900], to: [540, 900] });
CAMS.hook = DRIFT(0, ET('white') + 0.5);
// scatter keeps drifting THROUGH the silence (a frozen camera reads as a stall) and the dome opens at the same zoom,
// so the hard cut changes the picture, not the scale
const SC_Z = (t) => 1 + 0.05 * seg(t, ET('scatter') + 0.5, SLAM);
CAMS.scatter = (t) => camOf({ z: SC_Z(t), p: [540, 900], to: [540, 900] });
CAMS.dome = (t) => camOf({ z: lerp(1.05, 1.0, EZ.io(seg(t, SLAM, SLAM + 3.0))), p: [540, 900], to: [540, 900] });
CAMS.end = (t) => { const u = seg(t, ET('end') + 0.3, DURATION);   // linear push + a slow drift to the last frame (stillcheck), identity at the crossfade
  return camOf({ z: 1 + 0.07 * u, p: [540, 900], to: [540 + 22 * Math.sin(1.5 * Math.PI * u), 900 + 16 * Math.sin(Math.PI * u)] }); };
// KHÔNG ĐƠ (DAILY 5c): with the morph into "scatter" gone, the end of "air" (and the end of "violet") held still —
// both breathe now: a slow push-in and back out (≤ 4%) with a small drift, identity within 0.5 s of both edges.
const BREATHE = (id, z = 0.04) => (t) => {
  const u = seg(t, ET(id) + 0.5, EE(id) - 0.5), k = Math.sin(Math.PI * u);
  return camOf({ z: 1 + z * k, p: [540, 900], to: [540 + 14 * Math.sin(3 * Math.PI * u), 900 + 20 * Math.sin(2 * Math.PI * u)] });
};
CAMS.air = BREATHE('air');
CAMS.violet = BREATHE('violet');
CAMS.white = BREATHE('white');   // the prism beat held still before the waves crossfade (stillcheck 7.8–9.5 s)

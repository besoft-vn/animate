// =====================================================================
//  ERAS, CAMERAS, BRIDGES — tủ lạnh (director's file; read by kit/morph.js)
//  4 shape-morphs (1.0s, d = 0.5) at the real screen changes, 4 soft crossfades (0.6s) elsewhere, "end": a hard cut on the slam.
// =====================================================================
const ERA_BG = ['#f4ecd9', '#f4ecd9', '#ebb68f', '#0c0d1c', '#0c0d1c', '#0c0d1c', '#0c0d1c', '#0c0d1c', '#0c0d1c', '#f4ecd9'];
// scene files may register a camera: CAMS.<id> = (t) => null | push(...) — identity within 0.5s of either era edge
const CAMS = {};
function pieceCam(era, t) { const f = CAMS[IDS[era]]; return f ? f(t) : null; }
const HSP = (p) => SP(p[0], p[1], HR / 0.6, 8);                // STYLE.heroPts draws r * 0.6
const ringPts = () => rrectPts(RING.x - RING.w / 2, RING.y - RING.h / 2, RING.w, RING.h, RING.r, 10);
// LIỀN MẠCH (owner feedback 29/11: "nhiều hiệu ứng chuyển cảnh không cần thiết… chỉ làm chuyển cảnh khi đổi sang màn khác
// hoàn toàn"): shape-morphs only at the real changes of screen — fridge → sweaty skin (sweat), skin → navy pipe loop (loop),
// loop → zoom into the evaporator (evap), last close-up → back out to the whole loop (cycle). Kitchen → open fridge and the
// stops along the pipe (evap → comp → cond → valve) are soft 0.6 s crossfades; "end" stays the hard cut on the slam.
const BRIDGES = [
  { tc: ET('turn'),  d: 0.3, fade: true },   // same kitchen, the fridge just opens up close: a soft 0.6 s crossfade
  { tc: ET('sweat'), d: 0.5, A: () => HSP(BR.turnSweat.a), B: () => HSP(BR.turnSweat.b) },
  { tc: ET('loop'),  d: 0.5, A: () => ({ P: ellipsePts(...BR.sweatLoop.a, 0, 64), c: C.sky }), B: () => ({ P: ringPts(), c: C.cyan }) },
  { tc: ET('evap'),  d: 0.5, A: () => HSP(BR.loopEvap.a),  B: () => HSP(BR.loopEvap.b) },
  { tc: ET('comp'),  d: 0.3, fade: true },   // next stop along the same pipe (navy close-up world): soft crossfade
  { tc: ET('cond'),  d: 0.3, fade: true },   // next stop along the same pipe (navy close-up world): soft crossfade
  { tc: ET('valve'), d: 0.3, fade: true },   // next stop along the same pipe: soft crossfade
  { tc: ET('cycle'), d: 0.5, A: () => ({ P: ellipsePts(BR.valveCycle.a[0], BR.valveCycle.a[1], BR.valveCycle.a[2], BR.valveCycle.a[2], 0, 64), c: C.skyL }), B: () => ({ P: ringPts(), c: C.cyan }) },
];
// KHÔNG ĐƠ (DAILY 5c): the sweaty-skin beat breathes — a slow push-in and back out (≤ 5%) with a small drift,
// identity within 0.5 s of both edges (so the morphs in and out are untouched).
CAMS.sweat = (t) => {
  const u = seg(t, ET('sweat') + 0.5, EE('sweat') - 0.5), k = Math.sin(Math.PI * u);
  return camOf({ z: 1 + 0.05 * k, p: [540, 860], to: [540 + 16 * Math.sin(3 * Math.PI * u), 860 + 24 * Math.sin(2 * Math.PI * u)] });
};

// =====================================================================
//  ERAS, BRIDGES — mã QR (director's file; read by kit/morph.js and the pixel STYLE hooks)
//  One resolution for the whole piece (RES 270x480, 4 px per pixel), PAL16. One shape-morph (payoff → end, 1.0s, d = 0.5)
//  on the hero, which stands at the same spot (HERO) in every scene; "payoff" is a hard cut (the slam).
// =====================================================================
const ERA_BG = IDS.map(() => PAL16.night);
const ERA_RES = IDS.map(() => RES);
const ERA_POST = IDS.map(() => ({ pal: PAL16, scan: 0.08, rim: [PAL16.white, PAL16.ink] }));
function pieceCam() { return null; }   // pixel art: no camera, things move instead
const HSP = (p) => SP(p[0], p[1], HR / 0.6, 8);   // STYLE.hero draws r * 0.6 = HR
// LIỀN MẠCH (owner feedback 29/11: "nhiều hiệu ứng chuyển cảnh không cần thiết… chỉ làm chuyển cảnh khi đổi sang màn khác
// hoàn toàn"): bit → byte → finder → zigzag → mask → ecc all happen on the SAME code, hero on the same spot, so they simply
// continue (no bridge = the next beat's drawing takes over on the same frame). hook → bit steps back in time to the code
// before its mask ("chưa phủ mặt nạ"): a soft 0.6 s crossfade. The one real change of screen keeps a shape-morph:
// payoff → end (the menu card). "payoff" stays the slam.
const BRIDGES = [
  { tc: ET('bit'),    d: 0.3, fade: true },
  { tc: ET('end'),    d: 0.5, A: () => HSP(BR.payoffEnd.a),    B: () => HSP(BR.payoffEnd.b) },
];

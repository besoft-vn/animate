// =====================================================================
//  ERAS, CAMERAS, BRIDGES — lộ khoá API (director's file; read by kit/morph.js)
//  4 shape-morphs (1.0s, d = 0.5) on the red key's ring at the real screen changes, soft 0.6s crossfades elsewhere,
//  "fake": a hard cut (the slam).
// =====================================================================
const ERA_BG = ['#f4ecd9', '#f4ecd9', '#0c0d1c', '#0c0d1c', '#0c0d1c', '#0c0d1c', '#0c0d1c', '#0c0d1c', '#f4ecd9', '#f4ecd9'];
const CAMS = {};
function pieceCam(era, t) { const f = CAMS[IDS[era]]; return f ? f(t) : null; }
const KEYP = (p) => ({ P: ellipsePts(p[0], p[1], 46 * KS, 46 * KS, 0, 64), c: C.red });
// LIỀN MẠCH (owner feedback 29/11: "nhiều hiệu ứng chuyển cảnh không cần thiết… chỉ làm chuyển cảnh khi đổi sang màn khác
// hoàn toàn"): shape-morphs only where the screen changes completely — laptop on the desk → paper timeline (intro),
// paper → navy chain board (link1), navy → paper lesson (lesson), paper → laptop on the desk (fix). The links of the
// chain (link2, link3, link4) and harm on the same navy board are soft crossfades; "fake" stays the hard cut on the slam.
const BRIDGES = [
  { tc: ET('intro'), d: 0.5, A: () => KEYP(BR.hookIntro.a),  B: () => KEYP(BR.hookIntro.b) },
  { tc: ET('link1'), d: 0.5, A: () => KEYP(BR.introLink1.a), B: () => KEYP(BR.introLink1.b) },
  { tc: ET('link2'), d: 0.3, fade: true },   // next link of the chain on the same navy board: soft 0.6 s crossfade, no morph
  { tc: ET('link3'), d: 0.3, fade: true },   // next link of the chain on the same navy board: soft 0.6 s crossfade, no morph
  { tc: ET('link4'), d: 0.3, fade: true },   // next link of the chain on the same navy board: soft 0.6 s crossfade, no morph
  { tc: ET('harm'), d: 0.3, fade: true },   // same navy world, next picture of the attack: soft 0.6 s crossfade, no morph
  { tc: ET('lesson'),d: 0.5, A: () => KEYP(BR.harmLesson.a), B: () => KEYP(BR.harmLesson.b) },
  { tc: ET('fix'),   d: 0.5, A: () => KEYP(BR.lessonFix.a),  B: () => KEYP(BR.lessonFix.b) },
];
// KHUNG HÌNH GỌN: lighter grain than the kit default
STYLE.post = () => grain({ n: 700 });
// KHÔNG ĐƠ: slow linear push-in where stillcheck found a quiet stretch (link1 opens on two still servers)
CAMS.link1 = (t) => camOf({ z: 1 + 0.06 * seg(t, ET('link1'), EE('link1')), p: [540, 900], to: [540, 900] });
// KHÔNG ĐƠ (DAILY 5c): "fake" breathes after the slam — a slow push-in and back out (≤ 4%) with a small drift,
// identity at the slam (the hard cut changes the picture, not the scale) and within 0.5 s of the harm crossfade.
CAMS.fake = (t) => {
  const u = seg(t, ET('fake') + 0.3, EE('fake') - 0.5), k = Math.sin(Math.PI * u);
  return camOf({ z: 1 + 0.04 * k, p: [540, 900], to: [540 + 14 * Math.sin(3 * Math.PI * u), 900 + 20 * Math.sin(2 * Math.PI * u)] });
};

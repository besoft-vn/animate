// =====================================================================
//  ERAS, CAMERAS, BRIDGES — máy bay (director's file; read by kit/morph.js)
//  3 shape-morphs (1.0s, d = 0.5) on the hero at the real screen changes, soft 0.6s crossfades on the same stage;
//  "lift": a hard cut on the payoff (the slam).
// =====================================================================
//            hook       engine     wing       bend       pressure   push       lift       speed      takeoff    end
const ERA_BG = ['#f2ead8', '#f2ead8', '#f2ead8', '#f2ead8', '#f2ead8', '#f2ead8', '#f2ead8', '#f2ead8', '#f2ead8', '#e8eef2'];
const CAMS = {};                                                 // scene files may set CAMS.<id> = (t) => null | push(...)
function pieceCam(era, t) { const f = CAMS[IDS[era]]; return f ? f(t) : null; }
const HSP = (p) => SP(p[0], p[1], HR / 0.6, 8);                // STYLE.heroPts draws r * 0.6
// LIỀN MẠCH (owner feedback 29/11: "nhiều hiệu ứng chuyển cảnh không cần thiết… chỉ làm chuyển cảnh khi đổi sang màn khác
// hoàn toàn"): shape-morphs only at the real changes of screen: plane → wing section (wing), wing → speed chart (speed),
// chart → plane on the runway (takeoff). Everything else stays on the same stage and gets a soft 0.6 s crossfade instead:
// hook → engine (same plane, same spot — only the "hàng trăm tấn" sign dissolves), wing → bend and pressure → push (same wing
// section — only the angle/pressure annotations dissolve; a plain cut would pop them off), bend → pressure (the hero hops
// above the wing), takeoff → end (the same plane, now in the sky).
const BRIDGES = [
  { tc: ET('engine'),   d: 0.3, fade: true },   // same plane on the runway: soft crossfade (the sign dissolves)
  { tc: ET('wing'),     d: 0.5, A: () => HSP(BR.engineWing.a),   B: () => HSP(BR.engineWing.b) },
  { tc: ET('bend'),     d: 0.3, fade: true },   // same wing section: soft crossfade (the angle annotation dissolves)
  { tc: ET('pressure'), d: 0.3, fade: true },   // same wing, but the hero jumps above it: soft 0.6 s crossfade, no morph
  { tc: ET('push'),     d: 0.3, fade: true },   // same wing section: soft crossfade (the pressure blobs dissolve)
  { tc: ET('speed'),    d: 0.5, A: () => HSP(BR.liftSpeed.a),    B: () => HSP(BR.liftSpeed.b) },
  { tc: ET('takeoff'),  d: 0.5, A: () => HSP(BR.speedTakeoff.a), B: () => HSP(BR.speedTakeoff.b) },
  { tc: ET('end'), d: 0.3, fade: true },   // same plane, now off the ground in the sky: soft 0.6 s crossfade, no morph
];
// KHUNG HÌNH GỌN: the kit's boiling page grain reads as noise on a phone — keep it faint
STYLE.post = () => grain({ n: 260, dark: 'rgba(60,56,52,0.08)', light: 'rgba(255,253,245,0.10)' });
// KHÔNG ĐƠ: slow push-ins (≤ 5%), centred, so quiet stretches breathe. push keeps drifting THROUGH the silence and lift
// opens at the same zoom, so the hard cut changes the picture, not the scale.
const DRIFT = (t0, t1, z = 1.04) => (t) => camOf({ z: 1 + (z - 1) * EZ.io(seg(t, t0, t1)), p: [540, 900], to: [540, 900] });
CAMS.hook = (t) => camOf({ z: 1 + 0.04 * Math.sin(Math.PI * seg(t, 0, ET("engine") - 0.5)), p: [540, 900], to: [540, 900] });   // in and back out: identity at the bridge
const PU_Z = (t) => 1 + 0.05 * seg(t, ET('push') + 0.5, SLAM);
CAMS.push = (t) => camOf({ z: PU_Z(t), p: [540, 900], to: [540, 900] });
CAMS.lift = (t) => camOf({ z: lerp(1.05, 1.0, EZ.io(seg(t, SLAM, SLAM + 3.0))), p: [540, 900], to: [540, 900] });
CAMS.end = (t) => camOf({ z: 1 + 0.05 * seg(t, ET('end') + 0.5, DURATION - 1), p: [540, 900], to: [540, 900] });
// KHÔNG ĐƠ (DAILY 5c): the takeoff beat breathes (stillcheck 45.8–47.5 s): a slow push-in and back out (≤ 4%) with a small
// drift, identity within 0.5 s of the morph in and of the crossfade out.
CAMS.takeoff = (t) => {
  const u = seg(t, ET('takeoff') + 0.5, EE('takeoff') - 0.5), k = Math.sin(Math.PI * u);
  return camOf({ z: 1 + 0.04 * k, p: [540, 900], to: [540 + 14 * Math.sin(3 * Math.PI * u), 900 + 20 * Math.sin(2 * Math.PI * u)] });
};

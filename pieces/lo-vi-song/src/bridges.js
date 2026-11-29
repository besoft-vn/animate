// =====================================================================
//  ERAS, CAMERAS, BRIDGES — lò vi sóng (director's file; read by kit/morph.js)
//  LIỀN MẠCH (owner feedback 29/11: "chỉ làm chuyển cảnh khi đổi sang màn khác hoàn toàn"): hook -> magnet -> bounce
//  are one microwave in the same spot (hook -> magnet dissolves: the closed door gives way to the cutaway), and
//  water -> flip -> jostle one molecule field with the hero pinned: those simply continue (no bridge). heat -> depth
//  is the same rice-ball close-up but rewinds to cold: a 0.6s crossfade. Shape-morphs only at the three real changes
//  of screen: bounce -> water (into the molecules), depth -> table (top-down turntable), table -> end (the oven again).
//  "heat" stays a hard cut on the payoff (the slam).
// =====================================================================
//            hook       magnet     bounce     water      flip       jostle     heat       depth      table      end
const ERA_BG = ['#f4ecd9', '#f4ecd9', '#f4ecd9', '#0c0d1c', '#0c0d1c', '#0c0d1c', '#f4ecd9', '#f4ecd9', '#f4ecd9', '#f4ecd9'];
const CAMS = {};                                                 // scene files may set CAMS.<id> = (t) => null | push(...)
function pieceCam(era, t) { const f = CAMS[IDS[era]]; return f ? f(t) : null; }
const HSP = (p) => SP(p[0], p[1], HR / 0.6, 8);                // STYLE.heroPts draws r * 0.6
const CIRC = (s, c) => ({ P: ellipsePts(s[0], s[1], s[2], s[2], 0, 64), c });
const cavPts = () => rrectPts(CAV.x, CAV.y, CAV.w, CAV.h, 26, 12);
const BRIDGES = [
  { tc: ET('magnet'), d: 0.3, fade: true },   // same oven, same spot, but the closed door opens into the cutaway: dissolve, no morph
  { tc: ET('water'),  d: 0.5, A: () => HSP(BR.bounceWater.a), B: () => HSP(BR.bounceWater.b) },
  { tc: ET('depth'),  d: 0.3, fade: true },   // same close-up, time jumps back (hot -> cold rice): crossfade, no morph
  { tc: ET('table'),  d: 0.5, A: () => CIRC(BR.depthTable.a, COL.metal), B: () => CIRC(BR.depthTable.b, COL.metal) },
  { tc: ET('end'),    d: 0.5, A: () => CIRC(BR.tableEnd.a, COL.rice),   B: () => CIRC(BR.tableEnd.b, COL.rice) },
];
// KHUNG HÌNH GỌN: the kit's grain (2600 specks a frame) reads as noise on a phone — keep it faint
STYLE.post = () => grain({ n: 300 });
// KHÔNG ĐƠ: slow push-ins (≤ 5%) on quiet stretches, centred, linear; jostle keeps drifting THROUGH the silence and heat
// opens at the same zoom, so the hard cut changes the picture, not the scale
const DRIFT = (t0, t1, z = 1.04) => (t) => camOf({ z: 1 + (z - 1) * EZ.io(seg(t, t0, t1)), p: [540, 900], to: [540, 900] });

const JO_Z = (t) => 1 + 0.05 * seg(t, ET('jostle') + 0.5, SLAM);
CAMS.jostle = (t) => camOf({ z: JO_Z(t), p: [540, 900], to: [540, 900] });
CAMS.heat = (t) => camOf({ z: lerp(1.05, 1.0, EZ.io(seg(t, SLAM, SLAM + 3.0))), p: [540, 900], to: [540, 900] });
// centred right of the panel display, so the push never carries the "0:00" under the phone UI (x > 940)
CAMS.end = (t) => camOf({ z: 1 + 0.05 * seg(t, ET('end') + 0.5, DURATION - 1), p: [880, 900], to: [880, 900] });
// KHÔNG ĐƠ on the continuous stages (no bridge window to hide a still stretch any more): a gentle push in and back out,
// z = 1 at both ends of the scene, so the neighbouring beats still meet at the same scale (no pop at the boundary)
const BREATHE = (id, z) => (t) => camOf({ z: 1 + (z - 1) * Math.sin(Math.PI * seg(t, ET(id), EE(id))), p: [540, 900], to: [540, 900] });
CAMS.magnet = BREATHE('magnet', 1.04);
CAMS.depth = BREATHE('depth', 1.04);

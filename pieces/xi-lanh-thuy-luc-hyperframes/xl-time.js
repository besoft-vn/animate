// Shared clock for "Xi lanh khí nén – thuỷ lực" (picture + sound). Pure functions of t (s), no randomness.
// Reference machine (research.md §0): Komatsu PC200-8M0 — boom 5.700 mm, arm 2.925 mm [V]
//   cylinders bore × stroke × rod [V]: boom 2 × 120 × 1.334 × 85 · arm 135 × 1.490 × 95 · bucket 115 × 1.120 × 80
//   relief 37,3 MPa ≈ 373 bar [V] · pump 439 L/min [V] · bucket digging force 149 kN ≈ 15,2 t (Power Max) [V]
//   one boom cylinder: 37,3 N/mm² × 11.310 mm² = 422 kN ≈ 43 t [C] · same tube at 6 bar air: 6,8 kN ≈ 0,7 t → 62× [C]
//   soil in a 0,97 m³ bucket × 1,8 t/m³ ≈ 1,7 t [C]
// Scenes (s): 1 outside, real speed, boom lifts a full bucket 0–8 · 2 zoom onto the boom cylinder (Ø 120, stroke 1,33 m) 8–15,5
//   3 cutaway: oil pushes the piston, F = p × A, ≈43 t 15,5–25 · 4 air 6 bar vs oil 373 bar, same tube: 62× 25–34
//   5 + joystick & 4/3 spool valve: extend / hold / retract 34–43,5 · 6 + pump, tank, relief → whole machine circuit, 4 cylinders 43,5–54,5
//   7 outside again, real speed: dig cycle, ≈15 t digging force 54,5–64,5
(function (G) {
  const S = [0, 8, 15.5, 25, 34, 43.5, 54.5, 64.5];
  const DUR = S[7], NS = 7;
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const lerp = (a, b, u) => a + (b - a) * u;
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };
  const D2R = Math.PI / 180;

  // ---------------- excavator geometry (mm; x = 0 at the swing centre, + forward; y up from the ground) ----------------
  // boom: foot pin F, tip pin at 5.700 mm along the boom axis, banana bend above that axis. Local boom frame: x along F→tip, y = left normal
  const BOOM = 5700, ARM = 2925;
  const F = [300, 2000];                 // boom foot pin [E: PC200 class ≈ 2 m high]
  const BOOM_ROD = [2250, -330];         // boom-cylinder rod eye on the boom belly (boom frame)
  const BOOM_BASE = [700, 1150];         // boom-cylinder foot pin on the revolving frame (world)
  const ARMC_BASE = [2500, 820];         // arm-cylinder foot on top of the boom (boom frame)
  const ARM_TAIL = [-560, 210];          // arm-cylinder rod eye on the arm tail (arm frame: x along tip pin → bucket pin, y = left normal)
  const BKTC_BASE = [480, 300];          // bucket-cylinder foot on the arm (arm frame)
  const LINK_PIV = [ARM - 500, 30];     // side-link pivot on the arm (arm frame)
  const L1 = 500, L2 = 480;              // side link, H-link lengths [E]
  const BKT_LEV = [-50, 400];            // H-link pin on the bucket (bucket frame: x from bucket pin toward the tooth tip)
  const BKT_TIP = 1450;                  // bucket pin → tooth tip [E: 0,97 m³ bucket]
  // cylinders: bore, rod, stroke, closed pin-to-pin [V bore/rod/stroke · E closed length]
  const CYL = {
    boom: { D: 120, d: 85, st: 1334, L0: 1900 },
    arm: { D: 135, d: 95, st: 1490, L0: 2330 },
    bkt: { D: 115, d: 80, st: 1120, L0: 1580 },
  };

  const rot = (p, a) => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];
  const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const len = (a) => Math.hypot(a[0], a[1]);
  // circle–circle intersection, the solution on the left of a→b
  function cc(a, ra, b, rb) {
    const dv = sub(b, a), dd = len(dv), x = (dd * dd + ra * ra - rb * rb) / (2 * dd), h = Math.sqrt(Math.max(0, ra * ra - x * x));
    const ux = [dv[0] / dd, dv[1] / dd];
    return [a[0] + ux[0] * x - ux[1] * h, a[1] + ux[1] * x + ux[0] * h];
  }
  // forward kinematics: q = { b: boom angle (deg, F→tip from horizontal), a: arm angle relative to boom (deg), k: bucket angle relative to arm (deg) }
  function fk(q) {
    const ab = q.b * D2R, aa = ab + q.a * D2R, ak = aa + q.k * D2R;
    const B = (p) => add(F, rot(p, ab)), A0 = B([BOOM, 0]), A = (p) => add(A0, rot(p, aa)), K0 = A([ARM, 0]), Kb = (p) => add(K0, rot(p, ak));
    const lev = Kb(BKT_LEV), piv = A(LINK_PIV);
    const R = cc(piv, L1, lev, L2);   // link joint (bucket-cylinder rod eye): one assembly mode, on the left of pivot → lever
    const bc = { a: BOOM_BASE, b: B(BOOM_ROD) }, ac = { a: B(ARMC_BASE), b: A(ARM_TAIL) }, kc = { a: A(BKTC_BASE), b: R };
    for (const c of [bc, ac, kc]) c.L = len(sub(c.b, c.a));
    return { ab, aa, ak, B, A, Kb, A0, K0, lev, piv, R, tip: Kb([BKT_TIP, 0]), bc, ac, kc };
  }
  // rod extension (0…1 of the stroke) of a cylinder
  const ext = (c, L) => (L - CYL[c].L0) / CYL[c].st;

  // ---------------- poses & motion ----------------
  // poses kept close to the tracks so the bucket stays left of x 960 on screen while it is low (Reels overlay rule);
  // the arm reaches out only when the bucket is high (dump)
  const P = {
    reach: { b: 20, a: -120, k: 60 },    // bucket open on the near flank of the pile
    dig: { b: 23, a: -126, k: 0 },       // teeth biting into the pile
    curl: { b: 21, a: -124, k: -98 },    // bucket curled shut, full
    carry: { b: 34, a: -128, k: -100 },  // boom raised, full bucket in the air (scene 1 end)
    high: { b: 42, a: -128, k: -100 },   // scene 2 end (rod far out)
    dump: { b: 57, a: -100, k: 40 },     // boom up, arm out, bucket open over the pile
  };
  const mix = (p, q, u) => ({ b: lerp(p.b, q.b, u), a: lerp(p.a, q.a, u), k: lerp(p.k, q.k, u) });
  // keyframed pose track: [[t, pose], …] with smoothstep between keys
  function track(keys, t) {
    if (t <= keys[0][0]) return keys[0][1];
    for (let i = 0; i < keys.length - 1; i++) if (t < keys[i + 1][0]) return mix(keys[i][1], keys[i + 1][1], sm(seg(t, keys[i][0], keys[i + 1][0])));
    return keys[keys.length - 1][1];
  }
  const T = {
    // 1: real speed: bucket finishes curling in the pile, then the boom lifts the full bucket (≈4 s, research §2 speeds)
    curl1: [0.2, 1.4], lift1: [1.5, 5.6], push1: [5.0, 8.0], hero1: 3.2,
    // 2: slowed down: camera zooms onto the boom cylinder; the rod keeps sliding out slowly; dimension lines
    zoom2: [8.0, 9.8], spot2: [9.4, 10.0], dimD2: 10.4, hero2: 10.9, dimS2: 12.0,
    // 3: cutaway (flip): oil fills the cap end, pressure arrows on the piston face, force arrow on the rod
    flip3: [15.25, 15.75], oil3: 16.6, lb3: 16.8, arr3: 18.6, push3: [17.0, 24.8], hero3: 20.4, cap3: 21.6,
    // 4: comparison: same tube Ø120 — air 6 bar vs oil 373 bar; a weight lands on both rods; arrows; freeze from 30,2 s
    in4: [25.0, 25.8], drop4: 26.0, land4: 26.5, lb4: 26.8, freeze4: 27.9, arr4: 28.2, hero4: 30.2,
    // 5: joystick + spool valve: extend → hold → retract → hold
    in5: [34.0, 34.8], lb5: 35.0, sp5: [[36.0, 0], [36.5, -1], [38.6, -1], [39.1, 0], [40.4, 0], [40.9, 1], [42.6, 1], [43.0, 0]], hero5: 37.2,
    // 6: + pump, tank, relief valve; then the camera pulls back to the whole excavator, all 4 cylinders moving during a dig
    pump6: 44.0, tank6: 44.7, relief6: 45.4, hero6: 46.0, pull6: [47.6, 49.4], dig6: [48.2, 54.5],
    // 7: outside again, real speed: full digging cycle; hero; ending
    hero7: 57.6, end7: 60.0, c7: [1.0, 2.6, 3.6, 5.0, 6.8, 10.0],   // scene 7 key offsets: dump, reach, dig, curl, carry, end (full bucket held high)
  };
  const SPEED = ['tốc độ thật', 'chậm lại', 'chậm lại', 'chậm lại', 'chậm lại', 'chậm lại', 'tốc độ thật'];

  // spool position −1 (P→A, extend) · 0 (hold) · +1 (P→B, retract) in scene 5
  function spool5(t) { const k = T.sp5; if (t <= k[0][0]) return 0; for (let i = 0; i < k.length - 1; i++) if (t < k[i + 1][0]) return lerp(k[i][1], k[i + 1][1], sm(seg(t, k[i][0], k[i + 1][0]))); return 0; }
  // rod position of the scene-5 cylinder (0…1), integral of −spool (flow ∝ opening); retract runs 2× faster (half the area)
  function rod5(t) { let x = 0.25; const dt = 0.02; for (let s = S[4]; s < t; s += dt) { const sp = spool5(s), v = Math.abs(sp) < 0.05 ? 0 : -sp; x += (v > 0 ? 0.13 * v : 0.26 * v) * Math.min(dt, t - s); } return clamp(x, 0, 1); }

  // excavator pose over the whole film (scenes 1, 2, 6, 7 use it)
  // (scene 7 keys: T.c7)
  function pose(t) {
    const K1 = [[0, P.dig], [T.curl1[0], P.dig], [T.curl1[1], P.curl], [T.lift1[0], P.curl], [T.lift1[1], P.carry]];
    if (t < T.lift1[1]) return track(K1, t);
    if (t < S[2]) return mix(P.carry, P.high, (t - T.lift1[1]) / (S[2] - T.lift1[1]));
    const P67 = { b: 44, a: -126, k: -95 };
    // scene 6: one dig, close to real speed: reach → dig → curl → lift
    if (t < S[6]) return track([[S[5], P.reach], [T.dig6[0], P.reach], [T.dig6[0] + 1.4, P.dig], [T.dig6[0] + 3.0, P.curl], [T.dig6[0] + 5.4, P.carry], [S[6], P67]], t);
    // scene 7: real speed: dump → reach → dig → curl → lift; the film ends lifting the full bucket (boom stays clear of the hero text)
    const c = T.c7.map((d) => S[6] + d);
    const up = { b: 54, a: -118, k: -90 }, back = { b: 54, a: -126, k: 50 };   // boom rises before the arm swings out, and the arm folds in before the boom drops
    return track([[S[6], P67], [S[6] + 0.45, up], [c[0], P.dump], [c[0] + 0.8, back], [c[1], P.reach], [c[2], P.dig], [c[3], P.curl], [c[4], P.carry], [c[5], P.high]], t);
  }

  // sound events [time, kind, value]
  const EVENTS = [];
  for (const k of T.sp5.slice(1)) EVENTS.push([k[0], 'spool', k[1]]);
  EVENTS.push([T.land4, 'land', 0]);
  for (const t of [T.hero1, T.hero2, T.hero3, T.hero4, T.hero5, T.hero6, T.hero7]) EVENTS.push([t, 'hero', 0]);
  EVENTS.push([T.dimD2, 'dim', 0], [T.dimS2, 'dim', 1], [T.pump6, 'add', 0], [T.tank6, 'add', 1], [T.relief6, 'add', 2]);

  G.XL = { DUR, S, NS, T, SPEED, F, BOOM, ARM, CYL, BKT_TIP, P, fk, ext, pose, mix, track, spool5, rod5, EVENTS, scene, clamp, seg, sm, lerp, rot, D2R };
})(typeof window !== 'undefined' ? window : globalThis);

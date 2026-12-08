// Shared clock for the hydraulic brake & ABS video (picture + sound). Toyota Vios 1.5 E: front ventilated discs, rear drums, ABS/EBD.
// Everything is a pure function of t (s). Numbers from research.md:
//   pedal 200 N [E] × lever 4 [V generic] × booster 3 [E] = 2 400 N on the master piston [C]
//   master Ø22,22 mm (3,88 cm²) [E] → p = 62 bar [C] · caliper Ø54 mm (22,9 cm²) [V Yaris / E Vios] → 14,2 kN clamp, ×5,9 [C]
//   travel: master 1,8 mm ↔ caliper 0,3 mm [C on E] · torque 1 130 N·m per front wheel [C]
//   100 km/h = 27,8 m/s · wheel 880 rpm [C] · mass ≈1 180 kg [E]
//   ABS stop (μ ≈ 0,9, dry): a = 8,83 m/s² → 43,7 m ≈ 44 m, 3,15 s [C on E] (press test ≈43 m, search snippet only)
//   locked wheels (μ ≈ 0,75): a = 7,36 m/s² [E] — illustrative ("minh hoạ")
//   ABS: up to ~15 pressure cycles per second [V Toyota]; slip held at 10–20 % [V/E]
// Slow-motion factor KS = 1/20 for the hydraulic scenes and the ABS valve scene: a 0,2 s pedal stab lasts 4 s on screen
// and one 15 Hz ABS cycle (67 ms) lasts 1,33 s.
(function (G) {
  const DUR = 56.5;
  const T = {
    s2: 6.0, s3: 13.0, s3b: 17.5, s4: 22.5, s4b: 28.5, s5: 31.0, s6: 37.0, s7: 46.0, card: 51.5, end: 56.5,
    b1: 2.4,                    // hook: foot hits the pedal
    p2a: 7.0, p2b: 11.0,        // pedal → master: 4 s on screen = 0,2 s real
    p3a: 13.5, p3b: 15.0,       // Pascal: lines fill with pressure
    p3ba: 18.2, p3bb: 21.8,     // liquid lever
    p4a: 23.0, p4b: 26.2,       // caliper: piston 23,0–24,0 · body slides 24,2–25,2 · clamp force 25,2–26,2
    p4ba: 29.0, p4bb: 29.9,     // drum shoes
    b5: 31.9,                   // no ABS: brake (wheels lock)
    abs0: 38.4,                 // ABS starts cycling (slow motion)
    b7: 47.4,                   // ABS on: brake + steer
  };
  const KS = 1 / 20, V0 = 100 / 3.6, AB = 0.9 * 9.81, AL = 0.75 * 9.81, PMAX = 62, N100 = 880, RW = 0.3015, OBS = 35;
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const TAU = Math.PI * 2;
  const TIMP = T.b5 + (V0 - Math.sqrt(V0 * V0 - 2 * AL * OBS)) / AL;        // no ABS: front bumper reaches the obstacle (35 m)
  const VIMP = V0 - AL * (TIMP - T.b5);                                       // ≈16 m/s ≈ 58 km/h
  const TSTOP1 = T.b1 + V0 / AB, TSTOP7 = T.b7 + V0 / AB;
  // ---- car speed (m/s, real) in the three real-speed scenes
  function vCar(t) {
    if (t < T.s2) return t < T.b1 ? V0 : Math.max(0, V0 - AB * (t - T.b1));
    if (t >= T.s5 && t < T.s6) return t < T.b5 ? V0 : t < TIMP ? V0 - AL * (t - T.b5) : 0;
    if (t >= T.s7 && t < T.card) return t < T.b7 ? V0 : Math.max(0, V0 - AB * (t - T.b7));
    return 0;
  }
  // ---- ABS model. Phase fraction φ of a cycle: Giữ [0, .25) · Giảm [.25, .5) · Tăng [.5, 1)
  const CYC6 = 1 / 15 / KS;                                                    // 1,333 s on screen
  const phi6 = (t) => ((((t - T.abs0) / CYC6) % 1) + 1) % 1;
  const phi7 = (t) => ((((t - T.b7 - 0.2) * 15) % 1) + 1) % 1;
  const phaseOf = (f) => (f < 0.25 ? 'hold' : f < 0.5 ? 'dump' : 'apply');
  const stairs = (u) => { const k = Math.min(2, Math.floor(u * 3)), r = u * 3 - k; return (k + sm(clamp(r / 0.45))) / 3; };
  function pwOf(f) {                                                            // wheel-cylinder pressure, relative (1 = lock threshold)
    if (f < 0.25) return 1;
    if (f < 0.5) return 1 - 0.45 * sm((f - 0.25) / 0.25);
    return 0.55 + 0.45 * stairs((f - 0.5) / 0.5);
  }
  const slipOf = (f) => 15 + 5 * Math.cos(TAU * (f - 0.3));                     // % — max just after the dump starts, min before reapply
  function phase6(t) { return t < T.abs0 ? 'norm' : phaseOf(phi6(t)); }
  function pw6(t) { return t < T.abs0 ? 0.35 + 0.65 * sm(seg(t, T.s6, T.abs0)) : pwOf(phi6(t)); }
  function slip6(t) { return t < T.abs0 ? 3 + 10.5 * sm(seg(t, T.s6, T.abs0)) : slipOf(phi6(t)); }
  const absOn7 = (t) => t >= T.b7 + 0.2 && vCar(t) > 1.0;
  function slip7(t) {
    if (t < T.b7) return 0;
    if (t < T.b7 + 0.2) return 13.5 * sm(seg(t, T.b7, T.b7 + 0.2));
    if (vCar(t) <= 1.0) return 0;
    return slipOf(phi7(t));
  }
  function phase7(t) { return absOn7(t) ? phaseOf(phi7(t)) : 'norm'; }
  // ---- line pressure (bar) for colouring the fluid and the readouts
  function pLine(t) {
    if (t < T.s2) return t < T.b1 ? 0 : PMAX * sm(seg(t, T.b1, T.b1 + 0.25));
    if (t < T.s3) return PMAX * sm(seg(t, T.p2a, T.p2b));
    if (t < T.s3b) return PMAX * sm(seg(t, T.p3a, T.p3b));
    if (t < T.s4) return PMAX * sm(seg(t, T.p3ba, T.p3bb));
    if (t < T.s4b) return PMAX * sm(seg(t, 25.2, T.p4b));                         // both pads touch first, then the pressure builds
    if (t < T.s5) return PMAX * sm(seg(t, T.p4ba + 0.3 * (T.p4bb - T.p4ba), T.p4bb));
    if (t < T.s6) return t < T.b5 ? 0 : PMAX;
    if (t < T.s7) return PMAX;
    return t < T.b7 ? 0 : PMAX;
  }
  // travel fraction of the pistons (0 = rest, 1 = full) — mostly before the pressure rises (clearance first)
  function travel(t) {
    if (t < T.s3) return sm(seg(t, T.p2a, T.p2b));
    if (t >= T.s3b && t < T.s4) return sm(seg(t, T.p3ba, T.p3bb));
    if (t >= T.s4 && t < T.s4b) return sm(seg(t, T.p4a, T.p4a + 0.5 * (T.p4b - T.p4a)));
    if (t >= T.s4b && t < T.s5) return sm(seg(t, T.p4ba, T.p4ba + 0.5 * (T.p4bb - T.p4ba)));
    return 0;
  }
  // ---- wheel speed (rpm, real) per scene
  function nWheel(t) {
    if (t < T.s2) return N100 * vCar(t) / V0;
    if (t < T.s5) {                                                             // slow-motion hydraulic scenes: car braking from 100 km/h once the pads bite
      const t0 = t < T.s4 ? 1e9 : t < T.s4b ? 25.2 : T.p4ba + 0.5 * (T.p4bb - T.p4ba);
      const tr = Math.max(0, t - t0) * KS;
      return N100 * Math.max(0, V0 - AB * tr * seg(t, t0, t0 + 0.6)) / V0;
    }
    if (t < T.s6) return t < T.b5 ? N100 : t < T.b5 + 0.12 ? N100 * (1 - sm(seg(t, T.b5, T.b5 + 0.12))) : 0;
    if (t < T.s7) { const vc = V0 - AB * (t - T.s6) * KS; return N100 * vc / V0 * (1 - slip6(t) / 100); }
    if (t < T.card) return N100 * vCar(t) / V0 * (1 - slip7(t) / 100);
    return 0;
  }
  const cUp = (t) => sm(seg(t, 23.0, 24.0)), cUb = (t) => sm(seg(t, 24.2, 25.2));   // floating caliper: piston, then body
  const vCar6 = (t) => V0 - AB * (t - T.s6) * KS;
  const kd = (t) => (t >= T.s2 && t < T.s5) || (t >= T.s6 && t < T.s7) ? KS : 1;
  // ---- steering (front-wheel angle, deg, + = left) and lateral offset (m, + = left)
  const LC0 = 8, LC1 = 28, LAT = 3.5;                                           // ABS lane change between 8 and 28 m after the brake point
  function lat7(d) { return LAT * sm(clamp((d - LC0) / (LC1 - LC0))); }
  function steer(t) {
    if (t >= T.s5 && t < T.s6) return 9 * sm(seg(t, T.b5 + 0.3, T.b5 + 0.7));   // driver steers, the locked car goes straight
    return 0;
  }
  // integrated quantities
  const DTS = 1 / 1200, N = Math.ceil((DUR + 1) / DTS);
  const DI = new Float64Array(N + 1), AW = new Float64Array(N + 1);
  for (let i = 1; i <= N; i++) {
    const tm = (i - 0.5) * DTS, b = [T.s2, T.s5, T.s7].some((q) => Math.abs(tm - q) < DTS) ? 0 : 1;
    DI[i] = (b ? DI[i - 1] : 0) + vCar(tm) * DTS;
    AW[i] = AW[i - 1] + nWheel(tm) * 6 * kd(tm) * DTS;
  }
  const look = (arr) => (t) => { const x = clamp(t, 0, DUR) / DTS, i = Math.min(N - 1, Math.floor(x)), u = x - i; return arr[i] + (arr[i + 1] - arr[i]) * u; };
  const distAll = look(DI);
  // distance travelled since the brake point of the scene (m)
  const dBrake = (t) => { const tb = t < T.s2 ? T.b1 : t < T.s6 ? T.b5 : T.b7; return distAll(t) - distAll(tb); };
  G.PA = { DUR, T, KS, V0, AB, AL, PMAX, N100, RW, OBS, TIMP, VIMP, TSTOP1, TSTOP7, CYC6, LC0, LC1, LAT,
    vCar, vCar6, phi6, phi7, phase6, phase7, pw6, slip6, slip7, absOn7, pLine, travel, nWheel, kd, lat7, steer, cUp, cUb,
    dist: distAll, dBrake, angW: look(AW) };
})(typeof window !== 'undefined' ? window : globalThis);

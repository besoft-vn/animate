// Shared clock for "Động cơ đầu xe kéo" (picture + sound). Everything is a pure function of t (s), no randomness.
// Reference engine (research.md §0–1): Cummins ISX15, 450 hp — inline 6, 137 × 169 mm, 14,9 L, 2.237 N·m at 1.000 v/ph [V].
//   turbo ≈100.000 v/ph [E/C] · boost ≈2 bar gauge (PR ≈3) [E] · air ×2,0 without cooler, ×2,8 with cooler [C]
//   compressor out ≈180 °C [C], after the charge-air cooler ≈50 °C [E] · engine brake 540 hp at 1.900 v/ph [V] > 450 hp
//   48 t gross combination (VN limit) [V] · ≈1.400 v/ph in the flat-torque band [C] · Vios 140 N·m → ×16 [C]
// Scenes (s): 1 outside, climbing 0–7.5 · 2 hood tilts, engine, turbo spotlight 7.5–15 · 3 how the turbo works 15–24
//   4 one cylinder without / with turbo 24–32 · 5 + charge-air cooler 32–40 · 6 + engine brake on a long downhill 40–51
//   7 outside again, climbing: the answer 51–60
(function (G) {
  const S = [0, 7.5, 15, 24, 32, 40, 51, 60];
  const DUR = S[7], NS = 7;
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const ism = (u) => u * u * u - u * u * u * u / 2;           // ∫0^u sm(s) ds (smooth speed ramps → monotone positions)
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };
  const T = {
    // 1: rig climbs at 25 km/h, hero from 1,4 s
    hero1: 1.4,
    // 2: hood tilts forward, camera pushes into the engine bay, then only the turbo stays bright
    hood: [8.0, 9.7], push2: [9.3, 11.3], spot2: [10.9, 11.6], lb2a: 9.3, lb2b: 11.7,
    // 3: turbo section, slowed ×3.000: rotor spins up, exhaust (orange) drives the turbine, then shaft + compressor (blue air)
    spin3: [15.2, 16.6], ex3: 15.5, foc3: [17.5, 18.0], air3: 17.6, lb3: [16.2, 17.8, 18.4], hero3: 19.6, all3: 19.6,
    // 4: one cylinder, without / with turbo, slowed ×30 (1.000 v/ph); crank angle 0 = TDC at the start of intake
    c4: 24.0, th4: 650, cyc4: 3.6, hero4: 26.4,
    // 5: charge-air cooler, slowed ×30
    lb5a: 32.9, hero5: 34.0, lb5b: 35.0,
    // 6A: engine brake, one cylinder, slowed ×60 (1.900 v/ph), fuel off · 6B (from 45.8): drive wheel at real speed + drum temperature
    c6: 40.0, th6: -80, cyc6: 3.79, lb6: 40.8, lb6f: 41.4, hero6: 45.0, p6: 46.9, lb6r: 47.5, lb6b: 49.2,
    // 7: the answer
    hero7: 52.4, bars7: 53.0, tag7: 53.8,
  };
  const SPEED = ['tốc độ thật', 'tốc độ thật', 'làm chậm ×3.000', 'làm chậm ×30', 'làm chậm ×30', 'làm chậm ×60', 'tốc độ thật'];

  // ---------------- truck motion (mm along the road) ----------------
  const V1 = 25 / 3.6 * 1000;                  // 25 km/h climbing
  const xTruck1 = (t) => V1 * t;
  // scene 7: pulls away 15 → 25 km/h over 51,2–54,2 s (smooth ramp)
  const V7a = 15 / 3.6 * 1000, V7b = V1, R7 = [51.2, 54.2];
  function xTruck7(t) {
    const t0 = S[6], tt = Math.max(0, t - t0);
    if (t < R7[0]) return V7a * tt;
    const d = R7[1] - R7[0], x0 = V7a * (R7[0] - t0);
    if (t < R7[1]) { const u = seg(t, R7[0], R7[1]); return x0 + V7a * (t - R7[0]) + (V7b - V7a) * d * ism(u); }
    return x0 + V7a * d + (V7b - V7a) * d / 2 + V7b * (t - R7[1]);
  }
  // engine speed (v/ph) at real speed (for the sound and the idle shake)
  function rpm(t) {
    const s = scene(t);
    if (s === 1) return 1400;
    if (s === 2) return 650;
    if (s === 7) return 1000 + 400 * sm(seg(t, R7[0], R7[1]));
    return 0;
  }

  // ---------------- scene 3: turbo rotor angle (rad); slowed ×3.000 → 100.000/60/3.000 = 0,556 rev/s ----------------
  const W3 = 2 * Math.PI * 100000 / 60 / 3000;
  function rotor3(t) {
    const [a, b] = T.spin3, d = b - a;
    if (t <= a) return 0;
    if (t < b) return W3 * d * ism(seg(t, a, b));
    return W3 * (d / 2 + (t - b));
  }
  const spin3v = (t) => W3 * sm(seg(t, T.spin3[0], T.spin3[1]));   // rad/s
  // scene 2: the turbo turns at idle (drawn slowed so the blades read): 0,8 rev/s
  const rotor2 = (t) => 2 * Math.PI * 0.8 * Math.max(0, t - S[1]);

  // ---------------- one cylinder (mm): ISX15 137 × 169, rod ≈280 [E] ----------------
  const BORE = 137, STROKE = 169, CR = STROKE / 2, ROD = 280, CLR = 9;   // CLR: piston-to-head gap at TDC (CR 18,9 → ≈9 mm equivalent) [C]
  const pistonS = (thDeg) => { const a = thDeg * Math.PI / 180, s = Math.sin(a); return CR * (1 - Math.cos(a)) + ROD - Math.sqrt(ROD * ROD - CR * CR * s * s); };   // 0 at TDC, 169 at BDC
  const theta4 = (t) => T.th4 + 720 * (t - T.c4) / T.cyc4;
  // 6A: ×60 (1.900 v/ph), but time slows further to ×600 around TDC of compression (θ 338–382), where the brake opens the exhaust valve
  const R6 = 720 / T.cyc6;                                   // deg/s at ×60
  const g6 = (th) => { const a = ((th % 720) + 720) % 720; if (a < 300 || a > 420) return 1; if (a < 338) return 1 - 0.9 * sm((a - 300) / 38); if (a <= 382) return 0.1; return 0.1 + 0.9 * sm((a - 382) / 38); };
  const DT6 = 0.002, TH6 = [T.th6];
  for (let i = 1; i * DT6 <= 8; i++) TH6.push(TH6[i - 1] + R6 * g6(TH6[i - 1]) * DT6);
  function theta6(t) {
    const x = (t - T.c6) / DT6; if (x <= 0) return T.th6 + R6 * (t - T.c6);
    const i = Math.floor(x); if (i >= TH6.length - 1) return TH6[TH6.length - 1] + R6 * (t - T.c6 - (TH6.length - 1) * DT6);
    return TH6[i] + (TH6[i + 1] - TH6[i]) * (x - i);
  }
  const slow6 = (t) => 1 / g6(theta6(t));                    // extra slow-down factor (1 … 10)
  // time when the brake opens the exhaust valve (θ crosses 346 on compression)
  let tPop6 = T.c6; for (let i = 1; i < TH6.length; i++) if (((TH6[i] % 720) + 720) % 720 >= 346 && ((TH6[i - 1] % 720) + 720) % 720 < 346) { tPop6 = T.c6 + i * DT6; break; }
  T.lb6v = tPop6;
  const mod720 = (a) => ((a % 720) + 720) % 720;

  // sound events (time, kind)
  const EVENTS = [];
  for (let k = 0; k < 6; k++) {
    const tc = T.c4 + (k * 720 + 720 + 365 - T.th4) / 720 * T.cyc4 - T.cyc4;   // combustion at 365°
    if (tc > S[3] && tc < S[4] - 0.1) EVENTS.push([tc, 'burn']);
    const ti = T.c4 + (k * 720 + 720 + 0 - T.th4) / 720 * T.cyc4 - T.cyc4;    // intake valve opening
    if (ti > S[3] && ti < S[4] - 0.1) EVENTS.push([ti, 'intake']);
  }
  EVENTS.push([tPop6, 'pop']);                                                  // brake opens the exhaust valve near TDC of compression
  EVENTS.push([T.hood[0] + 0.05, 'latch'], [T.hood[1], 'stop']);

  G.DK = { DUR, S, NS, T, SPEED, V1, scene, xTruck1, xTruck7, rpm, rotor3, spin3v, rotor2, W3,
    BORE, STROKE, CR, ROD, CLR, pistonS, theta4, theta6, slow6, mod720, EVENTS, clamp, seg, sm };
})(typeof window !== 'undefined' ? window : globalThis);

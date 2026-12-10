// Shared clock for "Động cơ đầu xe kéo" (picture + sound). Everything is a pure function of t (s), no randomness.
// Reference engine (research.md §0–1): Cummins ISX15, 450 hp — inline 6, 137 × 169 mm, 14,9 L, 2.237 N·m at 1.000 v/ph [V].
//   turbo ≈100.000 v/ph [E/C] · boost ≈2 bar gauge (PR ≈3) [E] · air ×2,0 without cooler, ×2,8 with cooler [C]
//   compressor out ≈180 °C [C], after the charge-air cooler ≈50 °C [E] · engine brake 540 hp at 1.900 v/ph [V] > 450 hp
//   48 t gross combination (VN limit) [V] · ≈1.400 v/ph in the flat-torque band [C] · Vios 140 N·m → ×16 [C]
// Scenes (s): 1 outside, climbing 0–6,5 · 2 hood tilts, the engine 6,5–11,5 · 3 the six cylinders firing in turn 11,5–20
//   4 back on the engine: turbo spotlight 20–25,5 · 5 how the turbo works 25,5–34 · 6 one cylinder without / with turbo 34–42,5
//   7 + charge-air cooler 42,5–50 · 8 + engine brake on a long downhill 50–61 · 9 outside again, climbing: the answer 61–69
//   (T keys keep their round-1 names: *3 = turbo section (scene 5), *4 = cylinder comparison (6), *5 = cooler (7), *6 = brake (8), *7 = answer (9))
(function (G) {
  const S = [0, 6.5, 11.5, 20, 25.5, 34, 42.5, 50, 61, 69];
  const DUR = S[9], NS = 9;
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const ism = (u) => u * u * u - u * u * u * u / 2;           // ∫0^u sm(s) ds (smooth speed ramps → monotone positions)
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };
  const T = {
    // 1: rig climbs at 25 km/h, hero from 1,4 s
    hero1: 1.4,
    // 2: hood tilts forward, the camera creeps towards the engine
    hood: [7.0, 8.7], push2: [8.6, 11.5], lb2: 9.0,
    // 3: six cylinders, slowed ×40 (720° in 3,43 s), then up to real speed 1.400 v/ph (ramp), hero at the end
    th3: 318, ramp3: [17.2, 18.6], hero3s: 17.0,   // th3: cylinder 1 fires first, at 11,7 s
    // 4: engine again, push onto the turbo, then only the turbo stays bright
    push4: [20.2, 22.0], spot4: [21.6, 22.3], lb4: 22.3,
    // 5: turbo section, slowed ×3.000: rotor spins up, exhaust (orange) drives the turbine, then shaft + compressor (blue air)
    spin3: [25.7, 27.1], ex3: 26.0, foc3: [28.0, 28.5], air3: 28.1, lb3: [26.7, 28.3, 28.9], hero3: 30.1, all3: 30.1,
    // 6: one cylinder, without / with turbo (keyframed: intake, HOLD at the end of intake, compression, fuel, power, exhaust)
    hero4: 35.5, cnt4: 35.3,
    // 7: charge-air cooler, slowed ×30
    lb5a: 43.4, hero5: 44.5, lb5b: 45.5,
    // 8A: engine brake, one cylinder, slowed ×60 (1.900 v/ph), fuel off · 8B (from p6): drive wheel at real speed + drum temperature
    c6: 50.0, th6: -80, cyc6: 3.79, lb6: 50.8, lb6f: 51.4, hero6: 55.0, p6: 56.9, lb6r: 57.5, lb6b: 59.2,
    // 9: the answer
    hero7: 62.4, bars7: 63.0, tag7: 63.8,
  };
  // scene 6 crank-angle keyframes [t, θ]: 0 = TDC at the start of intake; 220 = intake valve closed (end of intake); hold; …
  const K4 = [[34.0, 0], [35.1, 220], [37.0, 222], [38.5, 350], [39.5, 357], [40.0, 385], [41.3, 540], [42.5, 700]];   // 38,5–39,5: held at TDC for the fuel drops
  const SPEED = ['tốc độ thật', 'tốc độ thật', 'làm chậm ×40', 'tốc độ thật', 'làm chậm ×3.000', 'làm chậm ×30', 'làm chậm ×30', 'làm chậm ×60', 'tốc độ thật'];

  // ---------------- truck motion (mm along the road) ----------------
  const V1 = 25 / 3.6 * 1000;                  // 25 km/h climbing
  const xTruck1 = (t) => V1 * t;
  // scene 7: pulls away 15 → 25 km/h over 51,2–54,2 s (smooth ramp)
  const V7a = 15 / 3.6 * 1000, V7b = V1, R7 = [61.2, 64.2];
  function xTruck7(t) {
    const t0 = S[8], tt = Math.max(0, t - t0);
    if (t < R7[0]) return V7a * tt;
    const d = R7[1] - R7[0], x0 = V7a * (R7[0] - t0);
    if (t < R7[1]) { const u = seg(t, R7[0], R7[1]); return x0 + V7a * (t - R7[0]) + (V7b - V7a) * d * ism(u); }
    return x0 + V7a * d + (V7b - V7a) * d / 2 + V7b * (t - R7[1]);
  }
  // engine speed (v/ph) at real speed (for the sound and the idle shake)
  function rpm(t) {
    const s = scene(t);
    if (s === 1) return 1400;
    if (s === 2 || s === 4) return 650;
    if (s === 3) return 1400 * rate3(t) / R3b;
    if (s === 9) return 1000 + 400 * sm(seg(t, R7[0], R7[1]));
    return 0;
  }

  // ---------------- scene 3: six cylinders; crank angle (deg) slowed ×40, then smooth ramp to real speed ----------------
  const R3a = 1400 * 6 / 40, R3b = 1400 * 6;                 // deg/s (1.400 v/ph = 8.400 °/s)
  // speed-up: the slow-down factor falls smoothly and log-evenly ×40 → ×10 → ×3 → ×1 over T.ramp3 (visible acceleration)
  const rate3 = (t) => R3a * Math.pow(40, sm(seg(t, T.ramp3[0], T.ramp3[1])));
  const DT3 = 0.001, TH3 = [0];
  for (let i = 1; i * DT3 <= T.ramp3[1] - T.ramp3[0] + 1e-9; i++) TH3.push(TH3[i - 1] + (rate3(T.ramp3[0] + (i - 0.5) * DT3)) * DT3);
  function crank3(t) {
    const t0 = S[2], [a, b] = T.ramp3, x0 = T.th3 + R3a * (a - t0);
    if (t < a) return T.th3 + R3a * (t - t0);
    if (t < b) { const x = (t - a) / DT3, i = Math.floor(x); return x0 + TH3[i] + (TH3[Math.min(i + 1, TH3.length - 1)] - TH3[i]) * (x - i); }
    return x0 + TH3[TH3.length - 1] + R3b * (t - b);
  }
  // firing order 1-5-3-6-2-4, one every 120°: phase offset of cylinder i (1…6); cylinder i fires when crank − FIRE[i−1] ≡ 360 (mod 720)
  const FIRE = [0, 480, 240, 600, 120, 360];
  // ---------------- scene 5: turbo rotor angle (rad); slowed ×3.000 → 100.000/60/3.000 = 0,556 rev/s ----------------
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
  function theta4(t) {
    if (t <= K4[0][0]) return K4[0][1];
    for (let i = 1; i < K4.length; i++) if (t <= K4[i][0]) { const [a, x] = K4[i - 1], [b, y] = K4[i], u = (t - a) / (b - a); return x + (y - x) * (i === 1 || i === 3 ? u + (sm(u) - u) * 0.6 : sm(u)); }
    return K4[K4.length - 1][1];
  }
  const hold4 = (t) => t > K4[1][0] + 0.05 && t < K4[2][0] - 0.05;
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
  EVENTS.push([S[5] + 0.01, 'intake']);
  for (let i = 1; i < 9000; i++) { const t = S[5] + i * 0.001, a = theta4(t - 0.001), b = theta4(t); if (a < 365 && b >= 365) EVENTS.push([t, 'burn']); }
  // scene 3: every firing while the engine is still slow (≤ 12 per second)
  for (let i = 1, a = crank3(S[2]); i * 0.001 < S[3] - S[2]; i++) {
    const t = S[2] + i * 0.001; if (rate3(t) / 120 > 12) break;
    const b = crank3(t);
    for (let c = 0; c < 6; c++) if (Math.floor((b - FIRE[c] - 360) / 720) > Math.floor((a - FIRE[c] - 360) / 720)) EVENTS.push([t, 'fire', c + 1]);
    a = b;
  }
  EVENTS.push([tPop6, 'pop']);                                                  // brake opens the exhaust valve near TDC of compression
  EVENTS.push([T.hood[0] + 0.05, 'latch'], [T.hood[1], 'stop']);

  G.DK = { DUR, S, NS, T, SPEED, V1, scene, xTruck1, xTruck7, rpm, rotor3, spin3v, rotor2, W3,
    BORE, STROKE, CR, ROD, CLR, pistonS, theta4, hold4, theta6, slow6, mod720, crank3, rate3, FIRE, R3b, EVENTS, clamp, seg, sm };
})(typeof window !== 'undefined' ? window : globalThis);

// Shared clock for "Phun xăng điện tử" (picture + sound). Pure functions of t (s), no randomness.
// Reference car: Toyota Vios 1.5 (2NR-FE, 72,5 × 90,6 mm, 4 xi lanh, phun đa điểm vào cổ hút) — research.md.
// Cycle angle c (deg, 0…720): 0 = TDC at the start of intake. Valve timing / spark / injection angle are [E] (research §2.3, §11).
// Firing (and injection) order 1-3-4-2 [E]: cylinder k runs at c = φ − OFF[k].
// Scenes (s): 1 outside, real speed 0–7 · 2 the injector in the port, slowed ×140 (spray on the closed valves ≈8,3 s, valves open ≈10,7 s) 7–15 · 3 how long it opens (sweep ×100) 15–23
//   4 four cylinders in section, slowed ×35 → real idle 700 v/ph 23–32 · 5 pump + rail, ≈3 bar 32–39
//   6 ECU + sensors (MAF → trục khuỷu → nước làm mát), ≈10 µL 39–49,5 · 7 oxygen sensor loop, 14,7 : 1 49,5–57,5
//   8 outside: accelerate, lift off (fuel cut), resume; end card 62,7–67,5 (4,8 s) 57,5–67,5
(function (G) {
  const S = [0, 7, 15, 23, 32, 39, 49.5, 57.5, 69.5];
  const DUR = S[8], NS = 8;
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const lerp = (a, b, u) => a + (b - a) * u;
  const mod = (a, n) => ((a % n) + n) % n;
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };

  // engine timing [E]
  const IDLE = 700, IVO = 710, IVC = 230, EVO = 490, EVC = 730, SPARK = 350, INJ_END = 650;   // closed-valve injection, ends 60° before the intake valve opens [E]
  const OFF = [0, 540, 180, 360];            // cylinders 1, 2, 3, 4 → fire 1-3-4-2
  const PULSE_IDLE = 2.5, PULSE_FULL = 13;   // ms [C] research §2.2
  const SLOW2 = 30, SLOW4 = 120;             // drawn deg/s in scenes 2 and 4 (real idle = 4.200 deg/s)

  const T = {
    // 1 outside
    xray1: [2.0, 3.2], hero1: 3.6, lb1: 2.8,
    // 2 injector in the port (cycle 620° → 860°)
    lb2a: 7.8, lb2b: 8.6, inj2: 8.3, open2: 10.6, hero2: 11.2,
    // 3 needle + pulse width: sweeps of a 16 ms window every 1,6 s
    lb3c: 15.9, bar3a: 16.2, sweep3: 16.4, hero3: 17.0, bar3b: [19.0, 19.5], lb3b: 19.0, ratio3: 19.9,
    // 4 four cylinders: slow, ramp, real
    lb4: 23.9, hero4: 25.7, ramp4: [28.6, 30.4],
    // 5 pump + rail
    pump5: 32.7, fill5: [33.0, 34.6], lb5a: 33.1, lb5b: 34.4, gauge5: [33.5, 34.3], hero5: 33.8,
    // 6 ECU + sensors
    ecu6: 39.3, maf6: 39.9, air6: [40.9, 41.5], crk6: 42.1, rpm6: [42.6, 43.3], back6: [43.7, 44.3],
    cool6: 44.5, cold6: [44.7, 45.2], warm6: [46.0, 46.5], hero6: 46.5,
    // 7 oxygen-sensor loop
    pipe7: 49.8, lb7a: 50.3, lb7b: 50.9, drift7: [50.6, 51.6], loop7: 52.2, hero7: 50.4,
    // 8 outside
    acc8: [58.0, 59.6], lift8: 60.0, cut8: [60.1, 61.5], hero8: 61.0, card8: 64.8,
  };

  // ---------------- engine speed (represented, rpm) and drawn crank speed (deg/s) ----------------
  function rpm(t) {
    const sc = scene(t);
    if (sc === 1) return 1600;
    if (sc === 6) return IDLE * rpmRel6(t);
    if (sc === 8) {
      const a = sm(seg(t, T.acc8[0], T.acc8[1] - 0.3)), d = sm(seg(t, T.lift8, T.cut8[1])), r = sm(seg(t, T.cut8[1], T.cut8[1] + 0.8));
      return 1600 + 2200 * a - 2300 * d + 300 * r;
    }
    return IDLE;
  }
  function wDraw(t) {
    const sc = scene(t);
    if (sc === 2) return SLOW2;
    if (sc === 4) return lerp(SLOW4, IDLE * 6, sm(seg(t, T.ramp4[0], T.ramp4[1])) ** 2);
    return rpm(t) * 6;
  }
  const nice = (n) => (n >= 20 ? 5 * Math.round(n / 5) : Math.max(2, Math.round(n)));
  const speedLabel = (t) => {
    const sc = scene(t);
    if (sc === 2) return 'chậm lại ×' + nice(IDLE * 6 / SLOW2);
    if (sc === 3) return 'chậm lại ×100';
    if (sc === 4) { const w = wDraw(t); return w > IDLE * 6 * 0.92 ? 'tốc độ thật' : 'chậm lại ×' + nice(IDLE * 6 / w); }
    return 'tốc độ thật';
  };

  // ---------------- scene 3: the sweep (16 ms window shown in 1,6 s) ----------------
  const SWP = 1.6, WIN = 16;
  const sweepMs = (t) => (t < T.sweep3 ? -1 : (mod(t - T.sweep3, SWP) / SWP) * WIN);          // cursor position, ms
  const fullK = (t) => sm(seg(t, T.bar3b[0], T.bar3b[1]));
  const pulse3 = (t) => (t - mod(t - T.sweep3, SWP) >= T.bar3b[1] - 0.01 ? PULSE_FULL : PULSE_IDLE);   // the pulse of the current sweep
  const open3 = (t) => { const m = sweepMs(t); return m >= 0 && m < pulse3(t) ? 1 : 0; };

  // ---------------- scene 6: what the ECU sees ----------------
  function mafRel6(t) { return 1 + 0.8 * sm(seg(t, T.air6[0], T.air6[1])) * (1 - sm(seg(t, T.back6[0], T.back6[1]))); }
  function rpmRel6(t) { return 1 + 0.5 * sm(seg(t, T.rpm6[0], T.rpm6[1])) * (1 - sm(seg(t, T.back6[0], T.back6[1]))); }
  function cold6(t) { return sm(seg(t, T.cold6[0], T.cold6[1])) * (1 - sm(seg(t, T.warm6[0], T.warm6[1]))); }
  const pulse6 = (t) => PULSE_IDLE * mafRel6(t) / rpmRel6(t) * (1 + 0.6 * cold6(t));

  // ---------------- scene 7: mixture (air : fuel by mass) ----------------
  function afr7(t) {
    const drift = -1.2 * sm(seg(t, T.drift7[0], T.drift7[1])) * (1 - sm(seg(t, T.loop7, T.loop7 + 0.5)));
    const osc = 0.22 * Math.sin(2 * Math.PI * 2.5 * (t - T.loop7)) * sm(seg(t, T.loop7 + 0.2, T.loop7 + 0.7));
    const pre = 0.15 * Math.sin(2 * Math.PI * 0.9 * (t - S[6]));   // open loop before the drift: slow wander
    return 14.7 + drift + osc + (t < T.loop7 ? pre * (1 - seg(t, T.drift7[0], T.drift7[0] + 0.5)) : 0);
  }
  const BAND7 = 0.3;
  const inBand7 = (t) => Math.abs(afr7(t) - 14.7) <= BAND7;
  const trim7 = (t) => (t < T.loop7 ? 0 : clamp((14.7 - afr7(t)) / 0.25, -1, 1));

  // ---------------- scene 8: car speed (m/s), pulse (ms), fuel cut ----------------
  const cut8 = (t) => scene(t) === 8 && t >= T.cut8[0] && t < T.cut8[1];
  function pulse8(t) {
    if (cut8(t)) return 0;
    const a = sm(seg(t, T.acc8[0], T.acc8[0] + 0.3)) * (1 - sm(seg(t, T.lift8 - 0.15, T.lift8)));
    return lerp(3.0, 9.0, a);
  }
  function vCar(t) {
    const sc = scene(t);
    if (sc === 1) return 30 / 3.6;
    if (sc === 8) { const a = sm(seg(t, T.acc8[0], T.acc8[1] + 0.3)), d = seg(t, T.lift8, T.cut8[1]); return (30 + 22 * a - 4 * d) / 3.6; }
    return 0;
  }

  // ---------------- integrated tables (1/2400 s) ----------------
  const DT = 1 / 2400, NT = Math.ceil((DUR + 0.5) / DT) + 2;
  const tab = (A, t) => { const f = clamp(t / DT, 0, NT - 1.001), i = Math.floor(f); return lerp(A[i], A[i + 1], f - i); };
  const PH = new Float64Array(NT), ROAD = new Float64Array(NT);
  {
    let p = 0, r = 0;
    for (let i = 1; i < NT; i++) {
      const tm = (i - 0.5) * DT;
      if (Math.abs(tm - S[1]) < DT * 0.51) p = 600;     // scene 2: late exhaust stroke, injection at ≈8,3 s, valve opens ≈10,7 s
      if (Math.abs(tm - S[3]) < DT * 0.51) p = 600;     // scene 4: cylinder 1 is about to inject
      p += wDraw(tm) * DT; r += vCar(tm) * DT;
      PH[i] = p; ROAD[i] = r;
    }
  }
  const phi = (t) => tab(PH, t), roadX = (t) => tab(ROAD, t);
  const cyc = (p, k) => mod(p - OFF[k], 720);
  // injection window in crank degrees at the represented speed: pulse(ms) × deg/ms (scenes 2/4 use the idle values)
  const injDeg = (t) => {
    const sc = scene(t);
    if (sc === 8) return pulse8(t) * rpm(t) * 6 / 1000;
    if (sc === 6) return pulse6(t) * rpm(t) * 6 / 1000;
    return PULSE_IDLE * IDLE * 6 / 1000;            // 10,5°
  };
  const injOn = (c, w) => mod(c - (INJ_END - w), 720) < w;

  // ---------------- sound events ----------------
  const EVENTS = [];
  for (const t of [T.hero1, T.hero2, T.hero3, T.hero4, T.hero5, T.hero6, T.hero7, T.hero8]) EVENTS.push([t, 'hero', 0]);
  for (const t of [T.lb1, T.lb2a, T.lb2b, T.lb3c, T.bar3a, T.lb3b, T.lb4, T.lb5a, T.lb5b, T.lb7a, T.lb7b]) EVENTS.push([t, 'label', 0]);
  EVENTS.push([T.maf6, 'sensor', 0], [T.crk6, 'sensor', 1], [T.cool6, 'sensor', 2], [T.ecu6, 'label', 0], [T.ratio3, 'label', 0]);
  EVENTS.push([T.air6[0], 'bar', 1], [T.rpm6[0], 'bar', -1], [T.back6[0], 'bar', -1], [T.cold6[0], 'bar', 1], [T.warm6[0], 'bar', -1]);
  EVENTS.push([T.loop7, 'loop', 0], [T.lift8, 'lift', 0], [T.cut8[1], 'resume', 0], [T.card8, 'card', 0], [T.xray1[0], 'xray', 0]);
  // injector openings: [t, 'inj', cylinder, durationSeconds] — scenes 2 and 4 by scanning the crank angle
  const INJ = [];
  for (const [a, b, ks] of [[S[1], S[2], [0]], [S[3], S[4], [0, 1, 2, 3]]]) {
    const st = 1 / 4800;
    for (const k of ks) {
      let prev = injOn(cyc(phi(a), k), 10.5);
      for (let t = a + st; t < b; t += st) {
        const on = injOn(cyc(phi(t), k), 10.5);
        if (on && !prev) { let e = t; while (e < b && injOn(cyc(phi(e), k), 10.5)) e += st; INJ.push([t, 'inj', k, e - t]); }
        prev = on;
      }
    }
  }
  // firings (cycle angle crosses SPARK) in scene 4 (for the slow thumps)
  const FIRES = [];
  {
    const st = 1 / 4800;
    for (let k = 0; k < 4; k++) { let prev = Math.floor((cyc(phi(S[3]), k) - SPARK + 720) / 720) ; let pc = cyc(phi(S[3]), k);
      for (let t = S[3] + st; t < S[4]; t += st) { const c = cyc(phi(t), k); if (pc < SPARK && c >= SPARK) FIRES.push([t, k]); pc = c; } }
    FIRES.sort((a, b) => a[0] - b[0]);
  }

  G.EF = { DUR, S, NS, T, scene, speedLabel, rpm, wDraw, phi, roadX, cyc, injDeg, injOn, OFF, IVO, IVC, EVO, EVC, SPARK, INJ_END, IDLE,
    PULSE_IDLE, PULSE_FULL, SWP, WIN, sweepMs, fullK, pulse3, open3, mafRel6, rpmRel6, cold6, pulse6, afr7, BAND7, inBand7, trim7,
    cut8, pulse8, vCar, EVENTS, INJ, FIRES, clamp, seg, sm, lerp, mod };
})(typeof window !== 'undefined' ? window : globalThis);

// Shared clock for "ABS hoạt động thế nào" (picture + sound). Pure functions of t (s), no randomness.
// Car: Toyota Vios 1.5 (research.md). Tyre 185/60R15, rolling radius 0,3015 m → 880 v/ph at 100 km/h [C].
//   ABS stop (μ ≈ 0,9 dry [E]): a = 8,83 m/s² → 43,7 m ≈ 44 m in 3,15 s [C on E] (press test 43,1 m, search-reported)
//   locked wheels (μ ≈ 0,75 [E]): a = 7,36 m/s² — illustrative only
//   ABS: up to ≈15 pressure cycles per second per wheel [V Toyota]; slip held ≈10–20 % [V/E]
//   tone ring 48 teeth [E] → ≈700 Hz at 100 km/h [C on E] (drawn slowed down)
// Scenes (s): 1 outside, ABS car brakes & steers 0–7 · 2 same, WITHOUT ABS: wheels lock, car slides straight 7–15
//   3 wheel-speed sensor + ECU: slip climbs to ≈30 % (above the 10–20 % band) 15–23 · 4 step 1 hold (holding valve) 23–30
//   5 step 2 release (+ release valve & accumulator, then + pump) 30–38 · 6 step 3 reapply + repeat → ≈15/s 38–48
//   7 outside again, ABS stop ≈44 m, steering round the obstacle, hold + end card 48–63
(function (G) {
  const S = [0, 7, 15, 23, 30, 38, 48, 63];
  const DUR = S[7], NS = 7;
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const lerp = (a, b, u) => a + (b - a) * u;
  const TAU = Math.PI * 2;
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };

  const V0 = 100 / 3.6, AB = 0.9 * 9.81, AL = 0.75 * 9.81, N100 = 880, RW = 0.3015;
  const OBS = 22;                      // obstacle rear, metres ahead of our front bumper at the moment of braking
  const LAT = 3.5, LC0 = 2, LC1 = 16;  // ABS car: lane change 3,5 m between 2 and 16 m after the brake point
  const T = {
    // 1 outside (real speed): 100 km/h, obstacle appears, hard brake, ABS car steers into the left lane and stops
    hero1: 1.3, b1: 3.6,
    // 2 without ABS: brake, wheels lock at 8,62 s, car slides straight into the obstacle
    hero2: 7.7, b2: 8.5, lock2: 8.62, lb2a: 10.6, lb2b: 11.1,
    // 3 sensor (slowed down): tone ring + sensor, pulses, ECU compares, slip climbs to ≈30 %
    lb3a: 16.2, lb3b: 16.9, trace3: 17.4, ecu3: 18.2, slip3: [18.6, 21.6], hero3: 18.9, warn3: 21.0,
    // 4 step 1 hold: holding valve closes, gauge frozen although the pedal pushes harder
    lb4a: 23.6, lb4b: 24.1, hold4: 25.0, push4: [25.5, 27.6], lb4c: 26.0,
    // 5 step 2 release: + release valve & accumulator, valve opens, pressure falls, wheel spins up; then + pump
    add5: [30.3, 30.9], dump5: [31.8, 33.8], lb5a: 30.9, lb5b: 32.4, pumpIn5: [34.3, 34.8], pump5: 35.0, lb5c: 35.0,
    // 6 step 3 reapply + repeat: holding valve opens again, pressure rises; then chart, cycles speed up to ≈15/s
    apply6: 38.5, rise6: [38.7, 40.3], hold6: 40.45, lb6a: 38.7, chart6: [41.2, 42.0], cyc6: 42.0, ramp6: [42.3, 46.2], hero6: 46.3,
    // 7 outside: ABS brake & steer, stop ≈44 m, pull back to the whole stop, hold with the end card (no drive-off)
    b7: 50.0, hero7: 53.4, pull7: [51.2, 56.2], card7: 56.6, go7: 999,
  };
  const SPEED = ['tốc độ thật', 'tốc độ thật', 'chậm lại', 'chậm lại', 'chậm lại', 'chậm lại', 'tốc độ thật'];
  const speedLabel = (t) => { const sc = scene(t); if (sc === 6) return t < T.ramp6[0] ? 'chậm lại' : t < T.ramp6[1] ? 'nhanh dần' : 'tốc độ thật'; return SPEED[sc - 1]; };

  // ---------------- road scenes: car speed (m/s) ----------------
  const tStop = (tb) => tb + V0 / AB;
  const TIMP = T.b2 + (V0 - Math.sqrt(V0 * V0 - 2 * AL * OBS)) / AL;   // no ABS: front bumper reaches the obstacle
  const VIMP = V0 - AL * (TIMP - T.b2);
  function vCar(t) {
    if (t < S[1]) return t < T.b1 ? V0 : Math.max(0, V0 - AB * (t - T.b1));
    if (t < S[2]) return t < T.b2 ? V0 : t < TIMP ? V0 - AL * (t - T.b2) : 0;
    if (t >= S[6]) {
      if (t < T.go7) return t < T.b7 ? V0 : Math.max(0, V0 - AB * (t - T.b7));
      return Math.min(8.3, 2.4 * (t - T.go7) * seg(t, T.go7, T.go7 + 0.8));
    }
    return 0;
  }
  const locked2 = (t) => t >= T.lock2 && t < S[2];
  // wheel peripheral speed: = car speed, ABS keeps ≈10–20 % slip while braking, 0 when locked
  function vWheel(t) {
    const sc = scene(t);
    if (sc === 2) return t < T.b2 ? V0 : t < T.lock2 ? vCar(t) * (1 - sm(seg(t, T.b2, T.lock2))) : 0;
    const tb = sc === 1 ? T.b1 : T.b7, ab = t >= tb && vCar(t) > 0.5 && t < tStop(tb);
    return vCar(t) * (ab ? 0.85 : 1);
  }
  const nWheel = (t) => N100 * vWheel(t) / V0;
  // ABS on the road: cycle at 15 Hz while braking
  const absOnRoad = (t) => { const sc = scene(t); if (sc !== 1 && sc !== 7) return 0; const tb = sc === 1 ? T.b1 : T.b7; return t >= tb + 0.15 && t < tStop(tb) - 0.05 ? 1 : 0; };

  // ---------------- slow-motion model (scenes 3–6) ----------------
  // ABS cycle in the chart part of scene 6: frequency ramps 0,6 → 15 Hz (exponential), phase integrated
  const fCyc = (t) => (t < T.cyc6 ? 0 : 0.6 * Math.pow(15 / 0.6, sm(seg(t, T.ramp6[0], T.ramp6[1]))));
  const DT = 1 / 2400, NT = Math.ceil((DUR + 0.5) / DT) + 2;
  const tab = (A, t) => { const f = clamp(t / DT, 0, NT - 1.001), i = Math.floor(f); return lerp(A[i], A[i + 1], f - i); };
  const PH = new Float64Array(NT);
  { let p = 0; for (let i = 1; i < NT; i++) { p += fCyc((i - 0.5) * DT) * DT; PH[i] = p; } }
  const cycPos = (t) => tab(PH, t);                                  // cycles since 42,0 s
  const phaseOfF = (f) => (f < 0.2 ? 'hold' : f < 0.45 ? 'dump' : 'apply');
  const stairs = (u) => { const k = Math.min(2, Math.floor(u * 3)), r = u * 3 - k; return (k + sm(clamp(r / 0.45))) / 3; };
  const pwOfF = (f) => (f < 0.2 ? 1 : f < 0.45 ? 1 - 0.45 * sm((f - 0.2) / 0.25) : 0.55 + 0.45 * stairs((f - 0.45) / 0.55));
  const slipOfF = (f) => 15 + 5 * Math.cos(TAU * (f - 0.3));        // % : 20 % just after the dump starts, 10 % before reapply
  // state: pm master-side pressure, pw wheel-side pressure (relative, 1 = lock threshold), H holding valve closed 0…1,
  //        R release valve open 0…1, acc accumulator fill 0…1, pump on 0/1, slip %, phase name
  function abs(t) {
    const sc = scene(t);
    let pm = 1, pw = 1, H = 0, R = 0, acc = 0, pump = 0, slip = 3, phase = 'norm';
    if (sc <= 3) {
      pw = pm = 0.55 + 0.4 * sm(seg(t, 17.6, 21.6));
      slip = 3 + 27 * sm(seg(t, T.slip3[0], T.slip3[1]));
    } else if (sc === 4) {
      pw = 0.95 + 0.05 * sm(seg(t, S[3], T.hold4));
      pm = t < T.hold4 ? pw : 1 + 0.35 * sm(seg(t, T.push4[0], T.push4[1]));
      H = sm(seg(t, T.hold4, T.hold4 + 0.15));
      phase = t < T.hold4 ? 'norm' : 'hold';
      slip = 30 + 2 * sm(seg(t, S[3], S[4]));
    } else if (sc === 5) {
      pm = 1.35; H = 1;
      R = sm(seg(t, T.dump5[0], T.dump5[0] + 0.15)) * (1 - sm(seg(t, T.dump5[1], T.dump5[1] + 0.15)));
      pw = 1 - 0.5 * sm(seg(t, T.dump5[0] + 0.05, T.dump5[0] + 1.5));
      acc = sm(seg(t, T.dump5[0] + 0.05, T.dump5[0] + 1.5)) * (1 - 0.7 * sm(seg(t, T.pump5 + 0.2, S[5])));
      pump = t >= T.pump5 ? 1 : 0;
      phase = t >= T.dump5[0] && t < T.dump5[1] ? 'dump' : 'hold';
      slip = 32 - 24 * sm(seg(t, T.dump5[0] + 0.4, T.dump5[0] + 2.4));
    } else if (sc === 6) {
      pm = 1.35; pump = 1; acc = 0.3 * (1 - seg(t, S[5], T.hold6));
      if (t < T.cyc6) {
        H = 1 - sm(seg(t, T.apply6, T.apply6 + 0.15));            // stays open to the end of the step (the chart shows the return to hold)
        pw = 0.5 + 0.5 * stairs(seg(t, T.rise6[0], T.rise6[1]));
        slip = 8 + 11 * sm(seg(t, T.rise6[0] + 0.1, T.rise6[1] + 0.2));
        phase = t >= T.apply6 ? 'apply' : 'hold';
      } else {
        const f = cycPos(t) % 1;
        phase = phaseOfF(f); pw = pwOfF(f); slip = slipOfF(f);
        H = phase === 'apply' ? 0 : 1; R = phase === 'dump' ? 1 : 0; acc = phase === 'dump' ? 0.4 : 0.15;
      }
    }
    return { pm, pw, H, R, acc, pump, slip, phase };
  }
  // drawn wheel turning rate in the slowed scenes (rad/s): exaggerated so a 20 % slip reads as "almost stopped"
  const W0 = 1.15;
  const wVis = (t) => { const sc = scene(t); if (sc < 3 || sc > 6) return 0; return W0 * clamp(1 - abs(t).slip / 36, 0.12, 1); };

  // ---------------- integrated tables: distance (m, reset at each road scene), wheel roll (m), drawn wheel angle (rad) ----------------
  const DI = new Float64Array(NT), SW = new Float64Array(NT), AW = new Float64Array(NT);
  {
    let d = 0, s = 0, a = 0;
    for (let i = 1; i < NT; i++) {
      const tm = (i - 0.5) * DT;
      if ([S[1], S[6]].some((q) => Math.abs(tm - q) < DT)) d = 0;
      d += vCar(tm) * DT; s += vWheel(tm) * DT; a += wVis(tm) * DT;
      DI[i] = d; SW[i] = s; AW[i] = a;
    }
  }
  const dist = (t) => tab(DI, t), roll = (t) => tab(SW, t), angW = (t) => tab(AW, t);
  const tBrake = (t) => { const sc = scene(t); return sc === 1 ? T.b1 : sc === 2 ? T.b2 : T.b7; };
  const dBrake = (t) => dist(t) - dist(tBrake(t));
  const lat = (db) => LAT * sm(clamp((db - LC0) / (LC1 - LC0)));
  const DSTOP = V0 * V0 / (2 * AB);                                  // 43,7 m

  // ---------------- sound events [time, kind, value] ----------------
  const EVENTS = [];
  for (const t of [T.hero1, T.hero2, T.hero3, T.hero6, T.hero7, T.card7]) EVENTS.push([t, 'hero', 0]);
  EVENTS.push([T.b1, 'brake', 0], [T.b2, 'brake', 0], [T.b7, 'brake', 0], [T.lock2, 'lock', 0], [TIMP, 'impact', 0]);
  EVENTS.push([T.warn3, 'warn', 0], [T.hold4, 'click', 0], [T.push4[0], 'push', 0]);
  EVENTS.push([T.dump5[0], 'click', 1], [T.dump5[0] + 0.05, 'dump', 0], [T.dump5[1], 'click', 0], [T.pump5, 'pumpOn', 0]);
  EVENTS.push([T.apply6, 'click', 2]);
  for (let k = 0; k < 3; k++) EVENTS.push([lerp(T.rise6[0], T.rise6[1], k / 3), 'step', k]);
  for (const t of [T.lb2a, T.lb2b, T.lb3a, T.lb3b, T.lb4a, T.lb4b, T.lb4c, T.lb5a, T.lb5b, T.lb5c, T.lb6a]) EVENTS.push([t, 'label', 0]);

  G.AN = { DUR, S, NS, T, SPEED, speedLabel, V0, AB, AL, N100, RW, OBS, LAT, LC0, LC1, TIMP, VIMP, DSTOP, tStop,
    vCar, vWheel, nWheel, locked2, absOnRoad, fCyc, cycPos, phaseOfF, pwOfF, slipOfF, abs, wVis, W0,
    dist, roll, angW, tBrake, dBrake, lat, EVENTS, scene, clamp, seg, sm, lerp };
})(typeof window !== 'undefined' ? window : globalThis);

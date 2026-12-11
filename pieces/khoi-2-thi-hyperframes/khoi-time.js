// Shared clock for "Vì sao xe 2 thì ra khói thơm?" (picture + sound). Pure functions of t (s), no randomness.
// Bike: Suzuki Sport/RGV 120 "Xì-po" = Satria 120 (56 × 49 mm, 13 PS @ 7.500 v/ph) — same engine as dong-co-hai-thi / pho-2-thi.
// PHI(t): crank angle in degrees (monotone Hermite through keyframes, checked by tools/clockcheck in README); mod 360: 0 = TDC.
//   real speed 7.500 v/ph = 45.000 °/s = 125 firings/s (2-stroke: one firing per revolution) [C]; idle 1.500 v/ph [E].
// Port timing as in the earlier video (illustrative [E]): exhaust 90°–270°, transfer 117°–243°, spark 342°, reed 215°–395°.
// Scenes (s), see S: 1 outside, Xì-po idles then revs away, blue trail 0–8 · 2 crankcase cutaway: the charge goes THROUGH it 8–16
//   3 + oil pump: drops into the intake, ≈1:50 16–25 · 4 oil film on bearings / piston / rings 25–33
//   5 most oil reaches the chamber, burns only partly 33–42 · 6 short-circuit: ≈1/4 of the fresh charge leaves by the exhaust 42–50
//   7 outside again: the bike rides through at real speed laying the trail; magnifier: droplets scatter blue light;
//     smell beat: half-burnt oil droplets give off the aroma; end card "Thơm ≠ vô hại" 47,5–64
(function (G) {
  const S = [0, 8, 16, 24, 32, 41, 47.5, 64];
  const DUR = S[7], NS = 7;
  const ENG = { bore: 56, stroke: 49, lr: 4.0, EO: 90, TO: 117, SPARK: 342, reedA: 215, reedB: 395 };
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const lerp = (a, b, u) => a + (b - a) * u;
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };

  const REAL = 45000, IDLE = 9000, B = 360000;          // °/s; B = a TDC far from 0 so every angle stays positive
  // [t, phi, dphi/dt] — each segment satisfies the monotone Hermite condition (slopes ≤ 3 × the mean slope)
  const K = [
    [0.0, B - 285364, IDLE],          // 1 idle (ring-ding-ding)
    [1.5, B - 271864, IDLE],
    [2.6, B - 242164, REAL],          //   rev up to 7.500 v/ph
    [6.6, B - 62164, REAL],
    [9.2, B - 3464, 180],             // 2 slowed down: ≈0,5 rev/s through scenes 2–3
    [24.0, B - 620, 180],
    [27.0, B - 200, 100],             // 4 slower
    [32.0, B + 200, 60],              // 5 upstroke …
    [35.0, B + 342, 14],              //   spark at 35,0 s
    [36.8, B + 372, 10],              //   burning, very slow
    [39.4, B + 430, 20],              //   power stroke held slow: burnt / half-burnt / unburnt oil stays visible ≈2,5 s
    [40.4, B + 455, 25],              //   exhaust port opens (≈40,2 s)
    [41.0, B + 470, 22],              // 6 transfer ports about to open
    [44.6, B + 603, 30],              //   both-open window (117° → 243°) ≈41,3–44,6 s
    [45.8, B + 837, 40],              //   quick through compression to the next opening
    [46.6, B + 870, 50],
    [47.5, B + 870 + 14000, REAL],    // 7 back to real speed
    [DUR, B + 870 + 14000 + REAL * (DUR - 47.5), REAL],
  ];
  function PHI(t) {
    if (t <= K[0][0]) return K[0][1] + K[0][2] * (t - K[0][0]);
    if (t >= K[K.length - 1][0]) { const k = K[K.length - 1]; return k[1] + k[2] * (t - k[0]); }
    let i = 0; while (t > K[i + 1][0]) i++;
    const [t0, p0, m0] = K[i], [t1, p1, m1] = K[i + 1], h = t1 - t0, s = (t - t0) / h, s2 = s * s, s3 = s2 * s;
    return (2 * s3 - 3 * s2 + 1) * p0 + (s3 - 2 * s2 + s) * h * m0 + (-2 * s3 + 3 * s2) * p1 + (s3 - s2) * h * m1;
  }
  const SPEED = (t) => (PHI(t + 0.0005) - PHI(t - 0.0005)) / 0.001;   // °/s
  const RPM = (t) => SPEED(t) / 6;

  // ---------------- event times ----------------
  const T = {
    // 1 outside
    go1: 1.6, hero1: 3.0, lb1: 5.0, zoom1: 6.6,
    // 2 crankcase
    lb2a: 9.6, lb2b: 10.2, pool2: 11.6, suck2: [12.6, 14.8], lb2c: 12.8,
    // 3 oil pump
    pump3: 16.4, lb3a: 17.0, oilOn: 17.8, hero3: 19.4, lb3b: 18.4,
    // 4 film
    film4: [24.6, 30.0], lb4a: 25.6, lb4b: 27.2,
    // 5 combustion
    spark5: 35.0, lb5a: 37.0, lb5b: 37.5,
    // 6 short-circuit
    lb6a: 41.5, lb6b: 41.9, hero6: 42.4,
    // 7 outside: the bike rides through, magnifier (why blue), smell beat (why sweet), end card
    pass7: 49.0, camStop7: 49.6, mag7: 50.3, lb7a: 50.9, lb7b: 51.4, smell7: 53.6, lbS1: 54.4, lbS2: 55.1, card7: 59.4,
  };
  const SPEEDTXT = ['tốc độ thật', 'chậm lại', 'chậm lại', 'chậm lại', 'chậm lại', 'chậm lại', 'tốc độ thật'];

  // ---------------- bike on the road ----------------
  // scene 1: stands (idle) until go1, then accelerates to 11 m/s (≈40 km/h, 1st gear) by 4,6 s; camera follows
  const V1 = 11;
  const v1 = (t) => (t < T.go1 ? 0 : V1 * sm(seg(t, T.go1, T.go1 + 3.0)));
  const DT = 1 / 1200, N1 = Math.ceil(S[1] / DT) + 2, X1 = new Float64Array(N1);
  { let x = 0; for (let i = 1; i < N1; i++) { x += v1((i - 0.5) * DT) * DT; X1[i] = x; } }
  const x1 = (t) => { if (t <= 0) return 0; const f = Math.min(t / DT, N1 - 1.001), i = Math.floor(f); return lerp(X1[i], X1[i + 1], f - i); };
  // scene 7: camera fixed by the road, the bike passes at 9 m/s (x = 0 m at the centre of the frame at pass7)
  const V7 = 7;
  const x7 = (t) => V7 * (t - T.pass7);
  // scene 7 camera: tracks the bike at real speed until pass7, eases to a stop by camStop7 (bike rides out right, the trail stays)
  const cam7 = (t) => { if (t <= T.pass7) return x7(t); const D = T.camStop7 - T.pass7, u = Math.min(1, (t - T.pass7) / D); return V7 * D * (u - u * u * u + u * u * u * u / 2); };
  const vcam7 = (t) => (t <= T.pass7 ? V7 : V7 * (1 - sm(seg(t, T.pass7, T.camStop7))));
  // throttle (0…1) and smoke emission rate (relative): idle smokes too [V-weak], the launch makes a big puff
  const throttle = (t) => { const sc = scene(t); if (sc === 1) return t < T.go1 ? 0.08 : 1; if (sc === 7) return 1; return 0; };
  function emit(t) {
    if (t < S[1]) return t < T.go1 ? 0.55 : 1.2 + 0.9 * Math.exp(-(t - T.go1) / 0.5);
    if (t >= S[6] - 0.5) return 1.1;
    return 0;
  }

  // ---------------- sound events [time, kind, value] ----------------
  const EVENTS = [];
  for (const t of [T.hero1, T.hero3, T.hero6, T.smell7, T.card7]) EVENTS.push([t, 'hero', 0]);
  for (const t of [T.lb1, T.lb2a, T.lb2b, T.lb2c, T.lb3a, T.lb3b, T.lb4a, T.lb4b, T.lb5a, T.lb5b, T.lb6a, T.lb6b, T.lb7a, T.lb7b, T.lbS1, T.lbS2]) EVENTS.push([t, 'label', 0]);
  EVENTS.push([T.pool2, 'pool', 0], [T.suck2[0], 'suck', 0], [T.mag7, 'mag', 0], [T.pass7, 'pass', 0]);

  G.KH = { DUR, S, NS, ENG, T, K, B, REAL, IDLE, SPEEDTXT, PHI, SPEED, RPM, V1, v1, x1, V7, x7, cam7, vcam7, throttle, emit, EVENTS, scene, clamp, seg, sm, lerp };
})(typeof window !== 'undefined' ? window : globalThis);

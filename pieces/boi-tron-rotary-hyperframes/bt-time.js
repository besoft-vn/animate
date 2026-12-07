// Shared clock for "Rotary bôi trơn thế nào?" (picture + sound). Mazda 13B-MSP RENESIS (RX-8 S1): R = 105 mm, e = 15 mm.
// PHI(t) = eccentric-shaft angle in degrees (monotone Hermite). Rotor angle = PHI / 3 (same direction as the shaft).
// Face k "normal" angle BETA = PHI/3 + 60 + 120k (from the earlier rotary video, rot-time.js).
(function (G) {
  const DUR = 52;
  const RPM = 3000, REAL = RPM * 6;                    // 18,000 °/s at 3,000 rpm
  const SLOW1 = 180, SLOW = 240;                       // slowed scenes: shaft 30–40 rpm (≈75–100 × slower than 3,000 rpm)
  const T = {
    out: 0, open: 4.3, prob: 5.6, heat: 8.8, three: 10.6,
    j1: 12.2, j1z: 19.4, j2: 22.0, ball: 23.2, seal: 27.4,
    j3: 31.0, drop: 33.0, burn: 36.0, real: 41.0, nomop: 44.6, note: 46.6, card: 48.2, end: DUR,
  };
  // keyframes [t, phi, slope]; positions by the trapezoid rule => the Hermite derivative stays > 0 (no reversing)
  const K = []; const A0 = 1080 * 40 + 25;
  function key(t, m) { if (!K.length) { K.push([t, A0, m]); return; } const [t0, p0, m0] = K[K.length - 1]; K.push([t, p0 + (m0 + m) / 2 * (t - t0), m]); }
  key(0, REAL); key(T.open, REAL); key(5.8, SLOW1); key(12.0, SLOW); key(40.4, SLOW); key(42.0, REAL); key(44.3, REAL); key(45.1, SLOW1); key(46.6, SLOW1); key(47.4, REAL); key(DUR, REAL);
  function herm(KK, t) {
    if (t <= KK[0][0]) return KK[0][1] + KK[0][2] * (t - KK[0][0]);
    if (t >= KK[KK.length - 1][0]) { const k = KK[KK.length - 1]; return k[1] + k[2] * (t - k[0]); }
    let i = 0; while (t > KK[i + 1][0]) i++;
    const [t0, p0, m0] = KK[i], [t1, p1, m1] = KK[i + 1], h = t1 - t0, s = (t - t0) / h, s2 = s * s, s3 = s2 * s;
    return (2 * s3 - 3 * s2 + 1) * p0 + (s3 - 2 * s2 + s) * h * m0 + (-2 * s3 + 3 * s2) * p1 + (s3 - s2) * h * m1;
  }
  const PHI = (t) => herm(K, t);
  const SPEED = (t) => (PHI(t + 0.0005) - PHI(t - 0.0005)) / 0.001;
  const SPARKB = 262;                                  // spark when a face's BETA crosses 262 (mod 360)
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);

  // ---- oil circuit 1 (pressure feed): time the oil front reaches each node of the main path (index -> time)
  const ARR = [[0, 12.55], [3, 13.15], [4, 13.45], [5, 13.85], [6, 14.45], [8, 15.35], [9, 15.6], [10, 16.2], [12, 16.95], [13, 17.05]];
  const GALT = [17.05, 17.6];                          // dashed gallery inside the side housing: housing edge -> main bearing
  const DRILL = [17.6, 18.25];
  // no-MOP contrast (slowed, on the main engine): metering pump off, worn apex seals leak
  const NOMOP = (t) => (t > T.nomop - 0.1 && t < T.note + 0.1 ? 1 : 0);                         // shaft drilling: main bearing -> rotor bearing
  // oil pressure (kPa) shown in the readout: 350 kPa at 3,000 rpm, oil 100 °C [V]; ramps while the circuit fills
  const PRESS = (t) => (t < T.j1 ? 0 : t < T.real ? 350 * sm(seg(t, 13.2, 18.4)) : 350);
  // ---- circuit 2 (rotor cooling): check ball in the shaft jet lifts at T.ball
  const JET = (t) => (t < T.j2 ? 0 : sm(seg(t, T.ball, T.ball + 0.35)));
  // rotor heat (0..1) for the glow on the rotor body
  const HEAT = (t) => {
    if (t < T.heat - 0.2) return 0.35;
    if (t < T.j2) return 0.35 + 0.65 * sm(seg(t, T.heat - 0.2, T.heat + 1.2));
    if (t < T.real) return 1 - 0.75 * sm(seg(t, T.ball + 0.4, T.ball + 4.0));
    return 0.25;
  };
  // ---- circuit 3 (metering oil pump): one plunger stroke per shaft turn in the slowed scene (exaggerated rate),
  //      one per 20 shaft turns at real speed (stroke rate not published: [E] ≈2.5 strokes/s at 3,000 rpm)
  const STROKES = [];
  { let p = PHI(T.j3 + 0.6); for (let t = T.j3 + 0.6; t < DUR; t += 0.002) { const q = PHI(t), per = t < T.real ? 360 : 7200; if (Math.floor(q / per) !== Math.floor(p / per) && !(t > T.nomop - 0.3 && t < T.note + 0.2)) STROKES.push([t, q]); p = q; } }
  const MOPON = (t) => t > T.j3 + 0.5;
  G.BT = { DUR, RPM, REAL, SLOW, T, K, PHI, SPEED, SPARKB, R: 105, e: 15, ARR, GALT, NOMOP, DRILL, PRESS, JET, HEAT, STROKES, MOPON };
})(typeof window !== 'undefined' ? window : globalThis);

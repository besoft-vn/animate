// Shared clock for the lubrication + cooling video (picture + sound). Engine section reused from the valve-train video
// (Toyota 1NZ-FE, 75 × 84.7 mm). PHI(t) = crank angle in degrees (monotone); mod 720: 0 = TDC start of intake, 360 = firing TDC.
// Flow clocks: OIL(t), WATER(t) = distance (world px) travelled by the oil / coolant markers (cumulative, monotone).
// TEMP(t) = coolant temperature shown on the gauge; THERMO(t) = thermostat opening 0..1.
(function (G) {
  const DUR = 50;
  const C0 = 72000;
  const RPM = 3000, REAL = RPM * 6;                   // 18,000 °/s
  const E = { IVO: -20, IVC: 205, EVO: 498, EVC: 722, SPARK: 350, LIFT_I: 8.0, LIFT_E: 7.5 };
  const T = { out: 0, cut: 4.6, heat: 6.4, fric: 8.9, lube: 11.4, back: 17.2, film: 23.4, cool: 29.8, open: 35.4, real: 43.0, wrap: 46.0, end: 50 };
  const A = C0 - 720 * 3;                             // ≡ 0 mod 720
  const K = [
    [0.0, A - 720 * 75 - REAL * 3.0, REAL],
    [3.0, A - 720 * 75, REAL],
    [6.4, A + 300, 180],                              // heat scene: one cycle in 4 s, fires at ≈ 6.7 s and ≈ 10.7 s
    [11.4, A + 300 + 900, 240],
    [23.4, A + 300 + 900 + 2900, 240],
    [29.8, A + 300 + 900 + 2900 + 640, 100],          // oil-film close-up: crank turns slowly
    [43.0, A + 4740 + 4300, 420],
    [44.6, A + 9040 + 14000, REAL],
    [DUR, A + 23040 + REAL * 5.4, REAL],
  ];
  function herm(KK, t) {
    if (t <= KK[0][0]) return KK[0][1] + KK[0][2] * (t - KK[0][0]);
    if (t >= KK[KK.length - 1][0]) { const k = KK[KK.length - 1]; return k[1] + k[2] * (t - k[0]); }
    let i = 0; while (t > KK[i + 1][0]) i++;
    const [t0, p0, m0] = KK[i], [t1, p1, m1] = KK[i + 1], h = t1 - t0, s = (t - t0) / h, s2 = s * s, s3 = s2 * s;
    return (2 * s3 - 3 * s2 + 1) * p0 + (s3 - 2 * s2 + s) * h * m0 + (-2 * s3 + 3 * s2) * p1 + (s3 - s2) * h * m1;
  }
  const PHI = (t) => herm(K, t);
  const SPEED = (t) => (PHI(t + 0.0005) - PHI(t - 0.0005)) / 0.001;
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  // flow speeds (world px per second); integrated once on a fine grid -> monotone, deterministic
  const vOil = (t) => 30 + 150 * sm(seg(t, 11.6, 12.4)) - 90 * sm(seg(t, 22.6, 23.4)) + 380 * sm(seg(t, 42.8, 44.4));
  const vWat = (t) => 25 + 135 * sm(seg(t, 29.8, 30.6)) + 40 * sm(seg(t, 35.4, 36.4)) + 420 * sm(seg(t, 42.8, 44.4));
  const DT = 1 / 600, NT = Math.ceil(DUR / DT) + 2, cO = new Float64Array(NT), cW = new Float64Array(NT);
  for (let i = 1; i < NT; i++) { const t = (i - 0.5) * DT; cO[i] = cO[i - 1] + vOil(t) * DT; cW[i] = cW[i - 1] + vWat(t) * DT; }
  const look = (c, t) => { const x = clamp(t, 0, DUR) / DT, i = Math.floor(x), f = x - i; return c[i] + (c[Math.min(i + 1, NT - 1)] - c[i]) * f; };
  const OIL = (t) => look(cO, t), WATER = (t) => look(cW, t);
  // cold start story: 30 °C at T.cool -> 82 °C (thermostat starts to open) at T.open -> ~90 °C held by the radiator
  const TOPEN = 82;
  const TEMP = (t) => (t < T.cool - 0.1 ? 90 : t < T.open ? 30 + (TOPEN - 30) * sm(seg(t, T.cool + 0.3, T.open)) : TOPEN + 8 * sm(seg(t, T.open, T.open + 5)));
  const THERMO = (t) => (t < T.cool - 0.1 ? 1 : sm(seg(t, T.open - 0.1, T.open + 1.4)));
  G.BLT = { DUR, C0, REAL, RPM, E, T, K, PHI, SPEED, OIL, WATER, TEMP, THERMO, TOPEN, vOil, vWat };
})(typeof window !== 'undefined' ? window : globalThis);

// Shared clock for the ignition video (picture + sound). Engine section reused from the valve-train video (Toyota 1NZ-FE).
// PHI(t) = crank angle in degrees (monotone); mod 720: 0 = TDC start of intake, 360 = firing TDC. SPARK = 350 (10° BTDC, idle).
(function (G) {
  const DUR = 48;
  const C0 = 72000;
  const RPM = 3000, REAL = RPM * 6;
  const E = { IVO: -20, IVC: 205, EVO: 498, EVC: 722, SPARK: 350, LIFT_I: 8.0, LIFT_E: 7.5, DWELL: 60 };
  const T = { out: 0, cut: 4.6, parts: 6.6, dwell: 12.0, spark: 18.5, gap: 22.0, sensor: 28.0, adv: 34.0, real: 41.0, wrap: 44.6, end: 48 };
  const A = C0;
  const K = [
    [0.0, A - 450 - 21600 - REAL * 3.0, REAL],
    [3.0, A - 450 - 21600, REAL],
    [6.6, A - 450, 150],
    [12.0, A + 270, 12],                 // dwell starts at 290 (SPARK - 60)
    [18.5, A + 350, 4],                  // primary current cut = spark
    [26.0, A + 364, 2.5],                // flame kernel grows (very slow)
    [28.0, A + 385, 12],
    [34.0, A + 1080, 150],               // crank sensor: teeth pass the sensor
    [41.0, A + 2580, 300],
    [42.4, A + 2580 + 12600, REAL],
    [DUR, A + 15180 + REAL * 5.6, REAL],
  ];
  function PHI(t) {
    if (t <= K[0][0]) return K[0][1] + K[0][2] * (t - K[0][0]);
    if (t >= K[K.length - 1][0]) { const k = K[K.length - 1]; return k[1] + k[2] * (t - k[0]); }
    let i = 0; while (t > K[i + 1][0]) i++;
    const [t0, p0, m0] = K[i], [t1, p1, m1] = K[i + 1], h = t1 - t0, s = (t - t0) / h, s2 = s * s, s3 = s2 * s;
    return (2 * s3 - 3 * s2 + 1) * p0 + (s3 - 2 * s2 + s) * h * m0 + (-2 * s3 + 3 * s2) * p1 + (s3 - s2) * h * m1;
  }
  const SPEED = (t) => (PHI(t + 0.0005) - PHI(t - 0.0005)) / 0.001;
  G.DAN = { DUR, C0, REAL, RPM, E, T, K, PHI, SPEED };
})(typeof window !== 'undefined' ? window : globalThis);

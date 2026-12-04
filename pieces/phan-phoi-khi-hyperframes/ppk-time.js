// Shared clock + engine data for the valve-train video (picture + sound).
// Engine: see research.md (DOHC, 4 valves/cylinder, direct-acting bucket tappets, timing chain, cams turn at 1/2 crank speed).
// PHI(t) = crank angle in degrees (monotone); mod 720: 0 = TDC at the start of intake, 360 = firing TDC.
(function (G) {
  const DUR = 48;
  const C0 = 72000;                                   // ≡ 0 mod 720
  const RPM = 3000, REAL = RPM * 6;                   // 18,000 °/s
  const E = {
    IVO: -20, IVC: 205, EVO: 498, EVC: 722,           // 1NZ-FE: EO 42° BBDC, EC 2° ATDC; intake 225° shown at IO 20° BTDC / IC 25° ABDC (VVT-i mid)
    SPARK: 350, LIFT_I: 8.0, LIFT_E: 7.5, GAP_I: 0.20, GAP_E: 0.30,
  };
  const T = { out: 0, cut: 4.6, ratio: 6.6, cycle: 10.5, early: 21.0, gap: 27.5, types: 33.4, back: 40.4, wrap: 44.6, end: 48 };
  const K = [
    [0.0, C0 - 960 - 25200 - REAL * 3.0, REAL],
    [3.0, C0 - 960 - 25200, REAL],
    [6.6, C0 - 960, 185],                             // 2:1 scene: one full cycle in ~3.9 s
    [10.5, C0 - 240, 150],                            // explained cycle starts (exhaust stroke, window −240°)
    [21.0, C0 + 480, 60],
    [24.0, C0 + 690, 25],
    [26.5, C0 + 730, 8],                              // overlap around TDC (720), very slow
    [27.5, C0 + 760, 25],
    [32.8, C0 + 1000, 50],                            // valve clearance close-up (exhaust cam on its base circle)
    [40.4, C0 + 4600, 900],                           // two kinds of drive (≈5 cycles: keeps the panels moving)
    [42.2, C0 + 4600 + 12600, REAL],                  // back to real speed
    [DUR, C0 + 4600 + 12600 + REAL * 5.8, REAL],
  ];
  function PHI(t) {
    if (t <= K[0][0]) return K[0][1] + K[0][2] * (t - K[0][0]);
    if (t >= K[K.length - 1][0]) { const k = K[K.length - 1]; return k[1] + k[2] * (t - k[0]); }
    let i = 0; while (t > K[i + 1][0]) i++;
    const [t0, p0, m0] = K[i], [t1, p1, m1] = K[i + 1], h = t1 - t0, s = (t - t0) / h, s2 = s * s, s3 = s2 * s;
    return (2 * s3 - 3 * s2 + 1) * p0 + (s3 - 2 * s2 + s) * h * m0 + (-2 * s3 + 3 * s2) * p1 + (s3 - s2) * h * m1;
  }
  const SPEED = (t) => (PHI(t + 0.0005) - PHI(t - 0.0005)) / 0.001;
  const mod = (a, n) => ((a % n) + n) % n;
  // valve lift shape (0..1) between opening and closing angle (cosine-ish cam: sin² with flattened ramps)
  function liftU(ph, o, c) { const d = mod(c - o, 720), u = mod(ph - o, 720) / d; if (u <= 0 || u >= 1) return 0; const s = Math.sin(Math.PI * u); return s * s; }
  G.PPK = { DUR, C0, REAL, RPM, E, T, K, PHI, SPEED, mod, liftU };
})(typeof window !== 'undefined' ? window : globalThis);

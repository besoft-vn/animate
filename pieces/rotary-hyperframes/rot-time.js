// Shared clock for the rotary (Wankel) engine video (picture + sound). Mazda 13B geometry: R = 105 mm, e = 15 mm.
// PHI(t) = eccentric-shaft angle in degrees (monotone). Rotor angle = PHI / 3. Face k "normal" angle BETA = PHI/3 + 60 + 120k.
(function (G) {
  const DUR = 48;
  const RPM = 3000, REAL = RPM * 6;                   // 18,000 °/s
  const T = { out: 0, cut: 4.6, parts: 6.6, motion: 12.0, cyc: 19.0, s2: 23.2, s3: 26.0, s4: 29.5, three: 33.0, real: 40.5, wrap: 44.6, end: 48 };
  const A = 1080 * 60;
  const P1 = A + 90 - 1080 - 650, X0 = P1 - 22000;
  const K = [
    [0.0, X0 - REAL * 3, REAL],
    [3.0, X0, REAL],
    [6.6, P1, 120],
    [12.0, A + 90 - 1080, 1080 / 7],
    [19.0, A + 90, 1080 / 14],                        // face 0 starts intake at 19.0 s ...
    [33.0, A + 90 + 1080, 1080 / 14],                 // ... and has done one whole cycle (one rotor turn) at 33.0 s
    [40.5, A + 1170 + 1500, 260],
    [42.0, A + 2670 + 12000, REAL],
    [DUR, A + 14670 + REAL * 6, REAL],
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
  const SPARKB = 262;                                 // spark when a face's BETA crosses 262 (mod 360); TDC of that face at 270
  G.ROT = { DUR, RPM, REAL, T, K, PHI, SPEED, SPARKB, R: 105, e: 15 };
})(typeof window !== 'undefined' ? window : globalThis);

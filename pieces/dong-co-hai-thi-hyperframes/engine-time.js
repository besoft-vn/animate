// Shared clock for the two-stroke video (picture + sound). PHI(t): crank angle in degrees (monotone); mod 360: 0 = TDC.
// Real speed shown at 7500 rpm (45000°/s, 125 firings/s; max power 13 PS @ 7500) at the start and end; the explained cycle is slowed down.
(function (G) {
  const DUR = 48;
  const C0 = 36000;                                // explained cycle: TDC at C0 (≡ 0 mod 360)
  const RPM_REAL = 7500, REAL = RPM_REAL * 6;
  const T = { out: 0, cut: 6, up: 12, spark: 20, down: 22.5, ports: 33, fast: 39, back: 43, end: 48 };
  const K = [
    [0.0, C0 - 180 - 72000 - REAL * 3.0, REAL],
    [3.0, C0 - 180 - 72000, REAL],
    [7.0, C0 - 180, 120],                            // slowed: ~1/3 rev/s through the cutaway
    [12.0, C0 + 180, 22],                            // BDC: upstroke begins
    [20.0, C0 + 335, 16],                            // upstroke: compression above, intake below
    [22.5, C0 + 372, 9],                             // spark + start of burning, slow motion
    [27.0, C0 + 450, 18],                            // power stroke down to the exhaust port
    [30.5, C0 + 520, 16],                            // exhaust blowdown, transfers open, scavenging
    [33.0, C0 + 610, 50],                            // BDC → ports close
    [39.0, C0 + 610 + 1440, 360],                    // port-timing wheel: ~1 rev/s
    [42.0, C0 + 610 + 1440 + 54000, REAL],           // back to real speed
    [DUR, C0 + 610 + 1440 + 54000 + REAL * 6, REAL],
  ];
  function PHI(t) {
    if (t <= K[0][0]) return K[0][1] + K[0][2] * (t - K[0][0]);
    if (t >= K[K.length - 1][0]) { const k = K[K.length - 1]; return k[1] + k[2] * (t - k[0]); }
    let i = 0; while (t > K[i + 1][0]) i++;
    const [t0, p0, m0] = K[i], [t1, p1, m1] = K[i + 1], h = t1 - t0, s = (t - t0) / h, s2 = s * s, s3 = s2 * s;
    return (2 * s3 - 3 * s2 + 1) * p0 + (s3 - 2 * s2 + s) * h * m0 + (-2 * s3 + 3 * s2) * p1 + (s3 - s2) * h * m1;
  }
  const SPEED = (t) => (PHI(t + 0.0005) - PHI(t - 0.0005)) / 0.001;     // deg/s
  G.ENGINE_TIME = { DUR, C0, REAL, PHI, SPEED, K, T };
})(typeof window !== 'undefined' ? window : globalThis);

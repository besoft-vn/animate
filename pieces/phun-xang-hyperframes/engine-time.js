// Shared clock for the fuel-injection video (picture + sound). PHI(t) = cycle angle (deg), monotone; mod 720.
// Honda PGM-FI: one injection per 4-stroke cycle; idle 1,700 rpm (NHX110 manual) = 10,200 deg/s; full power ~8,500 rpm.
(function (G) {
  const DUR = 50;
  const IDLE = 1700 * 6, FULL = 8500 * 6;
  const T = { q: 0, sys: 5.5, eng: 13.0, inj: 21.0, ans: 29.0, rev: 40.0, end: 46.0 };
  const INJ = 640;                                   // injection starts at this cycle angle (late exhaust, onto the closed intake valve) [E]
  // [time, phi, slope deg/s]
  const C0 = 72000;
  const K = [
    [0, C0 - IDLE * 13.6 - 4200, IDLE], [13.6, C0 - 4200, IDLE],
    [14.6, C0 - 200, 60],                            // slowed to ~1/170 for the explained cycle
    [17.0, C0 - 80, 40], [19.0, C0 + 30, 50], [21.0, C0 + 140, 50],
    [29.0, C0 + 560, 55], [40.0, C0 + 1180, 60],
    [41.0, C0 + 1180 + 4200, IDLE],                  // back up to idle
    [44.0, C0 + 1180 + 4200 + IDLE * 1.0 + 60000, FULL],   // twist the throttle
    [DUR, C0 + 1180 + 4200 + IDLE * 1.0 + 60000 + FULL * 6, FULL],
  ];
  function PHI(t) {
    if (t <= K[0][0]) return K[0][1];
    if (t >= K[K.length - 1][0]) { const k = K[K.length - 1]; return k[1] + k[2] * (t - k[0]); }
    let i = 0; while (t > K[i + 1][0]) i++;
    const [t0, p0, m0] = K[i], [t1, p1, m1] = K[i + 1], h = t1 - t0, s = (t - t0) / h, s2 = s * s, s3 = s2 * s;
    return (2 * s3 - 3 * s2 + 1) * p0 + (s3 - 2 * s2 + s) * h * m0 + (-2 * s3 + 3 * s2) * p1 + (s3 - s2) * h * m1;
  }
  const SPEED = (t) => (PHI(t + 0.001) - PHI(t - 0.001)) / 0.002;
  // throttle 0..1 (idle .. full) and the injection pulse width in ms (idle ~3 ms, full ~9 ms; calculated [C])
  const throttle = (t) => Math.min(1, Math.max(0, (t - 41.6) / 2.4));
  const pulseMs = (t) => 3 + 6 * throttle(t);
  G.ENGINE_TIME = { DUR, T, PHI, SPEED, INJ, throttle, pulseMs, IDLE, FULL };
})(typeof window !== 'undefined' ? window : globalThis);

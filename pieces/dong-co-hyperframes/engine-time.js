// Shared clock for the HyperFrames version (used by index.html AND tools/sfx.mjs so picture and sound share one law).
// PHI(t): engine cycle angle in degrees, monotone; mod 720 = position in the 4-stroke cycle (0 = TDC, start of intake).
// Real speed shown at 3000 rpm = 18000°/s (25 firings/s) at the start/end; the explained cycle is slowed ~×200.
(function (G) {
  const DUR = 42;
  const C0 = 7200;                                 // the explained cycle starts at 7200 (= 0 mod 720)
  const RPM_REAL = 3000, REAL = RPM_REAL * 6;      // deg/s at 3000 rpm
  // [time, phi] keyframes; slopes are given explicitly (deg/s) so real speed is truly real
  const K = [
    [0.0, C0 - REAL * 3.0 - 23700, REAL],
    [3.0, C0 - 23700, REAL],                       // real speed until 3 s, then a smooth slow-down
    [6.5, C0, 90],                                 // slowed down, arriving at TDC (start of intake)
    [11.5, C0 + 180, 36],                          // 01 intake: 0 -> 180 (BDC)
    [16.5, C0 + 345, 30],                          // 02 compression -> 345
    [18.0, C0 + 362, 10],                          // spark at 350 inside this window (slow motion)
    [23.0, C0 + 540, 40],                          // 03 power -> BDC
    [28.0, C0 + 720, 36],                          // 04 exhaust -> TDC
    [29.5, C0 + 720 + 362, 60],                    // crank beat: to just past TDC of the next power stroke
    [32.5, C0 + 720 + 470, 30],                    //   the push, slowly
    [37.0, C0 + 1440 + 400, 360],                  // cam beat: ~1 rev/s
    [39.5, C0 + 1440 + 400 + 17200, REAL],         // back up to real speed
    [DUR, C0 + 1440 + 400 + 17200 + REAL * 2.5, REAL],
  ];
  function PHI(t) {
    if (t <= K[0][0]) return K[0][1] + K[0][2] * (t - K[0][0]);
    if (t >= K[K.length - 1][0]) { const k = K[K.length - 1]; return k[1] + k[2] * (t - k[0]); }
    let i = 0; while (t > K[i + 1][0]) i++;
    const [t0, p0, m0] = K[i], [t1, p1, m1] = K[i + 1], h = t1 - t0, s = (t - t0) / h, s2 = s * s, s3 = s2 * s;
    return (2 * s3 - 3 * s2 + 1) * p0 + (s3 - 2 * s2 + s) * h * m0 + (-2 * s3 + 3 * s2) * p1 + (s3 - s2) * h * m1;
  }
  const SPEED = (t) => (PHI(t + 0.001) - PHI(t - 0.001)) / 0.002;     // deg/s
  G.ENGINE_TIME = { DUR, C0, REAL, PHI, SPEED, K };
})(typeof window !== 'undefined' ? window : globalThis);

// Shared clock + engine/pipe data for the "pô bầu" video (picture + sound). Sources and tags: research.md.
// PHI(t): crank angle in degrees (monotone); mod 360: 0 = TDC. Real speed at the tuned rpm at the start and end.
(function (G) {
  const DUR = 48;
  const C0 = 36000;                                   // ≡ 0 mod 360
  const RPM = 7500, REAL = RPM * 6;                   // Suzuki Sport/Satria 120: 13 PS @ 7,500 rpm [V]; pipe tuned there
  const ENG = { bore: 56, stroke: 49, lr: 4.0, EO: 90, TO: 117, SPARK: 342, reedA: 215, reedB: 395 };
  const T = { out: 0, cut: 4.6, straight: 6.6, back: 14.0, wave: 15.0, suck: 21.0, push: 26.0, band: 33.4, fast: 40.4, wrap: 44.6, end: 48 };
  const A = C0 - 340 - 72000;
  const K = [
    [0.0, A - REAL * 3.0, REAL],
    [3.0, A, REAL],
    [6.6, C0 - 340, 60],
    [8.0, C0 - 360 + 70, 20],
    [14.0, C0 - 360 + 290, 40],                      // straight pipe: one scavenging period
    [15.0, C0 + 60, 70],
    [16.0, C0 + 90, 18],                             // exhaust port opens: the pulse leaves
    [21.0, C0 + 140, 12],
    [26.0, C0 + 210, 13],
    [32.6, C0 + 268, 12],                            // positive wave plugs the port just before it closes
    [40.4, C0 + 268 + 2160, 600],
    [42.2, C0 + 268 + 2160 + 36000, REAL],
    [DUR, C0 + 268 + 2160 + 36000 + REAL * 5.8, REAL],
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
  // Pipe along its centre line s (world px from the port). Wave front moves KW px per crank degree at the tuned rpm.
  // Reflection arrival at the port = EO + 2·s/KW: diverging cone → suction during scavenging, converging cone → plug before EC.
  const KW = 12;
  const PIPE = { KW, D0: 25 * KW, D1: 60 * KW, C0: 68 * KW, C1: 88 * KW, END: 88 * KW + 150, R0: 40, RB: 120, RS: 22 };
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const soft = (x, a, b, e) => clamp((x - a) / e + 0.5) * clamp((b - x) / e + 0.5);
  // pressure (−1..1) at pipe position s, crank angle phi; m = chamber (1) vs straight pipe (0); kf = wave-speed factor in crank degrees (Nt/N)
  function pressure(s, phi, m = 1, kf = 1) {
    const P = PIPE, k = KW * kf, w = 7 * KW;
    let p = 0;
    for (let n = 0; n < 2; n++) {
      const tau = mod(phi - ENG.EO, 360) + 360 * n; if (tau > 420) continue;
      const front = k * tau, d = front - s, dec = Math.exp(-tau / 260);
      if (d >= -10 && s <= P.END) { const g = d < 0 ? 1 + d / 10 : Math.exp(-d / w) * clamp(d / 12 + 0.2); p += g * (1 - 0.55 * m * clamp((s - P.D0) / (P.D1 - P.D0))) * dec; }
      if (m > 0 && s <= front) {
        const sp = (s + front) / 2;                // source point of the reflected wave now at s
        p -= 0.55 * m * soft(sp, P.D0, P.D1, w * 0.6) * dec * clamp(1 - (front - s) / (2 * P.END));
        p += 0.75 * m * soft(sp, P.C0, P.C1, w * 0.6) * dec;
      }
    }
    return clamp(p, -1, 1);
  }
  G.ENGINE_TIME = { DUR, C0, REAL, RPM, PHI, SPEED, K, T };
  G.ENG = ENG;
  G.PIPE = PIPE; G.PRESS = pressure;
})(typeof window !== 'undefined' ? window : globalThis);

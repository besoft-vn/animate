// Shared clock for the mechanical-watch video (picture + sound). W(t) = "watch time" (s) shown at screen time t:
// real time on the dial / caseback, 60x fast-forward for part of the gear train, 1/20 slow motion for the escapement.
// Everything (balance, fork, escape wheel, train, hands, ticks) follows from W. ETA 2824-2: 4 Hz, 8 beats/s, 15-tooth
// escape wheel (12° per beat), amplitude ~300°, lift angle 50°  (research.md).
(function (G) {
  const DUR = 48;
  const T = { dial: 0, back: 5.5, spring: 11, train: 17, ff: 20.5, esc: 25, bal: 35, end: 41 };
  const F = 4, A = 300, LIFT = 50;
  const delta = Math.asin((LIFT / 2) / A) / (2 * Math.PI * F);   // half impulse window (~3.3 ms)
  const r = (a, b, x, w = 0.6) => Math.min(1, Math.max(0, (x - a) / w)) * (1 - Math.min(1, Math.max(0, (x - b) / w)));
  // screen-time rate of watch time. In the escapement scene the rate also depends on the beat phase: ×1/12 between beats,
  // ×1/100 around each impulse (otherwise the 6.6 ms impulse would last two frames even slowed down).
  const rate = (t, w) => {
    let v = 1;
    v += 59 * r(T.ff, T.esc - 1.0, t);                       // gear train: fast-forward x60
    const e = r(T.esc, T.bal - 0.2, t);                       // escapement: slow motion
    if (e > 0) {
      const d = w === undefined ? 1 : Math.abs(w - Math.round(w * 2 * F) / (2 * F));
      const near = Math.max(0, 1 - Math.max(0, d - 1.4 * delta) / (2.5 * delta));
      const slow = 1 / 12 + (1 / 100 - 1 / 12) * near * near * (3 - 2 * near);
      v = v * (1 - e) + slow * e;
    }
    v -= 0.85 * r(T.bal + 2.6, T.end - 0.8, t);              // balance: slow (×0.15) after showing it at real speed
    return v;
  };
  const DT = 1 / 2000, N = Math.ceil((DUR + 1) / DT), WT = new Float64Array(N + 1), W0 = 10 * 3600 + 8 * 60 + 18;   // 10:08:18
  for (let i = 1; i <= N; i++) { const tm = (i - 0.5) * DT, w1 = W0 + WT[i - 1] + rate(tm, W0 + WT[i - 1]) * DT * 0.5; WT[i] = WT[i - 1] + rate(tm, w1) * DT; }
  const W = (t) => { const x = Math.max(0, t) / DT, i = Math.min(N - 1, Math.floor(x)), u = x - i; return W0 + WT[i] + (WT[i + 1] - WT[i]) * u; };
  const sm = (u) => u * u * (3 - 2 * u);
  // balance angle (deg), beat index, escape progress within the current beat (0..1), fork side
  function state(w) {
    const beta = A * Math.sin(2 * Math.PI * F * w);
    const k = Math.round(w * 2 * F), d = w - k / (2 * F);               // nearest zero crossing (beat)
    const u = d < -delta ? 0 : d > delta ? 1 : sm((d + delta) / (2 * delta));
    const beats = (d < -delta ? k - 1 : k - 1 + u) + 1;                 // continuous count of escapements
    const esc = 12 * beats;                                             // escape wheel angle (deg)
    const fork = 7.5 * (k % 2 === 0 ? (2 * u - 1) : (1 - 2 * u));      // ±7.5°, flips during the impulse window
    return { beta, esc, fork, k, u };
  }
  G.WATCH = { DUR, T, W, state, rate, F, A, delta };
})(typeof window !== 'undefined' ? window : globalThis);

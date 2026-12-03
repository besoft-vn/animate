// Shared clock for the DC-motor video (picture + sound). The ROTOR SPEED is the primary quantity (deg/s ON SCREEN);
// the rotor angle is its integral (precomputed at 1/480 s, deterministic). Real speed shown = a toy motor at ~9000 rpm
// (150 rev/s); the start-up demo is drawn 50x slowed, so its on-screen top speed W corresponds to that real speed.
(function (G) {
  const DUR = 42, REAL = 9000 * 6, W = REAL / 50;             // deg/s
  const T = { slow0: 3.0, parts: 6.5, force: 10.0, comm: 17.0, pole3: 24.0, start: 30.0, load0: 33.3, load1: 35.0, rev: 36.4, real2: 39.6, end: 42 };
  const ease = (a, b, t, tau) => b + (a - b) * Math.exp(-t / tau);
  // target speed profile (on screen) and the applied voltage sign
  function speed(t) {
    if (t < T.slow0) return REAL;
    if (t < T.parts) return 60 + (REAL - 60) * Math.exp(-(t - T.slow0) * 3.2) ;
    if (t < T.force) return 60;
    if (t < T.pole3) return 60 + (40 - 60) * Math.min(1, (t - T.force) / 0.6);
    if (t < T.start) return (40 + (70 - 40) * Math.min(1, (t - T.pole3) / 0.6)) * (1 - Math.min(1, Math.max(0, (t - (T.start - 0.8)) / 0.8)));   // coast to a stop before the start-up demo
    // start-up: first-order rise to the no-load speed (0.95 W), load, release, reverse
    const tau = 0.9;
    if (t < T.load0) return 0.95 * W * (1 - Math.exp(-(t - T.start) / tau));
    const w0 = 0.95 * W * (1 - Math.exp(-(T.load0 - T.start) / tau));
    if (t < T.load1) return ease(w0, 0.68 * W, t - T.load0, 0.45);
    const w1 = ease(w0, 0.68 * W, T.load1 - T.load0, 0.45);
    if (t < T.rev) return ease(w1, 0.95 * W, t - T.load1, 0.45);
    const w2 = ease(w1, 0.95 * W, T.rev - T.load1, 0.45);
    if (t < T.real2) return ease(w2, -0.95 * W, t - T.rev, 0.9);
    const w3 = ease(w2, -0.95 * W, T.real2 - T.rev, 0.9);
    return w3 + (-REAL - w3) * (1 - Math.exp(-(t - T.real2) * 2.5));
  }
  const volt = (t) => (t >= T.start && t < T.rev ? 1 : t >= T.rev ? -1 : 1);
  // current (normalised): I = (V - k w) / R  ->  (s*W - w) / W, plus a little friction current; only after the start
  function current(t) {
    if (t < T.start) return volt(t) * 0.35;
    if (t >= T.real2) return volt(t) * 0.1;
    const s = volt(t), w = speed(t) / W;
    return Math.max(-1.2, Math.min(1.2, s - w * 0.98));
  }
  const DT = 1 / 480, N = Math.ceil((DUR + 1) / DT), ANG = new Float64Array(N + 1);
  for (let i = 1; i <= N; i++) ANG[i] = ANG[i - 1] + speed((i - 0.5) * DT) * DT;
  const angle = (t) => { const x = Math.max(0, t) / DT, i = Math.min(N - 1, Math.floor(x)), u = x - i; return ANG[i] + (ANG[i + 1] - ANG[i]) * u; };
  G.MOTOR = { DUR, REAL, W, T, speed, volt, current, angle };
})(typeof window !== 'undefined' ? window : globalThis);

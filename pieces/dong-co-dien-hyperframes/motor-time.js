// Shared clock for the DC-motor video v2 (picture + sound). Rotor speed (deg/s on screen) is primary; angle = integral.
(function (G) {
  const DUR = 46, REAL = 9000 * 6;
  const T = { zoom: 4.5, cut: 6.5, explode: 9.5, join: 13.2, turn: 14.4, endv: 15.4, comm: 21.5, side2: 27.5, flip: 34.0, real2: 38.5, end: 46 };
  const ramp = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
  function speed(t) {
    if (t < T.zoom) return REAL;
    if (t < T.explode) return 90 + (REAL - 90) * Math.exp(-(t - T.zoom) * 2.6);
    if (t < T.endv) return 90;
    if (t < T.side2) return 90 + (40 - 90) * ramp(t, T.endv, T.endv + 0.6);
    if (t < T.flip) return 40 + (420 - 40) * ramp(t, T.side2 + 1.0, T.side2 + 3.0);
    // battery flipped: the reversed current brakes, stops, then spins it the other way up to real speed
    if (t < T.real2) { const u = (t - T.flip) / (T.real2 - T.flip); return 420 * (1 - u) * (1 - u) * Math.cos(Math.PI * Math.min(1, u * 1.6)) + (-REAL) * Math.pow(Math.max(0, (u - 0.55) / 0.45), 2); }
    return -REAL;
  }
  const volt = (t) => (t < T.flip ? 1 : -1);
  const DT = 1 / 480, N = Math.ceil((DUR + 1) / DT), ANG = new Float64Array(N + 1);
  for (let i = 1; i <= N; i++) ANG[i] = ANG[i - 1] + speed((i - 0.5) * DT) * DT;
  const angle = (t) => { const x = Math.max(0, t) / DT, i = Math.min(N - 1, Math.floor(x)), u = x - i; return ANG[i] + (ANG[i + 1] - ANG[i]) * u; };
  G.MOTOR = { DUR, REAL, T, speed, volt, angle };
})(typeof window !== 'undefined' ? window : globalThis);

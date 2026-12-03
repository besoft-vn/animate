// Shared clock for the planetary-gearbox video (picture + sound).
// One stage: sun S=24, 3 planets P=18, ring R=60 (R = S + 2P, (S+R)/3 = 28 → equal spacing works).
// Driven quantities: sun angle and carrier angle (integrated from speed profiles); the ring follows from Willis:
//   (ωs − ωc)/(ωr − ωc) = −R/S  →  θr = θc − (S/R)(θs − θc).   Planet spin in the carrier frame: −(S/P)(θs − θc).
// Modes (face view, slowed): ring fixed (reduction 1+R/S = 3.5), carrier fixed (ring reverses, −S/R), locked (1:1).
(function (G) {
  const S = 24, P = 18, R = 60, N = 3;
  const DUR = 48;
  const T = { drill: 0, cut: 6, face: 12, red: 18, rev: 28, dir: 34, back: 40, end: 48 };
  const sm = (u) => u * u * (3 - 2 * u), cl = (x) => Math.min(1, Math.max(0, x));
  const env = (t, a, b, w = 0.5) => sm(cl((t - a) / w)) * (1 - sm(cl((t - (b - w)) / w)));
  // speeds in rev/s (display time)
  function speeds(t) {
    let ws = 0, wc = 0;
    // ring fixed: assembling (gentle) then reduction
    { const e = env(t, T.face + 3.2, T.rev, 0.6), base = t < T.red ? 0.25 : 0.25 + 0.25 * sm(cl((t - T.red) / 0.8)); ws += base * e; wc += base * e * S / (S + R); }
    // carrier fixed: sun drives, ring turns backwards
    { const e = env(t, T.rev, T.dir, 0.6); ws += 0.5 * e; }
    // sun + carrier locked together: the whole set turns as one block
    { const e = env(t, T.dir, T.back, 0.6); ws += 0.3 * e; wc += 0.3 * e; }
    return { ws, wc };
  }
  const DT = 1 / 1000, NS = Math.ceil((DUR + 1) / DT), AS = new Float64Array(NS + 1), AC = new Float64Array(NS + 1);
  for (let i = 1; i <= NS; i++) { const v = speeds((i - 0.5) * DT); AS[i] = AS[i - 1] + v.ws * 360 * DT; AC[i] = AC[i - 1] + v.wc * 360 * DT; }
  const look = (A, t) => { const x = Math.max(0, t) / DT, i = Math.min(NS - 1, Math.floor(x)), u = x - i; return A[i] + (A[i + 1] - A[i]) * u; };
  // B meshing with A at contact direction th (from A to B): A tooth at th faces a B gap (external pair)
  const mesh = (a, nA, nB, th) => th + 180 + 180 / nB - (a - th) * nA / nB;
  function state(t) {
    const s = look(AS, t) + 7.5, c = look(AC, t), sig = s - c, pp = 360 / P;
    const planets = [];
    for (let i = 0; i < N; i++) { const al = i * 120, psi = mesh(sig, S, P, al); planets.push({ pos: c + al, spin: c + psi }); }
    const psi0 = mesh(sig, S, P, 0), rho = 0 + (P / R) * (psi0 - 0 + pp / 2);
    return { s, c, r: c + rho, planets };
  }
  G.GEAR = { S, P, R, N, DUR, T, speeds, state, env };
})(typeof window !== 'undefined' ? window : globalThis);

// Wing, tail and hinge geometry + the air round a wing section. Plain script: window.WG (page) / globalThis.WG (Node tools). No drawing here.
// Aircraft frame (metres): x rearward from the nose tip, y up (0 = ground), z to the LEFT wing. Same planform as the jet-engine film.
(function (G) {
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, u) => a + (b - a) * u, D2R = Math.PI / 180;
  // ---------- planform (research.md)
  const LE = (z) => 14.2 + (z - 1.9) * 0.51, WY = (z) => 2.42 + (z - 1.9) * 0.097;
  const pl = (P) => (z) => { let i = 0; while (i < P.length - 2 && z > P[i + 1][0]) i++; return lerp(P[i][1], P[i + 1][1], (z - P[i][0]) / (P[i + 1][0] - P[i][0])); };
  const CH = pl([[1.0, 7.30], [1.9, 6.70], [5.7, 4.00], [16.6, 1.20]]), TH = pl([[1, 0.145], [5.7, 0.118], [16.6, 0.10]]), TW = 0.035;      // TW: 2° of incidence
  // aerofoil: thickness and camber line over the chord (NACA four-digit family, 2.4 % camber)
  const T = (x) => 5 * (0.2969 * Math.sqrt(Math.max(0, x)) - 0.126 * x - 0.3516 * x * x + 0.2843 * x ** 3 - 0.1036 * x ** 4), C = (x) => 0.024 * 4 * x * (1 - x);
  // point of the left wing: x = share of the chord, s = +1 upper, −1 lower, 0 middle
  const wp = (z, x, s) => { const c = CH(z); return [LE(z) + x * c, WY(z) + (s * T(x) * TH(z) + C(x) - TW * x) * c, z]; };
  // ---------- moving parts of the left wing (the right wing is its mirror image)
  const AIL = { z0: 10.56, z1: 14.08, x: 0.80 }, FLAP = [{ z0: 2.15, z1: 5.45 }, { z0: 5.95, z1: 10.25 }], FX = 0.72, SHR = 0.86, FMOVE = 0.10, FDOWN = 18 * D2R, SPOIL = { z0: 6.3, z1: 10.0, x0: 0.70, x1: 0.845, n: 4 };
  const SLAT = [{ z0: 6.2, z1: 16.1 }], SX = 0.13;
  // tailplane and fin
  const HZ = (z) => { const u = (z - 0.4) / 6.7; return { le: lerp(32.9, 36.6, u), y: lerp(4.62, 5.35, u), c: lerp(4.0, 1.45, u), t: 0.095 }; }, hp = (z, x, s) => { const q = HZ(z); return [q.le + x * q.c, q.y + s * T(x) * q.t * q.c, z]; }, ELEV = { z0: 0.95, z1: 6.75, x: 0.79 };
  const FF = [[29.6, 5.35, 7.0, 0.09], [31.0, 6.4, 5.6, 0.1], [32.0, 7.7, 4.9, 0.1], [35.0, 12.0, 2.15, 0.1]], FIN = (y) => { let i = 0; while (i < FF.length - 2 && y > FF[i + 1][1]) i++; const u = (y - FF[i][1]) / (FF[i + 1][1] - FF[i][1]); return { le: lerp(FF[i][0], FF[i + 1][0], u), c: lerp(FF[i][2], FF[i + 1][2], u), t: lerp(FF[i][3], FF[i + 1][3], u) }; };
  const RUD = { y0: 5.95, y1: 11.85, h0: [35.37, 5.95, 0], h1: [36.72, 11.85, 0] };
  const sub = (a, b) => a.map((v, i) => v - b[i]), nrm = (a) => { const l = Math.hypot(...a); return a.map((v) => v / l); };
  // hinge lines {p, d}: d points to +z (wing, tail) or up (rudder). Turning by +angle about d lifts the trailing edge (rudder: −angle moves it to the left)
  const HINGE = { ailL: { p: wp(AIL.z0, AIL.x, 0), q: wp(AIL.z1, AIL.x, 0) }, elevL: { p: hp(ELEV.z0, ELEV.x, 0), q: hp(ELEV.z1, ELEV.x, 0) }, rud: { p: RUD.h0, q: RUD.h1 } };
  { const m = (p) => [p[0], p[1], -p[2]]; HINGE.ailR = { p: m(HINGE.ailL.q), q: m(HINGE.ailL.p) }; HINGE.elevR = { p: m(HINGE.elevL.q), q: m(HINGE.elevL.p) }; for (const k in HINGE) HINGE[k].d = nrm(sub(HINGE[k].q, HINGE[k].p)); }
  // rotate a point about a hinge
  function turn(h, a, p) { const v = sub(p, h.p), d = h.d, c = Math.cos(a), s = Math.sin(a), k = (v[0] * d[0] + v[1] * d[1] + v[2] * d[2]) * (1 - c), x = [d[1] * v[2] - d[2] * v[1], d[2] * v[0] - d[0] * v[2], d[0] * v[1] - d[1] * v[0]]; return h.p.map((o, i) => o + v[i] * c + x[i] * s + d[i] * k); }
  // ---------- air round a section: source panels + one vortex strength (Hess–Smith). Section points run trailing edge → lower side → nose → upper side → trailing edge.
  // kind: flap 0…1 (slides back and droops, drawn as one body), hinge [x, angle up] plain flap, flat: thin plate. alpha rad. Result in the WIND frame: nose of the section at (0,0), chord 1, air from −x to +x, section turned nose up by alpha.
  function section(o = {}) { if (o.P) return o.P; const N = 40, P = [], th = o.t ?? 0.118, cam = o.cam ?? 1, a = o.alpha || 0, fl = o.flap || 0;
    for (let i = 0; i <= 2 * N; i++) { const q = Math.PI * (i / N), x0 = 0.5 + 0.5 * Math.cos(q), s = i <= N ? -1 : 1; let x = x0, y = (s * T(x0) * th + cam * C(x0) - (o.tw ?? TW) * x0);
      if (o.flat) { y = s * (T(x0) * 0.10) * 1; }
      if (fl && x0 > FX) { const u = x0 - FX, k = clamp(u / 0.28), yh = cam * C(FX) - TW * FX; const ang = -FDOWN * fl, dy = y - yh; x = FX + u * (1 + FMOVE / 0.28 * fl) * Math.cos(ang * k ** 0.5) - dy * Math.sin(ang) * k; y = yh + u * (1 + FMOVE / 0.28 * fl) * Math.sin(ang * k ** 0.5) + dy * Math.cos(ang) - 0.0 * k; }
      if (o.hinge && x0 > o.hinge[0]) { const h = o.hinge[0], yh = cam * C(h) - (o.tw ?? TW) * h, d = o.hinge[1], u = x0 - h, dy = y - yh; x = h + u * Math.cos(d) - dy * Math.sin(d); y = yh + u * Math.sin(d) + dy * Math.cos(d); }
      P.push([x * Math.cos(a) + y * Math.sin(a), -x * Math.sin(a) + y * Math.cos(a)]); }
    P[0][1] -= 0.0008; P[P.length - 1][1] += 0.0008; return P; }
  function solve(P) { const n = P.length - 1, S = [], TAU = 2 * Math.PI;
    for (let i = 0; i < n; i++) { const a = P[i], b = P[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; S.push({ a, l, t, n: [-t[1], t[0]], m: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] }); }
    // velocity of a unit source and of a unit vortex panel at a point
    const inf = (p, s) => { const dx = p[0] - s.a[0], dy = p[1] - s.a[1], x = dx * s.t[0] + dy * s.t[1], y = dx * s.n[0] + dy * s.n[1], r1 = x * x + y * y, r2 = (x - s.l) ** 2 + y * y, L = Math.log(Math.max(r1, 1e-12) / Math.max(r2, 1e-12)) / 2 / TAU, A = (Math.atan2(y, x - s.l) - Math.atan2(y, x)); const B = (A > Math.PI ? A - TAU : A < -Math.PI ? A + TAU : A) / TAU; const u = L, v = B; return [u * s.t[0] + v * s.n[0], u * s.t[1] + v * s.n[1], v * s.t[0] - u * s.n[0], v * s.t[1] - u * s.n[1]]; };
    const M = [], R = []; for (let i = 0; i < n; i++) { const row = []; let vt = 0; for (let j = 0; j < n; j++) { const q = i === j ? [S[i].n[0] / 2, S[i].n[1] / 2, S[i].t[0] / 2, S[i].t[1] / 2] : inf(S[i].m, S[j]); row.push(q[0] * S[i].n[0] + q[1] * S[i].n[1]); vt += q[2] * S[i].n[0] + q[3] * S[i].n[1]; } row.push(vt); M.push(row); R.push(-S[i].n[0]); }
    { const row = new Array(n + 1).fill(0); let b = 0; for (const i of [0, n - 1]) { for (let j = 0; j < n; j++) { const q = i === j ? [S[i].n[0] / 2, S[i].n[1] / 2, S[i].t[0] / 2, S[i].t[1] / 2] : inf(S[i].m, S[j]); row[j] += q[0] * S[i].t[0] + q[1] * S[i].t[1]; row[n] += q[2] * S[i].t[0] + q[3] * S[i].t[1]; } b -= S[i].t[0]; } M.push(row); R.push(b); }
    const m = n + 1; for (let k = 0; k < m; k++) { let p = k; for (let i = k + 1; i < m; i++) if (Math.abs(M[i][k]) > Math.abs(M[p][k])) p = i;[M[k], M[p]] = [M[p], M[k]];[R[k], R[p]] = [R[p], R[k]]; for (let i = k + 1; i < m; i++) { const f = M[i][k] / M[k][k]; if (!f) continue; for (let j = k; j < m; j++) M[i][j] -= f * M[k][j]; R[i] -= f * R[k]; } }
    const X = new Array(m); for (let k = m - 1; k >= 0; k--) { let s = R[k]; for (let j = k + 1; j < m; j++) s -= M[k][j] * X[j]; X[k] = s / M[k][k]; }
    const g = X[n], per = S.reduce((a, s) => a + s.l, 0), vel = (p) => { let u = 1, v = 0; for (let j = 0; j < n; j++) { const q = inf(p, S[j]); u += X[j] * q[0] + g * q[2]; v += X[j] * q[1] + g * q[3]; } return [u, v]; };
    return { S, vel, cl: 2 * Math.abs(g) * per * (Math.sign(g) || 1), g }; }
  // streamlines: seeds on a line far ahead, positions every DT of time; behind the wing the air keeps going down (the whole wing's downwash, drawn larger than life: research.md §4)
  const DT = 0.008, NTM = 690, X0 = -1.7;
  function streams(o = {}) { let y0 = o.y0 ?? -0.85, y1 = o.y1 ?? 0.95; const P = section(o), Q = solve(P), rows = o.rows || 34, k = o.down ?? 0.16, paths = [], ins = (p) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > p[1]) !== (P[j][1] > p[1]) && p[0] < (P[j][0] - P[i][0]) * (p[1] - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; };
    const V = (p) => { const v = Q.vel(p); v[1] -= k * (o.ck ?? 1) * 0.5 * (1 + Math.tanh((p[0] - 0.75) / 0.30)) * Math.exp(-Math.abs(p[1] + 0.12 * Math.max(0, p[0])) / 1.6); return v; };
    // one path; `hit`: 1 when it leaves above the section, -1 below (a path that runs into the nose is kept outside on its side)
    const path = (ys, side, n) => { let p = [X0, ys]; const L = [p]; for (let i = 1; i < n; i++) { const a = V(p), m = [p[0] + a[0] * DT / 2, p[1] + a[1] * DT / 2], b = V(m), q = [p[0] + b[0] * DT, p[1] + b[1] * DT]; if (ins(q)) { if (!side) return p[1] > 0 || p[0] > 0.1 ? 1 : -1; q[1] = p[1] + side * 0.012; q[0] = p[0] + 0.3 * DT; } p = q; L.push(p); if (!side && p[0] > 0.5) return p[1] > mid ? 1 : -1; } return side ? L : 1; };
    const mid = (() => { const q = P.filter((p) => Math.abs(p[0] - 0.5) < 0.06).map((p) => p[1]); return (Math.min(...q) + Math.max(...q)) / 2; })();
    // the dividing line: air that starts above it always passes above the section, air below it always below; every row keeps its side in all states of a family
    let lo = o.rel ? -1.6 : y0, hi = o.rel ? 1.6 : y1; for (let i = 0; i < 13; i++) { const m = (lo + hi) / 2; if (path(m, 0, NTM) > 0) hi = m; else lo = m; } const ys = (lo + hi) / 2; if (o.rel) { y0 += ys; y1 += ys; } const nU = o.up ?? Math.round(rows / 2);
    for (let r = 0; r < rows; r++) { const dn = rows - nU, u = r < dn ? lerp(y0, ys, (r + 0.5) / dn) : lerp(ys, y1, (r - dn + (o.off ?? 0.5)) / (nU - 0.5 + (o.off ?? 0.5))); paths.push(path(u, r < dn ? -1 : 1, NTM)); }
    // `even`: rows stay at equal distances far ahead; which side a row takes then depends on the state, and two extra paths run close along the section for a row that changes side
    if (o.even) { const sd = (r) => lerp(y0, y1, (r + 0.5) / rows); paths.length = 0; for (let r = 0; r < rows; r++) paths.push(path(sd(r), sd(r) > ys ? 1 : -1, NTM)); return { paths, P, cl: Q.cl, rows, ys, sd, gap: (y1 - y0) / rows, hug: [path(ys - 0.02, -1, NTM), path(ys + 0.02, 1, NTM)] }; }
    return { paths, P, cl: Q.cl, rows, nU, ys }; }
  // position on path r at time u (0 … NTM−1 steps)
  const along = (S, r, u) => { const L = typeof r === 'number' ? S.paths[r] : r, i = clamp(Math.floor(u), 0, NTM - 2), w = u - i; return [lerp(L[i][0], L[i + 1][0], w), lerp(L[i][1], L[i + 1][1], w)]; };
  // plan area of the whole wing (both sides, through the body), m²
  const area = (() => { let a = 0; for (let z = 0; z < 16.6; z += 0.01) a += CH(Math.max(1, z)) * 0.01; return 2 * a; })();
  const aileronArea = (() => { let a = 0; for (let z = AIL.z0; z < AIL.z1; z += 0.01) a += CH(z) * (1 - AIL.x) * 0.01; return 2 * a; })(), elevArea = (() => { let a = 0; for (let z = ELEV.z0; z < ELEV.z1; z += 0.01) a += HZ(z).c * (1 - ELEV.x) * 0.01; return 2 * a; })(), rudArea = (() => { let a = 0; for (let y = RUD.y0; y < RUD.y1; y += 0.01) { const f = FIN(y), h = lerp(RUD.h0[0], RUD.h1[0], (y - RUD.y0) / (RUD.y1 - RUD.y0)); a += (f.le + f.c - h) * 0.01; } return a; })();
  const DOWN = 0.13;      // how strongly the air is drawn going down behind the wing, per unit of lift (larger than life)
  G.WG = { DOWN, LE, WY, CH, TH, TW, T, C, wp, AIL, FLAP, FX, SHR, FMOVE, FDOWN, SPOIL, SLAT, SX, HZ, hp, ELEV, FIN, FF, RUD, HINGE, turn, section, solve, streams, along, DT, NTM, X0, area, aileronArea, elevArea, rudArea };
})(typeof window !== 'undefined' ? window : globalThis);

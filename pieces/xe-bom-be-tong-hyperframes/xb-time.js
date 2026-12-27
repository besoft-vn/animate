// Shared clock + geometry for "Xe bơm bê tông" (picture, text overlay, sound, tools/simcheck.mjs). Pure functions of t (s), no randomness.
// World = pump-truck frame (the truck never moves): Three.js metres, y up, cab front toward −z, right side +x, hopper at the rear (+z).
// PUMP frame (P): origin = middle of the two cylinder openings on the spectacle plate; +z = rearward (toward the outlet), +x right, +y up;
//   tilted 6° (the drive cylinders sit higher than the hopper). Sources and the "minh hoạ" list: research.md.
(function (G) {
  const S = [0, 8.5, 15.5, 23, 39.5, 45.5, 50.5, 78.5, 86.5, 92.5], NS = 9, DUR = S[NS];
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x), lerp = (a, b, u) => a + (b - a) * u;
  const seg = (t, a, b) => clamp((t - a) / (b - a)), sm = (u) => u * u * (3 - 2 * u);
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };
  const DEG = Math.PI / 180;
  const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const len = (a) => Math.hypot(a[0], a[1], a[2]), norm = (a) => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const V3 = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];

  // ---------------- events
  const T = {
    title1: 0.3, hero1: 3.5,
    turn3: 19.4,
    drop4: [23.3, 24.7], lab4: 25.2,
    lab5: 42.4, lab6: 47.2,
    ramp: [56.2, 59.2],
    rig8: [78.7, 80.1], foot8: [80.1, 80.9], boom8: [81.45, 86.1], hero8: 78.85,
    card9: 86.5,
  };

  // ================= PUMP geometry (m) =================
  const PU = {
    O: [0, 1.04, 4.25], tilt: 6 * DEG,
    cx: 0.165,            // half distance between the two cylinder axes (minh hoạ)
    r: 0.115,             // delivery cylinder bore 230 mm [V]
    ro: 0.133,
    L: 1.6,               // stroke 1.600 mm [V]
    piv: 0.27,            // pivot axis above the cylinder plane (minh hoạ, layout after US 5,180,294 fig. 3)
    SL: 0.8,              // S-tube length along z
    rS1: 0.09,            // S-tube inner radius at the outlet
    wall: 0.018, ringR: 0.158,
    zb0: -2.05, zb1: -2.55,   // water box
    zd1: -4.45, rd: 0.065, rod: 0.04, zrod: 2.72,   // drive cylinder end, bore radius, rod radius, distance concrete piston → drive piston
    hop: { xb: 0.4, yb: -0.34, xm: 0.74, ym: -0.05, xt: 1.0, yt: 0.6, z1b: 0.72, z1t: 1.05 },   // hopper section: bottom half width, mid, top; rear wall z at bottom/top
    ag: { y: 0.2, z: 0.44, r: 0.17, x0: 0.44, x1: 0.7 },    // agitator: two stubs from the side walls (driven from both ends) — no shaft through the middle
  };
  PU.R = Math.hypot(PU.cx, PU.piv); PU.th = Math.atan2(PU.cx, PU.piv); PU.A = Math.PI * PU.r * PU.r; PU.Vs = PU.A * PU.L;
  const ct = Math.cos(PU.tilt), st = Math.sin(PU.tilt);
  const pw = (p) => [PU.O[0] + p[0], PU.O[1] + p[1] * ct - p[2] * st, PU.O[2] + p[1] * st + p[2] * ct];       // pump → world
  const pdir = (p) => [p[0], p[1] * ct - p[2] * st, p[1] * st + p[2] * ct];
  const smoother = (u) => u * u * u * (u * (u * 6 - 15) + 10);
  // S-tube centreline in its own (unrotated, mouth straight below the pivot) frame, z ∈ [0, SL]; rot = swing angle about the pivot axis
  const sLocal = (z) => [0, -PU.R * (1 - smoother(clamp((z - 0.07) / (PU.SL - 0.17)))), z];
  const sPump = (z, a) => { const q = sLocal(z); return [-q[1] * Math.sin(a), PU.piv + q[1] * Math.cos(a), z]; };  // rotation by a about +z
  const sRad = (z) => lerp(PU.r, PU.rS1, smoother(clamp(z / PU.SL)));

  // ================= STROKE CLOCK =================
  // n(t): number of strokes; integer part k: even → cylinder A (left, −x) pushes and B sucks; odd → the other way round.
  // inside a stroke: fraction f < FP = push (pistons move), f ≥ FP = changeover (pistons stand still, the S-tube swings).
  // Real speed: 30 strokes/min (1,72 s push + 0,28 s changeover) × 66,5 l = 120 m³/h [C from V].
  const FP = 0.86, REAL = [1.72, 0.28];
  const RATE = { 1: REAL, 2: [2.0, 0.7], 3: [2.3, 0.7], 4: [3.7, 1.55], 5: [2.3, 0.75], 6: [2.0, 0.6], 8: REAL, 9: REAL }, N0 = { 1: 0, 2: 1, 3: 2, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
  const SLOW7 = [3.5, 1.1];
  function rates(t) {
    const sc = scene(t);
    if (sc === 7) { const w = sm(seg(t, T.ramp[0], T.ramp[1])); return [SLOW7[0] * Math.pow(REAL[0] / SLOW7[0], w), SLOW7[1] * Math.pow(REAL[1] / SLOW7[1], w)]; }
    if (sc === 4 && t < T.drop4[1] + 0.3) return [1e9, 1e9];
    return RATE[sc];
  }
  const HZ = 1000, NT = Math.ceil(DUR * HZ) + 2, NN = new Float64Array(NT), TA = new Float64Array(NT);
  { let sc = 1, n = N0[1], ta = 0; NN[0] = n;
    for (let i = 1; i < NT; i++) { const t = (i - 0.5) / HZ, s2 = scene(t); if (s2 !== sc) { sc = s2; if (sc !== 5) n = N0[sc]; }
      const f = n - Math.floor(n), [p, w] = rates(t); let dn = (f < FP ? FP / p : (1 - FP) / w) / HZ;
      if (f < FP && f + dn > FP) dn = FP - f + 1e-9;
      if (f + dn > 1) dn = 1 - f;                      // land exactly on the changeover ends
      n += dn; NN[i] = n; TA[i] = (ta += (sc === 7 ? lerp(REAL[0] / SLOW7[0], 1, sm(seg(t, T.ramp[0], T.ramp[1]))) : sc === 1 || sc >= 8 ? 1 : 0.4) / HZ); } }
  const at = (A, t) => { const f = clamp(t, 0, DUR - 1e-6) * HZ, i = Math.floor(f), a = A[i], b = A[Math.min(i + 1, NT - 1)]; return b < a ? a : lerp(a, b, f - i); };
  const strokes = (t) => at(NN, t), tau = (t) => at(TA, t);      // tau: slowed "machine time" for shafts and the agitator
  // piston travel inside the push: quick soft start/stop (8 %)
  const EA = 0.08; const trav = (u) => { u = clamp(u); const v = 1 / (1 - EA); return u < EA ? v * u * u / (2 * EA) : u > 1 - EA ? 1 - v * (1 - u) * (1 - u) / (2 * EA) : v * (u - EA / 2); };
  function pump(t) {
    const n = strokes(t), k = Math.floor(n + 1e-9), f = clamp(n - k), x = trav(f / FP), sw = f < FP ? 0 : sm((f - FP) / (1 - FP)), even = ((k % 2) + 2) % 2 === 0;
    return { n, k, f, x, even, pushing: f < FP, xA: even ? x : 1 - x, xB: even ? 1 - x : x,          // 0 = retracted, 1 = piston face at the opening
      sig: even ? -1 + 2 * sw : 1 - 2 * sw,                                                            // S-tube: −1 on A, +1 on B
      Q: PU.Vs * (k + x), swing: f >= FP };
  }
  const zFace = (x) => -0.02 - PU.L * (1 - x);      // pump z of a concrete piston face

  // ================= BOOM (4 sections, Z-fold) =================
  const BM = { base: [0, 3.6, -2.6], L: [8.74, 7.70, 7.72, 7.54], h: 0.21, yin: [0, -0.21, 0.21, -0.21], yout: [-0.21, 0.21, -0.21, 0], side: [1, -1, 1, -1], lat: 0.5, R: 0.2, rise: 0.9, hw: [0.21, 0.19, 0.17, 0.15], hh: [0.2, 0.18, 0.16, 0.14] };
  const WORK = { psi: -90, a1: 84, b2: -4, b3: 2, b4: -59 }, FOLD = { psi: 0, a1: 0, b2: -180, b3: 180, b4: -180 };
  function boom(q) {                    // → frames of the 4 sections in world: {O, e, n, a, pin, out}; U = boom plane direction, W = lateral
    const ps = q.psi * DEG, U = [Math.sin(ps), 0, Math.cos(ps)], W = [Math.cos(ps), 0, -Math.sin(ps)], al = [q.a1, q.a1 + q.b2, q.a1 + q.b2 + q.b3, q.a1 + q.b2 + q.b3 + q.b4], F = []; let pin = BM.base;
    for (let k = 0; k < 4; k++) { const a = al[k] * DEG, e = [U[0] * Math.cos(a), Math.sin(a), U[2] * Math.cos(a)], n = [-U[0] * Math.sin(a), Math.cos(a), -U[2] * Math.sin(a)];
      const O = add(pin, n, -BM.yin[k]), out = add(add(O, e, BM.L[k]), n, BM.yout[k]); F.push({ O, e, n, a, al: al[k], pin, out }); pin = out; }
    return { F, U, W, tip: pin };
  }
  // unfolding (scene 8): raise → open B, C, D over the free rear side → slew over the slab last (never through the building); every key eased, monotone
  function boomQ(t) {
    if (scene(t) !== 8) return WORK;
    const u = seg(t, T.boom8[0], T.boom8[1]), g = (a, b) => sm(seg(u, a, b)), F = FOLD, W = WORK;
    return { psi: lerp(F.psi, W.psi, g(0.6, 1)), a1: lerp(F.a1, W.a1, g(0, 0.42)), b2: lerp(F.b2, W.b2, g(0.2, 0.64)), b3: lerp(F.b3, W.b3, g(0.32, 0.74)), b4: lerp(F.b4, W.b4, g(0.44, 0.8)) };
  }

  // ================= CONCRETE PATH (world, working pose): S-tube outlet → side pipe → deck → turret → boom → end hose =================
  const SLAB = 27.0, HOSE = 3.0;       // floor of storey 10 (9 × 3,0 m), end hose 3 m [V]
  const BW = boom(WORK), W0 = BW.W, base = BM.base;
  const V = [];                         // [vertex, fillet radius]
  const vtx = (p, r = BM.R) => V.push([p, r]);
  vtx(pw([0, PU.piv, PU.SL]), 0); vtx(pw([0, PU.piv, 1.22]), 0.22); vtx([1.17, 1.13, 5.44], 0.22);
  vtx([1.17, 2.07, 3.25], 0.3); vtx([1.17, 2.07, base[2]], 0.25); vtx([0, 2.07, base[2]], 0.25);
  vtx([0, 2.78, base[2]], 0.2); vtx(add([0, 2.78, base[2]], W0, BM.rise)); vtx(add(base, W0, BM.rise), 0.19);
  for (let k = 0; k < 4; k++) { const f = BW.F[k], s = BM.side[k] * BM.lat; vtx(add(f.pin, W0, s), k ? BM.R : 0.19); if (k < 3) vtx(add(f.out, W0, s)); }
  const TIP = add(BW.tip, W0, BM.side[3] * BM.lat); vtx(TIP, 0.22);
  const HEND = [TIP[0] - 0.12, SLAB + 0.78, TIP[2] - 0.1]; vtx(HEND, 0);
  // sample the filleted polyline
  const PATH = []; let hoseS0 = 0;
  { const push = (p, elb) => { const l = PATH[PATH.length - 1]; if (l && len(sub(p, l.p)) < 1e-5) { l.elb = l.elb || elb; return; } PATH.push({ p, elb, s: l ? l.s + len(sub(p, l.p)) : 0 }); };
    push(V[0][0], false);
    for (let i = 1; i < V.length; i++) {
      const a = V[i - 1][0], b = V[i][0], c = V[i + 1] && V[i + 1][0], r = V[i][1], line = (q) => { const s = PATH[PATH.length - 1].p, L = len(sub(q, s)), m = Math.max(1, Math.ceil(L / 0.04)); for (let j = 1; j <= m; j++) push(V3(s, q, j / m), false); };
      if (!c || !r) { line(b); continue; }
      const u = norm(sub(b, a)), v = norm(sub(c, b)), th = Math.acos(clamp(dot(u, v), -1, 1)); if (th < 1e-3) { line(b); continue; }
      const d = r * Math.tan(th / 2), p0 = add(b, u, -d); line(p0); const s0 = PATH[PATH.length - 1].s;
      const nn = norm(sub(v, [u[0] * dot(u, v), u[1] * dot(u, v), u[2] * dot(u, v)])), C = add(p0, nn, r), m = Math.max(6, Math.ceil(th * r / 0.02));
      for (let j = 1; j <= m; j++) { const q = th * j / m; push(add(add(C, nn, -r * Math.cos(q)), u, r * Math.sin(q)), true); }
      if (i === V.length - 2) hoseS0 = PATH[PATH.length - 1].s;
    }
    // the rubber end hose hangs in a slight curve toward the worker
    const e = PATH[PATH.length - 1].s; for (const q of PATH) if (q.s > hoseS0) { const w = (q.s - hoseS0) / (e - hoseS0); q.p = add(q.p, [-0.16 * Math.sin(Math.PI * w), 0, 0.1 * Math.sin(Math.PI * w * 1.2)]); }
  }
  const PL = PATH[PATH.length - 1].s;
  // parallel-transport frames + local radius + cumulative volume. Volume coordinate v = 0 at the S-tube mouth, VS0 at the S-tube outlet.
  const NSZ = 60, SV = [0]; for (let i = 1; i <= NSZ; i++) { const z = (i - 0.5) / NSZ * PU.SL, dl = len(sub(sLocal(i / NSZ * PU.SL), sLocal((i - 1) / NSZ * PU.SL))), r = sRad(z); SV.push(SV[i - 1] + Math.PI * r * r * dl); }
  const VS0 = SV[NSZ], RP = 0.0625;    // pipe inner radius: DN 125 [V]
  const pRad = (s) => lerp(PU.rS1, RP, sm(clamp(s / 0.75)));
  { let u = null; PATH.forEach((q, i) => { const a = PATH[Math.max(0, i - 1)].p, b = PATH[Math.min(PATH.length - 1, i + 1)].p, d = norm(sub(b, a)); if (!u) u = norm(cross([1, 0, 0], d)); else u = norm(sub(u, [d[0] * dot(u, d), d[1] * dot(u, d), d[2] * dot(u, d)])); q.d = d; q.u = u; q.w = cross(d, u); q.r = pRad(q.s); q.v = i ? PATH[i - 1].v + Math.PI * ((q.r + PATH[i - 1].r) / 2) ** 2 * (q.s - PATH[i - 1].s) : VS0; }); }
  const VTOT = PATH[PATH.length - 1].v;
  const find = (key, x) => { let a = 0, b = PATH.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (PATH[m][key] <= x) a = m; else b = m; } const A = PATH[a], B = PATH[b], w = clamp((x - A[key]) / (B[key] - A[key] || 1)); return { a, b, w, s: lerp(A.s, B.s, w), p: V3(A.p, B.p, w), d: norm(V3(A.d, B.d, w)), u: norm(V3(A.u, B.u, w)), r: lerp(A.r, B.r, w), elb: A.elb || B.elb }; };
  const pathS = (s) => find('s', clamp(s, 0, PL)), pathV = (v) => find('v', clamp(v, VS0, VTOT));
  const zOfV = (v) => { let i = 0; while (i < NSZ - 1 && SV[i + 1] < v) i++; return (i + clamp((v - SV[i]) / (SV[i + 1] - SV[i]))) / NSZ * PU.SL; };   // S-tube z from the volume coordinate
  // path marks (s of the section starts), for the camera
  const near = (p) => { let bi = 0, bd = 1e9; PATH.forEach((q, i) => { const d = len(sub(q.p, p)); if (d < bd) { bd = d; bi = i; } }); return PATH[bi].s; };
  const MARK = { side: near([1.17, 1.6, 4.3]), deck: near([1.17, 2.07, 0.5]), tur: near([0, 2.5, base[2]]), A: near(add(base, W0, BM.lat)), B: near(BW.F[0].out), C: near(BW.F[1].out), D: near(BW.F[2].out), tip: near(TIP), end: PL };

  // ================= WORLD ITEMS =================
  const SITE = { bx0: -19.2, bx1: -5.9, bz0: -13, bz1: 7, st: 3.0, floors: 9, pour: [HEND[0], SLAB, HEND[2]] };
  const RIG = { fz0: -2.35, fx: 3.05, fz: -4.7, rz0: -1.2, rx0: 1.08, rx: 4.25, rz: 2.4, y: 1.35 };      // outriggers: feet (±3,05, −4,7) front, (±4,25, 2,4) rear: 6,1 / 8,5 / 7,1 m [V: 6.110 / 8.500 / 7.115 mm]
  function rig(t) { if (scene(t) !== 8) return { arm: 1, foot: 1 }; return { arm: sm(seg(t, T.rig8[0], T.rig8[1])), foot: sm(seg(t, T.foot8[0], T.foot8[1])) }; }
  // mixer drum: discharge = clockwise seen from the rear (US patent, research §8); angle about the mixer's rearward axis, ≈ 8 vòng/phút
  const drum = (t) => -2 * Math.PI * 8 / 60 * tauW(t); const tauW = (t) => (scene(t) === 7 ? tau(t) : t);
  const agit = (t) => 2 * Math.PI * 0.35 * tau(t);       // agitator ≈ 21 vòng/phút (minh hoạ)
  // truck engines turn clockwise seen from the front. Forward is −z, so seen from the front clockwise = +rotation about z (top of the shaft goes to −x).
  const ENG = { dir: 1, fan: 0.8, pitch: -0.5 };         // pitch: blade angle about its radius; must push air rearward (+z) for this direction
  const engine = (t) => ENG.dir * 2 * Math.PI * 0.9 * tau(t);       // shown slowed

  // ================= CAMERAS =================
  const FULL = [0, 0, 1080, 1920], cam = (pos, tgt, fov) => ({ pos, tgt, up: [0, 1, 0], fov, vp: FULL });
  const camP = (pos, tgt, fov) => cam(pw(pos), pw(tgt), fov);
  // cubic Hermite through keys [t, …numbers]; tangents: Catmull-Rom for uneven spacing, zero at the ends (velocity continuous)
  function herm(K, t) { const N = K.length; let i = 0; while (i < N - 2 && t >= K[i + 1][0]) i++; const a = K[i], b = K[i + 1], h = b[0] - a[0], u = clamp((t - a[0]) / h), o = [];
    const m = (j, c) => { if (j <= 0 || j >= N - 1) return 0; const p = K[j - 1], q = K[j + 1], x = K[j]; const d0 = (x[c] - p[c]) / (x[0] - p[0]), d1 = (q[c] - x[c]) / (q[0] - x[0]), h0 = x[0] - p[0], h1 = q[0] - x[0]; return (d0 * h1 + d1 * h0) / (h0 + h1); };
    for (let c = 1; c < a.length; c++) o.push((2 * u ** 3 - 3 * u * u + 1) * a[c] + (u ** 3 - 2 * u * u + u) * h * m(i, c) + (3 * u * u - 2 * u ** 3) * b[c] + (u ** 3 - u * u) * h * m(i + 1, c)); return o; }
  // THE TAKE. Look-target: first part in pump coordinates, then a point travelling along the concrete path (low-passed over ±0,7 m so elbows do not jerk).
  const PSM = []; { const D = 0.1, N = Math.ceil(PL / D); const raw = []; for (let i = 0; i <= N; i++) raw.push(pathS(i * D).p); for (let i = 0; i <= N; i++) { let o = [0, 0, 0], w = 0; for (let j = -14; j <= 14; j++) { const g = Math.exp(-0.5 * (j * D / 0.55) ** 2), q = raw[clamp(i + j, 0, N)]; o = add(o, q, g); w += g; } PSM.push([o[0] / w, o[1] / w, o[2] / w]); } }
  const psm = (s) => { const f = clamp(s / 0.1, 0, PSM.length - 1.001), i = Math.floor(f); return V3(PSM[i], PSM[i + 1], f - i); };
  const T1 = [   // [t, target x,y,z (pump frame), camera offset x,y,z (world), fov]
    [50.5, 0.05, 0.42, 0.55, 2.0, 2.3, 2.75, 40],
    [52.0, 0.16, 0.12, 0.05, 1.1, 2.2, 1.6, 40],
    [54.3, 0.165, 0.0, -0.7, 0.75, 2.15, 0.8, 40],
    [56.0, 0.12, 0.05, -0.05, 0.72, 2.1, 1.1, 40],
    [57.6, 0.0, 0.22, 0.75, 0.9, 1.9, 1.35, 42],
    [58.6, 0.6, 0.2, 1.25, 1.35, 1.5, 1.5, 43]];
  // from the outlet on, the camera rides with ONE portion of concrete: its volume label (low-passed over the strokes) gives its place in the pipe
  const TK = { t0: 57.0, w: [57.0, 58.4] };
  const QS = [], QH = 60; { const t0 = S[6], N = Math.ceil((S[7] - t0) * QH), raw = []; for (let i = 0; i <= N; i++) raw.push(pump(Math.min(t0 + i / QH, S[7] - 1e-4)).Q); const ext = (j) => (j < 0 ? raw[0] : j > N ? raw[N] + (j - N) / QH * PU.Vs / 2 : raw[j]); for (let i = 0; i <= N; i++) { let o = 0, w = 0; for (let j = -150; j <= 150; j++) { const g = Math.exp(-0.5 * (j / 50) ** 2); o += ext(i + j) * g; w += g; } QS.push(o / w); } }
  const qs = (t) => { const f = clamp((t - S[6]) * QH, 0, QS.length - 1.001), i = Math.floor(f); return lerp(QS[i], QS[i + 1], f - i); };
  const SEND = PL - 0.25, smin = (a, b, k) => { const h = clamp(0.5 + 0.5 * (b - a) / k); return lerp(b, a, h) - k * h * (1 - h); };
  const takeS = (t) => { const v = VS0 + 0.0045 + qs(t) - qs(TK.t0); const s = v < VTOT ? pathV(Math.max(VS0, v)).s : PL + (v - VTOT) / (Math.PI * RP * RP); return smin(s, SEND, 2.4); };
  const KO = [   // [path position s, camera offset from the target (world axes), fov]
    [0, 1.0, 1.9, 1.35, 41], [0.9, 1.3, 1.55, 1.5, 42], [3.0, 1.75, 0.95, 1.25, 44], [MARK.deck, 1.9, 0.75, 0.9, 46], [MARK.tur + 0.3, 2.3, 0.55, 1.5, 48], [MARK.A + 0.9, 2.2, -0.75, 1.4, 50],
    [MARK.A + 4.6, 1.75, -1.5, 1.9, 52], [MARK.B, 2.35, -0.6, 0.35, 50], [MARK.B + 3.9, 1.5, 1.9, -1.35, 54], [MARK.C, 2.35, 0.7, -0.1, 52], [MARK.C + 3.8, 1.9, -1.1, 1.5, 52], [MARK.D, 2.3, 1.5, -1.2, 50], [MARK.D + 4, 1.4, 1.75, -2.8, 50], [MARK.tip - 0.5, 1.0, 1.75, -3.5, 50], [PL, 1.45, 1.2, -4.15, 46]];
  function takeCam(t) {
    const w = sm(seg(t, TK.w[0], TK.w[1])), a = herm(T1, Math.min(t, 58.6)), s = takeS(Math.max(t, TK.t0)), o = herm(KO, s);
    const ta = pw([a[0], a[1], a[2]]), tb = psm(s), tgt = V3(ta, tb, w), off = V3([a[3], a[4], a[5]], [o[0], o[1], o[2]], w);
    const pos = add(tgt, off), d = len(off), fov = lerp(a[6], o[3], w);
    return { ...cam(pos, add(tgt, [0, d * 0.075, 0]), fov), s, focus: tgt };
  }
  function cams(t) {
    const sc = scene(t), u = seg(t, S[sc - 1], S[sc]), e = sm(u);
    if (sc === 7) return { main: takeCam(t) };
    switch (sc) {
      case 1: {   // pull back at an even rate on a log scale: never dives nearer first
        const w = sm(seg(t, 0.6, 5.6)), a = [2.3, 1.05, 2.1], b = [57.5, -1.4, 55], d = Math.exp(lerp(Math.log(len(a)), Math.log(len(b)), w) - 0.12 * w + 0.055 * Math.max(0, t - 4.0) * sm(seg(t, 4.0, 5.4))), n = norm(V3(norm(a), norm(b), sm(seg(t, 0.6, 3.9)))), tg = V3([0, 1.72, 4.95], [-4.5, 17.0, -1], Math.pow(clamp((d - len(a)) / (len(b) - len(a))), 0.9)), o = [n[0] * d, 0, n[2] * d]; o[1] = lerp(Math.max(1.0, n[1] * d), -1.4, w);
        return { main: cam([tg[0] + o[0], Math.max(tg[1] + o[1], 2.6), tg[2] + o[2]], tg, lerp(43, 46, w)) }; }
      case 2: return { main: camP([0.35 - 0.1 * u, 2.9, 2.35 - 0.08 * u], [-0.36, 0, -0.12], 43) };
      case 3: return { main: camP([0.42, 2.95 - 0.1 * u, 2.3 - 0.06 * u], [0, 0, -0.06], 44) };
      case 4: return { main: camP([0.42, 2.85 - 0.16 * u, 2.24 - 0.1 * u], [0, 0, 0.065], 44) };
      case 5: { const a = V3([0.42, 2.69, 2.14], [1.15, 3.9, 0.1], sm(seg(t, S[4], S[4] + 2.6))); return { main: camP([a[0] + 0.1 * u, a[1], a[2] - 0.15 * u], V3([0, 0, 0.065], [0, -0.05, -2.75], sm(seg(t, S[4], S[4] + 2.6))), 44) }; }
      case 6: return { main: cam(V3([6.9, 6.9, -11.6], [6.5, 6.6, -11.0], e), V3([0, 1.15, -2.0], [0, 1.1, -1.8], e), 40) };
      case 8: return { main: (() => { const w = sm(seg(t, 80.85, 84.9)), d = Math.exp(w * Math.log(53.5 / 14)) - 1, q = d / (53.5 / 14 - 1), k = Math.exp(-(((t - 84.3) / 1.0) ** 2)); return cam(V3([13.5, 3.6, 13.5], [50 + 5 * k, 14, 52 + 5 * k], q), V3([0.4, 0.55, -0.8], [-4.4, 16.8 + 1.6 * k, -1], Math.pow(q, 0.64)), 46); })() };
      default: return { main: cam(V3([50, 14, 52], [70, 23, 60], u), V3([-4.4, 16.8, -1], [-3.8, 18.5, -1], u), 46) };
    }
  }
  function project(c, p) {
    const f = norm(sub(c.tgt, c.pos)), r = norm(cross(f, c.up)), u = cross(r, f), d = sub(p, c.pos), xc = dot(d, r), yc = dot(d, u), zc = dot(d, f), k = (c.vp[3] / 2) / Math.tan(c.fov * Math.PI / 360);
    return [c.vp[0] + c.vp[2] / 2 + xc / zc * k, c.vp[1] + c.vp[3] / 2 - yc / zc * k, zc];
  }
  const INSIDE = (sc) => sc >= 2 && sc <= 5;       // dark studio, only the pump unit
  G.XB = { S, NS, DUR, T, clamp, lerp, seg, sm, scene, DEG, add, sub, dot, cross, len, norm, V3, PU, pw, pdir, sLocal, sPump, sRad, SV, NSZ, VS0, FP, REAL, SLOW7, rates, strokes, tau, trav, pump, zFace, BM, WORK, FOLD, boom, boomQ, SLAB, HOSE, V, PATH, PL, hoseS0, VTOT, RP, pathS, pathV, zOfV, MARK, takeS, TK, SITE, RIG, rig, drum, agit, engine, ENG, cams, project, takeCam, INSIDE, TIP, HEND, FULL };
})(typeof window !== 'undefined' ? window : globalThis);

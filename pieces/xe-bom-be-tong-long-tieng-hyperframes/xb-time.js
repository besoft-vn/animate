// Shared clock + geometry for "Xe bơm bê tông" (picture, text overlay, sound, tools/simcheck.mjs). Pure functions of t (s), no randomness.
// World = pump-truck frame (the truck never moves): Three.js metres, y up, cab front toward −z, right side +x, hopper at the rear (+z).
// PUMP frame (P): origin = middle of the two cylinder openings on the spectacle plate; +z = rearward (toward the outlet), +x right, +y up;
//   tilted 6° (the drive cylinders sit higher than the hopper). Sources and the "minh hoạ" list: research.md.
(function (G) {
  // ---------------- narration cues: xb-lines.js (made by tools/mklines.py from voice.json)
  const LN = {}; for (const l of G.XBL) LN[l[0]] = l;
  const L0 = (id) => LN[id][1], L1 = (id) => LN[id][2];
  const W = (id, w, n = 1) => { for (const [x, t] of LN[id][3]) if (x === w && --n === 0) return t; throw new Error(`word ${w} not in ${id}`); };
  // shots: [start, kind]. kind = the look of the silent film's scenes: 1 outside opening, 2 one cylinder, 3 two cylinders, 4 S-tube, 5 oil cylinders, 6 engine,
  // 7 the continuous take, 8 outriggers + unfolding, 9 outside in working pose. shot(t) counts 1…11, scene(t) gives the kind.
  const SH = [[0, 1], [L0('one1') - 0.25, 2], [L0('two') - 0.25, 3], [L0('s1') - 0.25, 4], [L0('oil') - 0.25, 5], [L0('engine') - 0.25, 6], [L0('flow1') - 0.25, 7],
    [L0('legs') - 0.25, 9], [W('legs', 'vì') + 0.1, 8], [L0('end') - 0.08, 4], [W('end', 'thế') + 0.1, 9]];
  const S = [...SH.map((x) => +x[0].toFixed(3)), 119.8], NS = SH.length, DUR = S[NS];
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x), lerp = (a, b, u) => a + (b - a) * u;
  const seg = (t, a, b) => clamp((t - a) / (b - a)), sm = (u) => u * u * (3 - 2 * u);
  const shot = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; }, scene = (t) => SH[shot(t) - 1][1];
  const DEG = Math.PI / 180;
  const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const len = (a) => Math.hypot(a[0], a[1], a[2]), norm = (a) => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const V3 = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];

  // ---------------- events
  const T = {
    title1: 0.3, pull1: [W('hook1', 'đá') + 0.35, W('hook1', 'mười') + 0.65], hero1: W('hook1', 'khoảng'), climb1: [W('hook2', 'đẩy'), W('hook2', 'lên') + 0.75], dive1: [W('hook2', 'cùng') + 0.1, W('hook2', 'xe') + 0.4],
    cyl2: W('one1', 'xi'), pis2: W('one1', 'pít'), stop2: W('one2', 'không'),
    add3: [W('two', 'đặt'), W('two', 'thứ') + 0.1], two3: W('gap', 'hai'), pipe3: W('gap', 'một', 2), ask3: W('gap', 'không'), fall3: W('gap', 'rơi'),
    drop4: [W('s1', 'ống') - 0.1, W('s1', 's') + 0.25], fix4: [W('s1', 'đầu'), W('s1', 'còn')], free4: W('s1', 'kia'), demo4: [W('s1', 'lắc') - 0.05, W('s1', 'hai') - 0.05, L1('s1') + 0.15],
    mouth4: W('s2', 'miệng'), open4: W('s2', 'hở'), flow4: W('s3', 'chảy'),
    two5: W('oil', 'hai'), oil5: W('oil', 'dầu'), drv5: W('oil', 'hai', 2), rod5: W('oil', 'thanh'), con5: W('oil', 'pít', 2), box5: W('box', 'hộp'), wash5: W('box', 'rửa'), cool5: W('box', 'mát'),
    eng6: W('engine', 'động'), pump6: W('engine', 'máy'), oil6: W('engine', 'dầu', 2),
    arm7: W('flow2', 'cánh'), joint7: W('flow2', 'khớp'), len7: W('flow3', 'năm'), out7: W('flow3', 'chảy'), hose7: W('flow3', 'vòi'), man7: W('flow3', 'thợ'), aim7: W('flow3', 'hướng'),
    ask8: W('legs', 'vươn'), rig8: [W('legs', 'dang') - 0.5, W('legs', 'bốn') + 0.42], foot8: [W('legs', 'chân'), W('legs', 'chống') + 0.35], boom8: [W('legs', 'chống') + 0.4, W('legs', 'chống') + 5.2],
    card9: L1('end') - 0.35,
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
  // Cued strokes, per shot: [k, push from, push to, swing from, swing to]; between two entries the pistons and the S-tube stand still.
  const w = W, ST = {
    2: [[1, w('one1', 'lùi') - 0.1, w('one1', 'vào') + 0.35, w('one1', 'vào') + 0.4, w('one1', 'tiến') - 0.05], [2, w('one1', 'tiến'), w('one1', 'đường') + 0.5, 19.2, 19.75],
      [3, w('one2', 'lùi') - 0.1, 22.1, 22.15, 22.65], [4, 22.7, w('one2', 'dừng') - 0.05, 90, 91]],
    3: [[0, w('two', 'đẩy') - 0.1, 30.3, 30.35, 30.5], [1, w('two', 'thay') - 0.05, 32.4, 32.5, 32.7], [2, 32.8, 35.2, 35.3, 35.6], [3, w('gap', 'được') - 0.05, 39.85, 90, 91]],
    4: [[0, w('s2', 'đẩy') - 0.1, w('s3', 'đẩy') + 0.05, w('s3', 'lắc') - 0.05, w('s3', 'lắc') + 0.5], [1, w('s3', 'lắc') + 0.52, 63.1, 63.12, 63.57], [2, 63.6, 65.42, 65.44, 65.87], [3, 65.9, 67.6, 67.62, 67.95],
      [4, 67.97, 70.9, 70.92, 71.37], [5, 71.4, 73.9, 73.92, 74.36], [6, 74.4, 77.45, 90, 91]],
    7: [[-1, 83.0, 85.1, 85.12, 85.6], [0, 85.65, 87.35, 87.37, 87.7]],
    10: [[0, L0('end') - 0.1, 111.35, w('end', 'lắc') - 0.25, w('end', 'lắc') + 0.25], [1, w('end', 'lắc') + 0.27, 113.7, 113.72, 114]],
  }; ST[5] = ST[4];
  // speed of the take after the cued strokes (1 = real speed): slow through the S-tube, time-lapse along the boom, real speed again where it pours
  const M7 = (t) => { const K7 = [[87.7, 0.75], [89.0, 1.15], [91.0, 2.45], [95.0, 2.6], [97.4, 1]]; let i = 0; while (i < K7.length - 2 && t >= K7[i + 1][0]) i++; const [a, p] = K7[i], [b, q] = K7[i + 1]; return lerp(p, q, sm(seg(t, a, b))); };
  const nTab = (rows, t) => { let n = rows[0][0]; for (const [k, a, b, c, d] of rows) { if (t < a) return n; n = t < b ? k + FP * seg(t, a, b) : t < c ? k + FP : t < d ? k + FP + (1 - FP) * seg(t, c, d) : k + 1; } return n; };
  const RATE = { 6: [2.0, 0.6] };
  const rates = (t) => { const m = shot(t) === 7 ? M7(t) : 1; return RATE[shot(t)] || [REAL[0] / m, REAL[1] / m]; };
  const HZ = 1000, NT = Math.ceil(DUR * HZ) + 2, NN = new Float64Array(NT), TA = new Float64Array(NT);
  { let sh = 1, n = 0, ta = 0; NN[0] = n;
    for (let i = 1; i < NT; i++) { const t = (i - 0.5) / HZ, s2 = shot(t); if (s2 !== sh) { sh = s2; if (!ST[sh]) n = 0; }
      const tab = ST[sh];
      if (tab && t < tab[tab.length - 1][4]) n = nTab(tab, i / HZ);
      else { const f = n - Math.floor(n), [p, w] = rates(t); let dn = (f < FP ? FP / p : (1 - FP) / w) / HZ;
        if (f < FP && f + dn > FP) dn = FP - f + 1e-9;
        if (f + dn > 1) dn = 1 - f;                      // land exactly on the changeover ends
        n += dn; }
      NN[i] = n; TA[i] = (ta += (sh === 7 ? (t < 87.7 ? 0.6 : Math.min(1.6, M7(t))) : SH[sh - 1][1] === 1 || SH[sh - 1][1] >= 8 ? 1 : 0.4) / HZ); } }
  const at = (A, t) => { const f = clamp(t, 0, DUR - 1e-6) * HZ, i = Math.floor(f), a = A[i], b = A[Math.min(i + 1, NT - 1)]; return b < a ? a : lerp(a, b, f - i); };
  const strokes = (t) => at(NN, t), tau = (t) => at(TA, t);      // tau: slowed "machine time" for shafts and the agitator
  // piston travel inside the push: quick soft start/stop (8 %)
  const EA = 0.08; const trav = (u) => { u = clamp(u); const v = 1 / (1 - EA); return u < EA ? v * u * u / (2 * EA) : u > 1 - EA ? 1 - v * (1 - u) * (1 - u) / (2 * EA) : v * (u - EA / 2); };
  // the free end shown swinging once over and back while the pistons wait (line s1)
  const demo = (t) => { const [a, b, c] = T.demo4; return t > a && t < c ? -1 + 2 * (sm(seg(t, a, b)) - sm(seg(t, b + 0.1, c))) : null; };
  const pushDur = (t) => { const p = strokes(t), k = Math.floor(p + 1e-9), tab = ST[shot(t)], r = tab && tab.find((x) => x[0] === k); return r ? r[2] - r[1] : rates(t)[0]; };
  function pump(t) {
    const n = strokes(t), k = Math.floor(n + 1e-9), f = clamp(n - k), x = trav(f / FP), sw = f < FP ? 0 : sm((f - FP) / (1 - FP)), even = ((k % 2) + 2) % 2 === 0;
    return { n, k, f, x, even, pushing: f < FP, xA: even ? x : 1 - x, xB: even ? 1 - x : x,          // 0 = retracted, 1 = piston face at the opening
      sig: demo(t) ?? (even ? -1 + 2 * sw : 1 - 2 * sw),                                                            // S-tube: −1 on A, +1 on B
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
    [83.0, 0.05, 0.42, 0.55, 2.0, 2.3, 2.75, 40],
    [85.4, 0.16, 0.12, 0.05, 1.1, 2.2, 1.6, 40],
    [87.0, 0.165, 0.0, -0.5, 0.75, 2.15, 0.8, 40],
    [88.0, 0.1, 0.1, 0.1, 0.72, 2.1, 1.1, 40],
    [88.9, 0.0, 0.22, 0.75, 0.9, 1.9, 1.35, 42],
    [89.5, 0.6, 0.2, 1.25, 1.35, 1.5, 1.5, 43]];
  // from the outlet on, the camera rides with ONE portion of concrete: its volume label (low-passed over the strokes) gives its place in the pipe
  const TK = { t0: 88.45, w: [88.3, 89.5] };
  const QS = [], QH = 60; { const t0 = S[6], N = Math.ceil((S[7] - t0) * QH), raw = []; for (let i = 0; i <= N; i++) raw.push(pump(Math.min(t0 + i / QH, S[7] - 1e-4)).Q); const ext = (j) => (j < 0 ? raw[0] + j / QH * PU.Vs / 2 : j > N ? raw[N] + (j - N) / QH * PU.Vs / 2 : raw[j]); for (let i = 0; i <= N; i++) { let o = 0, w = 0; for (let j = -150; j <= 150; j++) { const g = Math.exp(-0.5 * (j / 50) ** 2); o += ext(i + j) * g; w += g; } QS.push(o / w); } }
  const qs = (t) => { const f = clamp((t - S[6]) * QH, 0, QS.length - 1.001), i = Math.floor(f); return lerp(QS[i], QS[i + 1], f - i); };
  // concrete volume shown in the pipe. High on the boom, in time-lapse, the pulses of the strokes are evened out (minh hoạ: the line is elastic), so the concrete keeps pace with the camera
  const lineQ = (t) => { const Q = pump(t).Q; if (shot(t) !== 7) return Q; const w = sm(seg(t, 90.4, 91.6)) * (1 - sm(seg(t, 96.8, 98.6))); return w ? lerp(Q, qs(t), w) : Q; };
  const SEND = PL - 0.25, smin = (a, b, k) => { const h = clamp(0.5 + 0.5 * (b - a) / k); return lerp(b, a, h) - k * h * (1 - h); };
  const takeS = (t) => { const v = VS0 + 0.0045 + qs(t) - qs(TK.t0); const s = v < VTOT ? pathV(Math.max(VS0, v)).s : PL + (v - VTOT) / (Math.PI * RP * RP); return smin(s, SEND, 2.4); };
  const KO = [   // [path position s, camera offset from the target (world axes), fov]
    [0, 1.0, 1.9, 1.35, 41], [0.9, 1.3, 1.55, 1.5, 42], [3.0, 1.75, 0.95, 1.25, 44], [MARK.deck, 1.9, 0.75, 0.9, 46], [MARK.tur + 0.3, 2.3, 0.55, 1.5, 48], [MARK.A + 0.9, 2.2, -0.75, 1.4, 50],
    [MARK.A + 4.6, 1.75, -1.5, 1.9, 52], [MARK.B, 2.35, -0.6, 0.35, 50], [MARK.B + 3.9, 1.5, 1.9, -1.35, 54], [MARK.C, 2.35, 0.7, -0.1, 52], [MARK.C + 3.8, 1.9, -1.1, 1.5, 52], [MARK.D, 2.3, 1.5, -1.2, 50], [MARK.D + 4, 1.4, 1.75, -2.8, 50], [MARK.tip - 0.5, 1.0, 1.75, -3.5, 50], [PL, 1.45, 1.2, -4.15, 46]];
  function takeRaw(t) {
    const w = sm(seg(t, TK.w[0], TK.w[1])), a = herm(T1, Math.min(t, 89.5)), s = takeS(Math.max(t, TK.t0)), o = herm(KO, s);
    const ta = pw([a[0], a[1], a[2]]), tb = psm(s), tgt = V3(ta, tb, w), off = V3([a[3], a[4], a[5]], [o[0], o[1], o[2]], w);
    const pos = add(tgt, off), d = len(off), fov = lerp(a[6], o[3], w);
    return { ...cam(pos, add(tgt, [0, d * 0.075, 0]), fov), s, focus: tgt };
  }
  // the camera body: raw path smoothed in time (Gaussian σ 0,36 s, symmetric, so it does not lag); it rides fast along the boom
  const CQ = []; { const lo = S[6] - 1.2, hi = S[7] + 1.2, H = 60, N = Math.ceil((hi - lo) * H), raw = []; for (let i = 0; i <= N; i++) { const c = takeRaw(clamp(lo + i / H, S[6], S[7] - 1e-3)); raw.push([...c.pos, ...c.tgt, ...c.focus, c.fov]); }
    for (let i = 0; i <= N; i++) { const o = new Array(10).fill(0); let w = 0; for (let j = -66; j <= 66; j++) { const g = Math.exp(-0.5 * (j / 60 / 0.36) ** 2), r = raw[clamp(i + j, 0, N)]; w += g; for (let k = 0; k < 10; k++) o[k] += r[k] * g; } CQ.push(o.map((x) => x / w)); } }
  function takeCam(t) { const f = clamp((t - S[6] + 1.2) * 60, 0, CQ.length - 1.001), i = Math.floor(f), o = CQ[i].map((x, k) => lerp(x, CQ[i + 1][k], f - i)); return { ...cam(o.slice(0, 3), o.slice(3, 6), o[9]), s: takeS(Math.max(t, TK.t0)), focus: o.slice(6, 9) }; }
  const pullW = (t) => sm(seg(t, ...T.pull1)) - 0.52 * sm(seg(t, ...T.dive1));
  function cams(t) {
    const sc = shot(t), u = seg(t, S[sc - 1], S[sc]), e = sm(u);
    if (sc === 7) return { main: takeCam(t) };
    switch (sc) {
      case 1: {   // pull back at an even rate on a log scale: never dives nearer first
        const w = pullW(t), a = [2.3 - 0.1 * Math.min(t, 6), 1.05, 2.1 + 0.03 * Math.min(t, 6)], b = [57.5, -1.4, 55], d = Math.exp(lerp(Math.log(len(a)), Math.log(len(b)), w) - 0.12 * w - 0.012 * sm(seg(t, T.pull1[1] - 0.8, T.pull1[1] + 0.6)) * (t - T.pull1[1])), n = norm(V3(norm(a), norm(b), clamp(w * 1.5))), tg = V3([0, 1.72, 4.95], [-4.5, 17.0, -1], Math.pow(clamp((d - len(a)) / (len(b) - len(a))), 0.9)), o = [n[0] * d, 0, n[2] * d]; o[1] = lerp(Math.max(1.0, n[1] * d), -1.4, w);
        return { main: cam([tg[0] + o[0], Math.max(tg[1] + o[1], 2.6), tg[2] + o[2]], tg, lerp(43, 46, w)) }; }
      case 2: return { main: camP([0.35 - 0.1 * u, 2.9, 2.35 - 0.08 * u], [-0.36, 0, -0.12], 43) };
      case 3: return { main: camP([0.42, 2.95 - 0.1 * u, 2.3 - 0.06 * u], [0, 0, -0.06], 44) };
      case 10: case 4: return { main: camP([0.42, 2.85 - 0.16 * u, 2.24 - 0.1 * u], [0, 0, 0.065], 44) };
      case 5: if (t > T.con5 + 0.2) { const w = sm(seg(t, T.con5 + 0.3, T.box5 + 0.35)), a = V3([1.25, 3.9, 0.02], [0.8, 2.2, -0.75], w); return { main: camP([a[0] - 0.08 * u * sm(seg(t, T.con5 + 0.2, T.con5 + 1.4)), a[1], a[2]], V3([0, -0.05, -2.75], [0, -0.05, -1.95], w), lerp(44, 42, w)) }; }
        { const a = V3([0.42, 2.69, 2.14], [1.15, 3.9, 0.1], sm(seg(t, S[4], S[4] + 2.6))); return { main: camP([a[0] + 0.1 * sm(seg(t, S[4], T.con5)), a[1], a[2] - 0.08 * sm(seg(t, S[4], T.con5))], V3([0, 0, 0.065], [0, -0.05, -2.75], sm(seg(t, S[4], S[4] + 2.6))), 44), }; }
      case 6: return { main: cam(V3([6.9, 6.9, -11.6], [6.5, 6.6, -11.0], e), V3([0, 1.15, -2.0], [0, 1.1, -1.8], e), 40) };
      case 8: return { main: cam(V3([53, 10, 56], [47, 8, 50], u), [-3.6, 22.2, -1], 46) };
      case 9: return { main: (() => { const w = sm(seg(t, T.boom8[0], T.boom8[0] + 2.6)), d = Math.exp(w * Math.log(53.5 / 14)) - 1, q = d / (53.5 / 14 - 1); return cam(V3([5.4 - 0.5 * u, 10.8 - 0.3 * u, 20.4 - 0.4 * u], [50, 14, 52], q), V3([0, 0.6, -0.6], [-4.4, 18, -1], Math.pow(q, 0.64)), 46); })() };
      default: return { main: cam(V3([50, 14, 52], [70, 23, 60], u), V3([-4.4, 16.8, -1], [-3.8, 18.5, -1], u), 46) };
    }
  }
  function project(c, p) {
    const f = norm(sub(c.tgt, c.pos)), r = norm(cross(f, c.up)), u = cross(r, f), d = sub(p, c.pos), xc = dot(d, r), yc = dot(d, u), zc = dot(d, f), k = (c.vp[3] / 2) / Math.tan(c.fov * Math.PI / 360);
    return [c.vp[0] + c.vp[2] / 2 + xc / zc * k, c.vp[1] + c.vp[3] / 2 - yc / zc * k, zc];
  }
  // the worker aims the hose (line flow3): the lower end swings about the boom tip; weight 0 at the tip … 1 at the mouth
  const hoseW = (s) => Math.pow(clamp((s - hoseS0) / (PL - hoseS0)), 1.3);
  const hoseD = (t) => { if (shot(t) !== 7) return [0, 0, 0]; const a = sm(seg(t, T.aim7 - 0.15, T.aim7 + 1.0)); return [0.17 * a, 0.012 * a, 0.26 * a]; };
  const INSIDE = (sc) => sc >= 2 && sc <= 5;       // dark studio, only the pump unit
  G.XB = { lineQ, pullW, SH, shot, W, L0, L1, ST, M7, demo, pushDur, hoseW, hoseD, PSM, S, NS, DUR, T, clamp, lerp, seg, sm, scene, DEG, add, sub, dot, cross, len, norm, V3, PU, pw, pdir, sLocal, sPump, sRad, SV, NSZ, VS0, FP, REAL, rates, strokes, tau, trav, pump, zFace, BM, WORK, FOLD, boom, boomQ, SLAB, HOSE, V, PATH, PL, hoseS0, VTOT, RP, pathS, pathV, zOfV, MARK, takeS, TK, SITE, RIG, rig, drum, agit, engine, ENG, cams, project, takeCam, INSIDE, TIP, HEND, FULL };
})(typeof window !== 'undefined' ? window : globalThis);

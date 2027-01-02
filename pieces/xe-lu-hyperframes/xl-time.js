// Shared clock of "Bánh xe lu có phải là cục thép đặc không?". Plain script: window.XL (page) / globalThis.XL (Node tools). No drawing here.
// Axes: xl-geo.js. Every shot group has two master quantities, both integrated, both only ever growing: s = metres travelled forwards, phi = angle of the eccentric shaft.
// Everything that rolls is s / radius, everything driven by oil or engine has its own growing counter. Nothing is set by hand per frame.
(function (G) {
  const g0 = G.XG, { DEG, TAU, D, M } = g0, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, u) => a + (b - a) * u, seg = (t, a, b) => clamp((t - a) / (b - a)), sm = (q) => { q = clamp(q); return q * q * (3 - 2 * q); }, ss = (t, a, b) => sm(seg(t, a, b));
  const V = { add: (a, b) => a.map((v, i) => v + b[i]), sub: (a, b) => a.map((v, i) => v - b[i]), mul: (a, k) => a.map((v) => v * k), dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], len: (a) => Math.hypot(...a), nrm: (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); } };
  function hermite(K, t) { const n = K.length; if (t <= K[0][0]) return K[0][1]; if (t >= K[n - 1][0]) return K[n - 1][1]; let i = 0; while (t > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], h = b[0] - a[0], u = (t - a[0]) / h, tan = (j) => { if (j <= 0 || j >= n - 1) return 0; const p = (K[j][1] - K[j - 1][1]) / (K[j][0] - K[j - 1][0]), q = (K[j + 1][1] - K[j][1]) / (K[j + 1][0] - K[j][0]); return p * q <= 0 ? 0 : 2 * p * q / (p + q); }, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * a[1] + (u3 - 2 * u2 + u) * h * tan(i) + (3 * u2 - 2 * u3) * b[1] + (u3 - u2) * h * tan(i + 1); }
  // ------------------------------------------------------------------ cues from the narration
  const L = {}; for (const [id, a, b, w] of G.XLL) L[id] = { t0: a, t1: b, w }; const L0 = (id) => L[id].t0, L1 = (id) => L[id].t1, DUR = G.XLD;
  // W(line, 'word' or 'several words', n-th): start time of the first of these words
  const W = (id, s, n = 1) => { const q = s.split(' '), w = L[id].w; let k = 0; for (let i = 0; i + q.length <= w.length; i++) if (q.every((z, j) => w[i + j][0] === z) && ++k === n) return w[i][1]; W.miss.push(id + ':' + s); return lerp(L0(id), L1(id), 0.5); }; W.miss = [];
  const f30 = (t) => Math.round(t * 30) / 30, cut = (id, s, n) => f30(W(id, s, n) - 0.12), start = (id) => f30(L0(id) - 0.17);
  const T = {
    big: W('hook1', 'nhìn'), heavy: W('hook1', 'vừa nặng'), cutA: W('hollow', 'cắt'), look: W('hollow', 'mà xem'), empty: W('hollow', 'bên trong'), drum: W('hollow', 'chiếc trống'), shell: W('hollow', 'lớp vỏ'), cm: W('hollow', 'khoảng'),
    cast: W('solid', 'đúc'), ton: W('solid', 'gần'), two: W('solid', 'hơn'), sum: W('solid', 'cộng'),
    press: W('secret', 'nén'), secret: W('secret', 'bí mật'), shaft: W('secret', 'chiếc trục'), wts: W('ecc', 'những khối'), side: W('ecc', 'lệch'), spin: W('ecc', 'khi'), fling: W('ecc', 'văng'), pull: W('ecc', 'kéo'),
    clothes: W('washer', 'quần'), shake: W('washer', 'rung'), thirty: W('force', 'ba mươi'), hit: W('force', 'nện'), thirty2: W('force', 'ba mươi', 2), strong: W('force', 'lúc mạnh'), f25: W('force', 'hai mươi'),
    gap: W('grain', 'khe hở'), water: W('grain', 'nước'), only: W('grain', 'nếu chỉ'), deep: W('grain', 'dưới sâu'),
    shakeG: W('settle', 'rung'), small: W('settle', 'hạt nhỏ'), out: W('settle', 'không khí'), dense: W('settle', 'nền đất'), pass: W('settle', 'mỗi lượt'),
    eng: W('power', 'động cơ'), turnP: W('power', 'động cơ quay'), pump: W('power', 'máy bơm'), hose: W('power', 'các ống'), at: W('power', 'ở đó'), tm: W('power', 'một mô'), vm: W('power', 'một mô', 2), ecc2: W('power', 'trục lệch'),
    between: W('rubber', 'giữa'), rub: W('rubber', 'những cục'), floor: W('rubber', 'dưới sàn'), seat: W('rubber', 'ghế'), joint: W('steer', 'một khớp'), turn: W('steer', 'muốn rẽ'), fold: W('steer', 'gập'),
    water2: W('asphalt', 'nước'), e1: W('end', 'trống'), card: f30(L0('cta') - 0.05),
  };
  // ------------------------------------------------------------------ shots: id, start, group, dissolve into this shot (s)
  const SHOT = [
    ['h1', 0, 'h1', 0], ['c1', start('hollow'), 'c1', 0.4], ['s1', start('solid'), 's1', 0.4], ['k1', start('secret'), 'k1', 0.4], ['k2', cut('secret', 'bí mật'), 'k1', 0.6],
    ['e1', start('ecc'), 'e1', 0.4], ['w1', start('washer'), 'w1', 0.4], ['f1', start('force'), 'f1', 0.4], ['f2', f30(T.strong - 0.2), 'f2', 0.35], ['g1', start('grain'), 'g', 0.4], ['g2', start('settle'), 'g', 0],
    ['p1', start('power'), 'p1', 0.4], ['r1', start('rubber'), 'r1', 0.4], ['r2', f30(T.between - 0.35), 'r2', 0.5], ['r3', f30(T.floor - 0.15), 'r3', 0.4], ['t1', start('steer'), 't1', 0.4],
    ['a1', start('asphalt'), 'a1', 0.4], ['a2', f30(T.water2 - 0.15), 'a1', 0.4], ['z1', start('end'), 'z1', 0.4],
  ].map(([id, t0, sim, dis]) => ({ id, t0, sim, dis })); SHOT.forEach((s, i) => { s.t1 = i < SHOT.length - 1 ? SHOT[i + 1].t0 : DUR; });
  const IDX = Object.fromEntries(SHOT.map((s, i) => [s.id, i])), shotAt = (t) => { let i = SHOT.length - 1; while (i > 0 && t < SHOT[i].t0 - 1e-6) i--; return SHOT[i]; }, S0 = (id) => SHOT[IDX[id]].t0, S1 = (id) => SHOT[IDX[id]].t1, pulse = (t, a, b, e = 0.25) => ss(t, a - 0.1, a - 0.1 + e) * (1 - ss(t, b, b + e + 0.1));
  // ------------------------------------------------------------------ groups: x0 start, v speed (m/s), rps shown turns of the eccentric shaft per second, amp shown stroke (m; real ≈ 0.002), blur 0…1, gam steering angle
  const GROUP = {
    h1: { x0: -9.6, v: (t) => lerp(1.05, 0.80, ss(t, 1, 5)) }, c1: {}, s1: {}, k1: { x0: 2, v: (t) => 0.55 * (1 -  ss(t, T.secret - 1.5, T.secret - 0.1)), rps: (t) => 0.45 * ss(t, T.secret, T.secret + 0.8) },
    e1: { rps: (t) => lerp(0.22, 0.95, ss(t, T.spin, T.pull + 0.8)), amp: (t) => 0.030 * ss(t, T.spin + 0.2, T.pull) }, w1: { rps: (t) => lerp(0.35, 2.1, ss(t, L0('washer') + 0.6, T.clothes + 0.4)), amp: (t) => 0.030 * ss(t, T.clothes - 0.6, T.shake) + 0.004 },
    f1: { rps: (t) => hermite([[S0('f1') - 1, 0.7], [S0('f1') + 0.2, 0.9], [T.thirty - 0.45, 1.5], [T.thirty + 0.15, 2.4], [T.thirty + 0.9, 7.5], [S1('f1') + 1, 7.5]], t), amp: (t) => lerp(0.030, 0.016, ss(t, T.thirty, T.thirty + 0.8)), blur: (t) => ss(t, T.thirty - 0.50, T.thirty + 0.10) },
    f2: { rps: () => 0.62, amp: () => 0.030, phi0: () => -0.62 * TAU * (T.f25 + 0.15 - S0('f2') + 1) },      // heavy side straight down on "hai mươi lăm"
    g: { rps: (t) => 7.5 * ss(t, S0('g2') - 0.1, S0('g2') + 0.9) }, p1: { x0: 0, v: () => 0.30, rps: (t) => lerp(0.35, 0.9, ss(t, T.vm - 0.5, T.ecc2)), eng: () => 0.85, oil: () => 0.75 },
    r1: { x0: 30, v: () => 0.85, rps: () => 7.5, amp: () => 0.020, blur: () => 1 }, r2: { x0: 0, v: () => 0.22, rps: () => 1.35, amp: () => 0.032 }, r3: { x0: 40, v: () => 0.5, rps: () => 1.9, amp: () => 0.020 },
    t1: { x0: -4, v: () => 1.25, gam: (t) => 33 * DEG * ss(t, T.turn - 0.9, T.fold + 0.7) }, a1: { x0: -7, v: () => 0.95, rps: () => 7.5, blur: () => 1 }, z1: { x0: 50, v: () => 0.9 },
  };
  // ------------------------------------------------------------------ integration. Articulated machine without slip: the drum runs along the front heading, the rear axle along the rear heading
  const HZ = 120, PAD = 1, val = (f, t, d = 0) => (f === undefined ? d : typeof f === 'function' ? f(t) : f), KEY = ['s', 'phi', 'eng', 'oil', 'x', 'z', 'hf', 'hr', 'wl', 'wr', 'gam'], lf = -M.joint, lr = M.joint - M.axle;
  function simulate(id) { const g = GROUP[id], sh = SHOT.filter((s) => s.sim === id), a = sh[0].t0 - PAD, b = sh[sh.length - 1].t1 + PAD, n = Math.ceil((b - a) * HZ) + 2, h = 1 / HZ, R = {}; for (const k of KEY) R[k] = new Float64Array(n); let s = 0, phi = val(g.phi0, a, 0), eng = 0, oil = 0, x = g.x0 || 0, z = 0, hf = 0, wl = 0, wr = 0;
    for (let i = 0; i < n; i++) { const t = a + i * h, v = val(g.v, t), ga = val(g.gam, t), dg = (val(g.gam, t + 1e-3) - val(g.gam, t - 1e-3)) / 2e-3, hr = hf - ga; Object.entries({ s, phi, eng, oil, x, z, hf, hr, wl, wr, gam: ga }).forEach(([k, q]) => { R[k][i] = q; });
      // headings counter-clockwise seen from above (left turn > 0): direction = (cos h, −sin h) in (x, z). Joint: J = drum − lf·e(hf) = rear axle + lr·e(hr)
      const wf = (v * Math.sin(ga) + lr * dg) / (lf * Math.cos(ga) + lr), wrr = wf - dg, vr = v * Math.cos(ga) + wf * lf * Math.sin(ga); wl += (vr - wrr * M.zt) * h; wr += (vr + wrr * M.zt) * h; s += v * h; x += v * Math.cos(hf) * h; z -= v * Math.sin(hf) * h; hf += wf * h; phi += TAU * val(g.rps, t) * h; eng += TAU * val(g.eng, t) * h; oil += val(g.oil, t) * h; }
    return { a, n, R }; }
  const SIM = {}, run = (id, t) => { const S = SIM[id] || (SIM[id] = simulate(id)), g = GROUP[id], q = clamp((t - S.a) * HZ, 0, S.n - 1.0001), i = Math.floor(q), u = q - i, o = {}; for (const k of KEY) o[k] = lerp(S.R[k][i], S.R[k][i + 1], u); o.amp = val(g.amp, t); o.blur = val(g.blur, t); o.rps = val(g.rps, t); o.roll = o.s / D.R; o.rw = [o.wl / M.Rt, o.wr / M.Rt];
    // drawn stroke: the drum follows the heavy side; on the ground (ly) it can only rise and come down again
    const c = g0.heavy(o.phi); o.vx = o.amp * c[0]; o.vy = o.amp * c[1]; o.ly = o.amp * (1 + c[1]) * 0.5; return o; };
  // machine frame → world (front frame, heading hf)
  const m2w = (F, p) => { const c = Math.cos(F.hf), s = Math.sin(F.hf); return [F.x + p[0] * c + p[2] * s, p[1], F.z - p[0] * s + p[2] * c]; };
  // ------------------------------------------------------------------ grain film: film time → time of the computed passes (always forwards)
  const GR = (t) => hermite([[S0('g1') - 1, 0], [T.only - 0.9, 0.15], [T.only + 0.1, 0.95], [T.deep, 2.3], [S0('g2') - 0.2, 3.6], [T.shakeG + 0.2, 4.3], [T.small, 5.3], [T.out, 6.3], [T.dense, 8.0], [T.pass - 0.1, 9.6], [S1('g2') + 0.5, 12.2]], t);
  // ------------------------------------------------------------------ scales: solid drum comes down, then the two rollers. beam angle > 0: solid side down
  const SCALE = { drop: [T.cast + 0.1, T.ton - 0.25], roll: [T.two - 0.5, T.two + 0.95] };
  const beam = (t) => { const k = ss(t, SCALE.drop[1] - 0.15, SCALE.drop[1] + 0.45), r = ss(t, SCALE.roll[1] - 0.25, SCALE.roll[1] + 0.8), u = Math.max(0, t - SCALE.drop[1] - 0.4); return 0.155 * k - 0.100 * r + 0.012 * Math.exp(-u * 3) * Math.sin(u * 9) * k; };
  // ------------------------------------------------------------------ cameras: [frame, [u or time, position, target, fov], …]; u ≤ 1 = share of the shot. W world · V moves along with the machine
  const YS = 130, CK = {
    h1: ['W', [0, [4.6, 0.55, 2.2], [-6.0, 1.45, -0.1], 42], [0.55, [3.5, 0.42, 1.9], [-4.3, 1.36, 0.0], 45], [1, [2.1, 0.36, 1.85], [-3.6, 1.74, 0.10], 54]],
    c1: ['W', [0, [3.9, 1.5, 4.3], [0, 0.95, 0], 42], [T.look, [4.2, 2.2, 3.7], [0, 1.25, 0], 43], [T.drum, [4.1, 2.8, 3.0], [-0.1, 1.42, 0], 45], [T.shell, [1.95, 1.75, 1.75], [0.55, 0.80, 0.50], 40], [1, [1.38, 1.22, 1.52], [0.68, 0.76, 0.70], 37]],
    s1: ['W', [0, [0.3, 3.0, 10.8], [-1.45, 2.4, 0], 42], [T.ton, [1.2, 3.6, 15.5], [-0.9, 2.8, 0], 43], [T.two + 0.5, [3.4, 5.0, 21.5], [0.95, 3.1, 0], 44], [1, [4.6, 5.4, 21.0], [0.95, 3.1, 0], 44]],
    k1: ['V', [0, [6.2, 2.0, 4.8], [-0.9, 1.40, 0], 42], [1, [3.0, 1.55, 2.5], [0, 0.85, 0.1], 42]], k2: ['V', [0, [3.0, 1.55, 2.5], [0, 0.85, 0.1], 42], [1, [2.05, 1.18, 1.75], [0, 0.78, 0.05], 41]],
    e1: ['W', [0, [1.70, 1.22, 2.45], [-0.06, 0.84, 0.05], 41], [T.spin, [1.18, 1.04, 2.55], [-0.06, 0.86, 0.15], 42], [1, [1.18, 1.00, 2.62], [-0.06, 0.88, 0.15], 43]],
    w1: ['W', [0, [-1.15, 1.35, 2.75], [0, 0.62, 0], 40], [1, [0.75, 1.0, 2.25], [0, 0.66, 0], 39]],
    f1: ['W', [0, [1.95, 1.15, 3.0], [0, 0.84, 0], 40], [1, [1.55, 0.82, 2.55], [0, 0.86, 0.05], 42]], f2: ['W', [0, [5.6, 1.7, 6.8], [-0.1, 1.35, 0.1], 42], [0.55, [7.0, 2.2, 9.3], [-0.98, 1.85, 0.68], 42], [1, [7.7, 2.0, 8.9], [-0.98, 1.85, 0.68], 42]],
    g1: ['W', [0, [-0.45, 0.95, 2.3], [0.05, 0.62, 0], 38], [T.gap, [-0.12, 0.56, 1.10], [0.02, 0.495, 0], 35], [T.only - 0.7, [-0.08, 0.55, 1.10], [0.02, 0.50, 0], 36], [T.only + 0.5, [0.05, 0.86, 2.0], [0.0, 0.58, 0], 40], [T.deep + 0.5, [0.16, 0.46, 1.50], [0, 0.44, 0], 38], [1, [0.20, 0.60, 1.9], [0, 0.56, 0], 38]],
    g2: ['W', [0, [0.20, 0.60, 1.9], [0, 0.56, 0], 38], [T.small - 0.1, [0.12, 0.50, 1.35], [0.05, 0.44, 0], 38], [T.out, [0.0, 0.50, 1.25], [0.02, 0.44, 0], 38], [T.dense + 0.2, [-0.25, 0.85, 2.1], [0, 0.58, 0], 39], [1, [-0.40, 0.95, 2.25], [0, 0.58, 0], 39]],
    p1: ['V', [0, [-6.6, 3.0, -3.1], [-3.6, 1.35, 0.0], 44], [T.turnP - 0.3, [-5.0, 2.45, -2.3], [-3.5, 1.30, -0.05], 40], [T.pump + 0.5, [-2.9, 2.75, -1.75], [-2.55, 1.10, -0.05], 38], [T.hose - 0.1, [-1.5, 2.15, -2.6], [-1.05, 1.15, -0.35], 40], [T.at - 0.1, [0.95, 1.95, -3.25], [0.0, 0.92, -0.85], 39], [T.tm + 0.1, [2.25, 1.90, -3.15], [0.0, 0.92, -0.78], 39], [T.tm + 1.05, [4.20, 2.15, -2.85], [0, 0.95, -0.52], 40], [T.vm - 0.05, [5.15, 2.20, -0.95], [0, 0.95, -0.12], 40], [T.vm + 1.25, [3.35, 1.75, 2.65], [0, 0.90, 0.58], 39], [S1('p1') + 0.1, [2.75, 1.62, 3.05], [0, 0.90, 0.62], 39]],
    r1: ['V', [0, [3.9, 1.75, 3.9], [-0.95, 1.78, 0], 42], [1, [3.0, 2.05, 2.9], [-1.55, 2.20, 0], 41]], r2: ['V', [0, [2.1, 2.05, -2.25], [0, 0.92, -0.77], 32], [1, [1.55, 1.90, -1.95], [0.08, 0.98, -0.77], 31]], r3: ['V', [0, [0.55, 1.95, 2.0], [-1.9, 2.02, 0.1], 42], [1, [0.15, 1.85, 1.9], [-1.95, 1.98, 0.1], 43]],
    t1: ['V', [0, [-2.4, 17.0, 7.0], [-1.95, 0.6, 0.1], 42], [T.joint, [-2.0, 16.2, 5.8], [-1.95, 0.6, 0.0], 42], [1, [-1.2, 17.6, 3.6], [-1.9, 0.4, -1.1], 42]],
    a1: ['V', [0, [6.0, 1.3, 4.3], [-1.3, 1.42, 0], 43], [1, [4.5, 1.10, 3.7], [-1.2, 1.52, 0], 44]], a2: ['V', [0, [2.55, 1.55, 2.35], [0.0, 1.00, 0.1], 42], [1, [2.30, 1.48, 1.95], [0.0, 1.08, 0.02], 43]],
    z1: ['V', [0, [3.3, 0.55, 2.6], [-0.9, 1.0, 0], 46], [T.card - 0.3, [5.4, 1.7, 5.0], [-1.5, 1.45, 0], 44], [T.card + 0.9, [10.7, 1.9, 9.1], [-1.62, 2.22, -0.1], 46], [DUR + 1, [9.9, 2.4, 10.1], [-1.60, 2.22, -0.1], 46]],
  };
  function camOf(id, t, F) { const s = SHOT[IDX[id]], [fr, ...K] = CK[id], ks = K.map(([u, p, q, f]) => [u <= 1 ? lerp(s.t0, s.t1, u) : u, [...p, ...q, f]]), x = ks[0][1].map((_, j) => hermite(ks.map(([u, v]) => [u, v[j]]), t)), o = fr === 'V' ? [F.x, 0, 0] : [0, 0, 0]; return { fr, pos: V.add(x.slice(0, 3), o), tgt: V.add(x.slice(3, 6), o), fov: x[6], up: [0, 1, 0] }; }
  function project(c, p) { const f = V.nrm(V.sub(c.tgt, c.pos)), r = V.nrm(V.cross(f, c.up)), u = V.cross(r, f), d = V.sub(p, c.pos), z = V.dot(d, f), k = 960 / Math.tan(c.fov * DEG / 2) / Math.max(z, 1e-4); return [540 + V.dot(d, r) * k, 960 + YS - V.dot(d, u) * k, z]; }
  // ------------------------------------------------------------------ what glows, opens, appears (0…1)
  function fx(id, t) { const g = {}, o = { g };
    if (id === 'c1') { o.line = ss(t, T.cutA - 0.15, T.look - 0.1); o.open = ss(t, T.look - 0.15, T.empty + 0.45); g.cut = ss(t, T.cutA, T.look) * (1 - 0.65 * ss(t, T.empty + 0.6, T.drum)) + 0.5 * ss(t, T.shell - 0.2, T.cm); o.dim = ss(t, T.cm - 0.15, T.cm + 0.2); }
    if (id === 's1') g.solid = 0.55 * pulse(t, S0('s1') + 0.2, T.cast + 0.4, 0.4);
    if (id === 'k2') g.shaft = ss(t, T.shaft - 0.25, T.shaft + 0.2);
    if (id === 'e1') { g.shaft = 0.9 * (1 - ss(t, T.wts - 0.2, T.wts + 0.3)); g.wt = ss(t, T.wts - 0.15, T.wts + 0.25) * (1 - 0.4 * ss(t, T.spin + 0.4, T.fling)); o.arrow = ss(t, T.spin + 0.3, T.fling + 0.1); }
    if (id === 'w1') o.arrow = ss(t, T.clothes + 0.5, T.clothes + 1.0);
    if (id === 'f1') g.wt = 0.3; if (id === 'f2') { g.wt = 0.4; o.arrow = ss(t, S0('f2') + 0.1, S0('f2') + 0.5); o.cubes = clamp((t - (S0('f2') + 0.35)) / Math.max(0.5, T.f25 - S0('f2'))); }
    if (id === 'g1') { o.air = pulse(t, T.gap, T.only - 0.3, 0.4) + 0.9 * ss(t, T.deep - 0.1, T.deep + 0.4); o.wet = ss(t, T.water - 0.2, T.water + 0.2); } if (id === 'g2') { o.air = 0.9 * (1 - ss(t, S0('g2') + 0.1, T.shakeG + 1.0)); o.wet = 1; o.small = pulse(t, T.small, T.out + 0.3, 0.3); o.rise = ss(t, T.out - 0.5, T.out + 0.1) * (1 - ss(t, T.dense + 0.8, T.dense + 1.6)); o.mark = ss(t, T.dense - 0.1, T.dense + 0.3); }
    if (id === 'p1') { g.eng = ss(t, T.eng - 0.1, T.eng + 0.3) * (1 - ss(t, T.pump, T.pump + 0.5)); g.tm = ss(t, T.tm - 0.1, T.tm + 0.3) * (1 - 0.8 * ss(t, T.vm - 0.1, T.vm + 0.4)); g.disc = 0.7 * g.tm; g.rim = g.tm; o.bare = ss(t, T.hose + 0.3, T.at + 0.3); o.kV = 1 - 0.85 * ss(t, T.at, T.at + 0.5) * (1 - ss(t, T.vm - 0.2, T.vm + 0.2)); o.kT = 1 - 0.85 * ss(t, T.vm - 0.2, T.vm + 0.3); g.vm = ss(t, T.vm - 0.05, T.vm + 0.3); g.shaft = ss(t, T.ecc2 - 0.3, T.ecc2 + 0.1); g.wt = 0.6 * g.shaft; }
    if (id === 'r2') g.rub = ss(t, T.rub - 0.2, T.rub + 0.2); if (id === 'r3') g.mount = ss(t, T.floor - 0.05, T.floor + 0.35); if (id === 't1') g.joint = ss(t, T.joint - 0.2, T.joint + 0.2); if (id === 'z1') o.card = ss(t, T.card, T.card + 0.35);
    return o; }
  const STU = { c1: 1, s1: 1, e1: 1, f1: 1, f2: 1, p1: 1, r2: 1, g1: 1, g2: 1 };
  function state(t, id = null) { const s = id ? SHOT[IDX[id]] : shotAt(t), F = run(s.sim, t), q = { t, id: s.id, S: s, F, X: fx(s.id, t), stu: !!STU[s.id] }; q.cam = camOf(s.id, t, F); return q; }
  // share of the shot before in the picture (dissolve): [id of the shot before, weight of the new one]
  const mix = (t) => { const s = shotAt(t), i = IDX[s.id]; if (!i || !s.dis || t >= s.t0 + s.dis) return null; return [SHOT[i - 1].id, sm((t - s.t0 + 1 / 30) / (s.dis + 1 / 30))]; };
  // ------------------------------------------------------------------ titles [start, title ('|' = second line), one line below, small note]
  const TITLES = [
    [0, 'Bánh xe lu có phải|cục thép đặc không?', '', ''], [S0('c1'), 'Cắt đôi bánh xe', 'Bên trong có gì?', ''], [T.empty - 0.1, 'Bên trong rỗng!', 'Một chiếc trống thép lớn', ''], [S0('s1'), 'Nếu là thép đặc', 'Nặng hơn cả hai chiếc xe lu', 'so sánh'],
    [S0('k1'), 'Rỗng mà vẫn nén chặt?', 'Sức mạnh lấy từ đâu?', ''], [T.secret - 0.1, 'Bí mật ở giữa bánh xe', 'Một chiếc trục chạy dọc bên trong', ''], [S0('e1'), 'Trục lệch', 'Khối thép nằm hẳn về một bên', 'chậm lại'], [T.spin, 'Trục lệch', 'Khối thép ở đâu, kéo về phía đó', 'chậm lại, phóng to'],
    [S0('w1'), 'Như máy giặt đang vắt', 'Đồ dồn một bên, cả máy rung', 'chậm lại'], [S0('f1'), 'Nện xuống đất', 'Trục quay một vòng, nện một lần', 'chậm lại, phóng to'], [S0('f2'), 'Mạnh cỡ nào?', 'Mỗi khối thép nặng 1 tấn', 'so sánh'],
    [S0('g1'), 'Vì sao phải rung?', 'Giữa các hạt luôn có khe hở', 'minh hoạ'], [T.only - 0.1, 'Chỉ đè thôi', 'Lớp trên chặt, dưới sâu vẫn hở', 'minh hoạ'], [S0('g2'), 'Vừa đè, vừa rung', 'Hạt nhỏ lọt vào khe hở', 'minh hoạ'], [T.dense - 0.1, 'Vừa đè, vừa rung', 'Mặt đất hạ xuống, chặt hơn', 'minh hoạ'],
    [S0('p1'), 'Sức mạnh từ đâu?', 'Động cơ dầu ở phía sau xe', 'chậm lại'], [T.pump - 0.15, 'Máy bơm', 'Ép dầu chạy qua các ống', 'chậm lại'], [T.at - 0.1, 'Hai mô tơ, hai đầu', 'Một mô tơ làm bánh xe lăn', 'chậm lại'], [T.vm - 0.1, 'Hai mô tơ, hai đầu', 'Một mô tơ làm trục lệch quay', 'chậm lại'],
    [S0('r1'), 'Người lái ít bị rung?', 'Bánh xe rung mạnh như vậy', ''], [S0('r2'), 'Những cục cao su dày', 'Nằm giữa bánh xe và khung xe', 'chậm lại, phóng to'], [S0('r3'), 'Thêm một lớp giảm rung', 'Dưới sàn lái và ghế ngồi', 'chậm lại, phóng to'],
    [S0('t1'), 'Rẽ bằng cách nào?', 'Bánh thép không bẻ lái', ''], [T.joint - 0.1, 'Rẽ bằng cách nào?', 'Cả thân xe gập ở khớp nối', ''], [S0('a1'), 'Lu mặt đường nhựa', 'Loại xe có hai bánh thép', ''], [S0('a2'), 'Phun nước lên bánh xe', 'Để nhựa nóng khó dính', ''],
    [S0('z1'), 'Chiếc trống biết rung', 'Không phải cục thép đặc', ''], [T.card, 'Bạn đã thấy chưa?', 'Đứng gần xe lu, đất rung dưới chân', ''],
  ].map(([t0, ti, su, note]) => ({ t0, ti, su, note }));
  G.XL = { DEG, TAU, clamp, lerp, seg, sm, ss, V, hermite, L, L0, L1, W, DUR, T, SHOT, IDX, shotAt, S0, S1, GROUP, SIM, run, m2w, GR, SCALE, beam, YS, CK, camOf, project, pulse, fx, state, mix, TITLES };
})(typeof window !== 'undefined' ? window : globalThis);

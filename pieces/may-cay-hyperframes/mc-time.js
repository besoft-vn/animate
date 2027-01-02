// Shared clock of "Máy cày tay". Plain script: window.MC (page) / globalThis.MC (Node tools). No drawing here.
// Every cue is a word of the recorded voice (mc-lines.js). One crank angle per shot drives piston, valves, gas, flywheel, belts, gears, wheels, smoke and the bangs of the sound.
// World: metres, y up. Machine frame and turning sense: mc-geo.js. Heading yaw grows to the LEFT.
(function (G) {
  const M = G.MG, { TAU, DEG, clamp, lerp, sm, ss, mod } = M, DUR = G.MCD;
  const V = { add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul: (a, k) => [a[0] * k, a[1] * k, a[2] * k], dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], len: (a) => Math.hypot(...a), nrm: (a) => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, mix: (a, b, u) => a.map((v, i) => lerp(v, b[i], u)) };
  const LN = Object.fromEntries(G.MCL.map(([id, a, b, w]) => [id, { a, b, w }])), L0 = (id) => LN[id].a, L1 = (id) => LN[id].b;
  // time of the n-th occurrence of a phrase in a line
  const W = (id, s, n = 1) => { const q = s.split(' '), w = LN[id].w; let k = 0; for (let i = 0; i + q.length <= w.length; i++) if (q.every((z, j) => w[i + j][0] === z) && ++k === n) return w[i][1]; W.miss.push(id + ':' + s); return lerp(L0(id), L1(id), 0.5); }; W.miss = [];
  const T = {
    only: W('hook1', 'chỉ với'), crankw: W('hook1', 'tay quay'), how: W('hook1', 'làm sao'), ton: W('hook1', 'nặng'),
    hold: W('lever', 'giữ'), lev: W('lever', 'cần'), lev2: W('lever', 'chiếc cần ấy'), open: W('lever', 'hé mở'), air: W('lever', 'không khí'), out: W('lever', 'thoát ra'), light: W('lever', 'nên quay'),
    fast: W('flywheel', 'nhanh'), fly: W('flywheel', 'bánh đà'), side: W('flywheel', 'bên hông'), store: W('flywheel', 'tích lại'), top: W('flywheel', 'con quay'),
    rel: W('compress', 'thả'), hard: W('compress', 'vẫn quay'), shut: W('compress', 'xu páp'), shut2: W('compress', 'đóng kín'), mom: W('compress', 'nhờ đà'), rush: W('compress', 'lao tới'), press: W('compress', 'ép'), small: W('compress', 'nhỏ lại'), twenty: W('compress', 'hai mươi'),
    hot: W('ignite', 'nóng lên'), five: W('ignite', 'năm trăm'), spray: W('ignite', 'phun'), mist: W('ignite', 'sương'), burn: W('ignite', 'bốc cháy'), spark: W('ignite', 'tia lửa'), run: W('ignite', 'máy nổ'),
    over: W('crank', 'nhanh hơn'), ramp: W('crank', 'rãnh xoắn'), push: W('crank', 'đẩy'), outw: W('crank', 'ra'), grip: W('crank', 'nắm'), pull: W('crank', 'rút'), away: W('crank', 'văng'), danger: W('crank', 'nguy hiểm'),
    gas: W('cyl', 'khí cháy'), burst: W('cyl', 'bùng'), drive: W('cyl', 'đẩy mạnh'), rod: W('cyl', 'thanh truyền'), shaft: W('cyl', 'trục khuỷu'), tofro: W('cyl', 'qua lại'), round: W('cyl', 'quay tròn'),
    suck: W('four', 'hút'), comp: W('four', 'nén'), fire: W('four', 'cháy'), exh: W('four', 'xả'), only1: W('four', 'chỉ có'), fire2: W('four', 'cháy', 2), three: W('four', 'ba việc'), fly2: W('four', 'bánh đà'), two: W('four', 'hai vòng'), boom: W('four', 'nổ'), slow: W('four', 'nên khi'), b1: W('four', 'bạch', 1), b2: W('four', 'bạch', 2), b3: W('four', 'bạch', 3),
    follow: W('belt', 'đi theo'), pulley: W('belt', 'puly'), fly3: W('belt', 'bánh đà'), three3: W('belt', 'ba sợi'), belts: W('belt', 'dây đai'), cl: W('belt', 'bộ ly hợp'), free: W('belt', 'nhả'), into: W('belt', 'đi vào'), box: W('belt', 'hộp số'),
    sg: W('gear', 'bánh răng nhỏ'), bg: W('gear', 'bánh răng lớn'), pairs: W('gear', 'nhiều cặp'), slower: W('gear', 'chậm lại'), strong: W('gear', 'khoẻ hơn'),
    wheel: W('wheel', 'bánh xe'), rpm: W('wheel', 'hai mươi'), hundred: W('wheel', 'một trăm'), pl: W('wheel', 'kéo lưỡi'), soil: W('wheel', 'đất'),
    mud: W('cage', 'ruộng bùn'), slip: W('cage', 'trượt'), fit: W('cage', 'người ta'), cage: W('cage', 'bánh lồng'), bars: W('cage', 'thanh ngang'), bite: W('cage', 'bám vào'), fwd: W('cage', 'tiến lên'),
    plough: W('plough', 'chiếc cày'), cut: W('plough', 'cắt ngang'), plate: W('plough', 'tấm thép'), lift: W('plough', 'nâng'), turn: W('plough', 'lật nghiêng'), weeds: W('plough', 'cỏ'), bury: W('plough', 'vùi'), under: W('plough', 'lớp đất', 2), up: W('plough', 'đưa lên'),
    nowh: W('steer', 'vô lăng'), how2: W('steer', 'rẽ'), grips: W('steer', 'tay cầm'), levs: W('steer', 'cần bóp'), sq: W('steer', 'bóp bên trái'), off: W('steer', 'không được'), right: W('steer', 'bên phải'), left: W('steer', 'rẽ sang'),
    one: W('end', 'một vòng'), field: W('end', 'thửa ruộng'), that: W('end', 'đó là'), friend: W('end', 'người bạn'), ask: L0('cta'), com: W('cta', 'bình luận'),
  };
  T.card = L0('cta') - 0.1;
  // ================= shots: [id, start, dissolve] =================
  const g = 0.16, SHOT = [['h1', 0, 0], ['h2', T.only - 0.05, 0], ['h3', T.how - 0.1, 0], ['l1', L0('lever') - g, 0.3], ['l2', T.lev2 - 0.05, 0.3], ['f1', T.light - 0.1, 0.3], ['c1', L0('compress') - g, 0], ['c2', T.shut - 0.1, 0.3], ['i3', T.run - 0.1, 0], ['k1', L0('crank') - g, 0.25], ['k2', T.outw + 0.42, 0], ['cy', L0('cyl') - g, 0.35], ['p1', L0('belt') - g, 0], ['g1', L0('cage') - g, 0.3], ['g2', T.fit - 0.1, 0], ['pl', L0('plough') - g, 0.3], ['s1', L0('steer') - g, 0.3], ['s2', T.sq - 0.2, 0], ['e1', L0('end') - g, 0.35]].map(([id, t0, dis], i, a) => ({ id, t0, dis, t1: i < a.length - 1 ? a[i + 1][1] : DUR }));
  const IDX = Object.fromEntries(SHOT.map((s, i) => [s.id, i])), shotAt = (t) => { let i = SHOT.length - 1; while (i > 0 && t < SHOT[i].t0 - 1e-6) i--; return SHOT[i]; }, S0 = (id) => SHOT[IDX[id]].t0, S1 = (id) => SHOT[IDX[id]].t1;
  // ================= curves =================
  // monotone cubic (never overshoots): keys rising → value never turns back. Ends keep the slope of their own piece.
  function mono(K, t) { const n = K.length, sl = (j) => (K[j + 1][1] - K[j][1]) / (K[j + 1][0] - K[j][0]), tan = (j) => { if (j <= 0) return sl(0); if (j >= n - 1) return sl(n - 2); const p = sl(j - 1), q = sl(j); return p * q <= 0 ? 0 : 2 * p * q / (p + q); }; if (t <= K[0][0]) return K[0][1] + sl(0) * (t - K[0][0]); if (t >= K[n - 1][0]) return K[n - 1][1] + sl(n - 2) * (t - K[n - 1][0]); let i = 0; while (t > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], h = b[0] - a[0], u = (t - a[0]) / h, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * a[1] + (u3 - 2 * u2 + u) * h * tan(i) + (3 * u2 - 2 * u3) * b[1] + (u3 - u2) * h * tan(i + 1); }
  const lin = (K, t) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) return lerp(K[i - 1][1], K[i][1], sm((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K[K.length - 1][1]; };
  const SR = 240, integ = (f, t0, t1, v0 = 0) => { const n = Math.ceil((t1 - t0) * SR) + 4, a = new Float64Array(n + 1); a[0] = v0; for (let i = 0; i < n; i++) a[i + 1] = a[i] + f(t0 + (i + 0.5) / SR) / SR; return (t) => { const u = clamp((t - t0) * SR, 0, n - 1e-6), i = Math.floor(u); return lerp(a[i], a[i + 1], u - i); }; };
  // ================= crank angle in TURNS per shot (0 = a firing top dead centre; an even whole number fires) =================
  const N = 31;                                                     // normal speed: 31 turns a second ≈ 1,850 a minute
  const crk = [[T.hold + 0.35, 0], [T.lev + 0.9, 0.45], [T.air, 0.55], [T.light, 0.75], [T.fast, 0.95], [T.side, 1.7], [T.top, 2.3], [L1('flywheel') + 0.3, 2.4]];
  const TH = {}, RT = {}; { const f = integ((t) => lin(crk, t), T.hold, S0('c1') + 0.1, 0.05); for (const id of ['l1', 'l2', 'f1']) TH[id] = f; }
  for (const id of ['h1', 'h2', 'h3']) TH[id] = () => 0.05;
  TH.c1 = integ((t) => lin([[S0('c1'), 2.45], [T.rel, 2.5], [T.rel + 0.5, 2.0], [S1('c1'), 1.9]], t), S0('c1'), S1('c1') + 0.5, 0.1);
  TH.c2 = (t) => mono([[S0('c2'), 538], [T.shut2, 566], [T.mom, 584], [T.rush + 0.1, 618], [T.small, 664], [T.twenty, 684], [T.hot, 700], [T.five, 704], [T.spray, 709], [T.mist, 714], [T.burn, 721], [T.spark, 742], [S1('c2') + 0.3, 800]].map(([a, b]) => [a, b / 360]), t);
  TH.i3 = (t) => integI(t); const integI = integ((t) => lin([[S0('i3'), 3], [T.run + 0.6, 6], [S1('i3') + 0.3, 8]], t), S0('i3'), S1('i3') + 0.5, 2 - 0.13 * 3.0);
  const K1A = 0.66;
  const slowK = (t) => lin([[S0('k1'), 0.85], [T.ramp, 0.95], [S1('k1') + 0.3, 1.1]], t); TH.k1 = integ(slowK, S0('k1'), S1('k1') + 0.5, K1A);
  TH.k2 = integ(() => 6.5, S0('k2'), S1('k2') + 0.6, 0.4);
  // the large section: the bang, the strokes and the three bangs at the end fall on their words
  { const A = [[S0('cy') - 0.3, -195], [T.gas, -42], [T.burst, 3], [T.drive + 0.25, 75]], deg = (k, d) => 720 * k + d, K = [...A];
    K.push([T.suck + 0.12, deg(2, 378)], [T.comp + 0.05, deg(2, 560)], [T.fire + 0.02, deg(3, 1)], [T.exh + 0.04, deg(3, 195)], [T.only1 - 0.15, deg(3, 352)], [T.fire2 - 0.02, deg(4, 2)], [T.two + 0.06, deg(6, 0)], [T.boom, deg(7, 0)]);
    // running slowly: one bang every 0.8 s. That is 30 degrees of crank per picture, the most that does not strobe; spoken 'bạch' 1 and 3 get their bang, 'bạch' 2 comes too soon after 1
    { const t1 = T.b1 + 0.02, t3 = T.b3 - 0.02, d = Math.max(0.8, t3 - t1), n = Math.max(1, Math.floor((t1 - T.boom) / d + 0.08)); for (let i = 1; i <= n; i++) K.push([lerp(T.boom, t1, i / n), deg(7 + i, 0)]); K.push([t1 + d, deg(8 + n, 0)], [S1('cy') + 0.3, deg(8 + n, 0) + 720 / d * (S1('cy') + 0.3 - t1 - d)]); }
    const Q = K.map(([a, b]) => [a, b / 360]); TH.cy = (t) => mono(Q, t); }
  const cyEnd = TH.cy(S1('cy')), cyR = (TH.cy(S1('cy')) - TH.cy(S1('cy') - 0.02)) / 0.02;
  const rateP = (t) => lin([[S0('p1'), cyR], [T.pulley - 0.35, 5.4], [T.fly3 + 0.5, N], [T.box - 0.1, N], [T.sg - 0.15, 0.8], [T.slower - 0.15, 0.8], [T.wheel - 0.1, N]], t); TH.p1 = integ(rateP, S0('p1'), S1('p1') + 0.5, cyEnd);
  for (const id of ['g1', 'g2', 'pl', 's1', 's2', 'e1']) TH[id] = (t) => N * (t - S0(id)) + 0.2;
  const turns = (id, t) => TH[id](Math.max(t, S0(id) - 0.02)), rate = (id, t) => (turns(id, t + 1 / 60) - turns(id, t - 1 / 60 < S0(id) ? S0(id) : t - 1 / 60)) / (t - 1 / 60 < S0(id) ? t + 1 / 60 - S0(id) || 1 : 1 / 30);
  const LIT = ['c2', 'i3', 'k1', 'k2', 'cy', 'p1', 'g1', 'g2', 'pl', 's1', 's2', 'e1'];      // shots in which fuel burns
  const dec = (id, t) => (id === 'l1' ? ss(t, T.hold - 0.5, T.hold - 0.2) : id === 'l2' || id === 'f1' ? 1 : id === 'c1' ? 1 - ss(t, T.rel, T.rel + 0.16) : id === 'c2' ? 1 - ss(t, T.shut2 - 0.15, T.shut2 + 0.15) : 0);      // decompression lever held
  // every ignition: [time, shot]; a crossing of an even whole number of turns
  const FIRE = []; for (const s of SHOT) { if (!LIT.includes(s.id)) continue; let p = turns(s.id, s.t0); for (let t = s.t0; t < s.t1; t += 1 / 480) { const q = turns(s.id, t + 1 / 480); if (Math.floor(q / 2) > Math.floor(p / 2)) { const k = 2 * Math.floor(q / 2); FIRE.push([t + (k - p) / (q - p) / 480, s.id]); } p = q; } }
  // ================= starting handle: turns with the start shaft until the ramp drives it out =================
  const overT = 0.42;                                                // turns of the shaft over the handle until the pin is at the end of the ramp
  const kOver = integ((t) => 0.95 * ss(t, T.ramp + 0.1, T.ramp + 0.9) * (1 - 0) * (slowK(t) / 1.0), S0('k1'), S1('k1') + 0.5, 0);
  function handle(id, t) { const th = turns(id, t);
    if (id === 'h1') return { a: 0.05, out: 9, on: 0 };
    if (id === 'h2') { const u = ss(t, S0('h2') + 0.05, T.crankw + 0.15); return { a: 0.05, out: 0.20 * (1 - u), on: 1 }; }
    if (id === 'k1') { const o = kOver(t), e = clamp(o / overT); return { a: th - o, out: 0.032 * e, on: 1, e }; }
    if (id === 'k2') { const u = ss(t, T.pull - 0.25, T.pull + 0.75); return { a: turns('k1', S1('k1')) - kOver(S1('k1')), out: 0.032 + 0.03 * ss(t, S0('k2'), T.pull) + 0.22 * u, on: 1, u, e: 1, lift: 0.20 * ss(t, T.pull + 0.2, T.pull + 1.3) }; }
    return { a: th, out: 0, on: ['h3', 'l1', 'l2', 'f1', 'c1', 'c2', 'i3'].includes(id) ? 1 : 0, e: 0 }; }
  // ================= driving: way, heading, wheels =================
  const VN = N * M.RAT.E * TAU * M.RW;                               // ≈ 0.65 m/s
  const DRV = { g1: { v: () => 0.16, slip: 4.2, R: M.RW, x0: 0 }, g2: { v: () => 0.80, slip: 1.10, R: M.RC, x0: 0.9 }, pl: { v: (t) => lerp(0.26, 0.42, ss(t, T.turn - 0.2, T.turn + 1.0)), x0: 9 }, s1: { v: () => 0.40, x0: 0 }, s2: { v: () => 0.50, x0: 0 }, e1: { v: () => VN, x0: 10 } };
  const PATH = {}; for (const id in DRV) { const d = DRV[id], a = S0(id), b = S1(id) + 4, n = Math.ceil((b - a + 4) * SR), P = { t0: a - 4, x: [d.x0], z: [0], y: [0], l: [0], r: [0], d: [0] }, sl = d.slip || 1, R = d.R || M.RW; let x = d.x0 - 4 * d.v(a), z = 0, y = 0, l = 0, r = 0, s = 0; for (const k of ['x', 'z', 'y', 'l', 'r', 'd']) P[k] = new Float64Array(n + 1);
    for (let i = 0; i <= n; i++) { const t = P.t0 + i / SR, free = id === 's2' ? ss(t, T.off - 0.45, T.off + 0.25) : 0, vR = d.v(t), vL = lerp(vR, 0.16, free), v = (vL + vR) / 2, w = (vR - vL) / (2 * M.TRK); P.x[i] = x; P.z[i] = z; P.y[i] = y; P.l[i] = l; P.r[i] = r; P.d[i] = s; x += v * Math.cos(y) / SR; z -= v * Math.sin(y) / SR; y += w / SR; l += vL * sl / R / SR; r += vR * sl / R / SR; s += v / SR; } PATH[id] = P; }
  const at = (P, k, t) => { const u = clamp((t - P.t0) * SR, 0, P.x.length - 1.001), i = Math.floor(u); return lerp(P[k][i], P[k][i + 1], u - i); };
  const engT = (t) => ss(t, T.free + 0.05, T.free + 0.75), kap = integ((t) => rateP(t) * M.RAT.K * engT(t), S0('p1'), S1('p1') + 0.5, 0);      // turns of the clutch shaft
  const FUR = (id) => id === 'pl' || id === 'e1';                    // right wheel in the last furrow: the machine leans
  function drv(id, t) { let p = { x: 0, z: 0, yaw: 0, l: 0, r: 0, d: 0 };
    if (id === 'p1') { const a = kap(t) * M.RAT.E / M.RAT.K * TAU; p = { x: a * M.RW, z: 0, yaw: 0, l: a, r: a, d: a * M.RW }; } else if (PATH[id]) { const P = PATH[id]; p = { x: at(P, 'x', t), z: at(P, 'z', t), yaw: at(P, 'y', t), l: at(P, 'l', t), r: at(P, 'r', t), d: at(P, 'd', t) }; }
    p.roll = FUR(id) ? Math.atan2(M.D, 2 * M.TRK) : 0; p.y = FUR(id) ? -M.D / 2 : id === 'g1' ? -0.11 : id === 'g2' ? -0.13 : 0; return p; }
  // machine frame → world. Roll: right side down
  const rotM = (D, v) => { const c = Math.cos(D.roll), s = Math.sin(D.roll), y = v[1] * c - v[2] * s, z = v[1] * s + v[2] * c, a = Math.cos(D.yaw), b = Math.sin(D.yaw); return [v[0] * a + z * b, y, -v[0] * b + z * a]; };
  const m2w = (D, p) => V.add([D.x, D.y, D.z], rotM(D, p));
  // ================= cameras: [key time or fraction, position, target, field of view]; M = machine frame (heading and way, without the roll), W = world =================
  const SEC = [[-0.255, 1.626, 1.646], [0.695, 0.615, 0], 29];      // az/el views of the section are fitted so that valves, piston, rod and the whole crank stay between x 67 and 953
  const CK = {
    h1: ['W', [0, [3.30, 0.42, 0.55], [0, 1.02, 0.72], 50], [0.5, [3.40, 0.42, 1.10], [0.20, 1.06, 0.80], 52], [0.8, [3.50, 0.44, 1.48], [0.55, 1.10, 0.80], 54], [1, [3.55, 0.46, 1.75], [0.70, 1.12, 0.62], 54]],
    h2: ['W', [0, [1.80, 0.86, 0.98], [0.93, 0.68, 0.30], 38], [1, [1.66, 0.76, 0.86], [0.92, 0.67, 0.25], 34]],
    h3: ['W', [0, [2.85, 0.30, 2.20], [0.62, 0.91, 0.34], 48], [1, [3.60, 0.46, 0.75], [0.45, 0.91, 0.30], 48]],
    l1: ['W', [0, [-0.35, 1.42, 1.15], [0.48, 0.84, 0.18], 32], [1, [-0.15, 1.28, 0.85], [0.44, 0.84, 0.14], 28]],
    l2: ['W', [0, [0.22, 1.12, 1.00], [0.53, 0.60, 0], 27], [T.open, [0.24, 0.98, 0.78], [0.475, 0.615, 0], 23], [1, [0.27, 0.96, 0.76], [0.50, 0.612, 0], 24]],
    f1: ['W', [0, [2.75, 1.20, 1.75], [0.70, 0.78, 0.35], 42], [T.fast, [2.75, 1.10, 1.25], [0.75, 0.75, 0.25], 42], [T.fly, [2.50, 0.95, -0.85], [0.86, 0.66, -0.05], 36], [T.side, [1.75, 0.86, -1.45], [0.84, 0.63, -0.20], 33], [1, [0.95, 0.82, -1.62], [0.80, 0.62, -0.20], 32]],
    c1: ['W', [0, [-0.20, 1.36, 1.00], [0.44, 0.86, 0.14], 30], [T.rel + 0.4, [-0.14, 1.30, 0.92], [0.46, 0.84, 0.16], 30], [1, [-0.55, 1.45, 1.75], [0.60, 0.82, 0.25], 34]],
    c2: ['W', [0, [0.02, 1.27, 1.25], [0.60, 0.620, 0], 28], [T.mom + 0.3, [-0.066, 1.613, 1.898], [0.701, 0.615, 0], 29], [T.rush, [-0.255, 1.626, 1.646], [0.695, 0.615, 0], 29], [T.small + 0.3, [-0.10, 1.16, 0.96], [0.60, 0.612, 0], 27], [T.five, [0.10, 0.96, 0.66], [0.525, 0.612, 0], 24], [T.burn, [0.13, 0.94, 0.62], [0.525, 0.614, 0], 24], [1, [-0.02, 1.12, 0.98], [0.58, 0.62, 0], 28]],
    i3: ['W', [0, [-1.00, 0.62, -2.30], [0.42, 1.12, 0.05], 47], [1, [-1.30, 0.58, -2.75], [0.40, 1.15, 0.05], 48]],
    k1: ['W', [0, [1.78, 0.62, 0.74], [0.935, 0.625, 0.26], 38], [1, [1.72, 0.68, 0.82], [0.900, 0.650, 0.27], 40]],
    k2: ['W', [0, [2.75, 1.10, 2.25], [0.78, 1.20, 0.50], 44], [1, [2.30, 1.25, 3.20], [0.66, 1.28, 0.55], 44]],
    cy: ['W', [0, [-0.066, 1.613, 1.898], [0.701, 0.615, 0], 29], [T.burst, [-0.20, 1.625, 1.72], [0.697, 0.615, 0], 29], [T.shaft, [-0.03, 1.610, 1.87], [0.702, 0.615, 0], 29], [T.round + 0.4, [-0.066, 1.613, 1.898], [0.701, 0.615, 0], 29], [T.suck, [-0.322, 1.621, 1.504], [0.692, 0.615, 0], 29], [T.exh, [-0.370, 1.608, 1.355], [0.689, 0.615, 0], 29], [T.three, ...SEC], [1, [-0.185, 1.625, 1.740], [0.697, 0.615, 0], 29]],
    p1: ['M', [0, [-0.185, 1.625, 1.740], [0.697, 0.615, 0], 29], [T.follow + 0.2, [1.20, 1.20, 1.66], [0.86, 0.62, 0], 30], [T.pulley - 0.45, [1.98, 1.02, 0.62], [0.90, 0.62, -0.05], 33], [T.pulley + 0.15, [1.96, 0.94, -0.72], [0.88, 0.62, -0.14], 34], [T.fly3 + 0.2, [1.32, 0.88, -1.42], [0.84, 0.62, -0.20], 32], [T.belts, [0.68, 0.88, -1.55], [0.55, 0.60, -0.20], 32], [T.cl + 0.3, [0.26, 0.82, -1.20], [0.22, 0.565, -0.20], 29], [T.free + 0.5, [0.16, 0.80, -1.10], [0.18, 0.560, -0.18], 29], [T.box, [-0.06, 0.78, -1.10], [0.02, 0.500, -0.08], 29], [T.sg - 0.1, [-0.50, 0.70, -0.62], [-0.056, 0.542, -0.036], 20], [T.bg + 0.6, [-0.53, 0.66, -0.58], [-0.060, 0.538, -0.036], 18.5], [T.pairs + 1.0, [-0.17, 0.56, -0.86], [-0.050, 0.430, -0.03], 27], [T.slower + 0.1, [-0.17, 0.50, -0.95], [-0.02, 0.365, -0.06], 27], [T.strong, [-0.20, 0.52, -1.12], [-0.01, 0.355, -0.10], 28], [T.wheel, [-0.42, 0.60, -1.75], [0.0, 0.34, -0.30], 30], [T.rpm + 0.2, [-0.70, 0.62, -2.20], [-0.02, 0.36, -0.30], 30], [T.hundred, [-1.25, 0.85, -2.50], [-0.10, 0.42, -0.10], 33], [T.pl, [-2.05, 1.30, -2.05], [-0.38, 0.28, 0.05], 38], [1, [-2.30, 1.55, -1.75], [-0.52, 0.22, 0.12], 38]],
    g1: ['M', [0, [0.95, 0.52, -1.85], [0.0, 0.34, -0.35], 34], [1, [0.75, 0.50, -1.75], [-0.05, 0.32, -0.35], 34]],
    g2: ['M', [0, [1.95, 0.62, -2.25], [0.05, 0.42, -0.25], 36], [T.bars, [0.80, 0.44, -1.80], [-0.02, 0.28, -0.36], 39], [T.bite + 0.6, [0.20, 0.46, -1.95], [-0.06, 0.28, -0.33], 38], [1, [-2.05, 1.00, -2.55], [-0.10, 0.46, 0.0], 40]],
    pl: ['M', [0, [-2.7, 1.45, 2.35], [-0.80, 0.00, 0.10], 45], [T.cut, [-0.25, 0.72, 1.45], [-0.73, -0.085, 0.17], 34], [T.lift, [-0.75, 0.85, 1.55], [-0.83, -0.055, 0.20], 35], [T.turn + 0.4, [-1.50, 0.98, 1.50], [-0.96, -0.035, 0.26], 35], [T.bury, [-2.30, 1.05, 1.35], [-1.15, 0.00, 0.32], 35], [1, [-3.20, 1.40, 1.45], [-1.20, 0.08, 0.38], 37]],
    s1: ['M', [0, [1.15, 1.75, -2.70], [-1.05, 1.22, -0.05], 41], [T.grips, [-0.10, 1.38, -1.65], [-1.12, 1.00, -0.06], 36], [1, [-0.40, 1.24, -1.10], [-1.16, 0.95, -0.14], 32]],
    s2: ['W', [0,[-5.35,3.906,-2.841],[-0.655,0.311,0.093],40], [0.2,[-4.894,3.925,-2.649],[-0.052,0.308,0.101],40], [0.4,[-4.442,3.954,-2.355],[0.481,0.359,0.175],40], [0.6,[-5.372,5.175,-2.903],[1.07,0.566,0.073],40], [0.8,[-5.706,5.813,-3.146],[1.518,0.739,-0.168],40], [1,[-4.678,5.283,-2.924],[1.759,0.834,-0.581],40]],
    e1: ['W', [0, [14.2, 0.9, 1.9], [10.1, 0.80, 0.0], 42], [T.field, [14.7, 2.7, -4.6], [10.33, 0.55, 1.0], 52], [T.friend, [16.6, 1.9, -4.9], [12.55, 0.80, 0.6], 50], [T.card + 1.0, [18.6, 1.9, -5.4], [14.3, 1.20, 0.6], 51], [1, [24.0, 2.3, -6.2], [19.6, 1.26, 0.6], 51]],
  };
  // Catmull-Rom on unequal steps; ends at rest only for the long move
  function cam1(K, t, j) { const n = K.length, v = (i) => K[i][1][j], h = (i) => K[i + 1][0] - K[i][0], s = (i) => (v(i + 1) - v(i)) / h(i), tan = (i) => (n === 2 ? s(0) : i === 0 ? s(0) * 1.2 - 0.2 * s(1) : i === n - 1 ? s(n - 2) * 1.2 - 0.2 * s(n - 3) : (s(i - 1) * h(i) + s(i) * h(i - 1)) / (h(i) + h(i - 1))); let i = 0; while (i < n - 2 && t > K[i + 1][0]) i++; const H = h(i), u = (t - K[i][0]) / H, u2 = u * u, u3 = u2 * u; if (u > 1) return v(i + 1) + tan(i + 1) * (t - K[i + 1][0]); if (u < 0) return v(i) + tan(i) * (t - K[i][0]); return (2 * u3 - 3 * u2 + 1) * v(i) + (u3 - 2 * u2 + u) * H * tan(i) + (3 * u2 - 2 * u3) * v(i + 1) + (u3 - u2) * H * tan(i + 1); }
  function camOf(id, t, D) { const s = SHOT[IDX[id]], [fr, ...K0] = CK[id], K = K0.map(([u, p, q, f]) => [u <= 1 ? lerp(s.t0, s.t1, u) : u, [...p, ...q, f]]), x = Array.from({ length: 7 }, (_, j) => cam1(K, t, j)), D2 = { ...D, roll: 0, y: 0 }, MM = fr === 'M' ? (p) => m2w(D2, p) : (p) => p; return { pos: MM(x.slice(0, 3)), tgt: MM(x.slice(3, 6)), up: [0, 1, 0], fov: x[6] }; }
  // small pictures: [camera position, target, fov, box]
  const BOX = [120, 560, 300, 320], INS = { l2: [[1.75, 1.15, 1.45], [0.93, 0.76, 0.42], 36, [120, 1180, 300, 300], () => [S0('l2') + 0.5, T.light - 0.25]], f1: [null, null, 0, [588, 1190, 300, 300], () => [T.top - 0.15, S1('f1') + 9]], p1: [[-0.10, 1.42, -0.95], [-1.00, 1.08, -0.12], 30, BOX, () => [T.free - 0.35, T.into + 0.2]], s2: [[-1.58, 1.24, -0.82], [-1.15, 0.94, -0.30], 28, [120, 1190, 300, 300], () => [S0('s2') + 0.1, T.right - 0.1]] };
  function insetOf(id, t, D) { const I = INS[id]; if (!I) return null; const [a, b] = I[4](), al = ss(t, a, a + 0.3) * (1 - ss(t, b, b + 0.3)); if (al <= 0) return null; if (!I[0]) return { toy: 1, al, box: I[3] }; const D2 = { ...D, roll: 0, y: 0 }; return { al, box: I[3], cam: { pos: m2w(D2, I[0]), tgt: m2w(D2, I[1]), up: [0, 1, 0], fov: I[2] } }; }
  const YS = 130;      // the picture's centre lies this many px below the middle: the title band covers the top
  function project(c, p) { const f = V.nrm(V.sub(c.tgt, c.pos)), r = V.nrm(V.cross(f, c.up)), u = V.cross(r, f), d = V.sub(p, c.pos), z = V.dot(d, f), k = 960 / Math.tan(c.fov * DEG / 2) / Math.max(z, 1e-4); return [540 + V.dot(d, r) * k, 960 + YS - V.dot(d, u) * k, z]; }
  // ================= what is shown, lit, opened =================
  const pulse = (t, a, b, e = 0.25) => ss(t, a - 0.1, a - 0.1 + e) * (1 - ss(t, b, b + e + 0.1));
  const SET = { h1: 'edge', h2: 'edge', h3: 'edge', l1: 'edge', l2: 'edge', f1: 'edge', c1: 'edge', c2: 'edge', i3: 'edge', k1: 'edge', k2: 'edge', cy: 'dry', p1: 'dry', g1: 'mud', g2: 'mud', pl: 'plough', s1: 'flat', s2: 'flat', e1: 'plough' };
  const DAWN = { h1: 1, h2: 1, h3: 1, l1: 0.8, l2: 0.8, f1: 0.7, c1: 0.6, c2: 0.6, i3: 0.5, k1: 0.45, k2: 0.45, e1: 0.25 };
  function fx(id, t) { const g = {}, p = (a, b, e) => pulse(t, a, b, e), X = { g, set: SET[id], dawn: DAWN[id] || 0, dim: 0, cut: 0, half: 1, guard: 1, cover: 1, wl: 1, cage: 0, plough: 0, stand: 0, man: 'walk', run: LIT.includes(id) ? 1 : 0, sqL: 0, clutch: 0, gas: 0, core: 0 };
    if (SET[id] === 'edge') { X.stand = 1; X.man = 'crank'; }
    if (id === 'h1') X.man = 'come'; if (id === 'i3' || id === 'k1') X.man = 'crank';
    if (id === 'l1') { g.lever = p(T.lev, S1(id) + 1); } if (id === 'c1') g.lever = p(S0(id), T.rel + 0.3); if (id === 'h2') g.handle = p(T.crankw - 0.2, T.how) * 0.8;
    if (id === 'l2') Object.assign(X, { cut: 1, core: 1, half: 0, dim: 1, gas: 1, man: 'crank' }), g.vi = p(T.open - 0.5, T.air + 0.5);
    if (id === 'c2') { Object.assign(X, { cut: 1, core: 1, half: 0, dim: 1, gas: 1, man: '' }); g.vi = p(T.shut, T.shut2 + 0.7); g.ve = g.vi; g.fly = p(T.mom, T.rush) * 0.5; g.inj = p(T.spray - 0.3, T.burn); }
    if (id === 'f1') g.fly = p(T.fly, T.store + 0.4);
    if (id === 'k1') { g.claw = p(T.ramp, T.outw); } if (id === 'k2') { g.handle = p(T.away, S1(id) + 1); g.red = 1; }
    if (id === 'cy') { Object.assign(X, { cut: 1, core: 1, half: 0, dim: 1, gas: 1, man: '', plough: 1 }); g.piston = p(T.drive, T.rod - 0.5) + p(T.tofro - 0.3, T.tofro + 0.5); g.rod = p(T.rod, T.shaft - 0.4); g.crank = p(T.shaft, T.shaft + 0.8) + p(T.round - 0.4, T.round + 0.5); g.vi = p(T.suck, T.comp - 0.3); g.ve = p(T.exh, T.exh + 0.6); g.fly = p(T.fly2 - 0.2, T.fly2 + 0.6) ; }
    if (id === 'p1') { const back = ss(t, T.wheel - 0.2, T.wheel + 0.4); Object.assign(X, { cut: 1, plough: 1, dim: 1 - ss(t, S0(id) + 0.3, T.pulley - 0.3), core: 1 - ss(t, S0(id) + 0.4, T.pulley - 0.5), gas: 1 - ss(t, T.follow, T.follow + 0.5), half: ss(t, T.wheel, T.wheel + 0.8), guard: ss(t, T.rpm - 0.3, T.rpm + 0.5), cover: 1 - ss(t, T.into - 0.55, T.into + 0.35) + back, wl: 1 - ss(t, T.pulley + 0.25, T.fly3 + 0.55) + back, clutch: 1 - ss(t, T.free, T.free + 0.35) }); g.pulley = p(T.pulley, T.fly3 + 0.3); g.fly = p(T.fly3, T.three3); g.belt = p(T.three3, T.cl - 0.2); g.clutch = p(T.cl, T.free + 0.2); g.disc = p(T.free, T.into + 0.3); g.ga = p(T.sg, T.sg + 0.8); g.gb = p(T.bg, T.bg + 0.9); g.gc = p(T.pairs + 0.2, T.pairs + 1.0); g.gd = p(T.pairs + 0.7, T.slower); g.ge = p(T.slower, T.wheel - 0.4); g.wheel = p(T.wheel, T.rpm - 0.1) * 0.5; g.share = p(T.pl + 0.1, T.soil + 1); }
    if (id === 'g2') { X.cage = 1; g.cage = p(T.bars, T.bite + 0.6); }
    if (id === 'pl') { X.plough = 1; g.share = p(T.cut - 0.3, T.plate - 0.2); g.board = p(T.plate, T.lift + 0.6); } if (id === 'e1') X.plough = 1;
    if (id === 's1') g.sqL = g.sqR = p(T.levs - 0.5, S1(id) + 1);
    if (id === 's2') { X.sqL = ss(t, T.sq, T.sq + 0.35); g.sqL = p(T.sq, T.right); g.whR = p(T.right, S1(id) + 1) * 0.7; g.whL = p(T.off - 0.4, T.right + 0.2) * 0.7; }
    return X; }
  function state(t, id0 = null) { const s = id0 ? SHOT[IDX[id0]] : shotAt(t), id = s.id, D = drv(id, t), q = { t, id, S: s, D, X: fx(id, t), th: turns(id, t), rt: rate(id, t), dec: dec(id, t), H: handle(id, t) }; q.kap = id === 'p1' ? kap(t) : D.l / TAU / (M.RAT.E / M.RAT.K); q.kr = id === 'p1' ? rateP(t) * M.RAT.K * engT(t) : 0; q.cam = camOf(id, t, D); q.ins = insetOf(id, t, D); return q; }
  // dissolve: [shot it comes from, weight of the new one]
  const mix = (t) => { const s = shotAt(t), i = IDX[s.id]; if (!i || !s.dis || t >= s.t0 + s.dis) return null; return [SHOT[i - 1].id, sm((t - s.t0 + 1 / 30) / (s.dis + 1 / 30))]; };
  const TITLES = [
    [0, 'Máy nổ bằng cách nào?', 'Không ắc quy, không bu gi', ''], [T.only - 0.05, 'Máy nổ bằng cách nào?', 'Chỉ với một chiếc tay quay', ''],
    [S0('l1'), 'Cần giảm áp', 'Tay trái giữ suốt lúc quay', ''], [S0('l2'), 'Cần giảm áp', 'Xu páp hé mở, không khí thoát ra', 'chậm lại'], [S0('f1'), 'Quay nhanh dần', 'Nhẹ tay vì không khí thoát được', ''], [T.fly - 0.2, 'Bánh đà', 'Rất nặng, giữ được đà quay', ''],
    [S0('c1'), 'Thả cần ra', 'Và vẫn quay thật mạnh', ''], [S0('c2'), 'Ép không khí', 'Xu páp đóng kín', 'chậm lại'], [L0('ignite') - 0.1, 'Ép mạnh thì nóng lên', 'Không khí nóng rực', 'chậm lại'], [T.spray - 0.15, 'Dầu tự bốc cháy', 'Không cần tia lửa nào', 'chậm lại'], [S0('i3'), 'Máy nổ rồi!', 'Chỉ nhờ một chiếc tay quay', ''],
    [S0('k1'), 'Tay quay được đẩy ra', 'Nhờ rãnh xoắn trên trục', 'chậm lại'], [S0('k2'), 'Nắm chặt, rút về ngay', 'Tay quay văng ra rất nguy hiểm', ''],
    [S0('cy'), 'Bên trong xi lanh', 'Khí cháy đẩy pít tông', 'chậm lại'], [T.shaft - 0.3, 'Qua lại thành quay tròn', 'Nhờ thanh truyền và trục khuỷu', 'chậm lại'], [L0('four') - 0.1, 'Bốn việc lặp lại', 'Hút, nén, cháy, xả', 'chậm lại'], [T.suck - 0.12, '1. Hút', 'Hút không khí vào', 'chậm lại'], [T.comp - 0.12, '2. Nén', 'Ép không khí lại', 'chậm lại'], [T.fire - 0.12, '3. Cháy và đẩy', 'Khí cháy đẩy pít tông', 'chậm lại'], [T.exh - 0.12, '4. Xả', 'Đẩy khói ra', 'chậm lại'], [T.only1, 'Chỉ lần cháy có sức đẩy', 'Ba việc kia nhờ đà của bánh đà', 'chậm lại'], [T.two - 0.1, 'Hai vòng nổ một lần', 'Chạy chậm: bạch, bạch, bạch', 'chậm lại'],
    [S0('p1'), 'Đi theo sức mạnh', 'Từ pít tông tới bánh xe', ''], [T.three3 - 0.1, 'Ba sợi dây đai', 'Kéo bộ ly hợp quay theo', ''], [T.free - 0.1, 'Bộ ly hợp', 'Nhả cần, sức mạnh mới đi tiếp', ''], [T.box - 0.1, 'Hộp số', 'Bánh răng nhỏ kéo bánh răng lớn', ''], [T.sg - 0.4, 'Hộp số', 'Bánh răng nhỏ kéo bánh răng lớn', 'chậm lại'], [T.slower - 0.15, 'Hộp số', 'Trục quay chậm lại, nhưng khoẻ hơn', ''], [T.wheel - 0.15, 'Ra tới bánh xe', 'Chậm, nhưng đủ khoẻ để kéo cày', ''],
    [S0('g1'), 'Ruộng bùn', 'Bánh cao su dễ bị trượt', ''], [S0('g2'), 'Bánh lồng bằng sắt', 'Thanh ngang bám vào bùn', ''],
    [S0('pl'), 'Chiếc cày', 'Cắt, nâng, rồi lật nghiêng', ''], [T.weeds - 0.2, 'Chiếc cày', 'Cỏ và gốc rạ bị vùi xuống', ''],
    [S0('s1'), 'Rẽ bằng cách nào?', 'Máy không có vô lăng', ''], [S0('s2'), 'Bóp bên trái, rẽ trái', 'Bánh bên trái không được kéo nữa', ''],
    [S0('e1'), 'Cả thửa ruộng lật lên', 'Bắt đầu từ một vòng quay tay', ''], [T.that - 0.1, 'Máy cày tay', 'Người bạn của nhà nông', ''],
  ].map(([t0, ti, su, note]) => ({ t0, ti, su, note }));
  G.MC = { DEG, TAU, clamp, lerp, sm, ss, V, L0, L1, W, DUR, T, SHOT, IDX, shotAt, S0, S1, N, turns, rate, FIRE, LIT, dec, handle, drv, rotM, m2w, CK, YS, camOf, insetOf, project, mono, lin, fx, state, mix, TITLES, FUR, PATH, kap, rateP };
})(typeof window !== 'undefined' ? window : globalThis);

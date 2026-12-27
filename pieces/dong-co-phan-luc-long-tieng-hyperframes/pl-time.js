// Shared clock for "Động cơ phản lực máy bay" (picture + overlay + sound + simcheck). Pure functions of t (s), no randomness.
// World (metres): y up; the aircraft flies toward −x (screen left when seen from its left side, +z). Aircraft frame: x rearward from the nose,
// y up from the ground, z to the left wing. Engine frame = aircraft frame shifted to the left engine's fan (pl-geo.js).
// Story: 1 take-off · 2 balloon · 3 suck · 4 squeeze · 5 burn · 6 blow · 7 hot gas turns the HP turbine → compressor · 8 LP turbine → fan ·
//        9 most air goes round the core · 10 one continuous flight through the engine (→ 11 outside, 12 end card, same move, no cut).
(function (G) {
  const GEO = G.GEO;
  const S = [0, 9, 16, 22.5, 29.5, 36, 42, 48.5, 55, 61.5, 80, 85, 90.5];
  const NS = 12, DUR = S[NS];
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x), lerp = (a, b, u) => a + (b - a) * u, seg = (t, a, b) => clamp((t - a) / (b - a)), sm = (u) => u * u * (3 - 2 * u), D2R = Math.PI / 180;
  const smoother = (u) => u * u * u * (u * (u * 6 - 15) + 10);
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };
  const STUDIO = (sc) => sc >= 3 && sc <= 9;
  const TAKE = [S[9], DUR];
  const inTake = (t) => t >= TAKE[0];
  // ---------------- events
  const T = {
    title1: 0.25, hero1: 1.4, rot: [3.4, 9.4], lift: 6.0,
    release: 11.2, arrow2: 12.2, lab2: 11.9,
    open3: [16.5, 18.0], flow3: 17.4, hero3: 18.6, lab3: 19.4,
    in4: [22.8, 24.4], flow4: 24.0, hero4: 25.6, lab4: 25.0,
    in5: [29.8, 31.2], ign5: 31.8, hero5: 33.0, lab5: 31.2,
    in6: [36.3, 37.6], flow6: 37.6, lab6: 38.6,
    in7: [42.4, 43.6], glow7: 44.4, lab7: 43.8,
    in8: [48.9, 50.1], glow8: 50.8, lab8: 50.3,
    close9: [55.2, 56.4], hero9: 57.4,
    card12: S[11],
  };
  // ---------------- fan speed shown (rev/s). Real 100 % N1 = 86,25 rev/s. HP spool = LP × 2,794 always.
  const NREAL = GEO.N1 / 60, SLOW = 0.043, TAKE0 = 0.045, RAMP = [75.7, 79.0];
  function rps(t) {
    const s = scene(t);
    if (s === 1) return 0.97 * NREAL;
    if (s === 2) return 0;
    if (s === 3) return 0.22;
    if (s <= 7) return SLOW;
    if (s === 8) return lerp(SLOW, 0.05, sm(seg(t, T.glow8, T.glow8 + 1.5)));
    if (s === 9) return 0.16;
    return TAKE0 * Math.pow(0.94 * NREAL / TAKE0, sm(seg(t, RAMP[0], RAMP[1])));
  }
  const rho = (t) => (inTake(t) ? rps(t) / (0.94 * NREAL) : 1);         // world clock rate in the take (1 = real time)
  const FIN = [[61.5, 3.9], [63.0, 3.9], [63.3, 3.5], [63.6, 3.0], [64.2, 2.35], [64.8, 1.6], [65.1, 1.2], [65.7, 0.72], [66.3, 0.36], [67.0, 0.2], [67.4, 0.16]];
  // air particle rate (display units: ≈ m/s at the fan)
  function flow(t) {
    const s = scene(t);
    if (s === 1 || s === 2) return 0;
    const v = [0, 0, 0, 0.55, 0.34, 0.36, 0.75, 0.5, 0.65, 0.85][s];
    if (s <= 9) return v;
    // up to the fan and out of the nozzle the air is always a little faster than the camera, so it is seen going in, not coming at the lens
    if (t < 67.4) { let i = 0; while (i < FIN.length - 2 && t > FIN[i + 1][0]) i++; const p = FIN[i], q = FIN[i + 1]; return p[1] * Math.pow(q[1] / p[1], seg(t, p[0], q[0])); }
    return lerp(0.16, 0.42, sm(seg(t, 67.4, 68.8))) * Math.pow(7 / 0.42, sm(seg(t, 75.4, 78.3)));
  }
  // ---------------- ground roll, rotation, lift-off (scene 1): real speeds; 737-800 class numbers (≈)
  const GEAR = { xm: 19.4, Rm: 0.565, xn: 4.1, Rn: 0.343 };
  const V0 = 62, ACC = 2.2, VFLY = 128;
  const speed = (t) => (scene(t) === 1 ? V0 + ACC * t : inTake(t) ? VFLY * rho(t) : 0);
  const pitchG = (t) => 13 * smoother(seg(t, T.rot[0], T.rot[1])) * D2R;
  const vz = (t) => { const u = t - T.lift; if (u <= 0) return 0; return u < 1.2 ? 3.4 * u * u / 2.4 : 3.4 * (u - 0.6); };
  const HZ = 500, NT = Math.ceil(DUR * HZ) + 2, A = { dist: 0, th: 0, tau: 0, alt: 0, wh: 0, strk: 0, wn: 0 }, TB = {}; for (const k in A) TB[k] = new Float64Array(NT);
  const wheelW = (t, lift, R) => (t < lift ? speed(t) / R : speed(lift) / R * Math.exp(-(t - lift) / 7));
  for (let i = 1; i < NT; i++) { const t = (i - 0.5) / HZ, h = 1 / HZ, s1 = scene(t) === 1;
    A.dist += speed(t) * h; A.th += 2 * Math.PI * rps(t) * h; A.tau += flow(t) * h; if (s1) A.alt += vz(t) * h; if (s1) { A.wh += wheelW(t, T.lift, GEAR.Rm) * h; A.wn += wheelW(t, T.rot[0] + 0.5, GEAR.Rn) * h; }
    A.strk += 2 * Math.PI * Math.min(rps(t), 0.45) * h; for (const k in A) TB[k][i] = A[k]; }
  const look = (k, t) => { const f = clamp(t, 0, DUR) * HZ, i = Math.min(NT - 2, Math.floor(f)), w = f - i; return TB[k][i] * (1 - w) + TB[k][i + 1] * w; };
  const FANPH = 0.1963;                                                 // blade phase: the camera passes midway between two fan blades (tools/simcheck.mjs)
  const dist = (t) => look('dist', t), th1 = (t) => look('th', t) + FANPH, th2 = (t) => look('th', t) * GEO.RATIO, tau = (t) => look('tau', t), alt = (t) => look('alt', t), wheelAng = (t) => look('wh', t), noseAng = (t) => look('wn', t), streak = (t) => look('strk', t);
  // ---------------- aircraft pose: pivot (main axle) in the world + pitch
  const HI = 1500;
  function plane(t) {
    const s = scene(t);
    if (s === 1) return { piv: [-dist(t) + GEAR.xm, GEAR.Rm + alt(t), 0], pitch: pitchG(t), up: false };
    if (inTake(t)) { const k = sm(seg(t, 78, 88)); return { piv: [-dist(t) + GEAR.xm, HI + 26 * k * seg(t, 78, 88), 0], pitch: (2.5 + 2.5 * k) * D2R, up: true }; }
    return { piv: [GEAR.xm, HI, 0], pitch: 0, up: true };
  }
  const EO = [13.85, 1.62, 5.3];
  // aircraft frame → world: nose up = rotation about z by −pitch
  function a2w(P, p) { const x = p[0] - GEAR.xm, y = p[1] - GEAR.Rm, c = Math.cos(P.pitch), s = Math.sin(P.pitch); return [P.piv[0] + x * c + y * s, P.piv[1] - x * s + y * c, P.piv[2] + p[2]]; }
  const e2w = (P, p) => a2w(P, [p[0] + EO[0], p[1] + EO[1], p[2] + EO[2]]);

  // ---------------- cameras
  const FULL = [0, 0, 1080, 1920];
  const V3 = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));
  // Catmull–Rom / Hermite through keyframes [t, …values] (non-uniform, C1); flat at both ends
  function spline(K, t) {
    const n = K.length, m = K[0].length - 1; if (t <= K[0][0]) return K[0].slice(1); if (t >= K[n - 1][0]) return K[n - 1].slice(1);
    let i = 0; while (t > K[i + 1][0]) i++;
    const a = K[i], b = K[i + 1], h = b[0] - a[0], u = (t - a[0]) / h, h00 = 2 * u ** 3 - 3 * u * u + 1, h10 = u ** 3 - 2 * u * u + u, h01 = 1 - h00, h11 = u ** 3 - u * u, o = [];
    const tan = (j, c) => { if (j <= 0 || j >= n - 1) return 0; const p = K[j - 1], k = K[j], q = K[j + 1], d0 = (k[c] - p[c]) / (k[0] - p[0]), d1 = (q[c] - k[c]) / (q[0] - k[0]); if (d0 * d1 <= 0) return 0; const w0 = k[0] - p[0], w1 = q[0] - k[0]; return 3 * (w0 + w1) / ((2 * w1 + w0) / d0 + (w1 + 2 * w0) / d1); };   // monotone (no overshoot)
    for (let c = 1; c <= m; c++) o.push(h00 * a[c] + h10 * h * tan(i, c) + h01 * b[c] + h11 * h * tan(i + 1, c));
    return o;
  }
  // THE TAKE, engine frame: [t, x, y, z, yaw°, pitch°, fov, near]; yaw 0 looks rearward (+x), + turns toward the viewer's side (+z); pitch + up
  const TK = [
    [61.5, -5.6, 1.25, 2.6, -24.0, -10.0, 40, 0.1],
    [63.5, -2.7, 0.62, 0.62, -12.0, -8.0, 44, 0.05],
    [65.3, -0.62, 0.43, 0.0, 6.0, -2.0, 60, 0.012],
    [66.2, -0.16, 0.43, 0.0, 40.0, 0.0, 66, 0.012],
    [67.9, 0.176, 0.432, 0.0, 16.0, 5.0, 68, 0.012],
    [68.6, 0.36, 0.528, 0.0, 0.0, -10.0, 68, 0.012],
    [69.2, 0.56, 0.494, 0.0, 0.0, -18.0, 68, 0.012],
    [69.9, 0.78, 0.462, 0.0, 0.0, -25.0, 68, 0.012],
    [70.9, 1.05, 0.400, 0.0, 0.0, -29.0, 68, 0.010],
    [72.0, 1.40, 0.345, 0.0, 0.0, -15.0, 68, 0.010],
    [72.9, 1.55, 0.336, 0.0, 0.0, -6.0, 70, 0.010],
    [73.8, 1.655, 0.350, 0.0, 0.0, -9.0, 70, 0.010],
    [74.5, 1.80, 0.426, 0.0, 0.0, -14.0, 68, 0.010],
    [75.4, 2.08, 0.525, 0.0, 0.0, -20.0, 66, 0.010],
    [75.95, 2.275, 0.549, 0.0, 0.0, -21.0, 65, 0.010],
    [76.3, 2.44, 0.490, 0.0, 0.0, -14.0, 64, 0.012],
    [76.95, 3.05, 0.295, 0.02, -3.0, -3.0, 62, 0.02],
    [77.45, 5.0, -0.55, 1.1, -42.0, 2.0, 60, 0.05],
    [77.9, 7.4, -1.45, 3.2, -122.0, 6.0, 56, 0.1],
    [78.4, 9.4, -1.7, 5.4, -141.0, 8.0, 52, 0.1],
    [79.4, 13.0, -1.4, 9.0, -141.0, 6.0, 48, 0.1],
    [80.9, 22.0, -0.6, 14.0, -139.0, 5.0, 46, 0.1],
    [83.4, 58.0, 5.5, 27.0, -148.6, -1.0, 45, 0.3],
    [85.6, 62.0, 7.5, 30.0, -148.4, 4.6, 45, 0.3],
    [90.5, 72.0, 13.5, 40.0, -145.6, 2.0, 45, 0.3],
  ];
  function takeCam(t) {
    const [x, y, z, yaw, pit, fov, near] = spline(TK, t), P = plane(t), a = yaw * D2R, b = pit * D2R;
    const d = [Math.cos(a) * Math.cos(b), Math.sin(b), Math.sin(a) * Math.cos(b)];
    return { pos: e2w(P, [x, y, z]), tgt: e2w(P, [x + d[0], y + d[1], z + d[2]]), up: [0, 1, 0], fov, near, vp: FULL, loc: [x, y, z] };
  }
  const studio = (p, q, fov, near = 0.05) => { const P = plane(20); return { pos: e2w(P, p), tgt: e2w(P, q), up: [0, 1, 0], fov, near, vp: FULL, loc: p }; };
  // studio shots: [pos0, pos1, tgt0, tgt1, fov]
  const SHOT = {   // framed so that the focus stays in x 70–945, y 650–1470 (whole engine: 8 and 9)
    3: [[-4, 1.2, 3.6], [-3.5, 1, 3.3], [0.116, 0.215, 0.06], [0.111, 0.193, 0.062], 40.4],
    4: [[-0.55, 1.05, 2.6], [-0.1, 0.85, 2.3], [1.229, 0.052, -0.001], [1.229, 0.044, 0.001], 32.1],
    5: [[1.05, 0.95, 2], [1.3, 0.78, 1.7], [1.653, 0.351, 0.05], [1.653, 0.342, 0.049], 26.0],
    6: [[5.6, 1.25, 3.6], [6, 1.1, 3.4], [2.871, 0.229, -0.036], [2.874, 0.231, -0.026], 35.7],
    7: [[-0.2, 1, 2.9], [0, 0.88, 2.7], [1.51, 0.141, 0.001], [1.507, 0.129, 0.003], 41.2],
    8: [[-0.6, 1.7, 4.6], [-1, 1.5, 4.3], [1.261, 0.18, -0.005], [1.219, 0.152, 0.006], 58.6],      // whole fan, shaft and rear turbine all through the scene
    9: [[-3.9, 1.7, 3.9], [-3.6, 1.55, 3.7], [1.131, 0.151, -0.025], [1.119, 0.126, -0.028], 51.2],
  };
  // scene 1: chase the engine low beside the runway, then fall back ahead of the nose while the aircraft rotates and lifts off
  const C1 = [
    [0, 9.6, 1.15, 9.6, 12.9, 1.75, 5.2, 34],
    [2.6, 7.0, 1.10, 10.6, 13.2, 1.9, 4.6, 36],
    [5.2, -9.0, 1.5, 15.0, 13.0, 3.0, 1.0, 40],
    [7.2, -21.0, 1.9, 17.0, 11.0, 4.6, 0.0, 40],
    [9.0, -27.0, 2.2, 18.0, 10.0, 6.6, 0.0, 40],
  ];
  function cams(t) {
    const s = scene(t), u = seg(t, S[s - 1], S[s]);
    if (inTake(t)) return { main: takeCam(t) };
    if (s === 1) { const c = spline(C1, t), X = -dist(t), h = alt(t) * 0.86; return { main: { pos: [X + c[0], c[1], c[2]], tgt: [X + c[3], c[4] + h, c[5]], up: [0, 1, 0], fov: c[6], near: 0.2, vp: FULL } }; }
    if (s === 2) { const b = balloon(t); return { main: { pos: [(b.x - 0.12) * 0.3 + 0.05, 0.30, lerp(4.05, 3.45, seg(t, S[1], S[2]))], tgt: [(b.x - 0.12) * 0.3 + 0.05, 0.05, 0], up: [0, 1, 0], fov: 38, near: 0.05, vp: FULL } }; }
    const q = SHOT[s]; return { main: studio(V3(q[0], q[1], u), V3(q[2], q[3], u), q[4]) };
  }
  // ---------------- balloon: volume falls after the release; it is pushed left while the air leaves to the right
  function balloon(t) {
    const u = Math.max(0, t - T.release), k = clamp(u / 4.6), R = Math.cbrt(lerp(0.27 ** 3, 0.085 ** 3, k ** 0.9)), v = u > 0 ? 1 : 0;
    const x = 0.12 - (0.10 * u * u / (1 + 0.35 * u)) * 0.95, y = 0.012 * Math.sin(u * 4.2) * Math.min(1, u) - 0.02, rot = 0.05 * Math.sin(u * 4.2 + 1.2) * Math.min(1, u);
    return { R, x, y, rot, on: v * (1 - 0.35 * k) * (u < 4.6 ? 1 : 0), u };
  }
  // ---------------- which parts are shown in each scene; off = axial slide-in (m)
  function looks(t) {
    const s = scene(t), L = {}, H = { vis: false }, ids = ['nac', 'lid', 'fan', 'cowl', 'ogv', 'boost', 'boostR', 'frame', 'hpc', 'hpcR', 'discs', 'shaftL', 'shaftH', 'ccase', 'comb', 'fuel', 'hpt', 'hptR', 'lpt', 'lptR', 'tcase', 'trf', 'noz'];
    for (const k of ids) L[k] = H; const off = {}, tag = {};
    const show = (o) => { for (const k in o) L[k] = typeof o[k] === 'number' ? { a: o[k] } : o[k]; };
    if (!STUDIO(s)) {
      if (s === 2) return { L, off, tag, def: '.full' };
      show({ nac: 1, fan: 1, cowl: 1, ogv: 1, noz: 1 });
      if (inTake(t)) {
        const ins = t > 64.2; const all = { nac: 1, fan: 1, cowl: 1, ogv: 1, noz: 1 };
        if (ins) { for (const k of ids) if (!['lid', 'nac', 'discs'].includes(k)) all[k] = 1; const h = sm(seg(t, 68, 72)); const hot = (k, g) => ({ a: 1, tint: '#7a3d14', k: k * h, glow: g * h, col: '#ff6a08' }); all.hptR = hot(0.9, 0.26); all.hpt = hot(0.9, 0.2); all.lptR = hot(0.9, 0.08); all.trf = hot(0.4, 0.001); all.comb = { a: 1, tint: '#4a2a18', k: 0.85 * sm(seg(t, 70, 71.6)) }; { const d = 1 - 0.55 * sm(seg(t, 70.5, 71.8)) * (1 - sm(seg(t, 73.4, 74.2))); all.hpt.glow *= d; all.hptR.glow *= d; } show(all); }
        return { L, off, tag: {}, def: t > 64.2 && t < 77.6 ? '.B' : '.full' };
      }
      return { L, off, tag, def: '.full' };
    }
    const D = { a: 1, dim: 0.42 };                                      // already known parts, darkened
    if (s === 3) { const k = sm(seg(t, ...T.open3)); show({ nac: 1, fan: 1, ogv: 1, lid: k < 0.995 ? { a: 1 - k } : H }); off.lidR = 0.9 * k; }
    if (s === 4) { const k = 1 - sm(seg(t, ...T.in4)); show({ nac: D, fan: D, ogv: D, boost: 1, boostR: 1, frame: 1, hpc: 1, hpcR: 1 }); for (const q of ['boost', 'boostR', 'frame', 'hpc', 'hpcR']) { off[q] = 1.5 * k; L[q] = { a: 1 - 0.0 * k }; } }
    if (s === 5) { const k = 1 - sm(seg(t, ...T.in5)); show({ nac: D, fan: D, ogv: D, boost: D, boostR: D, frame: D, hpc: { a: 1, dim: 0.6 }, hpcR: { a: 1, dim: 0.6 }, ccase: 1, comb: 1, fuel: 1 }); for (const q of ['ccase', 'comb', 'fuel']) off[q] = 0.55 * k; }
    if (s === 6) { const k = 1 - sm(seg(t, ...T.in6)); show({ nac: D, fan: D, ogv: D, boost: D, boostR: D, frame: D, hpc: D, hpcR: D, ccase: D, comb: { a: 1, dim: 0.7 }, fuel: D, tcase: 1, trf: 1, noz: 1 }); for (const q of ['tcase', 'trf', 'noz']) off[q] = 1.4 * k; }
    if (s === 7) { const a = sm(seg(t, ...T.in7)), g = 0.4 * sm(seg(t, T.glow7, T.glow7 + 0.8)); show({ nac: D, fan: D, ogv: D, boost: D, boostR: D, frame: D, hpc: D, hpcR: { a: 1, dim: 0.9, glow: 0.35 * g, col: '#ff9a3c' }, ccase: D, comb: { a: 1, dim: 0.7 }, fuel: D, tcase: D, trf: D, noz: D, hpt: { a, dw: true, dim: 0.8 }, hptR: { a, dw: true, glow: 0.25 * g + 0.25 * a * (1 - g), col: '#ff9a3c' }, shaftH: { a, dw: true, glow: g, col: '#ff9a3c' } }); }
    if (s === 8) { const a = sm(seg(t, ...T.in8)), g = 0.5 * sm(seg(t, T.glow8, T.glow8 + 0.8)); gh = { a: 1 - 0.90 * sm(seg(t, T.glow8 - 0.3, T.glow8 + 0.7)), dim: 0.5 }; show({ nac: D, ogv: D, fan: { a: 1, glow: 0.12 * g, col: '#4aa8ff' }, boost: D, boostR: { a: 1, glow: 0.2 * g, col: '#4aa8ff' }, frame: gh, hpc: gh, hpcR: gh, ccase: gh, comb: gh, fuel: gh, hpt: gh, hptR: gh, shaftH: gh, tcase: D, trf: D, noz: D, lpt: { a, dw: true, dim: 0.8 }, lptR: { a, dw: true, glow: 0.45 * g, col: '#4aa8ff' }, shaftL: { a, dw: true, glow: 1.5 * g, col: '#4aa8ff' } }); }
    if (s === 9) { const k = sm(seg(t, ...T.close9)); show({ nac: 1, fan: 1, ogv: 1, noz: { a: 1, dim: 0.9 }, cowl: { a: 1, door: 2.0 * (1 - k) } }); /* the near half of the core cowl swings shut on its top hinge */ show({ boost: D, boostR: D, frame: D, hpc: D, hpcR: D, ccase: D, comb: D, fuel: D, hpt: D, hptR: D, tcase: D, trf: D, lpt: D, lptR: D }); tag.cowl = '.D'; tag.noz = '.full'; }
    return { L, off, tag, def: '.A' };
  }
  // air shown in each scene: core / bypass strength and how far it has got (x)
  function air(t) {
    const s = scene(t);
    if (s === 3) { const r = lerp(-1.4, 1.9, sm(seg(t, T.flow3, T.flow3 + 3.4))); return { core: 1, by: 1, rc: Math.min(r, 0.6), rb: Math.min(r, 2.25), f: 0 }; }
    if (s === 4) return { core: 1, by: 0.12, rc: lerp(0.2, 1.47, sm(seg(t, T.flow4, T.flow4 + 2.0))), rb: 2.25, f: 0 };
    if (s === 5) return { core: 1, by: 0.06, rc: lerp(1.47, 1.77, sm(seg(t, T.ign5, T.ign5 + 0.8))), rb: 2.25, f: sm(seg(t, T.ign5, T.ign5 + 0.7)) };
    if (s === 6) return { core: 1, by: 0.05, rc: lerp(1.77, 6.5, seg(t, T.flow6 - 0.7, T.flow6 + 1.2)), rb: 2.25, f: 1 };
    if (s === 7) return { core: 1, by: 0.04, rc: 7, rb: 2.25, f: 1 };
    if (s === 8) return { core: 1 - 0.7 * sm(seg(t, T.glow8 - 0.3, T.glow8 + 0.7)), by: 0.06, rc: 7, rb: 7, f: 1 - 0.75 * sm(seg(t, T.glow8 - 0.3, T.glow8 + 0.7)) };
    if (s === 9) return { core: 1, by: sm(seg(t, 55.4, 57)), rc: 7, rb: 7, f: 1 };
    if (inTake(t)) return { core: 1, by: lerp(0.8, 0.5, sm(seg(t, 77, 78))), rc: 8, rb: 8, f: 1 };
    return { core: 0, by: 0, rc: 0, rb: 0, f: 0 };
  }
  // stretch of the engine that the shown particles run through (only density of the picture; motion is the same)
  const dom = (t) => { const s = scene(t); return s === 4 ? [-0.6, 1.9] : s === 5 ? [0.6, 2.2] : s === 6 ? [0.8, 7.5] : s === 7 ? [0.4, 4.0] : inTake(t) ? (t < 78.6 ? [-3.2, 5.5] : [-1.6, 8.9]) : [-2.6, 8.9]; };
  // world → screen through a camera; returns [x, y, depth]
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function norm(a) { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); }
  function project(c, p) { const f = norm(sub(c.tgt, c.pos)), r = norm(cross(f, c.up)), u = cross(r, f), d = sub(p, c.pos), xc = dot(d, r), yc = dot(d, u), zc = dot(d, f), k = (c.vp[3] / 2) / Math.tan(c.fov * Math.PI / 360); return [c.vp[0] + c.vp[2] / 2 + xc / zc * k, c.vp[1] + c.vp[3] / 2 - yc / zc * k, zc]; }

  G.PL = { S, NS, DUR, T, TAKE, RAMP, NREAL, clamp, lerp, seg, sm, scene, STUDIO, inTake, rps, rho, flow, speed, vz, pitchG, dist, th1, th2, tau, alt, wheelAng, noseAng, streak, plane, a2w, e2w, EO, GEAR, VFLY, cams, takeCam, TK, spline, balloon, looks, air, dom, project };
})(typeof window !== 'undefined' ? window : globalThis);

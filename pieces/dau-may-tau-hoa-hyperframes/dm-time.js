// Shared clock for "Đầu máy diesel–điện" (picture + overlay + sound). Pure functions of t (s), no randomness.
// World (Three.js, metres): Y up, single metre-gauge track along +X, rail top at RY. The locomotive's local frame (models.js):
//   front coupler z = 0, body to +z, x = right side; it is rotated so local +z → world −X (the train runs toward +X).
//   local [x, y, z]  →  world [front − z, RY + y, x].
// Story (HYPERFRAMES.md §1b, outside → most important part → how it works → other parts one by one → outside):
//   1 outside, real speed · 2 inside: the diesel · 3 pistons turn the crankshaft (slowed) · 4 the crankshaft turns the alternator ·
//   5 current to the 6 traction motors · 6 pinion → bull gear → wheel · 7 why no gearbox (torque from 0 rpm) · 8 cooling ·
//   9 fuel tank · 10 sand · 11 outside, real speed · 12 end card.
(function (G) {
  const S = [0, 8, 15.5, 23.5, 31, 38.5, 46, 54, 60.5, 67, 73, 80.5, 86];
  const NS = 12, DUR = S[NS];
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const lerp = (a, b, u) => a + (b - a) * u;
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };
  const RY = 0.19, R = 0.5, GEAR = 64 / 16;
  const INSIDE = (sc) => sc >= 2 && sc <= 10 && sc !== 7;

  // ---------------- events
  const T = {
    title1: 0.3, hero1: 2.2, horn1: [1.2, 3.0],
    ghost2: [8.4, 10.6], hero2: 11.0, lab2: 10.4,
    hero3: 17.0, slow3: 16.0,
    alt4: [24.0, 25.2], glow4: 25.6, lab4: 25.0,
    flow5: [32.4, 36.6], hero5: 34.0, lab5: 33.0,
    hero6: 40.5, lab6: 39.4,
    go7: 47.2, chart7: 46.6, hero7: 49.5,
    fan8: [54.6, 56.0], heat8: 55.8, lab8: 55.2,
    fuel9: 61.6, hero9: 62.4, lab9: 61.2,
    sand10: [68.0, 72.6], hero10: 69.2, lab10: 68.4,
    horn11: [74.2, 76.0], hero11: 75.6,
    card12: 80.5,
  };

  // ---------------- locomotive speed v(t) (m/s) and its integral dist(t), tabulated at 1 kHz (monotone)
  const VREAL = 60 / 3.6, VSLOW = 1.1;               // scene 1: 60 km/h (minh hoạ); inside scenes: slowed picture
  // ONE continuous take, scenes 3–6 (S[2] → S[6]): cylinders in slow motion, then the clock ramps to real time while the camera
  // follows the power path crank → alternator → rectifier → cables → traction motor → pinion/bull gear → wheel on the rail.
  // Real speeds in the take (minh hoạ): diesel ≈ 650 vòng/phút, train rolling at ≈ 12 km/h.
  const TAKE = [S[2], S[6]], RAMP = [20.5, 23.5], SLOWMO = 1 / 40, VTAKE = 12 / 3.6, NTAKE = 650 / 60;
  const inTake = (t) => t >= TAKE[0] && t < TAKE[1];
  function rho(t) {                                    // playback rate of the world clock inside the take (1 = real time)
    if (!inTake(t)) return 1;
    return SLOWMO * Math.pow(1 / SLOWMO, sm(seg(t, RAMP[0], RAMP[1])));
  }
  function vel(t) {
    const sc = scene(t);
    if (inTake(t)) return VTAKE * rho(t);
    if (sc === 1) return VREAL;
    if (sc === 7) { const u = t - T.go7; return u <= 0 ? 0 : Math.min(0.45 * u, 0.45 * 6.8) * sm(clamp(u / 0.8)); }   // starting from standstill, ≈ 0,45 m/s² minh hoạ
    if (sc === 11) return 12 + 1.0 * (t - S[10]);
    if (sc === 12) return 19.5 + 0.6 * (t - S[11]);
    return VSLOW;
  }
  const HZ = 1000, NT = Math.ceil(DUR * HZ) + 2, DIST = new Float64Array(NT), THETA = new Float64Array(NT), TAUA = new Float64Array(NT);
  // engine crankshaft speed (rev/s shown): real 30 rev/s (1.800 vòng/phút) only off-screen; inside scenes slowed
  function revs(t) {
    const sc = scene(t);
    if (inTake(t)) return NTAKE * rho(t);
    if (INSIDE(sc)) return 0.9;
    return 30;
  }
  for (let i = 1; i < NT; i++) { const t = (i - 0.5) / HZ; DIST[i] = DIST[i - 1] + vel(t) / HZ; THETA[i] = THETA[i - 1] + 2 * Math.PI * revs(t) / HZ; TAUA[i] = TAUA[i - 1] + rho(t) / HZ; }
  const look = (A, t) => { const f = clamp(t, 0, DUR) * HZ, i = Math.floor(f), w = f - i; return A[Math.min(i, NT - 1)] * (1 - w) + A[Math.min(i + 1, NT - 1)] * w; };
  const dist = (t) => look(DIST, t), theta = (t) => look(THETA, t), tau = (t) => look(TAUA, t);
  const X0 = 40;                                      // world X of the loco front at t = 0
  const front = (t) => X0 + dist(t);
  const lw = (fx, p) => [fx - p[2], RY + p[1], p[0]];
  // wheel angle (rotation.x of the wheelsets) and pinion angle (opposite, × gear ratio)
  const wheelAng = (t) => -dist(t) / R, pinAng = (t) => dist(t) / R * GEAR;

  // ---------------- cameras (world). Most are defined in the loco's local frame and follow it.
  const FULL = [0, 0, 1080, 1920];
  const V3 = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
  const local = (t, pos, tgt, fov) => { const fx = front(t); return { pos: lw(fx, pos), tgt: lw(fx, tgt), up: [0, 1, 0], fov, vp: FULL }; };
  // the take's camera: keyframes [time, pos, look-target, fov] in the loco frame, joined by a cubic Hermite spline in time
  // (Catmull-Rom tangents for uneven spacing: velocity is continuous, zero at both ends) — no cuts from S[2] to S[6].
  const TK = [
    [15.5, [3.6, 4.7, 12.6], [-0.05, 2.3, 6.3], 42],      // A: behind/above the V12, cylinders in slow motion
    [19.5, [2.85, 3.7, 10.5], [0, 2.15, 6.2], 42],
    [22.5, [2.4, 3.0, 8.6], [0, 2.1, 5.6], 44],           //    clock ramps to real time; the dolly drops low along the engine
    [25.0, [3.1, 3.1, 8.0], [0, 2.15, 4.4], 42],          // B: past the cylinder heads toward the flywheel and alternator
    [27.5, [4.6, 3.3, 5.2], [0, 2.15, 3.95], 40],         //    alternator side-on, rotor turning in the cut-open frame
    [30.0, [6.2, 4.6, 0.8], [0, 2.3, 3.6], 42],           //    swing forward: alternator + rectifier cabinet
    [32.0, [7.5, 7.6, -3.8], [-0.3, 1.9, 4.6], 44],       // C: crane up and back with the cables …
    [34.5, [5.73, 7.64, -8.35], [-0.85, 1.32, 7.96], 50], //    … current runs down to all 6 motors (reveal)
    [36.8, [4.9, 6.6, -6.8], [-0.6, 1.2, 7.0], 48],
    [39.5, [6.0, 1.9, 1.2], [0.25, 0.62, 2.8], 38],       // D: swoop down to the leading motor, pinion and bull gear
    [42.0, [5.2, 1.45, 1.9], [0.2, 0.62, 2.8], 36],
    [44.3, [4.2, 0.75, 0.2], [0.4, 0.5, 2.55], 38],       //    lower and forward: the wheel rolling on the rail
    [46.0, [3.7, 0.4, -0.9], [0.45, 0.48, 2.5], 40],
  ];
  function hermite(i, t, k) {
    const P = (j) => TK[Math.max(0, Math.min(TK.length - 1, j))], a = P(i), b = P(i + 1), h = b[0] - a[0], u = (t - a[0]) / h;
    const tan = (j) => (j <= 0 || j >= TK.length - 1 ? null : P(j));
    const m = (j) => { if (j <= 0 || j >= TK.length - 1) return k === 3 ? 0 : [0, 0, 0]; const p = P(j - 1), q = P(j + 1), dt = q[0] - p[0]; return k === 3 ? (q[3] - p[3]) / dt : q[k].map((v, c) => (v - p[k][c]) / dt); };
    const h00 = 2 * u ** 3 - 3 * u * u + 1, h10 = u ** 3 - 2 * u * u + u, h01 = -2 * u ** 3 + 3 * u * u, h11 = u ** 3 - u * u, ma = m(i), mb = m(i + 1);
    if (k === 3) return h00 * a[3] + h10 * h * ma + h01 * b[3] + h11 * h * mb;
    return a[k].map((v, c) => h00 * v + h10 * h * ma[c] + h01 * b[k][c] + h11 * h * mb[c]);
  }
  // subject of each stage (loco frame box) — kept inside the Reels-safe area by a soft framing correction (pan/tilt, dolly back)
  const FOCUS = {
    A: [-0.4, 0.4, 1.75, 2.75, 5.3, 7.1],              // crankshaft + pistons
    B: [-0.62, 0.62, 1.43, 2.67, 3.3, 4.6],            // alternator
    C: [-1.1, 1.1, 0.3, 3.1, 2.45, 13.8],              // rectifier → cables → 6 motors
    D: [0.3, 0.45, 0.06, 1.0, 2.05, 3.45],             // bull gear + pinion
  };
  // C grows with the current: first the rectifier and the cable drop, then the whole run to the 6th motor
  const focusBox = (k, t) => (k === 'C' ? [-1.1, 1.1, 0.3, 3.1, 2.45, lerp(4.6, 13.8, sm(seg(t, 32.6, 34.6)) - sm(seg(t, 36.4, 38.0)))] : FOCUS[k]);
  const stageW = (t) => { const w = { A: 1, B: 0, C: 0, D: 0 }; for (const [, a, b, p, q] of TB) { const k = sm(seg(t, a, b)); if (k > 0) { w[q] += w[p] * k; w[p] *= 1 - k; } } return w; };
  // every stage whose weight is non-zero keeps its subject safe (weight → strength, so the correction is continuous in time)
  function takeCamFix(t) {
    let i = 0; while (i < TK.length - 2 && t >= TK[i + 1][0]) i++;
    const tt = clamp(t, TK[0][0], TK[TK.length - 1][0]);
    const c = local(t, hermite(i, tt, 1), hermite(i, tt, 2), hermite(i, tt, 3)), w = stageW(t), fx = front(t);
    const boxes = Object.keys(w).filter((k) => w[k] > 0.001).map((k) => { const B = focusBox(k, t), pts = []; for (const x of [B[0], B[1]]) for (const y of [B[2], B[3]]) for (const z of [B[4], B[5]]) pts.push(lw(fx, [x, y, z])); return { e: sm(clamp(w[k] / 0.3)), pts }; });
    let tgt = c.tgt.slice(), pos = c.pos.slice();
    for (let it = 0; it < 24; it++) {
      const cc = { ...c, pos, tgt }; let up = 0, down = 0, left = 0, right = 0, grow = 1, zs = 0, zn = 0, U = [1e9, -1e9, 1e9, -1e9], ue = 1;
      for (const bx of boxes) {
        const P = bx.pts.map((p) => project(cc, p)).filter((q) => q[2] > 0.2); if (!P.length) continue;
        const y0 = Math.min(...P.map((q) => q[1])), y1 = Math.max(...P.map((q) => q[1])), x0 = Math.min(...P.map((q) => q[0])), x1 = Math.max(...P.map((q) => q[0]));
        const lo = P.filter((q) => q[1] > 900), xr = lo.length ? Math.max(...lo.map((q) => q[0])) : x0;
        grow = Math.max(grow, 1 + bx.e * (Math.max((y1 - y0) / 800, (xr - x0) / 740) - 1));
        up = Math.max(up, bx.e * Math.max(0, y1 - 1420)); down = Math.max(down, bx.e * Math.max(0, 600 - y0));
        left = Math.max(left, bx.e * Math.max(0, xr - 900)); right = Math.max(right, bx.e * Math.max(0, 150 - x0));
        for (const q of P) { zs += q[2]; zn++; }
        U = [Math.min(U[0], y0), Math.max(U[1], y1), Math.min(U[2], x0), Math.max(U[3], xr)]; ue = Math.min(ue, bx.e);
      }
      if (!zn) break;
      if (boxes.length > 1) grow = Math.max(grow, 1 + ue * (Math.max((U[1] - U[0]) / 800, (U[3] - U[2]) / 740) - 1));
      if (grow > 1.005) { const k = 1 + (grow - 1) * 0.7; pos = tgt.map((v, j) => v + (pos[j] - v) * k); continue; }
      const dy = up - down, dx = left - right; if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) break;
      const f = norm(sub(tgt, pos)), r = norm(cross(f, [0, 1, 0])), u = cross(r, f), sc = (zs / zn) / (960 / Math.tan(c.fov * Math.PI / 360));
      tgt = tgt.map((v, j) => v + r[j] * dx * sc - u[j] * dy * sc);
    }
    return { ...c, pos, tgt, raw: c };
  }
  // the framing correction, low-pass filtered in time (Gaussian σ 0,35 s) so the camera never twitches
  const FX_DT = 0.05, FX_N = Math.round((TAKE[1] - TAKE[0]) / FX_DT) + 1; let FXS = null;
  function fxInit() {
    const FXD = []; for (let k = 0; k < FX_N; k++) { const c = takeCamFix(TAKE[0] + k * FX_DT); FXD.push([...c.pos.map((v, j) => v - c.raw.pos[j]), ...c.tgt.map((v, j) => v - c.raw.tgt[j])]); }
    FXS = FXD.map((_, k) => { const o = [0, 0, 0, 0, 0, 0]; let ws = 0; for (let d = -24; d <= 24; d++) { const q = Math.max(0, Math.min(FX_N - 1, k + d)), w = Math.exp(-0.5 * (d * FX_DT / 0.35) ** 2); ws += w; for (let j = 0; j < 6; j++) o[j] += w * FXD[q][j]; } return o.map((v) => v / ws); });
  }
  function takeCam(t) {
    if (!FXS) fxInit();
    const c = takeCamFix(t).raw, f = clamp((t - TAKE[0]) / FX_DT, 0, FX_N - 1), k = Math.min(FX_N - 2, Math.floor(f)), w = f - k, D = FXS[k].map((v, j) => v * (1 - w) + FXS[k + 1][j] * w);
    return { ...c, pos: c.pos.map((v, j) => v + D[j]), tgt: c.tgt.map((v, j) => v + D[3 + j]) };
  }
  function cams(t) {
    const sc = scene(t), u = seg(t, S[sc - 1], S[sc]), e = sm(u);
    if (inTake(t)) return { main: takeCam(t) };
    switch (sc) {
      case 1: return { main: local(t, V3([5.0, 0.95, -10.5], [3.9, 1.15, -4.2], e * 0.5 + u * 0.5), V3([-1.2, 2.0, 7.0], [-0.9, 1.9, 9.5], e), 40) };   // low, close tracking shot just ahead of the nose, sliding back along the cab
      case 2: return { main: local(t, V3([8.79, 7.64, -1.17], [8.32, 7.26, -0.5], u), [-0.12, 2.55, 6.14], 40) };
      case 3: return { main: local(t, V3([3.43, 4.58, 12.3], [3.16, 4.26, 11.88], u), [-0.07, 2.28, 6.21], 42) };
      case 4: return { main: local(t, V3([7.42, 4.42, -1.06], [7.28, 4.24, -0.41], u), [-0.05, 2.23, 4.3], 40) };
      case 5: return { main: local(t, V3([4.9, 7.58, 28.06], [4.63, 7.28, 27.14], u), [-0.71, 1.35, 8.75], 44) };
      case 6: return { main: local(t, V3([5.51, 1.98, 1.31], [5.29, 1.75, 1.98], u), [0.19, 0.64, 2.75], 36) };
      case 7: { const fx = X0 + look(DIST, T.go7); return { main: { pos: [fx + lerp(7.5, 8.0, u), RY + 2.0, lerp(5.6, 5.9, u)], tgt: [fx - 9, RY + 1.6, 0], up: [0, 1, 0], fov: 46, vp: FULL } }; }
      case 8: return { main: local(t, V3([7.81, 12.17, 3.67], [7.39, 11.59, 4.47], u), [-0.18, 3.23, 12.42], 44) };
      case 9: return { main: local(t, V3([10.42, 3.77, 0.84], [9.93, 3.66, 1.85], u), [-0.07, 1.05, 8.51], 44) };
      case 10: return { main: local(t, V3([2.23, 1.03, -2.04], [2.15, 1.0, -1.81], u), [0.79, 0.54, 2.13], 40) };
      case 11: { const c0 = X0 + look(DIST, S[10]); const cx = c0 + 22 + 13.5 * (t - S[10]); return { main: { pos: [cx, RY + 0.85 + 0.35 * u, 5.6], tgt: [front(t) - 4, RY + 1.8, 0], up: [0, 1, 0], fov: 44, vp: FULL } }; }   // low and close: the nose closes in on the lens
      default: { const c0 = X0 + look(DIST, S[10]); const cx = c0 + 22 + 13.5 * (S[11] - S[10]) + (front(t) - front(S[11])) - 0.6 * (t - S[11]); return { main: { pos: [cx, RY + 1.2 + 3.2 * e, 5.6 + 3.5 * e], tgt: [front(t) - 4, RY + 1.8 - 0.2 * e, 0], up: [0, 1, 0], fov: 44, vp: FULL } }; }
    }
  }
  // world → screen through a camera {pos,tgt,up,fov,vp}; returns [x, y, depth] (depth ≤ 0 = behind)
  function project(c, p) {
    const f = norm(sub(c.tgt, c.pos)), r = norm(cross(f, c.up)), u = cross(r, f), d = sub(p, c.pos);
    const xc = dot(d, r), yc = dot(d, u), zc = dot(d, f), k = (c.vp[3] / 2) / Math.tan(c.fov * Math.PI / 360);
    return [c.vp[0] + c.vp[2] / 2 + xc / zc * k, c.vp[1] + c.vp[3] / 2 - yc / zc * k, zc];
  }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function norm(a) { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }

  // what is shown in each scene: part → {a: opacity, glow, vis}. Parts are introduced one at a time (one new part per scene).
  //   shell: outside skin · engine/engCut · alt/altCut · rect · cables · tm (traction motors + gears) · gearcase · bogie · cool · fuel · sand · aux
  // the take: per-stage opacities, crossfaded around the stage changes (never popping while the camera moves)
  const TL = {     //   frame engine engCut alt  altCut rect cables bogie tm   gearcase
    A: [0.5, 0.32, 1, 0.55, 1, 0, 0, 0, 0, 0],
    B: [0.4, 0.3, 1, 1, 1, 0.55, 0.8, 0.25, 0.25, 0.15],
    C: [0, 0.35, 0.5, 0.8, 1, 1, 1, 0.55, 1, 0.45],
    D: [0, 0, 0, 0, 0, 0, 0, 1, 1, 0.36],
  };
  const TKEYS = ['frame', 'engine', 'engCut', 'alt', 'altCut', 'rect', 'cables', 'bogie', 'tm', 'gearcase'];
  const TB = [[23.5, 22.5, 24.5, 'A', 'B'], [31, 30.0, 32.0, 'B', 'C'], [38.5, 36.9, 38.6, 'C', 'D']];
  function takeLooks(t) {
    let v = TL.A.slice();
    for (const [, a, b, p, q] of TB) { const w = sm(seg(t, a, b)); if (w > 0) v = TL[p].map((x, i) => lerp(x, TL[q][i], w)); }
    const L = { shell: { vis: false }, cool: { vis: false }, fuel: { vis: false }, sand: { vis: false }, aux: { vis: false } };
    TKEYS.forEach((k, i) => (L[k] = v[i] < 0.01 ? { vis: false } : { a: v[i] }));
    return L;
  }
  // near-side wheels / treads / brake shoes / side frame: faded out so the gears face the camera, faded back for the wheel on the rail
  const nearA = (t) => (inTake(t) ? 1 - sm(seg(t, 36.9, 38.4)) + sm(seg(t, 43.4, 45.2)) : 1);
  function looks(t) {
    const sc = scene(t), G = 0.32;
    if (inTake(t)) return takeLooks(t);            // ghost opacity for parts already met but not the subject
    const L = { shell: { a: 1 }, frame: { a: 1 }, engine: { a: 1 }, engCut: { vis: false }, alt: { a: 1 }, altCut: { vis: false }, rect: { a: 1 }, cables: { a: 1 }, bogie: { a: 1 }, tm: { a: 1 }, gearcase: { a: 1 }, cool: { a: 1 }, fuel: { a: 1 }, sand: { a: 1 }, aux: { a: 1 } };
    const hideAll = (except) => { for (const k of ['alt', 'altCut', 'rect', 'cables', 'cool', 'fuel', 'sand', 'aux']) if (!except.includes(k)) L[k] = { vis: false }; };
    const shellGhost = 0.1;
    if (sc === 2) { const g = sm(seg(t, T.ghost2[0], T.ghost2[1])); L.shell = { a: 1 - (1 - shellGhost) * g }; hideAll(['aux']); L.aux = { a: 1 - 0.8 * g }; L.engine = { a: 1 }; L.frame = { a: 1 }; L.bogie = { a: 1 - 0.55 * g }; L.tm = { a: 1 - 0.55 * g }; L.gearcase = { a: 1 - 0.55 * g }; }
    if (sc === 3) { L.shell = { vis: false }; hideAll([]); L.engine = { a: 0.32 }; L.engCut = { a: 1 }; L.bogie = { vis: false }; L.tm = { vis: false }; L.gearcase = { vis: false }; L.frame = { a: 0.5 }; }
    if (sc === 4) { L.shell = { vis: false }; hideAll(['alt', 'altCut']); const op = sm(seg(t, T.alt4[0], T.alt4[1])); L.engine = { a: 0.55 }; L.frame = { a: 0.6 }; L.engCut = { vis: false }; L.alt = { a: 1 }; L.altCut = { a: op }; L.bogie = { a: G }; L.tm = { a: G }; L.gearcase = { a: G }; }
    if (sc === 5) { L.shell = { vis: false }; hideAll(['alt', 'rect', 'cables']); L.frame = { vis: false }; L.engine = { a: 0.45 }; L.alt = { a: 0.8 }; L.rect = { a: 1 }; L.cables = { a: 1 }; L.bogie = { a: 0.5 }; L.tm = { a: 1 }; L.gearcase = { a: 0.5 }; }
    if (sc === 6) { L.shell = { vis: false }; hideAll([]); L.engine = { vis: false }; L.bogie = { a: 1 }; L.tm = { a: 1 }; L.gearcase = { a: 0.36 }; L.frame = { vis: false }; }
    if (sc === 8) { L.shell = { a: 0.06 }; hideAll(['cool']); L.engine = { a: 0.55, glow: 0.35, col: '#ff7a2a' }; L.cool = { a: 1 }; L.bogie = { a: G }; L.tm = { a: G }; L.gearcase = { a: G }; }
    if (sc === 9) { L.shell = { a: shellGhost }; hideAll(['fuel', 'cool']); L.cool = { a: G }; L.engine = { a: 0.6 }; L.fuel = { a: 1 }; L.bogie = { a: 0.45 }; L.tm = { a: 0.45 }; L.gearcase = { a: 0.45 }; }
    if (sc === 10) { L.shell = { vis: false }; hideAll(['sand']); L.frame = { vis: false }; L.engine = { vis: false }; L.sand = { a: 1 }; L.bogie = { a: 1 }; L.tm = { a: 1 }; L.gearcase = { a: 1 }; }
    return L;
  }
  // flow animation state for the cables / fuel pipe: {on 0..1, speed m/s of the glow pattern}
  function flows(t) {
    const sc = scene(t);
    if (inTake(t)) { const k = 1.05 * seg(t, T.flow5[0], T.flow5[1]); return { ac: 0.9 * sm(seg(t, T.glow4, T.glow4 + 0.8)), dc: t > T.flow5[0] ? 1 : 0, reach: k, fuel: 0 }; }
    if (sc === 4) return { ac: 0.85 * sm(seg(t, T.glow4, T.glow4 + 0.6)), dc: 0, fuel: 0 };
    if (sc === 5) { const k = 1.05 * seg(t, T.flow5[0], T.flow5[1]); return { ac: 1, dc: 1, reach: k, fuel: 0 }; }
    if (sc === 6) return { ac: 0, dc: 0, reach: 1, fuel: 0 };
    if (sc === 9) return { ac: 0, dc: 0, fuel: sm(seg(t, T.fuel9 - 0.3, T.fuel9 + 0.5)) };
    return { ac: 0, dc: 0, fuel: 0 };
  }
  // torque curves for the scene-7 chart (shape only, normalised; research §6): electric motor (series DC): full torque from 0, falling
  // with speed; diesel: no torque below idle (≈ 1/3 of rated speed), usable only over a band
  const torqueE = (v) => (v < 0.12 ? 1 : Math.min(1, 0.12 / v) * 0.98 + 0.02);
  const torqueD = (v) => (v < 0.33 ? 0 : 0.55 + 0.25 * Math.sin(Math.PI * (v - 0.33) / 0.67) - 0.1 * (v - 0.33));

  G.DM = { focusBox, FOCUS, stageW, TAKE, RAMP, inTake, rho, tau, nearA, VTAKE, NTAKE, DUR, S, NS, T, RY, R, GEAR, VREAL, VSLOW, X0, scene, clamp, lerp, seg, sm, vel, dist, theta, front, lw, wheelAng, pinAng, revs, cams, project, looks, flows, torqueE, torqueD, INSIDE };
})(typeof window !== 'undefined' ? window : globalThis);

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
  const RY = 0.19, R = 0.5, GEAR = 70 / 15;
  const INSIDE = (sc) => sc >= 2 && sc <= 10 && sc !== 7;

  // ---------------- events
  const T = {
    title1: 0.3, hero1: 2.2, horn1: [1.2, 3.0],
    ghost2: [8.4, 10.6], hero2: 11.0, lab2: 10.4,
    hero3: 17.0, slow3: 16.0,
    alt4: [24.0, 25.2], glow4: 25.6, lab4: 25.0,
    flow5: [31.8, 34.5], hero5: 34.0, lab5: 33.0,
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
  function vel(t) {
    const sc = scene(t);
    if (sc === 1) return VREAL;
    if (sc === 7) { const u = t - T.go7; return u <= 0 ? 0 : Math.min(0.45 * u, 0.45 * 6.8) * sm(clamp(u / 0.8)); }   // starting from standstill, ≈ 0,45 m/s² minh hoạ
    if (sc === 11) return 12 + 1.0 * (t - S[10]);
    if (sc === 12) return 19.5 + 0.6 * (t - S[11]);
    return VSLOW;
  }
  const HZ = 1000, NT = Math.ceil(DUR * HZ) + 2, DIST = new Float64Array(NT), THETA = new Float64Array(NT);
  // engine crankshaft speed (rev/s shown): real 30 rev/s (1.800 vòng/phút) only off-screen; inside scenes slowed
  function revs(t) {
    const sc = scene(t);
    if (sc === 3) return 0.28 + 0.5 * sm(seg(t, S[3] - 1.2, S[3]));
    if (INSIDE(sc)) return 0.9;
    return 30;
  }
  for (let i = 1; i < NT; i++) { const t = (i - 0.5) / HZ; DIST[i] = DIST[i - 1] + vel(t) / HZ; THETA[i] = THETA[i - 1] + 2 * Math.PI * revs(t) / HZ; }
  const look = (A, t) => { const f = clamp(t, 0, DUR) * HZ, i = Math.floor(f), w = f - i; return A[Math.min(i, NT - 1)] * (1 - w) + A[Math.min(i + 1, NT - 1)] * w; };
  const dist = (t) => look(DIST, t), theta = (t) => look(THETA, t);
  const X0 = 40;                                      // world X of the loco front at t = 0
  const front = (t) => X0 + dist(t);
  const lw = (fx, p) => [fx - p[2], RY + p[1], p[0]];
  // wheel angle (rotation.x of the wheelsets) and pinion angle (opposite, × gear ratio)
  const wheelAng = (t) => -dist(t) / R, pinAng = (t) => dist(t) / R * GEAR;

  // ---------------- cameras (world). Most are defined in the loco's local frame and follow it.
  const FULL = [0, 0, 1080, 1920];
  const V3 = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
  const local = (t, pos, tgt, fov) => { const fx = front(t); return { pos: lw(fx, pos), tgt: lw(fx, tgt), up: [0, 1, 0], fov, vp: FULL }; };
  function cams(t) {
    const sc = scene(t), u = seg(t, S[sc - 1], S[sc]), e = sm(u);
    switch (sc) {
      case 1: return { main: local(t, V3([7.43, 4.22, -18.48], [7.16, 4.02, -16.86], u), [-1.15, 1.84, 8.07], 42) };
      case 2: return { main: local(t, V3([8.79, 7.64, -1.17], [8.32, 7.26, -0.5], u), [-0.12, 2.55, 6.14], 40) };
      case 3: return { main: local(t, V3([3.43, 4.58, 12.3], [3.16, 4.26, 11.88], u), [-0.07, 2.28, 6.21], 42) };
      case 4: return { main: local(t, V3([5.18, 3.5, 0.6], [4.88, 3.39, 1.07], u), [-0.01, 2.14, 3.97], 42) };
      case 5: return { main: local(t, V3([6.08, 1.9, -12.22], [5.5, 1.84, -10.66], u), [-0.92, 1.59, 8.14], 46) };
      case 6: return { main: local(t, V3([3.71, 2.67, -1.83], [3.43, 2.54, -1.48], u), [0.07, 0.61, 2.7], 40) };
      case 7: { const fx = X0 + look(DIST, T.go7); return { main: { pos: [fx + lerp(7.5, 8.0, u), RY + 2.0, lerp(5.6, 5.9, u)], tgt: [fx - 9, RY + 1.6, 0], up: [0, 1, 0], fov: 46, vp: FULL } }; }
      case 8: return { main: local(t, V3([7.81, 12.17, 3.67], [7.39, 11.59, 4.47], u), [-0.18, 3.23, 12.42], 44) };
      case 9: return { main: local(t, V3([10.42, 3.77, 0.84], [9.93, 3.66, 1.85], u), [-0.07, 1.05, 8.51], 44) };
      case 10: return { main: local(t, V3([3.01, 0.92, -0.97], [2.95, 0.9, -0.6], u), [0.48, 0.55, 2.37], 40) };
      case 11: { const c0 = X0 + look(DIST, S[10]); const cx = c0 + 26 + 14 * (t - S[10]); return { main: { pos: [cx, RY + 3.6, 11], tgt: [front(t) - 3, RY + 1.6, 0], up: [0, 1, 0], fov: 44, vp: FULL } }; }
      default: { const c0 = X0 + look(DIST, S[10]); const cx = c0 + 26 + 14 * (t - S[10]); return { main: { pos: [cx, RY + 3.6 + 2 * e, 11 + 1.5 * e], tgt: [front(t) - 3, RY + 1.6, 0], up: [0, 1, 0], fov: 44, vp: FULL } }; }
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
  function looks(t) {
    const sc = scene(t), G = 0.32;            // ghost opacity for parts already met but not the subject
    const L = { shell: { a: 1 }, frame: { a: 1 }, engine: { a: 1 }, engCut: { vis: false }, alt: { a: 1 }, altCut: { vis: false }, rect: { a: 1 }, cables: { a: 1 }, bogie: { a: 1 }, tm: { a: 1 }, gearcase: { a: 1 }, cool: { a: 1 }, fuel: { a: 1 }, sand: { a: 1 }, aux: { a: 1 } };
    const hideAll = (except) => { for (const k of ['alt', 'altCut', 'rect', 'cables', 'cool', 'fuel', 'sand', 'aux']) if (!except.includes(k)) L[k] = { vis: false }; };
    const shellGhost = 0.1;
    if (sc === 2) { const g = sm(seg(t, T.ghost2[0], T.ghost2[1])); L.shell = { a: 1 - (1 - shellGhost) * g }; hideAll(['aux']); L.aux = { a: 1 - 0.8 * g }; L.engine = { a: 1 }; L.frame = { a: 1 }; L.bogie = { a: 1 - 0.55 * g }; L.tm = { a: 1 - 0.55 * g }; L.gearcase = { a: 1 - 0.55 * g }; }
    if (sc === 3) { L.shell = { vis: false }; hideAll([]); L.engine = { a: 0.14 }; L.engCut = { a: 1 }; L.bogie = { vis: false }; L.tm = { vis: false }; L.gearcase = { vis: false }; L.frame = { a: 0.5 }; }
    if (sc === 4) { L.shell = { a: shellGhost }; hideAll(['alt', 'altCut']); const op = sm(seg(t, T.alt4[0], T.alt4[1])); L.engine = { a: G }; L.engCut = { vis: false }; L.alt = { a: 1 }; L.altCut = { a: op }; L.bogie = { a: G }; L.tm = { a: G }; L.gearcase = { a: G }; }
    if (sc === 5) { L.shell = { a: shellGhost }; hideAll(['alt', 'rect', 'cables']); L.engine = { a: G }; L.alt = { a: 0.55 }; L.rect = { a: 1, glow: 0.3 * sm(seg(t, S[4] + 0.3, S[4] + 1)), col: '#6fe3ff' }; L.cables = { a: 1 }; L.bogie = { a: 0.45 }; L.tm = { a: 1, glow: 0.45 * sm(seg(t, T.flow5[1] - 0.5, T.flow5[1] + 0.4)), col: '#6fe3ff' }; L.gearcase = { a: 0.45 }; }
    if (sc === 6) { L.shell = { a: 0.06 }; hideAll(['cables']); L.engine = { a: G }; L.cables = { a: 0.7 }; L.bogie = { a: 0.28 }; L.tm = { a: 1 }; L.gearcase = { a: 0.12 }; L.frame = { a: 0.35 }; L.aux = { vis: false }; }
    if (sc === 8) { L.shell = { a: shellGhost }; hideAll(['cool']); L.engine = { a: 0.55, glow: 0.35, col: '#ff7a2a' }; L.cool = { a: 1 }; L.bogie = { a: G }; L.tm = { a: G }; L.gearcase = { a: G }; }
    if (sc === 9) { L.shell = { a: shellGhost }; hideAll(['fuel', 'cool']); L.cool = { a: G }; L.engine = { a: 0.6 }; L.fuel = { a: 1 }; L.bogie = { a: 0.45 }; L.tm = { a: 0.45 }; L.gearcase = { a: 0.45 }; }
    if (sc === 10) { L.shell = { a: 0.14 }; hideAll(['sand', 'fuel']); L.fuel = { a: G }; L.engine = { a: G }; L.sand = { a: 1, glow: 0.3 * sm(seg(t, T.sand10[0] - 0.3, T.sand10[0] + 0.3)), col: '#ffd9a0' }; L.bogie = { a: 1 }; L.tm = { a: 0.6 }; L.gearcase = { a: 0.6 }; }
    return L;
  }
  // flow animation state for the cables / fuel pipe: {on 0..1, speed m/s of the glow pattern}
  function flows(t) {
    const sc = scene(t);
    if (sc === 4) return { ac: 0.85 * sm(seg(t, T.glow4, T.glow4 + 0.6)), dc: 0, fuel: 0 };
    if (sc === 5) { const k = seg(t, T.flow5[0], T.flow5[1]); return { ac: 1, dc: 1, reach: k, fuel: 0 }; }
    if (sc === 6) return { ac: 0, dc: 0.7, reach: 1, fuel: 0 };
    if (sc === 9) return { ac: 0, dc: 0, fuel: sm(seg(t, T.fuel9 - 0.3, T.fuel9 + 0.5)) };
    return { ac: 0, dc: 0, fuel: 0 };
  }
  // torque curves for the scene-7 chart (shape only, normalised; research §6): electric motor (series DC): full torque from 0, falling
  // with speed; diesel: no torque below idle (≈ 1/3 of rated speed), usable only over a band
  const torqueE = (v) => (v < 0.12 ? 1 : Math.min(1, 0.12 / v) * 0.98 + 0.02);
  const torqueD = (v) => (v < 0.33 ? 0 : 0.55 + 0.25 * Math.sin(Math.PI * (v - 0.33) / 0.67) - 0.1 * (v - 0.33));

  G.DM = { DUR, S, NS, T, RY, R, GEAR, VREAL, VSLOW, X0, scene, clamp, lerp, seg, sm, vel, dist, theta, front, lw, wheelAng, pinAng, revs, cams, project, looks, flows, torqueE, torqueD, INSIDE };
})(typeof window !== 'undefined' ? window : globalThis);

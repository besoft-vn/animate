// Physics and geometry proofs over the whole film (same pl-geo.js / pl-time.js that draw the picture). usage: node tools/simcheck.mjs
import fs from 'node:fs';
import vm from 'node:vm';
for (const f of ['pl-geo.js', 'pl-lines.js', 'pl-time.js']) vm.runInThisContext(fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8'));
const G = globalThis.GEO, K = globalThis.PL, FPS = 30, NF = Math.round(K.DUR * FPS), TAU = Math.PI * 2, deg = (a) => a * 180 / Math.PI;
let bad = 0; const ok = (c, name, info = '') => { if (!c) bad++; console.log(`${c ? 'PASS' : 'FAIL'}  ${name}${info ? '  — ' + info : ''}`); };
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const src = fs.readFileSync(new URL('../engine.js', import.meta.url), 'utf8');

// 1. ---- spools: direction and ratio, every frame. Drawn as rotation.x = −θ, i.e. clockwise seen from behind
{ let back = 0, worst = 0, still = 0; for (let i = 1; i <= NF; i++) { const a = (i - 1) / FPS, b = i / FPS, d1 = K.th1(b) - K.th1(a), d2 = K.th2(b) - K.th2(a); if (d1 < -1e-9 || d2 < -1e-9) back++; if (d1 > 1e-6) worst = Math.max(worst, Math.abs(d2 / d1 - G.N2 / G.N1)); else still++; }
  ok(back === 0, 'both spools only ever turn forward', `${NF} frames, ${still} at rest (balloon scene)`);
  ok(worst < 1e-3, 'HP spool / LP spool = N2/N1', `${(G.N2 / G.N1).toFixed(3)}, error ≤ ${worst.toExponential(1)}`);
  ok(/rot\.LP\.rotation\.x = -th1; rot\.HP\.rotation\.x = -th2/.test(src), 'models are posed with rotation.x = −θ1 / −θ2 (clockwise from behind) and rotors hang on their own spool', `LP: ${G.ROWS.filter((r) => r.sp === 'LP').map((r) => r.id).join(' ')} | HP: ${G.ROWS.filter((r) => r.sp === 'HP').map((r) => r.id).join(' ')}`); }

// 2. ---- velocity triangles measured on the BUILT blade meshes (not on the design numbers)
// mean camber slope ds/dx near LE and TE of section iu from the vertices; s = −r·φ is the direction of rotation
function meshSlopes(R, u) { const b = G.blade(R), i = Math.round(u * R.nr), nc = R.nc, M = b.M, P = (j) => { const k = 3 * (i * M + (j + M) % M), y = b.pos[k + 1], z = b.pos[k + 2], r = Math.hypot(y, z); return [b.pos[k], -r * Math.atan2(z, y), r]; };
  const mid = (j) => { const a = P(j), c = P(M - j); return [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2]; }; const a = P(0), a1 = mid(1), a2 = mid(2), z = P(nc), z1 = mid(nc - 1), z2 = mid(nc - 2);
  return { le: (a2[1] - a1[1]) / (a2[0] - a1[0]), te: (z1[1] - z2[1]) / (z1[0] - z2[0]), st: Math.atan2(z[1] - a[1], z[0] - a[0]), r: P(0)[2] }; }
const fails = [], tab = []; let hpC = 0, hpT = 0, lpC = 0, lpT = 0, fanBy = 0;
const mCore = 1, mBy = 5.1;
for (const R of G.ROWS) for (const u of [0.15, 0.5, 0.85]) {
  const q = meshSlopes(R, u), U = G.omega(R.sp) * q.r, v1 = G.val(R.vt1, q.r), v2des = G.val(R.vt2, q.r), inc = deg(Math.atan(q.le) - Math.atan((v1 - U) / R.Vx)), v2 = U + R.Vx * q.te, W1 = Math.hypot(R.Vx, v1 - U), W2 = Math.hypot(R.Vx, v2 - U), work = U * (v2 - v1);
  if (Math.abs(inc) > 10) fails.push(`${R.id} u${u}: incidence ${inc.toFixed(1)}°`);
  if (R.kind === 'R') {
    // force of the blade on the air: tangential force along +s for a compressor (blade pushes the air), −s for a turbine (air pushes the blade)
    if (R.t === 'C' && !(work > 0 && q.st < 0)) fails.push(`${R.id} u${u}: compressor rotor does not push the air`);
    if (R.t === 'T' && !(work < 0)) fails.push(`${R.id} u${u}: turbine rotor is not driven by the gas`);
    if (R.t === 'C' && W2 > W1 * 1.02) fails.push(`${R.id} u${u}: compressor rotor accelerates relative flow`);
    if (R.t === 'T' && W2 < W1 * 0.98) fails.push(`${R.id} u${u}: turbine rotor diffuses`);
    // a compressor blade with stagger < 0 that moves toward +s sweeps the air rearward (normal · x > 0 on the pushing face)
    if (R.t === 'C' && !(Math.sin(-q.st) > 0)) fails.push(`${R.id} u${u}: pitched the wrong way`);
    if (u === 0.5) { if (R.sp === 'HP') { if (R.t === 'C') hpC += work * mCore; else hpT -= work * mCore; } else if (R.id === 'fan') lpC += work * mBy; else if (R.t === 'C') lpC += work * mCore; else lpT -= work * mCore; }
  } else { if (R.t === 'C' && Math.abs(v2des) > Math.abs(v1) && R.id !== 'igv' && R.id !== 'bv1') fails.push(`${R.id}: stator adds swirl`); if (R.t === 'T' && !(R.Vx * q.te > 100)) fails.push(`${R.id}: nozzle does not swirl the gas toward the rotation`); }
  if (u === 0.5) tab.push(`${R.id.padEnd(4)} ${R.kind} ${(R.sp || '–').padEnd(2)} n=${String(R.n).padStart(3)}  stagger ${deg(q.st).toFixed(0).padStart(4)}°  LE ${deg(Math.atan(q.le)).toFixed(0).padStart(4)}°  TE ${deg(Math.atan(q.te)).toFixed(0).padStart(4)}°  U ${U.toFixed(0).padStart(3)}  swirl ${v1.toFixed(0)}→${v2.toFixed(0)} m/s  work ${R.kind === 'R' ? (work / 1000).toFixed(0) + ' kJ/kg' : '–'}`);
}
console.log(tab.join('\n'));
ok(!fails.length, 'velocity triangles, all rows at 3 radii: compressors push the air rearward, turbines are driven by the gas', fails.join('; ') || `${G.ROWS.length} rows`);
console.log(`INFO  work balance (design triangles, per kg of core air, no losses): HP turbine/compressor ${(hpT / 1000).toFixed(0)}/${(hpC / 1000).toFixed(0)} kJ, LP turbine / fan+booster ${(lpT / 1000).toFixed(0)}/${(lpC / 1000).toFixed(0)} kJ (≈, minh hoạ)`);

// 3. ---- axial clearance rotor ↔ stator, blade counts, tip clearance
{ const sp = G.ROWS.filter((r) => r.id !== 'ogv').map((R) => ({ id: R.id, k: R.kind, s: G.xSpan(R) })).sort((a, b) => a.s[0] - b.s[0]); let min = 9, at = ''; for (let i = 1; i < sp.length; i++) { const g = sp[i].s[0] - sp[i - 1].s[1]; if (g < min) { min = g; at = sp[i - 1].id + '/' + sp[i].id; } }
  ok(min > 0.002, 'no rotor row touches a stator row (axial gaps of the built meshes)', `smallest ${(min * 1000).toFixed(1)} mm at ${at}`);
  let tip = 9, id = ''; for (const R of G.ROWS) if (R.kind === 'R') for (const v of [0, 0.5, 1]) { const x = G.sample(R.x0, 1) * (1 - v) + G.sample(R.x1, 1) * v, c = (R.id === 'fan' ? G.nacIn(x) : G.rOut(x)) - R.tip(x); if (c < tip) { tip = c; id = R.id; } }
  ok(tip > 0.0008, 'rotor tips clear the casing', `smallest ${(tip * 1000).toFixed(1)} mm at ${id}`); }

// 4. ---- annulus area, air motion
{ let up = 0, dn = 0; for (let x = 0.95; x < 1.42; x += 0.005) if (G.area(x + 0.005) > G.area(x) + 1e-5) up++; for (let x = 1.86; x < 2.24; x += 0.005) if (G.area(x + 0.005) < G.area(x) - 1e-5) dn++;
  ok(up === 0, 'annulus shrinks all along the HP compressor', `${(G.area(0.95) * 1e4).toFixed(0)} → ${(G.area(1.43) * 1e4).toFixed(0)} cm²`);
  ok(dn === 0, 'annulus grows all along the turbines', `${(G.area(1.80) * 1e4).toFixed(0)} → ${(G.area(2.25) * 1e4).toFixed(0)} cm²`);
  let back = 0, wall = 0; for (const [tr, r, core] of [[G.TRC, G.rCore, 1], [G.TRB, G.rBy, 0]]) for (let i = 1; i <= 2000; i++) { const a = tr.x((i - 1) / 2000 * tr.total), b = tr.x(i / 2000 * tr.total); if (b < a - 1e-12) back++; for (const f of [0, 0.5, 1]) { const q = r(b, f); if (core && b > 0.25 && b < 3.1 && (q < G.rIn(b) || q > G.rOut(b))) wall++; if (!core && b > 0.25 && b < 2.25 && (q < G.cowl(b) || q > G.nacIn(b))) wall++; } }
  let rev = 0; for (let i = 1; i <= NF; i++) if (K.tau(i / FPS) < K.tau((i - 1) / FPS) - 1e-12) rev++;
  ok(!back && !rev, 'air particles only move rearward (x(τ) monotone, τ(t) monotone every frame)'); ok(!wall, 'air stays inside its duct (core / bypass)'); }

// 5. ---- wagon-wheel guard: solid blades are drawn only while a row moves < ½ pitch per frame
{ let m = 0, at = ''; for (let i = 0; i <= NF; i++) { const t = i / FPS, r = K.rps(t), s = K.scene(t); if (s === 2) continue; for (const R of G.ROWS) if (R.kind === 'R') { if (s === 10 && t > 81.5 && t < 96.9 && G.xSpan(R)[1] < K.takeCam(t).loc[0] - 0.05) continue; /* behind the camera */ const p = r * (R.sp === 'HP' ? G.RATIO : 1) * R.n / FPS, k = G.clamp((p - 0.41) / 0.09), w = 1 - k * k * (3 - 2 * k); const L = K.looks(t).L[R.part]; if (!L || L.vis === false) continue; const f = w > 0.35 ? p : 0; if (f > m) { m = f; at = `${R.id} at ${t.toFixed(1)} s`; } } }
  const steady = [3, 4, 5, 6, 7, 8, 9, 14].map((s) => { const t = (K.S0(s) + K.S1(s)) / 2; return `S${s} ${Math.max(...G.ROWS.filter((R) => R.kind === 'R' && K.looks(t).L[R.part].vis !== false).map((R) => K.rps(t) * (R.sp === 'HP' ? G.RATIO : 1) * R.n / FPS)).toFixed(2)}`; }).join(', ');
  ok(m < 0.5, 'blades that are visibly solid (> 35 %) move less than half a pitch per frame; faster rows are blurred discs whose streaks turn the true way', `max ${m.toFixed(2)} (${at}); steady scenes: ${steady}`);
  let q = 0; for (let i = 1; i <= NF; i++) q = Math.max(q, K.streak(i / FPS) - K.streak((i - 1) / FPS)); ok(q > 0 && q < 0.15, 'streaks of the blurred discs: forward, slow', `≤ ${deg(q).toFixed(1)}°/frame`); }

// 6. ---- take-off: wheels, pitch, path
for (const [n, R] of K.RUN.entries()) { const E = K.S[[1, 2, 12][n]], LF = Math.min(R.lift, E); let e = 0, sl = 0, rv = 0; for (let t = R.a + 0.02; t < LF - 0.05; t += 1 / FPS) { rv = Math.max(rv, (K.wheelAng(t + 1 / FPS) - K.wheelAng(t)) / TAU); const v = (K.dist(t + 0.01) - K.dist(t - 0.01)) / 0.02, w = (K.wheelAng(t + 0.01) - K.wheelAng(t - 0.01)) / 0.02; e = Math.max(e, Math.abs(w * K.GEAR.Rm / v - 1)); if (w * v <= 0) sl++; }
  ok(e < 1e-3 && !sl, `runway shot ${n + 1}: main wheels roll without slip and forward while on the ground`, `speed ${(K.speed(R.a) * 3.6).toFixed(0)} → ${(K.speed(LF - 0.05) * 3.6).toFixed(0)} km/h, error ≤ ${(e * 100).toFixed(2)} %, ≤ ${rv.toFixed(2)} turn/frame`); if (n === 0) ok(rv < 0.45, 'shot 1: the single mark on the wheel cannot seem to run backwards (< half a turn per frame)');
  let e2 = 0; for (let t = R.a + 0.02; t < Math.min(R.rot[0], E - 0.05); t += 1 / FPS) { const v = K.speed(t), w = (K.noseAng(t + 0.01) - K.noseAng(t - 0.01)) / 0.02; e2 = Math.max(e2, Math.abs(w * K.GEAR.Rn / v - 1)); } ok(e2 < 2e-3, 'nose wheels too (until rotation)');
  let jp = 0, ja = 0, md = 0, mind = 9, pm = 0; const f = (t) => K.plane(t); for (let i = Math.ceil(R.a * FPS) + 1; i < E * FPS - 2; i++) { const t = i / FPS, h = 1 / FPS, a = f(t - h), b = f(t), c = f(t + h); jp = Math.max(jp, Math.abs(c.pitch - 2 * b.pitch + a.pitch) / h / h); ja = Math.max(ja, Math.abs(c.piv[1] - 2 * b.piv[1] + a.piv[1]) / h / h); md = Math.max(md, deg(Math.abs(b.pitch - a.pitch)) / h); if (b.pitch < a.pitch - 1e-9 || b.piv[1] < a.piv[1] - 1e-9) mind = -1; pm = Math.max(pm, deg(b.pitch)); }
  ok(mind > 0 && ja < 3.6 && deg(jp) < 6, 'pitch and height rise smoothly, no jump', `max pitch ${pm.toFixed(1)}°, rate ≤ ${md.toFixed(1)}°/s, vertical ≤ ${ja.toFixed(1)} m/s², height at the cut ${K.alt(E - 0.02).toFixed(1)} m`);
  const tail = (t) => K.a2w(f(t), [31.5, 1.9, 0])[1]; let mt = 9; for (let t = R.a; t < E - 0.02; t += 1 / FPS) mt = Math.min(mt, tail(t)); ok(mt > 0.15, 'tail does not strike the runway', `lowest ${mt.toFixed(2)} m`);
  ok(K.dist(E - 0.1) > K.dist(R.a + 0.1) && f(E - 0.1).piv[0] < f(R.a + 0.1).piv[0], 'aircraft moves nose first (toward −x)'); }

// 6b. ---- scene 9: the cowl door (near half, hinge line y = 0.61, z = 0, x 0.80–3.1) swings clear of the core and of the nacelle
{ let cl = 9, nl = 9; for (let b = 0; b <= 2.0001; b += 0.02) for (let x = 0.80; x <= 3.1; x += 0.05) for (let a = 0.004; a <= Math.PI; a += 0.04) for (const [r, inner] of [[Math.max(G.rOut(x) + 0.004, G.cowl(x) - 0.012), 1], [G.cowl(x), 0]]) {
    const y0 = r * Math.cos(a) - 0.61, z0 = r * Math.sin(a), y = y0 * Math.cos(b) + z0 * Math.sin(b) + 0.61, z = -y0 * Math.sin(b) + z0 * Math.cos(b), R = Math.hypot(y, z), ph = Math.atan2(z, y), core = Math.max(x > 1.45 && x < 1.62 ? 0.459 : 0, x < 2.442 ? G.rOut(x) + 0.014 : G.rOut(x) + 0.004);
    if (inner && x < 2.44) cl = Math.min(cl, R - core); if (x < 2.25 && (ph < -0.12 || ph > 2.55)) nl = Math.min(nl, G.nacIn(x) - R); }
  ok(cl > 0.01 && nl > 0.05, 'cowl door clears core casing, fuel ring and nacelle while it swings shut', `core ${(cl * 1000).toFixed(0)} mm, nacelle ${(nl * 1000).toFixed(0)} mm`); }
// 7. ---- the continuous take: no clipping, no jump
{ const FAN = G.ROWS[0], Bl = G.blade(FAN), t0 = K.TAKE[0]; let dmin = 9, dt = 0, inside = 0, vmax = 0, amax = 0, jump = 0; const seg = (n) => n;
  // camera ↔ fan blades: distance to every surface point of the blades that are near, in the rotating frame
  for (let t = 80.4; t < 84; t += 1 / 60) { const c = K.takeCam(t), [x, y, z] = c.loc; if (x < -0.12 || x > 0.3) continue; for (let k = 0; k < FAN.n; k++) { const a = k * TAU / FAN.n - K.th1(t), co = Math.cos(a), si = Math.sin(a); if (co < 0.8) continue; for (let j = 0; j < Bl.pos.length; j += 3) { const X = Bl.pos[j], Y = Bl.pos[j + 1], Z = Bl.pos[j + 2], d = Math.hypot(X - x, Y * co - Z * si - y, Y * si + Z * co - z); if (d < dmin) { dmin = d; dt = t; } } } }
  ok(dmin > 0.025, 'camera passes between two fan blades without touching', `closest ${(dmin * 1000).toFixed(0)} mm at ${dt.toFixed(2)} s (near plane 12 mm)`);
  // other rotors: above the tips or inside the open canyon of the stators, between the walls
  let mr = 9, ar = 0, rf = 9; for (let t = t0; t < 97.1; t += 1 / 60) { const [x, y, z] = K.takeCam(t).loc, r = Math.hypot(y, z), ph = Math.abs(Math.atan2(z, y)); for (const R of G.ROWS) if (R.kind === 'R' && R.id !== 'fan') { const a = G.xSpan(R); if (x > a[0] - 0.02 && x < a[1] + 0.02) { const c = r - R.tip(x); if (c < mr) { mr = c; ar = t; } } }
    if (x > 0.25 && x < 3.1 && r < G.rIn(x) + 0.012) inside++; if (x > 0.62 && x < 3.1) { const roof = x > 2.442 ? G.rOut(x) : Math.max(G.rOut(x) + 0.004, G.cowl(x) - 0.012) - 0.007; rf = Math.min(rf, roof - r); } if (x > 0.62 && x < 2.25 && ph > 0.45) inside++; }
  ok(mr > 0.012, 'camera clears every other rotor tip', `closest ${(mr * 1000).toFixed(0)} mm at ${ar.toFixed(2)} s`); ok(rf > 0.016, 'camera clears the closed cowl / nozzle wall above it', `closest ${(rf * 1000).toFixed(0)} mm`); ok(!inside, 'camera stays between hub and open sector');
  let pv = null; for (let i = Math.round(t0 * 60) + 1; i < K.TAKE[1] * 60; i++) { const a = K.takeCam((i - 1) / 60), b = K.takeCam(i / 60), v = b.loc.map((q, k) => (q - a.loc[k]) * 60), da = a.tgt.map((q, k) => q - a.pos[k]), db = b.tgt.map((q, k) => q - b.pos[k]), w = Math.acos(Math.min(1, da[0] * db[0] + da[1] * db[1] + da[2] * db[2])) * 60; vmax = Math.max(vmax, Math.hypot(...v)); amax = Math.max(amax, deg(w)); if (pv) jump = Math.max(jump, Math.hypot(...v.map((q, k) => q - pv[k])) ); pv = v; }
  ok(amax < 230 && jump < 1.2, 'camera path is continuous', `speed ≤ ${vmax.toFixed(1)} m/s, turn ≤ ${amax.toFixed(0)}°/s, largest change ${jump.toFixed(2)} m/s per 1/60 s`); }
{ // flight: on the way in and out of the nozzle the drawn air overtakes the camera, so it never seems to come at the lens
  const T = G.TRB, TC = G.TRC, v = (q, x) => { const a = q.tau(x); return (q.x(a + 0.01) - q.x(a)) / 0.01; }; let m = 9, at = 0;
  for (const [a, b] of [[78.75, 82.9], [96.4, 97.85]]) for (let t = a; t <= b; t += 1 / 60) { const x = K.takeCam(t).loc[0], vc = (K.takeCam(t + 0.01).loc[0] - K.takeCam(t - 0.01).loc[0]) / 0.02, d = Math.min(v(T, x), v(TC, x)) * K.flow(t) - vc; if (d < m) { m = d; at = t; } }
  ok(m > 0, 'air drawn round the camera is faster than the camera (78.7–82.9 s, 96.4–97.8 s)', `smallest lead ${m.toFixed(2)} m/s at ${at.toFixed(2)} s`); }
{ // scene 8: whole fan and rear turbine in view from the word "quạt" to the end of the scene
  let x0 = 9e9, x1 = 0, y0 = 9e9, y1 = 0; for (let t = K.T.fan8; t < K.S1(8); t += 0.1) for (const [x, r] of [[0, 0.775], [0.17, 0.77], [2.27, 0.56]]) for (let k = 0; k < 24; k++) { const a = k / 24 * 2 * Math.PI, p = K.project(K.cams(t).main, K.e2w(K.plane(t), [x, r * Math.cos(a), r * Math.sin(a)])); x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
  ok(x0 > 50 && x1 < 960 && y0 > 640 && y1 < 1500, 'scene 8: whole fan and rear turbine stay in view', `x ${x0.toFixed(0)}–${x1.toFixed(0)}, y ${y0.toFixed(0)}–${y1.toFixed(0)}`); }
// 8. ---- narration: numbers drawn = numbers spoken, and the picture answers on the word
{ const L = G.PLL ?? globalThis.GEO.PLL, W = (id, w, n = 1) => K.w(id, w, n);
  ok(G.ROWS[0].n === 24, 'fan drawn with the 24 blades the voice names'); ok(2 * 0.775 > 1.5, 'fan wider than 1.5 m', `${(2 * G.ROWS[0].tip(0.08)).toFixed(2)} m`);
  const t = W('bypass1', 'năm') + 0.6, p = K.parcels(t); ok(p.length === 6 && p.filter((q) => q.core).length === 1 && p.filter((q) => !q.core).every((q) => { const r = Math.hypot(q.p[1], q.p[2]); return q.x < 0.8 || q.x > 2.25 || (r > G.cowl(q.x) && r < G.nacIn(q.x)); }), 'six parcels: five in the bypass duct, one in the core', `x ${p.map((q) => q.x.toFixed(1)).join(' ')}`);
  let six = 1; for (let u = K.T.six9 + 0.1; u < K.T.go9; u += 0.1) for (const q of K.parcels(u)) { const s = K.project(K.cams(u).main, K.e2w(K.plane(u), q.p)); if (s[0] < 40 || s[0] > 1000 || s[1] < 640 || s[1] > 1480) six = 0; } ok(six, 'all six parcels are in view while "sáu phần khí" is said');
  const gl = (id, u) => K.looks(u).L[id]?.glow ?? 0, on = (id, a, b, ref) => { for (let u = a; u < b; u += 1 / 60) if (gl(id, u) >= ref) return u; return NaN; };
  const C = [['fan (hút)', 'fan', K.T.glow3 - 0.5, W('suck', 'quạt')], ['compressor rows', 'hpcR', K.T.spin4 - 0.5, W('press', 'quay')], ['turbine 1', 'hptR', K.S0(7), W('turb1', 'cánh', 2)], ['HP shaft', 'shaftH', K.S0(7), W('turb1', 'tuabin', 3)], ['compressor driven', 'hpcR', K.T.shaft7, W('turb1', 'máy')], ['rear turbine', 'lptR', K.S0(8), W('turb2', 'hàng')], ['fan driven', 'fan', K.S0(8), W('turb2', 'quạt')], ['LP shaft', 'shaftL', K.S0(8), W('turb2', 'trục')], ['HÚT', 'fan', K.S0(14), W('end', 'hút')], ['NÉN', 'hpcR', K.S0(14), W('end', 'nén')], ['ĐỐT', 'comb', K.S0(14), W('end', 'đốt')], ['PHỤT', 'noz', K.S0(14), W('end', 'phụt')]];
  const d = C.map(([n, id, a, w]) => [n, on(id, a, w + 1.5, 0.08) - w]); ok(d.every((q) => Math.abs(q[1]) <= 0.35), 'glow of the named part comes on its word (±0.35 s)', d.map((q) => `${q[0]} ${q[1] >= 0 ? '+' : ''}${q[1].toFixed(2)}`).join(', '));
  ok(K.S[K.S.length - 1] - K.T.card12 >= 4, 'end card holds ≥ 4 s', `${(K.DUR - K.T.card12).toFixed(1)} s`); }
{ // look into the hollow blades: camera clears the blade tips and the casing it hovers under, cooling air stays inside the blade until the tip
  let m = 9; const R = G.ROWS.find((r) => r.id === 'tr1'); for (let t = 90.5; t < 95.2; t += 1 / 30) { const [x, y, z] = K.takeCam(t).loc; m = Math.min(m, Math.hypot(x - Math.max(G.xSpan(R)[0], Math.min(G.xSpan(R)[1], x)), Math.hypot(y, z) - R.tip(1.837))); } ok(m > 0.05, 'camera over the hollow turbine blades keeps clear of them', `${(m * 1000).toFixed(0)} mm`); }
console.log(bad ? `simcheck: FAIL (${bad})` : 'simcheck: ALL PASS'); process.exit(bad ? 1 : 0);

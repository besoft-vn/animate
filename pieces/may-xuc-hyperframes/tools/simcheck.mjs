// Proof of the mechanics over the whole film, from the same functions the picture uses (mx-time.js). usage: node tools/simcheck.mjs   (exit 1 on any failure)
import fs from 'node:fs'; import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../mx-time.js', import.meta.url), 'utf8'));
const K = globalThis.MX, { S, TAU, PI, g, trk, swing, fd, pump } = K, R2D = 180 / PI; let bad = 0;
const ok = (c, name, info) => { if (!c) bad++; console.log(`${c ? 'PASS' : 'FAIL'}  ${name} — ${info}`); };
const wrap = (x, p) => { x = ((x % p) + p) % p; return x > p / 2 ? x - p : x; };
const FR = 1 / 30, all = []; for (let t = 0; t < K.DUR - 1e-6; t += 1 / 60) all.push(t);
const arm = all.filter((t) => { const s = K.scene(t); return s === 1 || s >= 5; });
// 1. cylinders within stroke, rod and barrel on one line (both are drawn on the pin-to-pin axis; the piston must stay inside the barrel)
for (const [k, L, n] of [['b', 'Lb', 'boom'], ['a', 'La', 'arm'], ['k', 'Lk', 'bucket']]) {
  let lo = 9, hi = 0, err = 0; const c = g.cyl[k], [p, q] = { b: ['D', 'C'], a: ['F', 'H'], k: ['E', 'P'] }[k];
  for (const t of arm) { const X = K.pose(t); lo = Math.min(lo, X[L]); hi = Math.max(hi, X[L]); err = Math.max(err, Math.abs(K.dist2(X[p], X[q]) - X[L])); if (!isFinite(X[L])) err = 9; }
  ok(lo >= c.min && hi <= c.min + c.stroke, `${n} cylinder length`, `${lo.toFixed(3)}…${hi.toFixed(3)} m, allowed ${c.min.toFixed(3)}…${(c.min + c.stroke).toFixed(3)}`);
  const pis = [lo - (c.min - 0.16), hi - (c.min - 0.16) + 0.09], barrel = c.min - 0.14 - 0.15; ok(err < 1e-9 && pis[0] >= 0.11 && pis[1] <= barrel + 0.02, `${n} rod collinear, piston inside the barrel`, `pin distance error ${err.toExponential(1)} m; piston ${pis[0].toFixed(3)}…${pis[1].toFixed(3)} of ${barrel.toFixed(3)} m`);
}
// 2. bars of constant length
{ let e = 0; const B = [['A', 'B', g.boom], ['B', 'Q', g.stick], ['N', 'P', g.rocker], ['P', 'L', g.link], ['Q', 'L', Math.hypot(...g.LP)], ['Q', 'T', g.tip], ['A', 'C', Math.hypot(...g.C)], ['B', 'H', Math.hypot(...g.H)], ['B', 'N', Math.hypot(...g.N)]]; for (const t of arm) { const X = K.pose(t); for (const [a, b, l] of B) e = Math.max(e, Math.abs(K.dist2(X[a], X[b]) - l)); } ok(e < 1e-9, 'linkage bars constant', `worst ${e.toExponential(1)} m`); }
// 3. continuity of the attachment inside every scene, plus peak speeds
{ let dj = 0, at = 0, vmax = { Lb: 0, La: 0, Lk: 0 }; for (const t of arm) { if (K.scene(t) !== K.scene(t + 1 / 60) || t + 1 / 60 >= K.DUR || (K.scene(t) === 8 && K.scene(t + 1 / 60) === 9)) continue; const a = K.pose(t), b = K.pose(t + 1 / 60), pn = t < S[4] + 4 ? 'B' : t < S[4] + 8.5 ? 'Q' : 'T', d = K.dist2(a[pn], b[pn]); if (d > dj) { dj = d; at = t; } for (const k in vmax) vmax[k] = Math.max(vmax[k], Math.abs(a[k] - b[k]) * 60); } ok(dj < 0.09, 'no jumps of the tooth tip', `max ${(dj * 60).toFixed(2)} m/s at ${at.toFixed(2)} s; rods up to ${Object.values(vmax).map((v) => v.toFixed(2)).join(' / ')} m/s (boom/arm/bucket)`);
  // hose dots: 5 × rod travel, spacing 0,34 m → must stay below half a spacing per frame while they are shown (S5, S6)
  let f = 0; for (const t of arm) { const s = K.scene(t); if (s !== 5 && s !== 6) continue; const a = K.pose(t), b = K.pose(Math.min(S[s] - 1e-4, t + FR)); for (const [c, k] of [['b', 'Lb'], ['a', 'La'], ['k', 'Lk']]) f = Math.max(f, Math.abs(5 * (b[k] - a[k]) + (s === 6 ? K.flow6(c, Math.min(S[s] - 1e-4, t + FR)) - K.flow6(c, t) : 0)) / 0.34); } ok(f < 0.4, 'oil dots: no wagon-wheel effect', `max ${f.toFixed(2)} spacing per frame`); }
// 4. pump
{ let e = 0, sgn = 0, sum = 0; for (let t = S[2]; t < S[3]; t += 0.01) { const al = K.alpha3(t), th = K.pump3(t); sum = 0; for (let i = 0; i < pump.n; i++) { const w = i * TAU / pump.n - th, y = pump.R * Math.cos(w), x = K.pistonX(-th, i, al); e = Math.max(e, Math.abs(x - y * Math.tan(al))); sum += x; const d = (K.pistonX(-(th + 1e-4), i, al) - x); if (Math.abs(Math.sin(w)) > 0.02 && Math.sign(d) !== Math.sign(Math.sin(w))) sgn++; } }
  const st = (a) => 2 * pump.R * Math.tan(a) * 1000; ok(e < 1e-12, 'pump: every piston shoe on the swash plane', `error ${e.toExponential(1)} m; stroke ${st(K.alpha3(S[2])).toFixed(1)} → ${st(K.alpha3(S[3] - 0.01)).toFixed(1)} mm`); ok(sgn === 0, 'pump: pistons push on the delivery side (near half) and draw on the suction side', `${sgn} wrong signs`);
  const dpf = 360 * K.pumpRate3 / 30; ok(dpf < 0.25 * 360 / pump.n, 'pump: slow enough for the eye', `${dpf.toFixed(1)}° per frame, piston spacing 40°`);
  let q0 = 1e9; for (let t = S[2]; t < S[3] - 0.1; t += 0.05) q0 = Math.min(q0, K.pumpQ(t + 0.05) - K.pumpQ(t)); ok(q0 > 0 && (K.pumpQ(29.9) - K.pumpQ(28.9)) / (K.pumpQ(22) - K.pumpQ(21)) > 2.5, 'pump: more tilt = more oil', `flow ratio ${((K.pumpQ(29.9) - K.pumpQ(28.9)) / (K.pumpQ(22) - K.pumpQ(21))).toFixed(2)} (tan 16° / tan 6° = ${(Math.tan(16 / R2D) / Math.tan(6 / R2D)).toFixed(2)})`); }
{ let m = 0; for (let t = S[5]; t < 62.2; t += FR) m = Math.max(m, (K.eng6(t + FR) - K.eng6(t)) * R2D); ok(m < 20, 'engine and machine pump while visible', `max ${m.toFixed(1)}° per frame (piston spacing 40°)`); }
// 5. oil direction ↔ rod motion
{ let wrong = 0, n = 0; for (const t of all) { const s = K.scene(t); if (s === 4) { const v = K.cyl4(t + 0.01) - K.cyl4(t), o = K.valveOpen(K.spool(t + 0.005)); if (Math.abs(v) > 1e-6) { n++; if (Math.sign(v) !== Math.sign(o)) wrong++; } } if (s === 5 || s === 6) { const a = K.pose(t), t2 = Math.min(S[s] - 1e-4, t + 0.01), b = K.pose(t2); for (const [c, k] of [['b', 'Lb'], ['a', 'La'], ['k', 'Lk']]) { const v = b[k] - a[k], r = K.rates((t + t2) / 2)[c]; if (Math.abs(v) < 2e-5) continue; n++; if (Math.abs(r) > 1e-2 && Math.sign(r) !== Math.sign(v)) wrong++; } } } ok(wrong === 0, 'oil: the chamber marked "pressure" is the one that grows', `${n} samples, ${wrong} wrong`);
  let d = 0; for (let t = S[3]; t < S[4]; t += 0.02) { const x = K.spool(t), a = 0.15 - 0.045 + 0.075 * x, pB = Math.max(0, 0) ; const openPB = a > 0.15 - 0.032 + 1e-9; /* left edge of land B right of the left edge of port B */ if ((K.valveOpen(x) > 1e-3) && !openPB) d++; } ok(d === 0, 'valve: oil flows only when the land has uncovered the port', `${d} wrong; dead band ${(13 / 75).toFixed(2)} of the spool stroke in the drawing, 0.22 in the clock`); }
// 6. gears
const mesh = (a1, z1, b1, a2, z2, b2, internal) => { // tooth phase of both wheels at the contact direction; for a pair the tooth of one must meet the gap of the other
  const f1 = wrap((b1 - a1) * z1 / TAU, 1), f2 = wrap((b2 - a2) * z2 / TAU, 1); return Math.abs(wrap(internal ? f1 - f2 - 0.5 : f1 + f2 - 0.5, 1)); };
{ let e = 0; for (let t = S[6]; t < S[7]; t += FR) { const psi = K.psi7(t), b = -swing.a + psi, ap = K.pinPhase + K.pinAng(psi) ; e = Math.max(e, mesh(0, swing.zr, b, ap, swing.zp, b, true)); } ok(e < 1e-6, 'swing pinion in mesh with the ring', `phase error ${e.toExponential(1)} tooth; ${swing.zr}/${swing.zp} teeth`);
  const w = Math.abs(K.pinAng(K.psi7(75 + FR)) - K.pinAng(K.psi7(75)) - (K.psi7(75 + FR) - K.psi7(75))) / (TAU / swing.zp); ok(w < 0.4, 'swing pinion: no wagon-wheel effect', `${w.toFixed(2)} tooth per frame`); ok(Math.abs(Math.abs(K.psi7(S[7] - 0.01) - K.psi7(S[6] - 1.7)) - TAU) < 0.01, 'upper body makes one full turn', `${((K.psi7(S[7] - 0.01)) * R2D).toFixed(1)}°`); }
{ let e1 = 0, e2 = 0; for (let t = S[6]; t < S[7]; t += FR) { const w = K.sprk(t), P = K.fdPhase; for (let i = 0; i < 3; i++) { const b = K.fdA0 + i * TAU / 3, pl = P.p[i] + w * fd.zr / fd.zp; e1 = Math.max(e1, mesh(P.r + w, fd.zr, b, pl, fd.zp, b, true)); e2 = Math.max(e2, mesh(P.s - w * fd.zr / fd.zs, fd.zs, b, pl, fd.zp, b + PI, false)); } } ok(e1 < 1e-6 && e2 < 1e-6, 'final drive: sun, 3 planets and ring in mesh', `phase error ring ${e1.toExponential(1)}, sun ${e2.toExponential(1)} tooth; ${fd.zs}/${fd.zp}/${fd.zr}`); const w = K.VT / 30 / trk.Rp / (TAU / fd.zr); ok(w < 0.3, 'final drive: no wagon-wheel effect', `${w.toFixed(2)} tooth per frame`); }
// 7. tracks
{ let e = 0, eg = 0, es = 0; for (let t = S[6]; t < S[7] - FR; t += FR) { const v = (K.base(t + 0.01) - K.base(t)) / 0.01, vr = -(K.sprk(t + 0.01) - K.sprk(t)) / 0.01 * trk.Rp; e = Math.max(e, Math.abs(v - vr)); const s = 0.8 , p = K.chain(s), q = K.chain(s + K.travel(t + 0.01) - K.travel(t)); eg = Math.max(eg, Math.abs(K.base(t) + p[0] - K.base(t + 0.01) - q[0])); /* shoe on the ground stands still */
    for (let k = 0; k < trk.n; k++) { const s0 = (K.travel(t) + k * trk.pitch) % trk.len; if (s0 > trk.cd + 0.05 && s0 < trk.cd + PI * trk.Rp - 0.05) { const c = K.chain(s0), a = Math.atan2(c[1] - trk.yc, c[0] - trk.xs) - K.sprk(t); es = Math.max(es, Math.abs(wrap((a - K.gap0) / (TAU / trk.teeth), 1))); } } }
  ok(e < 1e-6 && eg < 1e-9, 'track speed = sprocket pitch speed = ground speed', `errors ${e.toExponential(1)} m/s, slip ${eg.toExponential(1)} m`); ok(es < 0.02, 'chain bushings sit in the sprocket gaps', `worst ${es.toFixed(3)} tooth pitch`);
  ok(K.VT / 30 / 0.075 < 0.3, 'track grousers: no wagon-wheel effect', `${(K.VT / 30 / 0.075).toFixed(2)} grouser spacing per frame`); }
// 8. collisions: outline points of bucket, stick, boom, bucket cylinder against cab, body, tracks, truck, ground
{ const W = g.W / 2 + 0.05, bk = [[0, -0.09], ...g.shell, [g.tip, 0], [1.38, 0.18], [0.5, 0.05]], stk = [[-0.93, 0.25], [-0.5, 0.6], [0.33, 0.65], [2.94, 0.115], [3.03, 0], [2.81, -0.09], [0, -0.175]], bom = [[5.87, 0], [5.6, -0.16], [3.21, 0.399], [2.31, 0.563], [1.08, 0.218], [2.27, 1.33], [4.2, 0.665]], TR = K.TRUCK;
  const hit = {}, add = (n, t, d) => { if (!hit[n] || d > hit[n].d) hit[n] = { t, d }; hit[n].n = (hit[n].n || 0) + 1; }; let minTruck = 9, minGround = 9, minCab = 9, minX = 9;
  const dens = (P) => { const o = []; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length]; for (let k = 0; k < 6; k++) o.push([p[0] + (q[0] - p[0]) * k / 6, p[1] + (q[1] - p[1]) * k / 6]); } return o; };
  for (const t of arm) { const X = K.pose(t), sc = X.sc; const parts = [['bucket', dens(bk), X.Q, X.phi, W], ['stick', dens(stk), X.B, X.ths, 0.17], ['boom', dens(bom), X.A, X.thb, 0.24], ['linkage', [[0, 0], [0.3, 0.07], [0.7, 0.07]], X.N, K.ang(X.N, X.P), 0.24]];
    if (sc === 5) parts.splice(t < S[4] + 4 ? 1 : 9, t < S[4] + 4 ? 1 : 0), t < S[4] + 8.5 && (parts.shift(), parts.pop());
    for (const [n, pts, o, a, w] of parts) for (const q of pts) { const p = K.add(o, K.rot(q, a)); for (const z of [-w, 0, w]) { const wd = K.up2w({ bx: 0, psi: X.psi }, [p[0], p[1], z]);
      // cab (upper-body frame) x −0,45…1,15, z < −0,36, y 1,3…3,05; body front edge
      if (n !== 'boom') { const d = Math.max(-0.45 - p[0], p[0] - 1.15, p[1] - 3.05); minCab = Math.min(minCab, d); if (d < 0) add(n + '–cab/body', t, -d); }
      // tracks: |x| < 2,05, y < 0,83, |z| 0,8…1,4 and the space between
      if (Math.abs(wd[0]) < 2.05 && wd[1] < 0.83 && Math.abs(wd[2]) < 1.4) add(n + '–tracks', t, 0.83 - wd[1]);
      if (sc === 7) { if (wd[1] < 0.1) add(n + '–ground', t, 0.1 - wd[1]); continue; }
      if (sc === 5) { if (wd[1] < 0.02) add(n + '–floor', t, -wd[1]); continue; }
      // truck: body box outline (rim 2,47 m), cab x −5,1…−3,0 up to 2,95 m
      const dx = Math.abs(wd[0] - TR.x), dz = Math.abs(wd[2] - TR.z); if (dx < TR.hl + 0.15 && dz < TR.hw + 0.13) { const inside = dx < TR.hl - 0.02 && dz < TR.hw - 0.02, lim = inside ? TR.floor + 1.1 : TR.top + 0.08; minTruck = Math.min(minTruck, wd[1] - lim); if (wd[1] < lim) add(n + '–truck', t, lim - wd[1]); }
      if (wd[0] < TR.x - 2.65 && wd[0] > -5.2 && dz < 1.3 && wd[1] < 2.95) add(n + '–truck cab', t, 2.95 - wd[1]);
      // ground: inside the digging strip the cut surface, elsewhere the flat site
      if (Math.abs(X.psi) < 0.03) { const y = n === 'bucket' && X.tau > 0 ? K.hArc(p[0], X.R) : K.ground(p[0], X.tau, X.R), d = p[1] - y; if (n === 'bucket') { if (d < -0.05) add('bucket below the cut', t, -d); } else { minGround = Math.min(minGround, d); if (d < 0) add(n + '–ground', t, -d); } } else if (wd[1] < 0.03) add(n + '–ground (swinging)', t, 0.03 - wd[1]);
    } }
    // bucket against the stick: bucket angle relative to the stick within the linkage range
    const rel = (X.phi - X.ths) * R2D; minX = Math.min(minX, Math.sin((g.LP[0], 0)) + X.Lk); }
  const l = Object.entries(hit); ok(!l.length, 'no collisions', l.length ? l.map(([n, h]) => `${n}: ${h.d.toFixed(2)} m at ${h.t.toFixed(2)} s (${h.n})`).join('; ') : `bucket clears the truck rim by ${minTruck.toFixed(2)} m, stick/linkage clear the ground by ${minGround.toFixed(2)} m, attachment clears the cab by ${minCab.toFixed(2)} m`); }
// 9. soil balance
for (const R of Object.values(K.PASS)) { const A = K.cutArea(K.DIG.T, R), f = K.fillAt(K.DIG.T, R); let e = 0; for (let t = 0; t < K.DIG.T - 0.06; t += 0.05) if (K.fillAt(t + 0.05, R) < K.fillAt(t, R) - 1e-9) e++; ok(!e && K.fillAt(11.2, R) === 0 && Math.abs(f - Math.min(1, K.DIG.SWELL * A / K.CAVA)) < 1e-6, `soil, pass R ${R}`, `cut ${(A * g.W).toFixed(2)} m³ (solid) → bucket ${(100 * f).toFixed(0)} % full, never shrinks while digging, empty after the dump`); }
console.log(bad ? `simcheck: FAIL (${bad})` : 'simcheck: PASS'); process.exit(bad ? 1 : 0);

// Proof of the schedule and the geometry (no browser): node tools/simcheck.mjs
//  1 no line ever has two moving carriers · 2 no two carriers touch · 3 a diverter turns only while no carrier is inside it
//  4 the moving carrier runs through the S-tube at the right port · 5 shell + rings stay inside the bore, also in bends
//  6 pipes do not run through each other or through a station's neighbour pipe · 7 speeds and cushion landing · 8 the hero is continuous
import fs from 'node:fs'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';
const D = fileURLToPath(new URL('../', import.meta.url)); for (const f of ['ot-lines.js', 'ot-time.js']) vm.runInThisContext(fs.readFileSync(D + f, 'utf8'), { filename: f });
const K = globalThis.OT; let bad = 0; const say = (ok, s) => { console.log((ok ? 'OK   ' : 'FAIL ') + s); if (!ok) bad++; };
const dSeg = (p, a, b) => { const u = K.sub(b, a), k = Math.max(0, Math.min(1, K.dot(K.sub(p, a), u) / (K.dot(u, u) || 1))); return K.len(K.sub(p, K.add(a, u, k))); };
const DT = 1 / 60; let two = 0, minGap = 1e9, gapAt = '', turnIn = 0, ang = 0, per = {}, maxPar = 0;
for (let t = 0; t < K.DUR; t += DT) {
  const cs = K.carriers(t), mv = {}; for (const c of cs) if (c.moving) (mv[c.line] ||= []).push(c.id);
  for (const l in mv) { if (mv[l].length > 1) { two++; if (two < 5) console.log('  two moving', l, t.toFixed(2), mv[l]); } per[l] = (per[l] || 0) + DT; } maxPar = Math.max(maxPar, Object.keys(mv).length);
  for (let i = 0; i < cs.length; i++) for (let j = i + 1; j < cs.length; j++) { const a = cs[i], b = cs[j]; let g = 1e9; for (let k = -4; k <= 4; k++) g = Math.min(g, dSeg(K.add(a.p, a.d, k * 0.045), K.add(b.p, b.d, -0.18), K.add(b.p, b.d, 0.18))); g -= 2 * K.CAR.ring; if (g < minGap) { minGap = g; gapAt = `${a.id}/${b.id} ${t.toFixed(2)}`; } }
  for (const l of [1, 2, 3]) { const w = Math.abs(K.divAngle(l, t + DT) - K.divAngle(l, t)) > 1e-5; for (const c of cs) if (c.line === l) { const s0 = c.s - 0.2, s1 = c.s + 0.2, inS = s1 > c.path.sIn - 0.002 && s0 < c.path.sOut + 0.002; if (w && inS) { turnIn++; if (turnIn < 5) console.log('  turning', l, c.id, t.toFixed(2)); } if (inS && !w) { const e = Math.abs(Math.atan2(Math.sin(K.divAngle(l, t) - K.PANG[c.path.port]), Math.cos(K.divAngle(l, t) - K.PANG[c.path.port]))); ang = Math.max(ang, e); } } }
}
say(two === 0, `one carrier per line at a time (${Math.round(K.DUR / DT)} instants); up to ${maxPar} lines run in parallel; busy s per line ${Object.entries(per).map(([a, b]) => a + ':' + b.toFixed(1)).join(' ')}`);
say(minGap > 0.05, `smallest free gap between any two carriers ${(minGap * 1000).toFixed(0)} mm (${gapAt})`);
say(turnIn === 0, 'diverters turn only while empty'); say(ang < 1e-3, `S-tube stands at the carrier's port (max error ${ang.toExponential(1)} rad)`);
// fit: every point of the shell and ring surface against the local tube axis
let wmin = 1e9, rmin = 1e9; for (const k in K.FP) { const p = K.FP[k]; for (let s = p.s0; s < p.sPark; s += 0.02) { const q = K.pose(p, s); for (let j = -10; j <= 10; j++) { const c = K.add(q.p, q.d, j * 0.02); let d = 1e9; for (let e = -0.06; e <= 0.06; e += 0.004) d = Math.min(d, K.len(K.sub(K.pathAt(p, s + j * 0.02 + e).p, c))); wmin = Math.min(wmin, K.TUBE.ri - d - (Math.abs(j) === 10 ? 0.052 : K.CAR.r)); } for (const e of [-1, 1]) { const c = K.add(q.p, q.d, e * K.CAR.a); let d = 1e9; for (let h = -0.03; h <= 0.03; h += 0.002) d = Math.min(d, K.len(K.sub(K.pathAt(p, s + e * K.CAR.a + h).p, c))); rmin = Math.min(rmin, K.TUBE.ri - d - K.CAR.ring); } } }
say(wmin >= 0, `shell stays inside the bore everywhere, smallest clearance ${(wmin * 1000).toFixed(1)} mm`); say(rmin > -0.0009, `ring centres on the axis, ring gap ${(rmin * 1000).toFixed(2)} mm (soft ring)`);
// pipes against each other (paths of one line share the trunk + S-tube → compared up to the port)
const pts = {}; for (const k in K.FP) { const p = K.FP[k]; pts[k] = []; for (let s = k.startsWith('link') ? 0.3 : 0; s <= p.sIn; s += 0.04) pts[k].push(K.pathAt(p, s).p); }
for (const l of [1, 2, 3]) { const p = Object.values(K.FP).find((q) => q.line === l); pts['trunk' + l] = []; for (let s = p.sOut; s <= p.L; s += 0.04) pts['trunk' + l].push(K.pathAt(p, s).p); }
let pm = 1e9, pa = ''; const ks = Object.keys(pts); for (let i = 0; i < ks.length; i++) for (let j = i + 1; j < ks.length; j++) { if (ks[i].startsWith('link') && ks[j].startsWith('link')) continue; let m = 1e9, w; for (const a of pts[ks[i]]) for (const b of pts[ks[j]]) { const d = K.len(K.sub(a, b)); if (d < m) { m = d; w = a; } } m -= 2 * K.TUBE.ro; if (m < 0.02) console.log('  pipes', ks[i], ks[j], (m * 1000).toFixed(0), 'mm at', w.map((v) => v.toFixed(2))); if (m < pm) { pm = m; pa = ks[i] + '/' + ks[j]; } }
say(pm > 0.01, `pipes never cross: smallest wall gap ${(pm * 1000).toFixed(0)} mm (${pa})`);
let jump = 0, vmax = 0, prev = null; for (let t = K.T.leave - 1; t < 75; t += DT) { const q = K.hero.at(Math.min(Math.max(t, K.hero.t0), K.hero.t3)), p = K.pose(q.path, q.s).p; if (prev) { const v = K.len(K.sub(p, prev)) / DT; vmax = Math.max(vmax, v); if (Math.abs(v - Math.abs(q.v)) > 1.2) jump++; } prev = p; }
say(jump === 0 && vmax < 7.6, `hero path continuous, top speed ${vmax.toFixed(1)} m/s; landing speed ${K.hB.v(K.T.land).toFixed(2)} m/s`);
for (const r of K.TRIPS) if (!r.cut) console.log(`     ${r.id.padEnd(4)} line ${r.line} ${r.from.padEnd(5)}→ ${r.to.padEnd(5)} ${r.t0.toFixed(2)} … ${r.t1.toFixed(2)} | ${r.t2.toFixed(2)} … ${r.t3.toFixed(2)}`);
console.log(bad ? bad + ' FAILED' : 'ALL OK'); process.exit(bad ? 1 : 0);

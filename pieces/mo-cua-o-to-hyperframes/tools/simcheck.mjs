// Physics and geometry checks on mc-time.js (no browser). usage: node tools/simcheck.mjs      The mesh checks are in tools/simcheck3d.cjs
import fs from 'node:fs'; import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../mc-time.js', import.meta.url), 'utf8')); const K = MC, V = K.V; let bad = 0;
const ok = (n, c, s = '') => { if (!c) bad++; console.log((c ? 'ok   ' : 'FAIL ') + n + (s !== '' ? ': ' + s : '')); }, near = (a, b, e) => Math.abs(a - b) <= e, f = (x, d = 2) => (+x).toFixed(d);
// 1. numbers of the narration
ok('40 km/h = about 11 m per second', near(K.V40, 11.1, 0.05), f(K.V40));
ok('distance in the 1 s reaction', near(K.brakeDist(K.REACT), 11.1, 0.1), f(K.brakeDist(1)) + ' m');
const tot = K.brakeDist(20); ok('braking about 10 m, total more than 20 m', near(tot - K.V40, 10, 0.05) && tot > 20, f(tot - K.V40) + ' + ' + f(K.V40) + ' = ' + f(tot) + ' m at ' + f(K.DEC) + ' m/s²');
ok('brake curve never goes back', (() => { let p = -1; for (let t = 0; t < 6; t += 0.01) { const d = K.brakeDist(t); if (d < p - 1e-9) return false; p = d; } return true; })());
ok('door 8 m ahead is reached before the reaction ends', K.THIT < K.REACT && near(K.THIT, 0.72, 0.005), f(K.THIT) + ' s ("chỉ một giây nữa")');
ok('door is fully open at contact', K.swing(K.THIT) === K.DOOR.max, f(K.DOOR.max / K.DEG, 0) + '°, sticks out ' + f(K.doorOut(K.DOOR.max)) + ' m (source 0.90–1.05)');
ok('the bike\'s line runs into the open door', K.BIKE.x > K.SIDE - K.doorOut(K.DOOR.max), 'tyre is ' + f(K.SIDE - K.BIKE.x) + ' m from the car');
// 2. crash: positions against time and speed
{ let gapMin = 9, gapAfter = 0, back = 0, thBack = 0, dv = 0, p = null; const h = 0.001;
  for (let t = -0.5; t < 1.6; t += h) { const s = K.crash(t), tip = s.bike.z - K.BIKE.L2, g = tip - K.doorFace(s.th, ...K.wheelX(K.BIKE.x)); gapMin = Math.min(gapMin, g); if (t > K.THIT) gapAfter = Math.max(gapAfter, Math.abs(g));
    if (p) { if (s.bike.z > p.bike.z + 1e-9) back++; if (s.th < p.th - 1e-9) thBack++; dv = Math.max(dv, Math.abs((p.bike.z - s.bike.z) / h - (p.bike.v + s.bike.v) / 2)); } p = s; }
  ok('bike moves at the stated speed (crash)', dv < 0.6, 'largest difference ' + f(dv, 3) + ' m/s'); ok('bike never moves backwards, door never swings back', !back && !thBack);
  ok('tyre never enters the door', gapMin > -0.004, 'smallest gap ' + f(gapMin * 1000, 1) + ' mm'); ok('tyre stays on the door after contact', gapAfter < 0.012, 'largest gap ' + f(gapAfter * 1000, 1) + ' mm; door pushed to ' + f(p.th / K.DEG, 0) + '°, bike ' + f(K.ZHIT + K.BIKE.L2 - p.bike.z) + ' m further'); }
// 3. swerve
{ let clr = 9, back = 0, dv = 0, p = null, carGap = 9; const h = 0.002;
  for (let t = 0; t < 2.8; t += h) { const s = K.swerve(t), b = s.bike, D = K.doorPt([0, 0, K.DOOR.L], s.th), tip = K.CAR.x + D[0]; if (Math.abs(b.z - D[2]) < 1.0) clr = Math.min(clr, tip - (b.x + K.BIKE.bar + 0.05)); carGap = Math.min(carGap, s.car2.z - 2.2 - (b.z + 0.95));
    if (p) { if (b.z > p.bike.z + 1e-9 || s.car2.z > p.car2.z + 1e-9) back++; dv = Math.max(dv, Math.abs((p.bike.z - b.z) / h - (b.v + p.bike.v) / 2)); } p = s; }
  ok('swerve: bike passes beside the door', clr > 0, f(clr) + ' m clearance'); ok('swerve: speed matches, nothing goes back', dv < 0.05 && !back, f(dv, 3)); ok('swerve: second car does not touch the rider in the shown part', carGap > 1, 'smallest gap ' + f(carGap) + ' m');
  const s = K.swerve(2.63); ok('swerve: rider lies in the path of the second car', s.bike.x < K.ROAD.park && Math.abs(s.bike.x - s.car2.x) < 1.8, 'x ' + f(s.bike.x) + ' / car ' + f(s.car2.x)); }
// 4. every shot: everything on the road drives to −z only, wheels turn with the distance, camera stays out of heads
{ let any = 0; for (const S of K.SHOTS) { let b = 0, w = 0, p = null, head = 9;
  for (let i = 0; i <= 60; i++) { const s = S.at(i / 60); for (const k of ['bike', 'car2']) if (p && s[k] && p[k]) { if (s[k].z > p[k].z + 1e-9) b++; if (k === 'bike' && Math.abs((s.bike.dist - p.bike.dist) - (p.bike.z - s.bike.z)) > 0.02) w++; }
    if (s.drv && !s.eye) head = Math.min(head, V.len(V.sub(s.cam.pos, K.carW(s.drv.head)))); p = s; }
  if (b || w || head < 0.24) { any++; ok(S.id, false, `back ${b}, wheel ${w}, camera to head ${f(head)}`); } }
ok('all shots: no vehicle moves back, wheel turn = distance, camera ≥ 0.24 m from the driver\'s head', !any, K.SHOTS.length + ' shots'); }
{ let m = 0, a = 0, p = null, q = null; const M = K.SHOTS.find((s) => s.id === 'move'); for (let i = 0; i <= 180; i++) { const c = M.at(i / 180).cam, d = V.nrm(V.sub(c.tgt, c.pos)); if (p) { m = Math.max(m, V.len(V.sub(c.pos, p)) * 30); a = Math.max(a, Math.acos(Math.min(1, V.dot(d, q))) / K.DEG * 30); } p = c.pos; q = d; } console.log(`info camera move over 6 s: up to ${f(m, 1)} m/s and ${f(a, 0)}°/s`); }
// 5. arms reach
for (const [n, P] of [['driver near', K.driver({ nearHand: 1 })], ['driver far', K.driver({ farHand: 1, k: 1 })], ['driver far, k 0.75', K.driver({ farHand: 1, k: 0.75, look: 0.3 })], ['driver far, door ajar 13°', K.driver({ farHand: 1, k: 1, th: 13 * K.DEG })], ['rear passenger far', K.rear({ farHand: 1, k: 0.85, look: 0.55 })]]) {
  const r = [0, 1].map((i) => V.len(V.sub(P.hands[i].p, P.sh[i]))), mx = K.ARM.up + K.ARM.fore; ok('arm length: ' + n, r.every((x) => x < mx - 0.004), r.map((x) => f(x, 3)).join(' / ') + ' of ' + f(mx, 3)); }
{ const a = K.driver({ nearHand: 1 }), b = K.driver({ farHand: 1, k: 1 }); ok('near hand: head and shoulders forward; far hand: both turn back to the left', a.headYaw === 0 && a.torsoYaw === 0 && b.headYaw > 90 * K.DEG && b.torsoYaw > 30 * K.DEG, `head ${f(b.headYaw / K.DEG, 0)}°, shoulders ${f(b.torsoYaw / K.DEG, 0)}°`); }
// 6. mirror
{ const a = K.groundStrip(4.01), b = K.groundStrip(20.01); ok('mirror adjusted as UN R46 asks: ≥ 1 m of road at 4 m, ≥ 4 m at 20 m', K.SIDE - a[1] >= 1 && K.SIDE - b[1] >= 4 && a[0] > K.SIDE - 0.1, f(K.SIDE - a[1]) + ' and ' + f(K.SIDE - b[1]) + ' m'); }
ok('bike 8–13 m back shows whole in the mirror (blind2)', [8, 9, 11, 13].every((z) => K.bikeSeen(K.BIKE.x, z) === 1)); { const s = K.SHOTS.find((q) => q.id === 'blind2b').at(0.5).bike; ok('bike in the blind-area picture is mostly out of the mirror', K.bikeSeen(s.x, s.z) <= 0.3, `${f(K.bikeSeen(s.x, s.z) * 100, 0)} % seen, centre ${f(s.z)} m behind the middle of the car`); }
// 7. rider's distance
{ const s = K.SHOTS.find((q) => q.id === 'rider1').at(0.5).bike, d = K.SIDE - s.x - K.BIKE.bar; ok('rider keeps more than 1 m, beyond a fully open door', d > 1 && d > K.doorOut(K.DOOR.max), f(d) + ' m from handlebar end to car'); }
console.log(bad ? bad + ' FAILED' : 'simcheck: PASS'); process.exit(bad ? 1 : 0);

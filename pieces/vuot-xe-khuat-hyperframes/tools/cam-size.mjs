// usage: node tools/cam-size.mjs A B step — on-screen width/height (px) of the car's and bike's boxes + rider screen point
import fs from 'node:fs'; import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../vx-time.js', import.meta.url), 'utf8'));
const K = globalThis.VX; const [a, b, st] = process.argv.slice(2).map(Number);
const box = (c, v, hx, hz, h) => { const o = [], y0 = v.y || 0, cs = Math.cos(v.a), sn = Math.sin(v.a); for (const dx of [-hx, hx]) for (const dz of [-hz, hz]) for (const y of [y0, y0 + h]) { const s = K.project(c, [v.x + dx * cs + dz * sn, y, v.z - dx * sn + dz * cs]); if (s[2] > 0.3) o.push(s); } return o; };
const ext = (P) => { if (P.length < 8) return 'partly behind'; const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]); return `x ${Math.min(...xs).toFixed(0)}–${Math.max(...xs).toFixed(0)} y ${Math.min(...ys).toFixed(0)}–${Math.max(...ys).toFixed(0)} (w ${(Math.max(...xs) - Math.min(...xs)).toFixed(0)})`; };
for (let t = a; t <= b + 1e-6; t += st) { const c = K.cams(t).main, s = K.state(t); console.log(t.toFixed(2), 'car', ext(box(c, s.car, 0.87, 2.2, 1.47)), '| bike', ext(box(c, s.bike, 0.35, 0.96, 1.7))); }

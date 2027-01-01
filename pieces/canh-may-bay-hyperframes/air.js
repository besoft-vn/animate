// Visible air: soft streaks that follow computed streamlines (cb-geo.js) round the wing, flap, tail, aileron, rudder and the flat hand; path trail; cross-wind.
import * as THREE from 'three';
import { prng } from './engine.js';
const K = window.CB, W = window.WG, { V, lerp, clamp, ss } = K, frac = (x) => x - Math.floor(x);
const mat = () => new THREE.ShaderMaterial({ transparent: true, side: THREE.DoubleSide, depthWrite: false, toneMapped: false,
  vertexShader: `attribute vec3 pa, pb; attribute vec4 col; attribute float wid; varying vec4 vC; varying vec2 vQ; varying float vR;
    void main() { vec4 A = modelViewMatrix * vec4(pa, 1.0), B = modelViewMatrix * vec4(pb, 1.0); vec3 d = B.xyz - A.xyz; float L = length(d); vec3 mid = 0.5 * (A.xyz + B.xyz);
      vec3 dir = L > 1e-6 ? d / L : vec3(1.0, 0.0, 0.0); vec3 side = cross(dir, normalize(mid)); float sl = length(side); side = sl > 1e-4 ? side / sl : vec3(0.0, 1.0, 0.0);
      float w = max(wid, 0.0009 * -mid.z); vec3 up = normalize(cross(side, normalize(mid))); float along = L * 0.5 * sl;
      vec3 p = mid + up * (position.x * 2.0 - 1.0) * along + side * position.y * w; vC = col; vR = along / w; vQ = vec2((position.x * 2.0 - 1.0) * vR, position.y);
      gl_Position = projectionMatrix * vec4(p, 1.0); if (col.a < 0.004 || mid.z > -0.05) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`,
  fragmentShader: `varying vec4 vC; varying vec2 vQ; varying float vR; void main() { float r = abs(vQ.y); float a = vC.a * (1.0 - smoothstep(0.35, 1.0, r)); if (a < 0.01) discard; gl_FragColor = vec4(vC.rgb, a); }` });
class Ribbons { constructor(parent, n, order = 5) { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); this.A = [3, 3, 4, 1].map((k) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(n * k), k); a.setUsage(THREE.DynamicDrawUsage); return a; }); ['pa', 'pb', 'col', 'wid'].forEach((k, i) => g.setAttribute(k, this.A[i])); g.instanceCount = 0; this.n = n; this.g = g; this.m = new THREE.Mesh(g, mat()); this.m.frustumCulled = false; this.m.renderOrder = order; parent.add(this.m); this.i = 0; }
  begin() { this.i = 0; } add(a, b, c, al, w) { if (this.i >= this.n || al < 0.004) return; const i = this.i++; this.A[0].setXYZ(i, ...a); this.A[1].setXYZ(i, ...b); this.A[2].setXYZW(i, c[0], c[1], c[2], al); this.A[3].setX(i, w); } end() { this.g.instanceCount = this.i; this.m.visible = this.i > 0; for (const a of this.A) a.needsUpdate = true; } }
const BLUE = [0.52, 0.84, 1.0], PALE = [0.80, 0.94, 1.0], DEEP = [0.05, 0.42, 1.0], DEEP2 = [0.20, 0.62, 1.0];      // deep blue: outside, in front of bright ground and white paint
// families of solutions; `at(k)` mixes two neighbours, so the air follows a moving surface
const fam = (ks, f) => { const S = ks.map((k) => { const o = f(k), cl = W.solve(W.section(o)).cl; return W.streams({ ...o, down: W.DOWN * cl }); }); return (k) => { let i = 0; while (i < ks.length - 2 && k > ks[i + 1]) i++; return [S[i], S[i + 1], clamp((k - ks[i]) / (ks[i + 1] - ks[i]))]; }; };
const DEG = K.DEG, A7 = 7 * DEG;
export const FAM = {
  flap: fam([0, 0.33, 0.66, 1], (k) => ({ alpha: A7, flap: k, rows: 31, y0: -1.5, y1: 1.05, t: W.TH(9) })),
  hand: fam([0, 7, 14, 20], (k) => ({ flat: 1, alpha: k * DEG, tw: 0, cam: 0, rows: 17, y0: -0.80, y1: 0.80 })),
  tail: fam([-10, 0, 11, 22], (k) => ({ alpha: 0.5 * DEG, hinge: [W.ELEV.x, k * DEG], cam: 0, tw: 0, t: 0.095, rows: 11, y0: -0.45, y1: 0.45 })),
  ail: fam([-22, -11, 0, 11, 22], (k) => ({ alpha: 3.6 * DEG, hinge: [W.AIL.x, k * DEG], t: W.TH(12.3), rows: 11, y0: -0.45, y1: 0.45 })),
  rud: fam([-18, -9, 0, 9, 18], (k) => ({ alpha: 0, hinge: [0.74, k * DEG], cam: 0, tw: 0, t: 0.1, rows: 13, y0: -0.6, y1: 0.6 })),
};
const mixAt = (q, r, u) => { const a = W.along(q[0], r, u), b = W.along(q[1], r, u); return [lerp(a[0], b[0], q[2]), lerp(a[1], b[1], q[2])]; };
export function buildAir(scene, ac, room) {
  const inA = new Ribbons(ac, 9000), inR = new Ribbons(room, 5200), inW = new Ribbons(scene, 1400, 4), r0 = prng(41), RND = Array.from({ length: 4000 }, () => [r0(), r0(), r0()]);
  // streaks of one section on a set of layers: map(x, y, layer) → point of the parent frame; x1: where the picture of the air ends (chords)
  function flow(R, q, map, layers, ph, o) { const rows = q[0].rows, N = W.NTM - 1, per = o.per || 5, SEG = 4, len = o.len || 3.4; let j = 0;
    for (const [z, al] of layers) for (let r = 0; r < rows; r++) for (let k = 0; k < per; k++) { const d = RND[j++ % 4000], u = frac((k + 0.75 * d[0]) / per + ph) * N, e = (x) => clamp((x - W.X0) / 0.5) * (1 - clamp((x - (o.x1 - 0.7)) / 0.7)); let p = null; for (let s = 0; s <= SEG; s++) { const us = u - len * (1 - s / SEG), c = us < 0 ? null : mixAt(q, r, us); if (c && p) R.add(map(p[0], p[1], z), map(c[0], c[1], z), o.deep ? (d[2] < 0.3 ? DEEP2 : DEEP) : d[2] < 0.3 ? PALE : BLUE, al * o.a * e(c[0]) * (0.25 + 0.75 * s / SEG) * (0.55 + 0.45 * d[1]), o.w * (0.7 + 0.6 * d[2])); p = c; } } }
  // the same air as whole lines in even layers: the path of every row, tiled with pieces that travel along it; brighter pieces show the speed
  function lines(R, q, map, layers, ph, o) { const rows = q[0].rows, N = W.NTM - 1, M = o.m || 56, e = (x) => clamp((x - W.X0) / 0.4) * (1 - clamp((x - (o.x1 - 0.8)) / 0.8)), sh = ph * M, n0 = Math.floor(sh), fr = sh - n0, PER = o.per || 14, C = o.deep ? [DEEP, DEEP2] : [BLUE, PALE];
    for (const [z, al] of layers) for (let r = 0; r < rows; r++) { let p = null, xp = 0; for (let k = -1; k <= M; k++) { const u = (k + fr) / M * N, c = u < 0 || u > N ? null : mixAt(q, r, u), id = ((k - 1 - n0) % PER + PER) % PER, d = Math.min(id, PER - id), hot = Math.exp(-d * d / 3); if (c && p && p[2]) { const x = c[0]; R.add(map(p[0], p[1], z), map(c[0], c[1], z), C[hot > 0.5 ? 1 : 0], al * o.a * e(x) * (o.base + (1 - o.base) * hot), o.w * (1 + 0.55 * hot)); } p = c ? [c[0], c[1], 1] : null; void xp; } } }
  // wind frame of a section (chord 1, air from −x) → frame of the aircraft, for a chord line turned nose up by al
  const back = (x, y, al) => [x * Math.cos(al) - y * Math.sin(al), x * Math.sin(al) + y * Math.cos(al)], onWing = (al) => (x, y, z) => { const [a, b] = back(x, y, al), q = Math.abs(z), c = W.CH(q); return [W.LE(q) + a * c, W.WY(q) + b * c, z]; };
  const tailMap = (x, y, z) => { const [a, b] = back(x, y, 0.5 * DEG), q = W.HZ(Math.abs(z)); return [q.le + a * q.c, q.y + b * q.c, z]; }, rudMap = (x, y, h) => { const f = W.FIN(h); return [f.le + x * f.c, h, y * f.c]; };
  const ph = (t, v) => t * v / (W.DT * (W.NTM - 1));      // share of the whole path covered in time t
  function pose(q) { const { id, t, F, X } = q, a = X.air; inA.begin(); inR.begin(); inW.begin();
    if (id === 'w1' || id === 'f2') lines(inA, FAM.flap(F.flap), onWing(A7), [[9.70, 1]], ph(t, K.AIRV.sec), { a: a.sec, w: 0.0125, x1: 2.9, base: 0.42, per: 12 });
    if (a.tail) lines(inA, FAM.tail(F.elev / DEG), tailMap, [[3.4, 0.9]], ph(t, K.AIRV.tail), { a: 1, w: 0.014, x1: 2.4, deep: 1, base: 0.40 });
    if (a.ail > 0.01) { const c = q.cam.loc[2] > 0; lines(inA, FAM.ail((c ? F.ailL : F.ailR) / DEG), onWing(3.6 * DEG), [[c ? 11.3 : -11.3, 0.9]], ph(t, K.AIRV.ail), { a: a.ail, w: 0.011, x1: 2.6, deep: 1, base: 0.40 }); }
    if (a.rud) lines(inA, FAM.rud(F.rud / DEG), rudMap, [[9.0, 1]], ph(t, K.AIRV.rud), { a: 1, w: 0.045, x1: 2.4, deep: 1, base: 0.45 });
    if (X.room) { const h = K.handAt(t), d = h.tilt, c = 2 * K.HAND.l, on = ss(t, K.S0('hd') + 0.15, K.S0('hd') + 0.7); lines(inR, FAM.hand(d / DEG), (x, y, z) => [h.mid[0] - (x - 0.5 * Math.cos(d)) * c, h.mid[1] + (y + 0.5 * Math.sin(d)) * c, K.HAND.z + z], [[-0.050, 1]], ph(t, 1.0), { a: on, w: 0.0016, deep: 1, x1: 2.9, base: 0.45 }); }
    // trail: the path that the aircraft has flown, as a thin band behind the tail
    if (X.trail) { const s = (id === 'u3' || id === 'd2' || id === 'y4' ? K.S0(id) : K.S0('t1')) - 0.6, n = 70; let p = null; for (let i = 0; i <= n; i++) { const c = K.a2w(K.fly(q.S.sim, lerp(s, t, i / n)), [30.5, 3.0, 0]); if (p) inW.add(p, c, [1.0, 0.82, 0.36], 0.95 * clamp(i / n / 0.25), id === 't2' ? 0.55 : 0.30); p = c; } }
    if (X.ahead) { const r = F.v * F.v / 9.81 / Math.tan(F.phi), on = ss(t, K.S0('t2') + 0.2, K.S0('t2') + 0.8); let p = null; for (let i = 0; i <= 90; i++) { const a = (40 + i * 14) / r, h = F.psi + a, c = [F.pos[0] - r * (Math.sin(h) - Math.sin(F.psi)), F.pos[1], F.pos[2] - r * (Math.cos(h) - Math.cos(F.psi))]; if (p && i % 3) inW.add(p, c, [1.0, 0.82, 0.36], 0.9 * on, 0.55 + i * 0.012); p = c; } }      // the circle that it goes on flying
    // cross-wind over the runway: the streaks lie in the world and drift from the left (+z) to the right (−z)
    if (a.cross) { const x0 = F.pos[0], L = 120; for (let i = 0; i < 260; i++) { const d = RND[i], x = x0 - 62 + frac(d[0] - (x0 - 62) / L) * L, z = 34 - frac(d[1] + t * 0.30) * 68, y = 0.6 + 9.5 * RND[i + 300][0], al = clamp((34 - Math.abs(z)) / 9) * clamp((x - x0 + 62) / 15) * clamp((58 - x + x0) / 15); inW.add([x, y, z + 3], [x, y, z], i % 3 ? BLUE : PALE, 0.72 * al, 0.05); } }
    inA.end(); inR.end(); inW.end(); }
  return { pose, inA, inR, inW };
}

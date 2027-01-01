// Visible air: soft streaks that follow computed streamlines (cb-geo.js) round the wing, flap, tail, aileron, rudder and the flat hand; path trail; cross-wind.
import * as THREE from 'three';
import { prng } from './engine.js';
import { outline } from './plane.js';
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
// the section as it is drawn (same outline as the mesh) in the wind frame: the air is solved round exactly what is seen. le, y0, c: nose and chord in the aircraft frame
function drawn(kind, at, k, al) { const O = outline(kind, at, k), [le, yy, c] = kind === 'rud' ? [W.FIN(at).le, 0, W.FIN(at).c] : kind === 'tail' ? [W.HZ(at).le, W.HZ(at).y, W.HZ(at).c] : [W.LE(at), W.WY(at), W.CH(at)]; return solvable(O, le, yy, c, al); }
function solvable(O, le, yy, c, al) { const N = 42, ca = Math.cos(al), sa = Math.sin(al);
  const side = (A) => { const Q = A.map((p) => { const a = (p[0] - le) / c, b = (p[1] - yy) / c; return [a * ca + b * sa, b * ca - a * sa]; }), s = [0]; for (let i = 1; i < Q.length; i++) s.push(s[i - 1] + Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1])); let j = 0, R = []; for (let i = 0; i <= N; i++) { const d = s[s.length - 1] * (0.5 - 0.5 * Math.cos(Math.PI * i / N)); while (j < s.length - 2 && s[j + 1] < d) j++; const w = clamp((d - s[j]) / Math.max(1e-9, s[j + 1] - s[j])); R.push([lerp(Q[j][0], Q[j + 1][0], w), lerp(Q[j][1], Q[j + 1][1], w)]); }
    for (let n = 0; n < 2; n++) R = R.map((p, i) => (i < 4 || i > N - 2 ? p : [0, 1].map((h) => (R[i - 1][h] + 2 * p[h] + R[i + 1][h]) / 4))); return R; };
  const u = side(O.U), l = side(O.L), P = [...l.slice().reverse(), ...u.slice(1)]; P[0] = [P[0][0], P[0][1] - 0.0008]; P[P.length - 1] = [P[P.length - 1][0], P[P.length - 1][1] + 0.0008]; return P; }
// outline of the hand: along it from the finger tips (+, metres from its middle) to the wrist, height of the upper and the lower side, measured on the model; the last point is a short fairing on the arm
const HX = [0.098, 0.094, 0.08, 0.06, 0.04, 0.02, 0, -0.04, -0.06, -0.10, -0.17], HU = [-0.020, -0.014, -0.009, -0.001, 0.005, 0.009, 0.012, 0.016, 0.022, 0.024, 0], HL = [-0.020, -0.026, -0.030, -0.027, -0.020, -0.014, -0.012, -0.017, -0.022, -0.024, 0];
const handP = (al) => solvable({ U: HX.map((a, i) => [0.5 - a / 0.19, HU[i] / 0.19]), L: HX.map((a, i) => [0.5 - a / 0.19, HL[i] / 0.19]) }, 0, 0, 1, al);
export const FAM = {
  flap: fam([0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 1], (k) => ({ P: drawn('flap', 9.6, k, A7), off: 1.9, rows: 31, y0: -1.5, y1: 1.05, t: W.TH(9) })),
  hand: fam([0, 7, 14, 20], (k) => ({ P: handP(k * DEG), rows: 15, even: 1, y0: -0.90, y1: 0.80 })),
  tail: fam([-10, 0, 11, 22], (k) => ({ P: drawn('tail', 3.4, k * DEG, 0.5 * DEG), rows: 11, y0: -0.45, y1: 0.45 })),
  ail: fam([-22, -16.5, -11, -5.5, 0, 5.5, 11, 16.5, 22], (k) => ({ P: drawn('ail', 13.2, k * DEG, 3.6 * DEG), rows: 12, rel: 1, off: 0.9, y0: -0.54, y1: 0.54 })),
  rud: fam([-18, -9, 0, 9, 18], (k) => ({ P: drawn('rud', 9, k * DEG, 0), rows: 13, y0: -0.6, y1: 0.6 })),
};
const mixAt = (q, r, u) => { const a = W.along(q[0], r[0], u), b = W.along(q[1], r[1], u); return [lerp(a[0], b[0], q[2]), lerp(a[1], b[1], q[2])]; };
export function buildAir(scene, ac, room) {
  const self = { log: null };      // simcheck sets an array here to read the drawn lines: [row, above?, from, to, strength]
  const inA = new Ribbons(ac, 13000), inR = new Ribbons(room, 7000), inW = new Ribbons(scene, 1400, 4), r0 = prng(41), RND = Array.from({ length: 4000 }, () => [r0(), r0(), r0()]);
  // keeps a line outside a drawn outline: nothing nearer than m, a soft transition up to 2 m. U rows stay above, L rows below
  const guard = (O, m) => Object.assign(push(O, m), { near: push(O, m * 0.6) });      // near: last safety after the line has been smoothed
  function push(O, m) { const ue = O.U[O.U.length - 1], le = O.L[O.L.length - 1], ud = O.U[O.U.length - 5], ld = O.L[O.L.length - 5], ed = [ue[0] + le[0] - ud[0] - ld[0], ue[1] + le[1] - ud[1] - ld[1]], el = Math.hypot(...ed), tip = [(ue[0] + le[0]) / 2 + ed[0] / el * 3 * m, (ue[1] + le[1]) / 2 + ed[1] / el * 3 * m];      // the rear edge is drawn out a little, so that a line leaves it without cutting the corner
    const P = [...O.U, tip, ...O.L.slice().reverse()], n = P.length, nu = O.U.length + 1, x0 = Math.min(...P.map((p) => p[0])) - 2 * m, x1 = Math.max(...P.map((p) => p[0])) + 2 * m, y0 = Math.min(...P.map((p) => p[1])) - 2 * m, y1 = Math.max(...P.map((p) => p[1])) + 2 * m;
    const xe = tip[0] - 0.1 * m, xr = x0 + 0.6 * (x1 - x0);
    return (x, y, up) => { if (x < x0 || x > x1 || y < y0 || y > y1) return [x, y]; let c = false, bd = 1e9, bx = 0, by = 0, sd = 1e9, sx = 0, sy = 0, tx = 0, ty = 0; for (let i = 0, j = n - 1; i < n; j = i++) { const a = P[j], b = P[i]; if ((b[1] > y) !== (a[1] > y) && x < (a[0] - b[0]) * (y - b[1]) / (a[1] - b[1]) + b[0]) c = !c; const ex = b[0] - a[0], ey = b[1] - a[1], w = clamp(((x - a[0]) * ex + (y - a[1]) * ey) / (ex * ex + ey * ey + 1e-12)), px = a[0] + ex * w, py = a[1] + ey * w, d = Math.hypot(x - px, y - py); if (d < bd) { bd = d; bx = px; by = py; } if ((i > 0 && i < nu) === up && i !== 0 && i !== nu && d < sd) { sd = d; sx = px; sy = py; tx = ex; ty = ey; } }
      if (!c && bd >= 2 * m) return [x, y]; const wrong = bx > xr && bx < xe && (y - sy) * tx - (x - sx) * ty < 0; if (!c && !wrong) { const k = (m + bd * bd / (4 * m)) / Math.max(bd, 1e-6); return [bx + (x - bx) * k, by + (y - by) * k]; }
      const l = Math.hypot(tx, ty) || 1; return [sx - ty / l * m, sy + tx / l * m]; }; }      // inside: out through its own side (the outline runs nose → rear edge on top, back below: the left normal points outwards)
  // whole lines in even layers: the path of every row, tiled with pieces that travel along it; brighter pieces show the speed
  function lines(R, q, map, layers, ph, o) { const rows = q[0].rows, dn = rows - q[0].nU, ym = lerp(q[0].ys, q[1].ys, q[2]), N = W.NTM - 1, FQ = 6, M = 56 * FQ, e = (x) => clamp((x - W.X0) / 0.4) * (1 - clamp((x - (o.x1 - 0.8)) / 0.8)), sh = ph * M, n0 = Math.floor(sh), fr = sh - n0, PER = (o.per || 14) * FQ, C = o.deep ? [DEEP, DEEP2] : [BLUE, PALE], I = o.axes || 1;
    for (const [z, al] of layers) for (let r = 0; r < rows; r++) { const sd = q[0].sd && q[0].sd(r), up = q[0].sd ? sd > ym : r >= dn, fade = q[0].sd ? clamp((Math.abs(sd - ym) / q[0].gap - 0.15) / 0.4) : 1, pa = q[0].sd ? [0, 1].map((i) => ((sd > q[i].ys) === up ? r : q[i].hug[up ? 1 : 0])) : [r, r]; let Q = []; for (let k = -1; k <= M; k++) { const u = (k + fr) / M * N, c = u < 0 || u > N ? null : mixAt(q, pa, u); if (c && c[0] > o.x1) break; if (!c) continue; const w = map(c[0], c[1], z); if (o.guard) { const g = o.guard(w[0], w[I], up); w[0] = g[0]; w[I] = g[1]; } Q.push([k, c[0], w]); }
      if (o.guard) { for (let n = 0; n < 8; n++) { const B = Q.map((v) => [v[2][0], v[2][I]]); for (let i = 1; i < Q.length - 1; i++) { Q[i][2][0] = (B[i - 1][0] + 2 * B[i][0] + B[i + 1][0]) / 4; Q[i][2][I] = (B[i - 1][1] + 2 * B[i][1] + B[i + 1][1]) / 4; } } for (const v of Q) { const g = o.guard.near(v[2][0], v[2][I], up); v[2][0] = g[0]; v[2][I] = g[1]; } }
      for (let i = 1; i < Q.length; i++) { const [k, x, w] = Q[i], p = Q[i - 1][2], id = ((k - 1 - n0) % PER + PER) % PER, d = Math.min(id, PER - id) / FQ, hot = Math.exp(-d * d / 3), A = al * fade * o.a * e(x); if (self.log) self.log.push([r, up, p, w, A]); R.add(p, w, C[hot > 0.5 ? 1 : 0], A * (o.base + (1 - o.base) * hot), o.w * (1 + 0.55 * hot)); } } }
  // wind frame of a section (chord 1, air from −x) → frame of the aircraft, for a chord line turned nose up by al
  const back = (x, y, al) => [x * Math.cos(al) - y * Math.sin(al), x * Math.sin(al) + y * Math.cos(al)], onWing = (al, zs) => (x, y, z) => { const [a, b] = back(x, y, al), q = zs || Math.abs(z), c = W.CH(q); return [W.LE(q) + a * c, W.WY(q) + b * c, z]; };
  const tailMap = (x, y, z) => { const [a, b] = back(x, y, 0.5 * DEG), q = W.HZ(Math.abs(z)); return [q.le + a * q.c, q.y + b * q.c, z]; }, rudMap = (x, y, h) => { const f = W.FIN(h); return [f.le + x * f.c, h, y * f.c]; };
  const ph = (t, v) => t * v / (W.DT * (W.NTM - 1));      // share of the whole path covered in time t
  function pose(q) { const { id, t, F, X } = q, a = X.air; inA.begin(); inR.begin(); inW.begin();
    if (id === 'w1' || id === 'f2') lines(inA, FAM.flap(F.flap), onWing(A7, 9.6), [[9.70, 1]], ph(t, K.AIRV.sec), { guard: guard(outline('flap', 9.6, F.flap), 0.035), a: a.sec, w: 0.0125, x1: 2.9, base: 0.42, per: 12 });
    if (a.tail) lines(inA, FAM.tail(F.elev / DEG), tailMap, [[3.4, 0.9]], ph(t, K.AIRV.tail), { guard: guard(outline('tail', 3.4, F.elev), 0.03), a: 1, w: 0.014, x1: 2.4, deep: 1, base: 0.40 });
    if (a.ail > 0.01) { const c = q.cam.loc[2] > 0; lines(inA, FAM.ail((c ? F.ailL : F.ailR) / DEG), onWing(3.6 * DEG), [[c ? 13.2 : -13.2, 0.9]], ph(t, K.AIRV.ail), { guard: guard(outline('ail', 13.2, c ? F.ailL : F.ailR), 0.03), a: a.ail, w: 0.009, x1: 2.2, deep: 1, base: 0.40 }); }
    if (a.rud) lines(inA, FAM.rud(F.rud / DEG), rudMap, [[9.0, 1]], ph(t, K.AIRV.rud), { guard: guard(outline('rud', 9, F.rud), 0.05), axes: 2, a: 1, w: 0.045, x1: 2.4, deep: 1, base: 0.45 });
    if (X.room) { const h = K.handAt(t), d = h.tilt, c = 2 * K.HAND.l, on = ss(t, K.S0('hd') + 0.15, K.S0('hd') + 0.7); const X = (x) => h.mid[0] - (x - 0.5 * Math.cos(d)) * c, near = (x) => ss(x, -1.5, -0.25);      // at the fan the air stays level with the fan, only near the hand it follows the hand
      const at = (x, y) => [X(x), K.HAND.y + (h.mid[1] - K.HAND.y) * near(x) + (y + 0.5 * Math.sin(d) * near(x)) * c];
      const plate = (B) => HX.map((a, i) => [-(h.mid[0] + a * Math.cos(d) - B[i] * Math.sin(d)), h.mid[1] + a * Math.sin(d) + B[i] * Math.cos(d)]), G = guard({ U: plate(HU), L: plate(HL) }, 0.006);
      lines(inR, FAM.hand(d / DEG), (x, y, z) => { const p = at(x, y); return [p[0], p[1], K.HAND.z + z]; }, [[-0.050, 1]], ph(t, 1.0), { guard: Object.assign(...[G, G.near].map((h2) => (x, y, up) => { const g = h2(-x, y, up); return [-g[0], g[1]]; }).map((f, i) => (i ? { near: f } : f))), a: on, w: 0.0016, deep: 1, x1: 2.9, base: 0.45 }); }
    // trail: the path that the aircraft has flown, as a thin band behind the tail
    if (X.trail) { const s = (id === 'u3' || id === 'd2' || id === 'y4' ? K.S0(id) : K.S0('t1')) - 0.6, n = 70; let p = null; for (let i = 0; i <= n; i++) { const c = K.a2w(K.fly(q.S.sim, lerp(s, t, i / n)), [30.5, 3.0, 0]); if (p) inW.add(p, c, [1.0, 0.82, 0.36], 0.95 * clamp(i / n / 0.25), id === 't2' ? 0.55 : 0.30); p = c; } }
    if (X.ahead) { const r = F.v * F.v / 9.81 / Math.tan(F.phi), on = ss(t, K.S0('t2') + 0.2, K.S0('t2') + 0.8); let p = null; for (let i = 0; i <= 90; i++) { const a = (40 + i * 14) / r, h = F.psi + a, c = [F.pos[0] - r * (Math.sin(h) - Math.sin(F.psi)), F.pos[1], F.pos[2] - r * (Math.cos(h) - Math.cos(F.psi))]; if (p && i % 3) inW.add(p, c, [1.0, 0.82, 0.36], 0.9 * on, 0.55 + i * 0.012); p = c; } }      // the circle that it goes on flying
    // cross-wind over the runway: the streaks lie in the world and drift from the left (+z) to the right (−z)
    if (a.cross) { const x0 = F.pos[0], L = 120; for (let i = 0; i < 260; i++) { const d = RND[i], x = x0 - 62 + frac(d[0] - (x0 - 62) / L) * L, z = 34 - frac(d[1] + t * 0.30) * 68, y = 0.6 + 9.5 * RND[i + 300][0], al = clamp((34 - Math.abs(z)) / 9) * clamp((x - x0 + 62) / 15) * clamp((58 - x + x0) / 15); inW.add([x, y, z + 3], [x, y, z], i % 3 ? BLUE : PALE, 0.72 * al, 0.05); } }
    inA.end(); inR.end(); inW.end(); }
  return Object.assign(self, { pose, inA, inR, inW });
}

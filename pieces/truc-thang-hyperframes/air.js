// Visible air: soft streaks that move along simple, direction-true paths. Nothing here ever moves against the flow.
import * as THREE from 'three';
import { prng } from './kit.js';
const K = window.TT, G = window.TG, { V, lerp, clamp, ss } = K, frac = (x) => x - Math.floor(x), TAU = Math.PI * 2;
const mat = () => new THREE.ShaderMaterial({ transparent: true, side: THREE.DoubleSide, forceSinglePass: true, depthWrite: false, toneMapped: false,
  vertexShader: `attribute vec3 pa, pb; attribute vec4 col; attribute float wid; varying vec4 vC; varying vec2 vQ;
    void main() { vec4 A = modelViewMatrix * vec4(pa, 1.0), B = modelViewMatrix * vec4(pb, 1.0); vec3 d = B.xyz - A.xyz; float L = length(d); vec3 mid = 0.5 * (A.xyz + B.xyz);
      vec3 dir = L > 1e-6 ? d / L : vec3(1.0, 0.0, 0.0); vec3 side = cross(dir, normalize(mid)); float sl = length(side); side = sl > 1e-4 ? side / sl : vec3(0.0, 1.0, 0.0);
      float w = max(wid, 0.0009 * -mid.z); vec3 up = normalize(cross(side, normalize(mid))); float along = L * 0.5 * sl;
      vec3 p = mid + up * (position.x * 2.0 - 1.0) * along + side * position.y * w; vC = col; vQ = position.xy;
      gl_Position = projectionMatrix * vec4(p, 1.0); if (col.a < 0.004 || mid.z > -0.05) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`,
  fragmentShader: `varying vec4 vC; varying vec2 vQ; void main() { float a = vC.a * (1.0 - smoothstep(0.35, 1.0, abs(vQ.y))); if (a < 0.01) discard; gl_FragColor = vec4(vC.rgb, a); }` });
export class Ribbons { constructor(parent, n, order = 5) { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); this.A = [3, 3, 4, 1].map((k) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(n * k), k); a.setUsage(THREE.DynamicDrawUsage); return a; }); ['pa', 'pb', 'col', 'wid'].forEach((k, i) => g.setAttribute(k, this.A[i])); g.instanceCount = 0; this.n = n; this.g = g; this.m = new THREE.Mesh(g, mat()); this.m.frustumCulled = false; this.m.renderOrder = order; parent.add(this.m); this.i = 0; }
  begin() { this.i = 0; } add(a, b, c, al, w) { if (this.i >= this.n || al < 0.004) return; const i = this.i++; this.A[0].setXYZ(i, ...a); this.A[1].setXYZ(i, ...b); this.A[2].setXYZW(i, c[0], c[1], c[2], al); this.A[3].setX(i, w); } end() { this.g.instanceCount = this.i; this.m.visible = this.i > 0; for (const a of this.A) a.needsUpdate = true; } }
const BLUE = [0.55, 0.86, 1.0], PALE = [0.90, 0.97, 1.0], RND = (() => { const r = prng(7); return Array.from({ length: 900 }, () => [r(), r(), r()]); })();
// one streak: path(s) for s 0…1, its head at phase p, length len; fades at both ends of the path. log: simcheck reads tail → head pairs
function streak(R, path, p, len, col, al, w, n = 7, log = null) { const a = Math.max(0, p - len); let q = path(a); const e = clamp(p / 0.12) * clamp((1 - p) / 0.18); if (log) log.push([path(a), path(p)]); for (let i = 1; i <= n; i++) { const s = lerp(a, p, i / n), c = path(s); R.add(q, c, col, al * e * (0.15 + 0.85 * i / n), w * (0.35 + 0.65 * i / n)); q = c; } }
// air through the rotor disc of a helicopter in state q. dirn −1: pushed down by the blades; +1: coming up from below (descent without engine). Ground: the jet spreads out over it
export function washPath(F, r0, az, dirn, span) { const n = F.n, c = K.a2w(F, [G.H.x, G.H.y, 0]), e1 = V.nrm(V.cross(n, [0, 0, 1])), e2 = V.cross(n, e1), u = V.add(V.mul(e1, Math.cos(az)), V.mul(e2, Math.sin(az)));
  return (s) => { const h = lerp(-span[0], span[1], s), k = dirn < 0 ? lerp(1.10, 0.80, clamp((h + 2.2) / 5)) : lerp(0.86, 1.16, clamp((h + 2.5) / 5)); let p = V.add(c, V.add(V.mul(n, dirn * h), V.mul(u, r0 * k)));
    const z0 = 1.7; if (dirn < 0 && p[1] < z0) { const over = z0 - p[1], y = z0 * Math.exp(-over / z0), sc = Math.sqrt(z0 / y); p = [c[0] + (p[0] - c[0]) * sc, Math.max(0.06, y), c[2] + (p[2] - c[2]) * sc]; } return p; }; }
export function buildAir(scene, hg) {
  const W = new Ribbons(scene, 9000), A = new Ribbons(hg, 5000), self = { log: null };
  function pose(q) { const { X, F, t } = q, a = X.air || {}; W.begin(); A.begin(); const log = self.log;
    for (const [k, dirn, span, N, v] of [['down', -1, [2.4, 8.2], 190, 0.62], ['up', 1, [7.0, 3.4], 150, 0.55]]) if (a[k] > 0.01) for (let i = 0; i < N; i++) { const d = RND[i], r0 = 0.9 + 4.3 * Math.sqrt(d[0]); streak(W, washPath(F, r0, d[1] * TAU, dirn, span), frac(d[2] + t * v / 1.0), 0.13, i % 3 ? BLUE : PALE, 0.75 * a[k], 0.030, 7, log && log[k]); }
    // through the tail rotor: pushed to the right of the aircraft (−z)
    if (a.tail > 0.01) for (let i = 0; i < 70; i++) { const d = RND[i + 300], r0 = 0.18 + 0.72 * Math.sqrt(d[0]), az = d[1] * TAU, amp = a.tail, L = 0.9 + 1.6 * amp; streak(A, (s) => { const z = lerp(0.55, -L, s), k = lerp(1.08, 0.82, clamp((0.55 - z) / 1.8)); return [G.TR.c[0] + r0 * k * Math.cos(az), G.TR.c[1] + r0 * k * Math.sin(az), G.TR.c[2] + z]; }, frac(d[2] + t * 0.9), 0.20, i % 3 ? BLUE : PALE, 0.35 + 0.5 * amp, 0.010, 6, log && log.tail); }
    // past the blades, in the frame of each blade: from ahead of the leading edge to behind the trailing edge, bent down a little
    if (a.blade > 0.01) for (let k = 0; k < 3; k++) { const ps = F.psi + k * TAU / 3, be = G.beta(F.Q, ps), cp = Math.cos(ps), sp = Math.sin(ps); for (let j = 0; j < 15; j++) for (let m = 0; m < 4; m++) { const d = RND[400 + j * 4 + m], r = 1.3 + j * 0.27, v0 = [0.14, 0.055, -0.055, -0.14][m], P = (s) => { const x = lerp(1.05, -1.65, s), v = v0 * (1 + 0.35 * Math.exp(-((x + 0.08) ** 2) / 0.03)) - 0.20 * ss(-x, -0.10, 1.4), o = r, y = r * Math.sin(be) + v; return [G.H.x + o * cp - x * sp, G.H.y + y, o * sp + x * cp]; }; streak(A, P, frac(d[2] + t * (0.5 + 0.10 * r)), 0.28, m % 2 ? BLUE : PALE, 0.8 * a.blade, 0.011, 8, log && log.blade); } }
    W.end(); A.end(); }
  // streaks past the aeroplane's wings (own group, own frame: nose −x)
  function plane(R, t, al) { R.begin(); for (let i = 0; i < 90; i++) { const d = RND[i + 500], z = (i % 2 ? 1 : -1) * (3.5 + 13 * d[0]), sw = 13.5 + 0.48 * (Math.abs(z) - 2), y0 = 2.9 + (d[1] - 0.5) * 2.2; streak(R, (s) => { const x = lerp(sw - 14, sw + 24, s); return [x, y0 + 0.35 * Math.sign(y0 - 2.9) * Math.exp(-((x - sw - 1.5) ** 2) / 7) - 1.3 * ss(x, sw + 1, sw + 20), z]; }, frac(d[2] + t * 0.95), 0.16, i % 3 ? BLUE : PALE, 0.8 * al, 0.07, 7); } R.end(); }
  return Object.assign(self, { pose, plane, W, A });
}

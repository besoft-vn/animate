// Worker's head and the hand round the lever knob. The sculpted head (signed-distance field, meshed once) is copied from pieces/mo-cua-o-to-hyperframes/human.js. Metres; the face looks towards −z.
import * as THREE from 'three';
const { clamp, lerp } = { clamp: (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp: (a, b, u) => a + (b - a) * u };
const std = (c, r = 0.8, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: 0, ...o });
// ------------------------------------------------------------------ signed-distance helpers
const smin = (a, b, k) => { const h = clamp(0.5 + 0.5 * (b - a) / k); return lerp(b, a, h) - k * h * (1 - h); };
const smax = (a, b, k) => -smin(-a, -b, k);
const ell = (p, c, r) => { const x = (p[0] - c[0]) / r[0], y = (p[1] - c[1]) / r[1], z = (p[2] - c[2]) / r[2], k0 = Math.hypot(x, y, z), k1 = Math.hypot(x / r[0], y / r[1], z / r[2]); return k1 < 1e-9 ? -Math.min(...r) : k0 * (k0 - 1) / k1; };
const sph = (p, c, r) => Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2]) - r;
const capr = (p, a, b, r0, r1 = r0) => { const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], px = p[0] - a[0], py = p[1] - a[1], pz = p[2] - a[2], h = clamp((px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz || 1)); return Math.hypot(px - bx * h, py - by * h, pz - bz * h) - lerp(r0, r1, h); };
const rbox = (p, c, h, r) => { const x = Math.abs(p[0] - c[0]) - h[0] + r, y = Math.abs(p[1] - c[1]) - h[1] + r, z = Math.abs(p[2] - c[2]) - h[2] + r; return Math.hypot(Math.max(x, 0), Math.max(y, 0), Math.max(z, 0)) + Math.min(Math.max(x, y, z), 0) - r; };
// naive surface nets: one vertex per crossing cell, normals from the field's gradient, optional vertex colours
function surfaceNet(f, lo, hi, h, colour) {
  const n = lo.map((v, i) => Math.ceil((hi[i] - v) / h) + 1), [nx, ny, nz] = n, F = new Float32Array(nx * ny * nz), id = (i, j, k) => i + nx * (j + ny * k);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) F[id(i, j, k)] = f([lo[0] + i * h, lo[1] + j * h, lo[2] + k * h]);
  const V = new Int32Array(nx * ny * nz).fill(-1), pos = [], nor = [], col = [], idx = [];
  const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const v = []; let m = 0; for (let c = 0; c < 8; c++) { const q = F[id(i + (c & 1), j + ((c >> 1) & 1), k + (c >> 2))]; v.push(q); if (q < 0) m |= 1 << c; }
    if (m === 0 || m === 255) continue;
    let x = 0, y = 0, z = 0, cnt = 0;
    for (const [a, b] of E) if ((v[a] < 0) !== (v[b] < 0)) { const t = v[a] / (v[a] - v[b]); x += lerp(a & 1, b & 1, t); y += lerp((a >> 1) & 1, (b >> 1) & 1, t); z += lerp(a >> 2, b >> 2, t); cnt++; }
    const p = [lo[0] + (i + x / cnt) * h, lo[1] + (j + y / cnt) * h, lo[2] + (k + z / cnt) * h], e = h * 0.6;
    const g = [f([p[0] + e, p[1], p[2]]) - f([p[0] - e, p[1], p[2]]), f([p[0], p[1] + e, p[2]]) - f([p[0], p[1] - e, p[2]]), f([p[0], p[1], p[2] + e]) - f([p[0], p[1], p[2] - e])], l = Math.hypot(...g) || 1;
    V[id(i, j, k)] = pos.length / 3; pos.push(...p); nor.push(g[0] / l, g[1] / l, g[2] / l); if (colour) col.push(...colour(p));
  }
  const quad = (a, b, c, d, flip) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (flip) idx.push(a, b, c, a, c, d); else idx.push(a, c, b, a, d, c); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const s = F[id(i, j, k)] < 0;
    if (s !== F[id(i + 1, j, k)] < 0) quad(V[id(i, j - 1, k - 1)], V[id(i, j, k - 1)], V[id(i, j, k)], V[id(i, j - 1, k)], s);
    if (s !== F[id(i, j + 1, k)] < 0) quad(V[id(i - 1, j, k - 1)], V[id(i - 1, j, k)], V[id(i, j, k)], V[id(i, j, k - 1)], s);
    if (s !== F[id(i, j, k + 1)] < 0) quad(V[id(i - 1, j - 1, k)], V[id(i, j - 1, k)], V[id(i, j, k)], V[id(i - 1, j, k)], s);
  }
  // rotate the first axis' winding to match (checked against the normals below)
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); if (colour) g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  for (let t = 0; t < idx.length; t += 3) { const [a, b, c] = [idx[t] * 3, idx[t + 1] * 3, idx[t + 2] * 3], u = [0, 1, 2].map((q) => pos[b + q] - pos[a + q]), w = [0, 1, 2].map((q) => pos[c + q] - pos[a + q]); const cr = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; if (cr[0] * nor[a] + cr[1] * nor[a + 1] + cr[2] * nor[a + 2] < 0) { const q = idx[t + 1]; idx[t + 1] = idx[t + 2]; idx[t + 2] = q; } }
  g.setIndex(idx); return g;
}

// ------------------------------------------------------------------ head
const cran = (p) => ell(p, [0, 0.028, 0.012], [0.076, 0.090, 0.096]);
function headF(p, fem) {
  const q = [Math.abs(p[0]), p[1], p[2]];
  let d = smin(cran(p), ell(p, [0, -0.032, -0.026], [fem ? 0.060 : 0.064, 0.080, 0.063]), 0.03);
  d = smin(d, ell(p, [0, -0.080, -0.040], [fem ? 0.036 : 0.046, 0.033, 0.042]), 0.022);
  d = smin(d, sph(p, [0, -0.101, -0.066], fem ? 0.012 : 0.0165), 0.018);
  d = smin(d, sph(q, [0.043, -0.016, -0.058], 0.022), 0.02);
  d = smin(d, capr(q, [0.012, 0.024, -0.084], [0.046, 0.024, -0.070], fem ? 0.008 : 0.0105), 0.014);
  d = smax(d, -sph(q, [0.032, 0.003, -0.101], 0.0185), 0.012);
  d = smin(d, capr(p, [0, 0.014, -0.086], [0, -0.031, -0.106], 0.0065, 0.0115), 0.010);
  d = smin(d, sph(q, [0.0115, -0.034, -0.096], 0.0078), 0.006);
  d = smin(d, capr(q, [0, -0.0575, -0.0935], [0.017, -0.060, -0.084], 0.0040, 0.0025), 0.004);
  d = smin(d, capr(q, [0, -0.0675, -0.0915], [0.015, -0.0645, -0.084], 0.0048, 0.0025), 0.004);
  const e = [q[0] - 0.080, q[1] + 0.006, q[2] - 0.010 - (q[0] - 0.076) * 0.5];
  d = smin(d, smax(ell(e, [0, 0, 0], [0.011, 0.031, 0.019]), -ell(e, [0.010, 0.002, -0.002], [0.007, 0.020, 0.011]), 0.004), 0.006);
  return smin(d, capr(p, [0, -0.06, 0.022], [0, -0.17, 0.040], fem ? 0.044 : 0.053), 0.028);
}
const thr = (z) => 0.022 - 0.52 * z;                                              // hairline height as a function of z
function hairF(p, style) {
  const q = [Math.abs(p[0]), p[1], p[2]], side = clamp((q[0] - 0.052) / 0.02), fr = clamp((-p[2] - 0.03) / 0.05);
  // hairline: uneven at the forehead (side parting), coming down in front of the ears; thin at the edge, fuller above
  const h = p[1] - (thr(p[2]) - 0.030 * side * clamp(1 - Math.abs(p[2] + 0.020) / 0.022) + fr * (1 - side) * (0.006 * Math.sin(p[0] * 75 + 0.8) - 0.004)), gr = clamp(h / 0.045);
  const vol = style === 'long' ? 0.016 : 0.0035 + (0.0125 + 0.007 * fr * (1 - side) * clamp(0.6 + p[0] * 9)) * gr * (2 - gr);
  let d = smax(cran(p) - vol, -h * 0.80, 0.004);
  if (style === 'long') { d = smin(d, ell(p, [0, -0.055, 0.058], [0.083, 0.120, 0.046]), 0.02); d = smin(d, capr(q, [0.078, 0.03, 0.0], [0.076, -0.115, 0.03], 0.016, 0.014), 0.018); }
  // strands: fine grooves running front to back
  return d + 0.0007 * Math.sin(Math.atan2(p[0] + 0.03, p[1] + 0.05) * 58 + p[2] * 60) + 0.0005 * Math.sin(p[0] * 330 + p[1] * 140 - p[2] * 90);
}
const cache = {};
const once = (k, f) => cache[k] || (cache[k] = f());
const lin = (c) => { const q = new THREE.Color(c); return [q.r, q.g, q.b]; };
function headGeo(fem, skin, lip) {
  return once('head' + fem + skin, () => {
    const S = lin(skin), L = lin(lip), D = S.map((v) => v * 0.72), R = [S[0] * 1.02, S[1] * 0.86, S[2] * 0.82];
    const mix = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));
    return surfaceNet((p) => headF(p, fem), [-0.105, -0.175, -0.13], [0.105, 0.125, 0.12], 0.0036, (p) => {
      const x = Math.abs(p[0]); let c = S;
      const lipD = Math.min(capr([x, p[1], p[2]], [0, -0.0575, -0.0955], [0.015, -0.0600, -0.087], 0), capr([x, p[1], p[2]], [0, -0.0680, -0.0945], [0.016, -0.065, -0.086], 0));
      c = mix(c, R, clamp(1 - Math.hypot(x - 0.045, p[1] + 0.022, p[2] + 0.07) / 0.03) * 0.6);
      c = mix(c, L, clamp((0.0066 - lipD) / 0.0035));
      c = mix(c, D, clamp(1 - Math.hypot(x - 0.032, p[1] - 0.006, p[2] + 0.088) / 0.02) * 0.45);
      return c;
    });
  });
}
const browGeo = (fem) => once('brow' + fem, () => surfaceNet((p) => { const x = Math.abs(p[0]), r = fem ? 0.0030 : 0.0046, a = [0.0165, 0.0265, -0.0955], b = [0.033, 0.0315, -0.089], c = [0.050, 0.0255, -0.0745]; return Math.min(capr([x, p[1], p[2]], a, b, r), capr([x, p[1], p[2]], b, c, r, r * 0.55)); }, [-0.06, 0.012, -0.11], [0.06, 0.045, -0.06], 0.0022));


export function addHead(headG, skinC) {
  const o = {}, dark = std('#17120f', 0.62), add3 = (geo, m, parent) => { const q = new THREE.Mesh(geo, m); q.castShadow = q.receiveShadow = true; parent.add(q); return q; };
  add3(headGeo(false, skinC, '#a9705a'), std('#ffffff', 0.55, { vertexColors: true }), headG); add3(browGeo(false), dark, headG);
  for (const s of [-1, 1]) {
    const e = new THREE.Group(); e.position.set(s * 0.0315, 0.0035, -0.0795); headG.add(e);
    const w = add3(new THREE.SphereGeometry(0.0128, 16, 12), std('#f3efe9', 0.25), e); w.castShadow = false;
    const ball = new THREE.Group(); e.add(ball); const ir = add3(new THREE.SphereGeometry(0.0131, 14, 10, 0, Math.PI * 2, 0, 0.50), std('#2a1710', 0.2), ball); ir.rotation.x = -Math.PI / 2; ir.castShadow = false;
    const pu = add3(new THREE.SphereGeometry(0.0133, 10, 6, 0, Math.PI * 2, 0, 0.22), std('#050505', 0.1), ball); pu.rotation.x = -Math.PI / 2; pu.castShadow = false;
    const lid = add3(new THREE.SphereGeometry(0.0139, 16, 8, 0, Math.PI * 2, 0, 1.15), std(new THREE.Color(skinC).multiplyScalar(0.85), 0.6), e); lid.rotation.x = -0.22; lid.castShadow = false;
    const lash = add3(new THREE.TorusGeometry(0.0128, 0.0011, 5, 18, Math.PI), dark, e); lash.rotation.x = Math.PI / 2 + 0.30 - 0.22; lash.position.set(0, 0.0052, 0); lash.rotation.set(-Math.PI / 2 + 0.2, 0, 0); lash.castShadow = false;
    
  }
  add3(once('hairshort', () => surfaceNet((p) => hairF(p, 'short'), [-0.115, -0.19, -0.115], [0.115, 0.145, 0.13], 0.0042)), std('#17120f', 0.55), headG);
}
// hand closed round a ball (left hand: wrist at the origin, fingers towards −z, palm towards −y, thumb towards +x); KNOB.c = centre of the ball, the rod leaves it towards −y
export const KNOB = { r: 0.034, c: [0, -0.0405, -0.083] };
export const knobHand = () => once('knob', () => {
  const caps = [], LEN = [[0.040, 0.025, 0.020], [0.045, 0.029, 0.021], [0.041, 0.027, 0.021], [0.032, 0.020, 0.018]], C = [[0.6, 0.95, 0.65], [0.56, 0.91, 0.6], [0.58, 0.93, 0.62], [0.72, 1.0, 0.7]];
  for (let i = 0; i < 4; i++) { const x = 0.0285 - i * 0.0190, z0 = -0.083 + [0.003, 0, 0.003, 0.010][i], r = [0.0088, 0.0092, 0.0088, 0.0076][i]; let a = [x, 0.002, z0], ang = 0; caps.push([[x * 0.75, 0.003, -0.02], a, 0.011, r * 1.08]);
    for (let k = 0; k < 3; k++) { ang += C[i][k]; const b = [a[0] - x * 0.10 * k, a[1] - Math.sin(ang) * LEN[i][k], a[2] - Math.cos(ang) * LEN[i][k]]; caps.push([a, b, r * (1 - 0.06 * k), r * (0.95 - 0.08 * k)]); a = b; } }
  const th = [[[0.022, -0.006, -0.022], [0.040, -0.022, -0.045], 0.015, 0.0115], [[0.040, -0.022, -0.045], [0.042, -0.046, -0.072], 0.0112, 0.010], [[0.042, -0.046, -0.072], [0.027, -0.073, -0.086], 0.010, 0.0078]];
  return surfaceNet((p) => { let d = smin(rbox(p, [0, 0.0, -0.047], [0.039, 0.0135, 0.041], 0.0125), capr(p, [0, 0.0, 0.045], [0, 0, -0.02], 0.027, 0.022), 0.02), f = 1; for (const [a, b, r0, r1] of caps) f = Math.min(f, capr(p, a, b, r0, r1)); d = smin(d, f, 0.006); let t = 1; for (const [a, b, r0, r1] of th) t = Math.min(t, capr(p, a, b, r0, r1)); return smin(d, t, 0.009); }, [-0.055, -0.105, -0.195], [0.075, 0.035, 0.08], 0.0026);
});

// People: head, hands, shoes are sculpted as signed-distance fields and meshed once (surface nets); torso, arms and legs are lofted tubes
// rebuilt from the pose every frame, so shoulders twist and elbows bend without gaps. Metres. Local head frame: face looks towards −z.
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

// ------------------------------------------------------------------ hands (left hand: wrist at the origin, fingers towards −z, palm towards −y, thumb towards +x)
const POSES0 = { hook: { c: [0.20, 0.95, 0.75], t: [0.08, 0.2] }, fist: { c: [1.15, 1.35, 0.7], t: [0.95, 0.75] }, flat: { c: [0.12, 0.22, 0.15], t: [0.15, 0.1] } };
// open hand → hooked hand in 8 steps, so fingers close over several frames
const POSES = { fist: POSES0.fist, grip: POSES0.fist, hose: POSES0.fist, point: { c: [1.15, 1.35, 0.7], t: [0.95, 0.75] } }, HSTEP = 8; for (let i = 0; i <= HSTEP; i++) { const q = i / HSTEP, m = (a, b) => a.map((v, k) => v + (b[k] - v) * q); POSES['q' + i] = { c: m(POSES0.flat.c, POSES0.hook.c), t: m(POSES0.flat.t, POSES0.hook.t) }; }
const poseKey = (p) => typeof p === 'number' ? 'q' + Math.round(clamp(p) * HSTEP) : p === 'hook' ? 'q8' : p === 'flat' ? 'q0' : p;
// where the centre of a round grip (radius RG) lies in the closed hand: y below the palm, z in front of the wrist
const RG0 = 0.0178; export const HOLLOW = { y: 0.0325, z: 0.075 };
// 'hose': the same hand round a charged hose (radius 0.040)
export const HOLLOWH = { y: 0.0555, z: 0.072 }; const HO = { grip: [RG0, HOLLOW], hose: [0.0405, HOLLOWH] };
function gripCaps(x, a, LEN, r, pose) { const [RG, HOLLOW] = HO[pose];          // finger bones laid round the grip: each bone just touches the rubber
  const C = [-HOLLOW.y, -HOLLOW.z], out = []; let R = Math.hypot(a[1] - C[0], a[2] - C[1]), f = Math.atan2(-(a[2] - C[1]), a[1] - C[0]), p = a;
  for (let k = 0; k < 3; k++) { const r0 = r * (1 - 0.06 * k), rho = Math.min(R - 1e-5, RG + r0 + 0.0012), t = Math.sqrt(R * R - rho * rho), R2 = Math.hypot(rho, LEN[k] - t); f += Math.acos(rho / R) + Math.sign(LEN[k] - t) * Math.acos(rho / R2); R = R2; const b = [x, C[0] + R * Math.cos(f), C[1] - R * Math.sin(f)]; out.push([p, b, r0, r * (0.95 - 0.08 * k)]); p = b; } return out;
}
function handGeo(pose) {
  return once('hand' + pose, () => {
    const P = POSES[pose], caps = [], LEN = [[0.040, 0.025, 0.020], [0.045, 0.029, 0.021], [0.041, 0.027, 0.021], [0.032, 0.020, 0.018]];
    for (let i = 0; i < 4; i++) {
      const x = 0.0285 - i * 0.0190, z0 = -0.083 + [0.003, 0, 0.003, 0.010][i]; let a = [x, 0.002, z0], ang = 0; const r = [0.0088, 0.0092, 0.0088, 0.0076][i];
      caps.push([[x * 0.75, 0.003, -0.02], a, 0.011, r * 1.08]);
      if (HO[pose]) caps.push(...gripCaps(x, a, LEN[i], r, pose)); else for (let k = 0; k < 3; k++) { ang += pose === 'point' && i === 0 ? [0.10, 0.14, 0.10][k] : P.c[k]; const b = [a[0] - x * 0.02 * k, a[1] - Math.sin(ang) * LEN[i][k], a[2] - Math.cos(ang) * LEN[i][k]]; caps.push([a, b, r * (1 - 0.06 * k), r * (0.95 - 0.08 * k)]); a = b; }
    }
    const t0 = [0.022, -0.006, -0.022], t1 = [0.046 - 0.012 * P.t[0], -0.012 - 0.014 * P.t[0], -0.052], t2 = [0.055 - 0.034 * P.t[0], -0.016 - 0.030 * P.t[0], -0.078], t3 = [0.056 - 0.054 * P.t[0], -0.018 - 0.040 * P.t[0], -0.098 - 0.002 * P.t[1]];
    const HH = HO[pose] ? HO[pose][1] : HOLLOW, dR = HO[pose] ? HO[pose][0] - RG0 : 0, at = (x, f, R) => [x, -HH.y + (R + dR) * Math.cos(f), -HH.z - (R + dR) * Math.sin(f)]; if (pose === 'hose') { t1.splice(0, 3, ...at(0.044, -1.05, 0.0345)); t2.splice(0, 3, ...at(0.050, -1.60, 0.0325)); t3.splice(0, 3, ...at(0.050, -2.05, 0.0300)); } if (pose === 'grip') { t1.splice(0, 3, ...at(0.044, -1.30, 0.0345)); t2.splice(0, 3, ...at(0.050, -2.27, 0.0325)); t3.splice(0, 3, ...at(0.049, -2.95, 0.0300)); }
    const thumb = [[t0, t1, 0.015, 0.0115], [t1, t2, 0.0112, 0.010], [t2, t3, 0.010, 0.0078]];
    return surfaceNet((p) => {
      let d = smin(rbox(p, [0, 0.0, -0.047], [0.039, 0.0135, 0.041], 0.0125), capr(p, [0, 0.0, HO[pose] ? 0.004 : 0.03], [0, 0, -0.02], 0.0245, 0.022)   /* the wrist must end inside the sampled box, or the skin is left open there */, 0.02);
      let f = 1; for (const [a, b, r0, r1] of caps) f = Math.min(f, capr(p, a, b, r0, r1)); d = smin(d, f, 0.006);
      let th = 1; for (const [a, b, r0, r1] of thumb) th = Math.min(th, capr(p, a, b, r0, r1)); return smin(d, th, 0.009);
    }, [-0.055, pose === 'hose' ? -0.135 : -0.105, -0.195], [0.075, 0.03, 0.045], 0.0029);
  });
}
const shoeGeo = () => once('shoe', () => surfaceNet((p) => {   // ankle at the origin, toe towards −z
  const y = p[1]; let d = smin(ell(p, [0, -0.045, -0.115], [0.046, 0.034, 0.075]), rbox(p, [0, -0.045, -0.015], [0.040, 0.036, 0.075], 0.03), 0.03);
  d = smin(d, capr(p, [0, 0.022, 0.000], [0, -0.03, 0.008], 0.040, 0.044), 0.03); return smax(d, -(y + 0.072), 0.004);
}, [-0.07, -0.09, -0.21], [0.07, 0.09, 0.09], 0.006, (p) => (p[1] < -0.056 ? [0.75, 0.74, 0.70] : [1, 1, 1])));

// ------------------------------------------------------------------ lofted tubes
class Loft {
  constructor(rings, n, mat, parent) {
    this.R = rings; this.n = n; const g = new THREE.BufferGeometry(), idx = [];
    g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array((rings * n + 2) * 3), 3));
    for (let i = 0; i < rings - 1; i++) for (let j = 0; j < n; j++) { const a = i * n + j, b = i * n + (j + 1) % n, c = a + n, d = b + n; idx.push(a, c, b, b, c, d); }
    const A = rings * n, B = A + 1; for (let j = 0; j < n; j++) { idx.push(A, j, (j + 1) % n); idx.push(B, (rings - 1) * n + (j + 1) % n, (rings - 1) * n + j); }
    g.setIndex(idx); this.g = g; this.mesh = new THREE.Mesh(g, mat); this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.frustumCulled = false; parent.add(this.mesh);
  }
  // rings: [{c, x, y, a, b, e}]: centre, two axes, half sizes, exponent (1 = ellipse, < 1 = boxier)
  set(rings) {
    const p = this.g.attributes.position, n = this.n;
    rings.forEach((r, i) => { const e = r.e || 1; for (let j = 0; j < n; j++) { const t = j / n * Math.PI * 2, cs = Math.cos(t), sn = Math.sin(t), u = Math.sign(cs) * Math.abs(cs) ** e * r.a, v = Math.sign(sn) * Math.abs(sn) ** e * r.b * (sn > 0 && r.f ? r.f : 1); p.setXYZ(i * n + j, r.c[0] + r.x[0] * u + r.y[0] * v, r.c[1] + r.x[1] * u + r.y[1] * v, r.c[2] + r.x[2] * u + r.y[2] * v); } });
    const a = rings[0].c, b = rings[rings.length - 1].c; p.setXYZ(this.R * n, ...a); p.setXYZ(this.R * n + 1, ...b); p.needsUpdate = true; this.g.computeVertexNormals();
    // orientation is fixed once: outward normals
    if (this.ok === undefined) { const N = this.g.attributes.normal, k = Math.floor(this.R / 2) * n, r = rings[Math.floor(this.R / 2)], out = [0, 1, 2].map((q) => p.array[k * 3 + q] - r.c[q]); const s = out[0] * N.getX(k) + out[1] * N.getY(k) + out[2] * N.getZ(k); this.ok = 1; if (s < 0) { const ix = this.g.index.array; for (let q = 0; q < ix.length; q += 3) { const h = ix[q]; ix[q] = ix[q + 1]; ix[q + 1] = h; } this.g.index.needsUpdate = true; this.g.computeVertexNormals(); } }
  }
}
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len = (a) => Math.hypot(...a), nrm = (a) => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], mix = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
export function ik(a, b, l1, l2, pole) {
  const d = sub(b, a), L = Math.min(len(d), l1 + l2 - 1e-3), dn = nrm(d), x = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  const pp = nrm(add(pole, dn, -dot(pole, dn))); return add(add(a, dn, x), pp, h);
}
// smooth bent limb path a → e → b with radii table [[u, r], …], u in 0…1 along the limb (0.5 = the joint)
function limbRings(a, e, b, n, rad, ref, u0 = 0, u1 = 1, flat = 1) {
  const at = (u) => { const w = 0.13; if (u < 0.5 - w) return mix(a, e, u * 2); if (u > 0.5 + w) return mix(e, b, u * 2 - 1); const p = mix(a, e, (0.5 - w) * 2), q = mix(e, b, w * 2), k = (u - 0.5 + w) / (2 * w); return mix(mix(p, e, k), mix(e, q, k), k); };
  const R = (u) => { let i = 0; while (i < rad.length - 2 && u > rad[i + 1][0]) i++; const k = clamp((u - rad[i][0]) / (rad[i + 1][0] - rad[i][0])); return lerp(rad[i][1], rad[i + 1][1], k * k * (3 - 2 * k)); };
  const out = []; let x = null;
  for (let i = 0; i < n; i++) { const u = lerp(u0, u1, i / (n - 1)), t = nrm(sub(at(Math.min(1, u + 0.02)), at(Math.max(0, u - 0.02)))); x = x ? nrm(add(x, t, -dot(x, t))) : nrm(add(ref, t, -dot(ref, t))); out.push({ c: at(u), x, y: cross(t, x), a: R(u), b: R(u) * flat }); }
  return out;
}
const basis = (f, n) => { const z = nrm(f).map((v) => -v), y = nrm(n).map((v) => -v), x = nrm(cross(y, z)); return new THREE.Matrix4().makeBasis(new THREE.Vector3(...x), new THREE.Vector3(...cross(z, x)), new THREE.Vector3(...z)); };

// o: {top, pants, skin, hair:'short'|'long'|null, hairCol, fem, sleeve:'short'|'long', helmet, stripe, glove}
export function buildHuman(o = {}) {
  const g = new THREE.Group(), skinC = o.skin || '#c99470', skin = std(skinC, 0.58), top = std(o.top || '#3f6ea5', 0.86), pants = std(o.pants || '#2b3446', 0.9), topD = top.clone(); topD.color.multiplyScalar(0.72);
  const add3 = (geo, m, parent = g) => { const q = new THREE.Mesh(geo, m); q.castShadow = q.receiveShadow = true; parent.add(q); return q; };
  const headG = new THREE.Group(); g.add(headG);
  const head = add3(headGeo(!!o.fem, skinC, o.fem ? '#b2564c' : '#a9705a'), std('#ffffff', 0.55, { vertexColors: true }), headG);
  const dark = std(o.hairCol || '#17120f', 0.62);
  add3(browGeo(!!o.fem), dark, headG);
  const eyes = [];
  for (const s of [-1, 1]) {
    const e = new THREE.Group(); e.position.set(s * 0.0315, 0.0035, -0.0795); headG.add(e);
    const w = add3(new THREE.SphereGeometry(0.0128, 16, 12), std('#f3efe9', 0.25), e); w.castShadow = false;
    const ball = new THREE.Group(); e.add(ball); const ir = add3(new THREE.SphereGeometry(0.0131, 14, 10, 0, Math.PI * 2, 0, 0.50), std('#2a1710', 0.2), ball); ir.rotation.x = -Math.PI / 2; ir.castShadow = false;
    const pu = add3(new THREE.SphereGeometry(0.0133, 10, 6, 0, Math.PI * 2, 0, 0.22), std('#050505', 0.1), ball); pu.rotation.x = -Math.PI / 2; pu.castShadow = false;
    const lid = add3(new THREE.SphereGeometry(0.0139, 16, 8, 0, Math.PI * 2, 0, 1.15), std(new THREE.Color(skinC).multiplyScalar(0.85), 0.6), e); lid.rotation.x = -0.22; lid.castShadow = false;
    const lash = add3(new THREE.TorusGeometry(0.0128, 0.0011, 5, 18, Math.PI), dark, e); lash.rotation.x = Math.PI / 2 + 0.30 - 0.22; lash.position.set(0, 0.0052, 0); lash.rotation.set(-Math.PI / 2 + 0.2, 0, 0); lash.castShadow = false;
    eyes.push(ball);
  }
  if (o.gear) { headG.add(fireHelmet(o)); if (o.mask !== false) headG.add(mask()); }
  else if (o.helmet) headG.add(helmet(o));
  else if (o.hair !== null) add3(once('hair' + (o.hair || 'short'), () => surfaceNet((p) => hairF(p, o.hair || 'short'), [-0.115, -0.19, -0.115], [0.115, 0.145, 0.13], 0.0042)), std(o.hairCol || '#17120f', 0.55), headG);
  // clothes + limbs
  const long = o.sleeve === 'long', GR = o.gear ? 1 : 0; /* turnout coat and trousers: wider, with a skirt, bands and boots */
  const torso = new Loft(13, 28, top, g), belt = new Loft(3, 28, std('#1b1a19', 0.6), g), hips = new Loft(6, 26, pants, g), collar = new THREE.Mesh(new THREE.TorusGeometry(0.066, 0.013, 8, 26), topD); collar.castShadow = true; g.add(collar);
  const sleeve = [0, 1].map(() => new Loft(long ? 24 : 15, 16, top, g)), arm = [0, 1].map(() => new Loft(20, 14, long ? top : skin, g)), cuff = [0, 1].map(() => new Loft(3, 16, topD, g));
  const leg = [0, 1].map(() => new Loft(20, 18, pants, g));
  const hand = [0, 1].map((i) => { const h = new THREE.Group(); g.add(h); h.matrixAutoUpdate = false; const m = {}; for (const k of Object.keys(POSES)) { m[k] = add3(handGeo(k), o.glove ? std(o.glove, 0.7) : skin, h); m[k].name = 'hand' + i; } return { h, m }; });
  const shoe = [0, 1].map(() => add3(shoeGeo(), std(o.shoe || '#2d2724', 0.55, { vertexColors: true }))); shoe.forEach((q) => { q.name = 'shoe'; });
  const band = GR ? std('#e7ee5a', 0.45, { emissive: '#8f9a1c', emissiveIntensity: 0.35 }) : null, silver = GR ? std('#dfe3e6', 0.3, { emissive: '#8a8f93', emissiveIntensity: 0.35 }) : null, B3 = (m, n = 20) => new Loft(2, n, m, g);
  const skirt = GR ? new Loft(7, 28, top, g) : null, tb = GR ? [0, 1].map(() => [B3(band, 28), B3(silver, 28)]) : null, sb = GR ? [0, 1].map(() => [B3(band), B3(silver)]) : null, lb = GR ? [0, 1].map(() => [B3(band), B3(silver)]) : null, boot = GR ? [0, 1].map(() => new Loft(6, 18, std('#17181a', 0.5), g)) : null;
  const scba = GR && o.scba !== false ? airSet(g) : null;
  const buttons = o.sleeve === 'long' ? null : [0, 1, 2].map(() => add3(new THREE.SphereGeometry(0.005, 8, 6), std('#e9e5dc', 0.4)));
  function pose(P) {
    // P: {pelvis, chest, head, sh:[l,r], hands:[{p,f,n,pose}] or hand:[grip points], hip, foot, headYaw, headPitch, elbowPole, kneePole, torsoYaw, neck}
    const shC = mix(P.sh[0], P.sh[1], 0.5), sx = nrm(sub(P.sh[1], P.sh[0])), hx = nrm(sub(P.hip[1], P.hip[0])), upT = nrm(sub(shC, P.pelvis)), neckT = add(P.head, nrm(sub(P.head, shC)), -0.115);
    // spine curve pelvis → chest → neck, body axes blended from hips to shoulders
    const spine = (u) => { const m = P.mid || add(mix(P.pelvis, shC, 0.5), cross(sx, upT), P.slump ?? -0.02); return mix(mix(P.pelvis, m, u), mix(m, shC, u), u); };
    const T = [[-0.04, 0.158, 0.118], [0.10, 0.152, 0.112], [0.24, 0.146, 0.106], [0.40, 0.150, 0.108], [0.56, 0.160, 0.114], [0.70, 0.168, 0.118], [0.82, 0.172, 0.116], [0.92, 0.176, 0.106], [1.0, 0.172, 0.092], [1.07, 0.140, 0.080], [1.12, 0.096, 0.068], [1.16, 0.068, 0.060], [1.19, 0.058, 0.054]];
    const L = len(sub(shC, P.pelvis)), fat = GR ? 1.14 : o.fem ? 0.90 : 1;
    const rings = T.map(([u, a, b]) => { const c = u <= 1 ? spine(clamp(u)) : mix(shC, neckT, (u - 1) / 0.26), q = u <= 0 ? add(c, upT, u * L) : c, x0 = nrm(mix(hx, sx, clamp(u) ** 1.2)), t = nrm(sub(spine(Math.min(1, clamp(u) + 0.05)), spine(Math.max(0, clamp(u) - 0.05)))), x = nrm(add(x0, t, -dot(x0, t))); return { c: u > 1 ? add(q, t, 0.012) : q, x, y: cross(x, t).map((v) => -v), a: a * fat, b: b * fat, e: 0.86 }; });
    torso.set(rings); const r0 = rings[0]; belt.set([-0.022, 0, 0.012].map((d) => ({ ...r0, c: add(r0.c, upT, d - 0.004), a: r0.a + 0.003, b: r0.b + 0.003 })));
    const hc = mix(P.hip[0], P.hip[1], 0.5); hips.set([0, 0.2, 0.45, 0.7, 0.9, 1].map((k) => ({ c: mix(add(r0.c, upT, -0.01), add(hc, upT, -0.045), k), x: hx, y: r0.y, a: lerp(0.156, 0.165, k) * (k > 0.95 ? 0.75 : 1), b: 0.118 * (k > 0.95 ? 0.7 : 1), e: 0.8 })));
    if (GR) { belt.mesh.visible = false; const q0 = rings[1], hl = mix(P.hip[0], P.hip[1], 0.5), dn = nrm(sub(hl, rings[2].c)), spread = Math.abs(dot(sub(P.hip[0], P.hip[1]), hx)) / 2; void spread; const fz = [0, 1].map((i) => sub(ik(P.hip[i], P.foot[i], 0.43, 0.42, P.kneePole || [0, 1, -0.6]), P.hip[i])); const fwdT = mix(nrm(fz[0]), nrm(fz[1]), 0.5), dd = nrm(mix([0, -1, 0], fwdT, 0.62));
      const sk = [0, 0.16, 0.34, 0.52, 0.70, 0.86, 1].map((k) => ({ c: add(add(q0.c, dn, -0.03), dd, k * 0.33), x: hx, y: q0.y, a: q0.a * (1.005 + 0.13 * k), b: q0.b * (1.01 + 0.30 * k), e: 0.84 })); skirt.set(sk); const hem = sk[5], h2 = sk[6], bd = (r, q, k) => ({ ...mixRing(r, q, k), a: lerp(r.a, q.a, k) + 0.004, b: lerp(r.b, q.b, k) + 0.004 }); tb[0][0].set([bd(hem, h2, 0), bd(hem, h2, 0.9)]); tb[0][1].set([bd(hem, h2, 0.28), bd(hem, h2, 0.62)].map((r) => ({ ...r, a: r.a + 0.002, b: r.b + 0.002 }))); const c5 = rings[5], c6 = rings[4]; tb[1][0].set([bd(c6, c5, 0.1), bd(c6, c5, 0.62)]); tb[1][1].set([bd(c6, c5, 0.25), bd(c6, c5, 0.47)].map((r) => ({ ...r, a: r.a + 0.002, b: r.b + 0.002 }))); }
    if (scba) { const q = rings[6], up = nrm(sub(rings[8].c, rings[4].c)), bk = dot(q.y, cross(sx, up)) > 0 ? q.y : q.y.map((v) => -v), x = nrm(cross(up, bk)); scba.matrix.makeBasis(new THREE.Vector3(...x), new THREE.Vector3(...up), new THREE.Vector3(...bk)); scba.matrix.setPosition(...add(q.c, up, -0.08)); scba.matrixWorldNeedsUpdate = true;}
    const nr = rings[11]; collar.position.set(...add(nr.c, upT, -0.004)); collar.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(...nr.x), new THREE.Vector3(...nr.y), new THREE.Vector3(...nrm(cross(nr.x, nr.y))))); collar.scale.set(1.0, 0.95, 1);
    headG.position.set(...P.head); headG.rotation.order = 'YXZ'; if (P.headQ) headG.quaternion.copy(P.headQ); else headG.rotation.set(P.headPitch || 0, P.headYaw || 0, P.headRoll || 0); for (const e of eyes) e.rotation.set(P.eyePitch || 0, P.eyeYaw || 0, 0); if (scba && o.mask !== false) airHose();
    const fwd = nrm(cross(sx, [0, 1, 0])).map((v) => -v);
    if (buttons) buttons.forEach((b, i) => { const r = rings[8 - i], y = r.y, s = dot(y, nrm(cross([0, 1, 0], sx))) > 0 ? 1 : -1; b.position.set(...add(r.c, y, s * r.b * 1.0)); });
    for (let i = 0; i < 2; i++) {
      const s = i ? 1 : -1; let H = P.hands && P.hands[i];
      if (!H) { const G0 = P.hand[i], f = P.gripF || [0, -0.35, -1], n = nrm(add([0, -1, 0.0], nrm(f), -dot([0, -1, 0], nrm(f)))); H = { p: add(add(G0, nrm(f), -0.075), n, -0.022), f, n, pose: 'fist' }; }   // handlebar grip
      const S0 = P.sh[i], dl = len(sub(H.p, S0)), wr = dl > 0.563 ? add(S0, sub(H.p, S0), 0.563 / dl) : H.p, e = ik(S0, wr, 0.30, 0.265, (P.elbowPole && P.elbowPole[i]) || [s * 0.55, -1, 0.35]);
      const wr2 = add(wr, nrm(H.f), -0.0), ref = nrm(cross(sub(e, S0), [0, 0, 1]));
      const aR = [[0, 0.040], [0.25, 0.045], [0.5, 0.0395], [0.62, 0.041], [0.8, 0.034], [1, 0.0255]], jR = GR ? [[0, 0.076], [0.12, 0.078], [0.3, 0.072], [0.5, 0.062], [0.65, 0.054], [0.9, 0.046], [1, 0.041]] : [[0, 0.064], [0.12, 0.064], [0.3, 0.056], [0.5, 0.052], [0.65, 0.050], [0.9, 0.038], [1, 0.036]];
      arm[i].set(limbRings(S0, e, wr2, 20, aR, ref, long ? 0.6 : 0.1, long ? 0.92 : 1, 0.92));
      const sR = long ? limbRings(S0, e, wr2, 20, jR, ref, 0, 0.955) : limbRings(S0, e, wr2, 11, [[0, 0.062], [0.12, 0.063], [0.3, 0.058], [0.42, 0.060]], ref, 0, 0.40);
{ const bk = nrm(sub(S0, e)), q = sR[0]; sR.unshift(...[86, 66, 46, 24].map((d) => { const a = d * Math.PI / 180; return { ...q, c: add(q.c, bk, q.a * Math.sin(a) * 0.92), a: q.a * Math.cos(a), b: q.b * Math.cos(a) }; })); }
      sleeve[i].set(sR); const lr = sR[sR.length - 1], pr = nrm(sub(sR[sR.length - 1].c, sR[sR.length - 2].c)); cuff[i].set([-0.022, -0.008, 0.002].map((d) => ({ ...lr, c: add(lr.c, pr, d), a: lr.a + 0.0042 - 30 * Math.max(0, d) * 0.03, b: lr.b + 0.0042 })));
      if (GR) { const k = sR.length, a = sR[k - 7], b = sR[k - 5], w = (r, e) => ({ ...r, a: r.a + e, b: r.b + e }); sb[i][0].set([w(a, 0.003), w(b, 0.003)]); sb[i][1].set([w(mixRing(a, b, 0.3), 0.005), w(mixRing(a, b, 0.7), 0.005)]); }
      const M = basis(H.f, H.n); M.setPosition(...wr); if (i) M.multiply(new THREE.Matrix4().makeScale(-1, 1, 1)); hand[i].h.matrix.copy(M); hand[i].h.matrixWorldNeedsUpdate = true;
      for (const k of Object.keys(POSES)) hand[i].m[k].visible = k === poseKey(H.pose);
      const kn = ik(P.hip[i], P.foot[i], 0.43, 0.42, P.kneePole || [s * 0.25, 1, -0.6]);
      const lr2 = limbRings(P.hip[i], kn, P.foot[i], 20, GR ? [[0, 0.104], [0.2, 0.102], [0.48, 0.086], [0.6, 0.083], [0.75, 0.084], [1, 0.086]] : [[0, 0.092], [0.2, 0.086], [0.48, 0.062], [0.6, 0.061], [0.75, 0.058], [1, 0.054]], [1, 0, 0], 0, GR ? 0.86 : 0.985); lr2[0].a *= 0.8; lr2[0].b *= 0.8; leg[i].set(lr2);
      if (GR) { const k = lr2.length, w = (r, e) => ({ ...r, a: r.a + e, b: r.b + e }), a = lr2[k - 6], b = lr2[k - 4]; lb[i][0].set([w(a, 0.003), w(b, 0.003)]); lb[i][1].set([w(mixRing(a, b, 0.3), 0.005), w(mixRing(a, b, 0.7), 0.005)]); const e = lr2[k - 1], an = P.foot[i], up = nrm(sub(kn, an)); boot[i].set([0, 0.2, 0.4, 0.6, 0.8, 1].map((q) => ({ ...e, c: add(add(an, [0, -0.02, 0.004]), up, q * 0.20), a: lerp(0.052, 0.066, q), b: lerp(0.056, 0.066, q) }))); }
      shoe[i].position.set(...P.foot[i]); if (P.footQ) shoe[i].quaternion.copy(P.footQ[i]); else shoe[i].rotation.set(P.footPitch ? P.footPitch[i] : 0, 0, 0); shoe[i].position.y += 0.0;
    }
  }
  // breathing hose, one piece: mask, slack loop to the shoulder strap, along the strap over the shoulder, down beside the cylinder to the regulator. Made anew for each pose.
  const airM = std('#15171a', 0.6), airQ = scba ? LM(new THREE.BufferGeometry(), airM, [0, 0, 0], null, g) : null; if (airQ) { airQ.name = 'airhose'; airQ.frustumCulled = false; }
  function airHose() { headG.updateMatrix(); const H = (x, y, z) => new THREE.Vector3(x, y, z).applyMatrix4(headG.matrix), C = (x, y, z) => new THREE.Vector3(x, y, z).applyMatrix4(scba.matrix), P = [H(0.018, -0.090, -0.128), H(0.046, -0.135, -0.160), C(0.072, 0.212, -0.272), C(0.096, 0.158, -0.258), C(0.122, 0.150, -0.208), C(0.140, 0.198, -0.155), C(0.143, 0.255, -0.095), C(0.132, 0.290, 0.0), C(0.124, 0.245, 0.105), C(0.118, 0.110, 0.205), C(0.114, -0.10, 0.245), C(0.098, -0.25, 0.255), C(0.050, -0.318, 0.255), C(0.020, -0.325, 0.255)]; airQ.geometry.dispose(); airQ.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P, false, 'centripetal'), 90, 0.0105, 8); }
  sleeve.forEach((q) => { q.mesh.name = 'sleeve'; }); cuff.forEach((q) => { q.mesh.name = 'cuff'; }); torso.mesh.name = 'torso'; leg.forEach((q) => { q.mesh.name = 'leg'; }); if (skirt) skirt.mesh.name = 'skirt';
  let lastF = -1; const setFade = (f) => { if (f === lastF) return; lastF = f; headG.visible = f < 0.5; torso.mesh.visible = f < 0.5; collar.visible = f < 0.5; };
  return { group: g, pose, setFade, hand, headG };
}

const mixRing = (a, b, k) => ({ ...a, c: mix(a.c, b.c, k), a: lerp(a.a, b.a, k), b: lerp(a.b, b.b, k) });
const LM = (g, m, p, r, par) => { const q = new THREE.Mesh(g, m); q.position.set(...p); if (r) q.rotation.set(...r); q.castShadow = q.receiveShadow = true; par.add(q); return q; };
// breathing set on the back: plate, cylinder, straps over the shoulders and round the waist (frame: x right, y up, z backwards, origin in the chest)
function airSet(g) {
  const G = new THREE.Group(); G.matrixAutoUpdate = false; g.add(G); const rub = std('#1a1c1f', 0.8), yel = std('#f0c020', 0.4), stl = std('#c9cfd5', 0.3, { metalness: 0.7 });
  LM(new THREE.CapsuleGeometry(0.07, 0.30, 6, 18).scale(1.6, 1, 0.32), rub, [0, -0.02, 0.165], null, G); LM(new THREE.CapsuleGeometry(0.073, 0.34, 10, 26), yel, [0, -0.02, 0.255], null, G); for (const y of [0.09, -0.14]) LM(new THREE.CylinderGeometry(0.075, 0.075, 0.035, 26), rub, [0, y, 0.255], null, G); LM(new THREE.CylinderGeometry(0.02, 0.02, 0.07, 14), stl, [0, -0.285, 0.255], null, G); LM(new THREE.CylinderGeometry(0.028, 0.028, 0.03, 14), rub, [0, -0.325, 0.255], null, G).name = 'regulator';
  for (const s of [-1, 1]) { const c = new THREE.CatmullRomCurve3([[0.07, 0.10, 0.165], [0.095, 0.215, 0.10], [0.105, 0.262, 0.0], [0.108, 0.215, -0.105], [0.118, 0.08, -0.150], [0.150, -0.08, -0.137], [0.186, -0.17, -0.03], [0.10, -0.18, 0.15]].map(([x, y, z]) => new THREE.Vector3(s * x, y, z))); const t = new THREE.TubeGeometry(c, 44, 0.017, 8); LM(t, rub, [0, 0, 0], null, G); }
  return G;
}
// fire helmet: dome with a brim all round that is longer at the back, comb, lamp-free; neck flap; raised clear visor
function fireHelmet(o) {
  const H = new THREE.Group(), m = new THREE.MeshPhysicalMaterial({ color: o.helmet || '#d9a514', roughness: 0.28, clearcoat: 0.7, side: THREE.DoubleSide }), pr = [[0.0, 0.128], [0.035, 0.1255], [0.070, 0.113], [0.096, 0.088], [0.110, 0.055], [0.114, 0.030], [0.122, 0.020], [0.140, 0.012], [0.152, 0.004], [0.153, -0.002], [0.140, 0.003], [0.112, 0.012]].map(([r, y]) => new THREE.Vector2(r, y)), g = new THREE.LatheGeometry(pr, 48); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const z = p.getZ(i), y = p.getY(i); p.setZ(i, z * (z > 0 ? 1.24 : 1.14)); if (y < 0.022 && z > 0) p.setY(i, y - 0.30 * z * Math.max(0, 1 - y / 0.022) * 0.5); } g.computeVertexNormals(); LM(g, m, [0, 0.040, 0.008], null, H);
  const c0 = 1.05 /* starts inside the dome: further down its end came out under the brim, on the bridge of the nose */, comb = new THREE.TorusGeometry(0.128, 0.0085, 8, 40, Math.PI * 0.86 - c0); comb.rotateZ(c0); comb.rotateY(Math.PI / 2); const q = LM(comb, m, [0, 0.038, 0.010], [-0.20, 0, 0], H); q.scale.set(1.5, 1, 1.13); q.name = 'comb'; LM(new THREE.SphereGeometry(0.0085, 12, 8), m, [0, 0.128 * Math.sin(c0), -0.128 * Math.cos(c0)], null, q).name = 'combend';
  LM(new THREE.CylinderGeometry(0.1165, 0.1185, 0.016, 48, 1, true).scale(1, 1, 1.17), std('#e7ee5a', 0.4, { emissive: '#8f9a1c', emissiveIntensity: 0.35, side: THREE.DoubleSide }), [0, 0.074, 0.010], null, H);
  const flap = new THREE.CylinderGeometry(0.100, 0.118, 0.155, 34, 1, true, -Math.PI * 0.60, Math.PI * 1.20).scale(1, 1, 1.08); LM(flap, std(o.top || '#b98a45', 0.9, { side: THREE.DoubleSide }), [0, -0.040, 0.014], null, H);
  return H;
}
function mask() {
  const H = new THREE.Group(), rub = std('#15171a', 0.6), lens = new THREE.MeshStandardMaterial({ color: '#27384a', roughness: 0.06, metalness: 0.35, transparent: true, opacity: 0.72 });
  const d = new THREE.SphereGeometry(1, 30, 18, Math.PI * 1.5 - 1.12, 2.24, 0.24 * Math.PI, 0.47 * Math.PI); const l = LM(d, lens, [0, -0.022, -0.026], null, H); l.scale.set(0.081, 0.100, 0.094); l.castShadow = false;
  const pts = []; for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2, x = Math.cos(a) * 0.072, y = -0.022 + Math.sin(a) * 0.072, z = -0.026 - 0.094 * Math.sqrt(Math.max(0, 1 - (x / 0.081) ** 2 - ((y + 0.022) / 0.100) ** 2)) + 0.004; pts.push(new THREE.Vector3(x, y, z)); } LM(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 80, 0.0085, 8, true), rub, [0, 0, 0], null, H);
  LM(new THREE.CylinderGeometry(0.030, 0.034, 0.045, 22), rub, [0, -0.078, -0.118], [1.25, 0, 0], H).name = 'maskout'; LM(new THREE.CylinderGeometry(0.018, 0.018, 0.02, 16), std('#e0b21c', 0.4), [0, -0.084, -0.142], [1.25, 0, 0], H); return H;
}
// open-face helmet with a clear visor: shell as a field with a face opening, rim, stripe, strap
function helmet(o) {
  const H = new THREE.Group(), shell = (p) => { const q = [p[0], p[1] - 0.018, p[2] - 0.012]; let d = Math.abs(ell(q, [0, 0, 0], [0.118, 0.130, 0.138])) - 0.0085; d = smax(d, -(p[1] + 0.075), 0.006); return smax(d, -Math.max(Math.abs(p[0]) - 0.092 - Math.max(0, p[2] + 0.09) * 0.0, p[2] + 0.028 + Math.max(0, 0.02 - p[1]) * 0.25, p[1] - 0.062), 0.008); };
  const g = once('helmet', () => surfaceNet(shell, [-0.14, -0.10, -0.15], [0.14, 0.165, 0.17], 0.0052));
  const m = new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ color: o.helmet, roughness: 0.25, clearcoat: 0.6, clearcoatRoughness: 0.15 })); m.castShadow = m.receiveShadow = true; H.add(m);
  const st = once('hstripe', () => surfaceNet((p) => smax(shell(p) - 0.0016, Math.abs(p[0]) - 0.020, 0.002), [-0.03, 0.05, -0.15], [0.03, 0.165, 0.17], 0.0045)); H.add(new THREE.Mesh(st, std(o.stripe || '#d2262b', 0.35)));
  const vg = new THREE.SphereGeometry(1, 26, 10, Math.PI * 1.5 - 1.02, 2.04, 0.36 * Math.PI, 0.27 * Math.PI), vm = new THREE.Mesh(vg, new THREE.MeshStandardMaterial({ color: '#9fb3c4', roughness: 0.06, metalness: 0.2, transparent: true, opacity: 0.20, depthWrite: false })); vm.scale.set(0.126, 0.135, 0.146); vm.position.set(0, 0.014, 0.010); H.add(vm);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1, 0.03, 6, 30, 2.04), std('#17181b', 0.5)); rim.geometry.rotateX(-Math.PI / 2); rim.geometry.rotateY(Math.PI / 2 - 1.02 + 0 * Math.PI); rim.scale.set(0.114, 0.11, 0.132); rim.position.set(0, 0.014 + 0.135 * Math.cos(0.36 * Math.PI), 0.010); H.add(rim);
  const strap = std('#1b1c1f', 0.8); for (const s of [-1, 1]) { const a = new THREE.Vector3(s * 0.083, -0.062, 0.0), b = new THREE.Vector3(s * 0.016, -0.122, -0.052), c = new THREE.Mesh(new THREE.CapsuleGeometry(0.0055, a.distanceTo(b), 3, 8), strap); c.position.copy(a).add(b).multiplyScalar(0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); H.add(c); }
  return H;
}

// sculpted bodywork for the motorbike's headlight cowl (origin = centre of the old box)
export { surfaceNet, smin, smax, ell, capr, rbox };
export const sculpt = { cowl: () => once('cowl', () => surfaceNet((p) => smin(smin(ell(p, [0, 0.0, -0.03], [0.135, 0.085, 0.105]), ell(p, [0, 0.055, 0.03], [0.10, 0.045, 0.075]), 0.04), capr([Math.abs(p[0]), p[1], p[2]], [0.05, 0.02, 0.04], [0.20, 0.012, 0.075], 0.036, 0.022), 0.04), [-0.24, -0.11, -0.16], [0.24, 0.12, 0.13], 0.0085)) };

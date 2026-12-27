// 3D models for "Máy xúc thuỷ lực" — Three.js primitives only, metres, deterministic. Dimensions: research.md. No logos, no brand names.
// Machine frame: x forward, y up, z right. A Part holds nodes; static geometry is merged per material (few draw calls), so the whole part can fade or glow.
import * as THREE from 'three';
const K = (typeof window !== 'undefined' ? window : globalThis).MX, PI = Math.PI, TAU = 2 * PI, V = (x, y, z) => new THREE.Vector3(x, y, z);
export function prng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export function canvasTex(w, h, draw, rep = [1, 1], srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); t.anisotropy = 4; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t;
}
// ---------------------------------------------------------------- geometry
export const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
export const cyl = (r0, r1, h, n = 20, open = false, a = 0, l = TAU) => new THREE.CylinderGeometry(r0, r1, h, n, 1, open, a, l);
const cylX = (r, h, n = 20, open = false) => cyl(r, r, h, n, open).rotateZ(-PI / 2), cylZ = (r, h, n = 20, open = false) => cyl(r, r, h, n, open).rotateX(PI / 2);
export function rbox(w, h, d, r = 0.03, seg = 2) {
  r = Math.min(r, w / 2 - 1e-3, h / 2 - 1e-3, d / 2 - 1e-3); const s = new THREE.Shape(), x = w / 2 - r, y = h / 2 - r;
  s.moveTo(-x, -h / 2); s.lineTo(x, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -y); s.lineTo(w / 2, y); s.quadraticCurveTo(w / 2, h / 2, x, h / 2); s.lineTo(-x, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, y); s.lineTo(-w / 2, -y); s.quadraticCurveTo(-w / 2, -h / 2, -x, -h / 2);
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(1e-3, d - 2 * r), bevelEnabled: true, bevelThickness: r, bevelSize: r * 0.999, bevelOffset: -r * 0.999 + 0, bevelSegments: seg, curveSegments: 3 }); g.translate(0, 0, -(d - 2 * r) / 2); return g;
}
// outline [[x, y], …] extruded along z from z0 to z1; holes = [[x, y, r], …]
export function plate(pts, z0, z1, bevel = 0, holes = []) {
  const s = new THREE.Shape(pts.map((p) => new THREE.Vector2(p[0], p[1]))); for (const h of holes) { const q = new THREE.Path(); if (Array.isArray(h[0])) q.setFromPoints(h.map((p) => new THREE.Vector2(p[0], p[1]))); else q.absarc(h[0], h[1], h[2], 0, TAU, true); s.holes.push(q); }
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(1e-3, z1 - z0 - 2 * bevel), bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 2, curveSegments: 14 }); g.translate(0, 0, z0 + bevel); return g;
}
// smooth closed outline through control points
const round = (pts, n = 6) => new THREE.CatmullRomCurve3(pts.map((p) => V(p[0], p[1], 0)), true, 'centripetal').getPoints(pts.length * n).slice(0, -1).map((p) => [p.x, p.y]);
const _up = V(0, 1, 0);
export function between(o, a, b) { const A = a.isVector3 ? a : V(...a), B = b.isVector3 ? b : V(...b), d = B.clone().sub(A); o.position.copy(A).add(B).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(_up, d.normalize()); return o; }
const tmpO = new THREE.Object3D();
export function rodG(a, b, r, n = 10) { const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), g = cyl(r, r, L, n); between(tmpO, a, b); tmpO.updateMatrix(); g.applyMatrix4(tmpO.matrix); return g; }
export function pipeG(pts, r, seg = 40, n = 8, closed = false) { return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => V(...p)), closed, 'centripetal'), seg, r, n, closed); }
export function gearG(n, rp, m, w, internal = 0, bore = 0, a0 = 0) {      // spur gear in x–y, thickness w about z = 0, a tooth centred on angle a0; internal = outer radius of the ring
  const P = [], ra = internal ? rp - m * 0.95 : rp + m * 0.95, rf = internal ? rp + m * 1.15 : rp - m * 1.15, f = (r, a) => P.push([r * Math.cos(a), r * Math.sin(a)]);
  for (let i = 0; i < n; i++) { const c = a0 + i * TAU / n, h = TAU / n; f(rf, c - 0.36 * h); f(rp, c - 0.25 * h); f(ra, c - 0.12 * h); f(ra, c + 0.12 * h); f(rp, c + 0.25 * h); f(rf, c + 0.36 * h); }
  if (internal) { const O = []; for (let i = 0; i < 90; i++) O.push([internal * Math.cos(i / 90 * TAU), internal * Math.sin(i / 90 * TAU)]); return plate(O, -w / 2, w / 2, 0, [P.slice().reverse()]); }
  return plate(P, -w / 2, w / 2, 0, bore ? [[0, 0, bore]] : []);
}
export function merge(list) {
  let n = 0; const G = list.map((g) => { const q = g.index ? g.toNonIndexed() : g; if (!q.attributes.normal) q.computeVertexNormals(); n += q.attributes.position.count; return q; });
  const P = new Float32Array(n * 3), N = new Float32Array(n * 3), U = new Float32Array(n * 2); let o = 0;
  for (const g of G) { P.set(g.attributes.position.array, o * 3); N.set(g.attributes.normal.array, o * 3); if (g.attributes.uv) U.set(g.attributes.uv.array, o * 2); o += g.attributes.position.count; }
  const r = new THREE.BufferGeometry(); r.setAttribute('position', new THREE.BufferAttribute(P, 3)); r.setAttribute('normal', new THREE.BufferAttribute(N, 3)); r.setAttribute('uv', new THREE.BufferAttribute(U, 2)); return r;
}
// ---------------------------------------------------------------- parts
const PAL = {
  paint: { color: '#eaa31b', roughness: 0.42, metalness: 0.08 }, paint2: { color: '#d8921a', roughness: 0.5, metalness: 0.08 }, dark: { color: '#4b5159', roughness: 0.6, metalness: 0.2 }, black: { color: '#17191c', roughness: 0.75, metalness: 0.1 },
  steel: { color: '#8f969d', roughness: 0.42, metalness: 0.8 }, worn: { color: '#6f6a62', roughness: 0.5, metalness: 0.6 }, chrome: { color: '#dfe4e9', roughness: 0.14, metalness: 1 }, cast: { color: '#6d747c', roughness: 0.55, metalness: 0.55 }, iron: { color: '#646b73', roughness: 0.6, metalness: 0.5 },
  cut: { color: '#aeb6bf', roughness: 0.75, metalness: 0.05 }, brass: { color: '#c79a4a', roughness: 0.35, metalness: 0.8 }, rubber: { color: '#1b1d20', roughness: 0.8, metalness: 0 }, eng: { color: '#7c858c', roughness: 0.5, metalness: 0.45 }, alu: { color: '#bcc3ca', roughness: 0.35, metalness: 0.8 },
  glass: { color: '#9fc0d0', roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.24, depthWrite: false, side: THREE.DoubleSide }, glassC: { color: '#a9bccb', roughness: 0.15, metalness: 0.2, transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide },
  white: { color: '#e6e8ea', roughness: 0.4, metalness: 0.05 }, red: { color: '#b3261e', roughness: 0.4 }, seat: { color: '#3a3532', roughness: 0.8 }, lens: { color: '#f4f7fa', roughness: 0.1, metalness: 0.2, emissive: '#fff6e0', emissiveIntensity: 0.25 },
  blue: { color: '#2c62a0', roughness: 0.45, metalness: 0.2 }, green: { color: '#5fae5a', roughness: 0.5, metalness: 0.2 }, plate2: { color: '#f3f4f5', roughness: 0.6 },
};
export class Part {
  constructor(name) { this.name = name; this.g = new THREE.Group(); this.mats = {}; this.nodes = [this.g]; this.bins = new Map(); this.st = ''; }
  mat(k) { if (this.mats[k]) return this.mats[k]; const m = new THREE.MeshStandardMaterial(PAL[k]); m.userData = { o0: PAL[k].opacity ?? 1, t0: !!PAL[k].transparent, e0: m.emissive.clone(), ei0: m.emissiveIntensity }; return (this.mats[k] = m); }
  node(parent = this.g) { const n = new THREE.Group(); parent.add(n); this.nodes.push(n); return n; }
  add(node, geo, k, p = null, r = null) { if (r) { geo.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(r[0], r[1], r[2]))); } if (p) geo.translate(p[0], p[1], p[2]); node = node || this.g; let b = this.bins.get(node); if (!b) this.bins.set(node, (b = {})); (b[k] = b[k] || []).push(geo); return geo; }
  done() { for (const [n, b] of this.bins) for (const k in b) { const m = new THREE.Mesh(merge(b[k]), this.mat(k)); m.castShadow = !PAL[k].transparent; m.receiveShadow = true; n.add(m); } this.bins.clear(); return this; }
  // {vis, a: opacity, glow: 0…1, col}
  look(L = {}) {
    const vis = L.vis !== false && (L.a ?? 1) > 0.01, key = vis + '|' + (L.a ?? 1).toFixed(3) + '|' + (L.glow || 0).toFixed(3) + '|' + (L.col || ''); if (key === this.st) return; this.st = key; this.g.visible = vis; if (!vis) return;
    const a = L.a ?? 1, gl = L.glow || 0;
    for (const k in this.mats) { const m = this.mats[k], u = m.userData, o = u.o0 * a, tr = u.t0 || a < 0.985; if (m.transparent !== tr) { m.transparent = tr; m.needsUpdate = true; } m.opacity = o; m.depthWrite = u.t0 ? false : a > 0.6;
      if (gl > 0.003) { m.emissive.set(L.col || '#ff8a2a'); m.emissiveIntensity = 0.55 * gl; } else { m.emissive.copy(u.e0); m.emissiveIntensity = u.ei0; } }
    this.g.traverse((o) => { if (o.isMesh && o.userData.cs === undefined) o.userData.cs = o.castShadow; if (o.isMesh) o.castShadow = o.userData.cs && a > 0.6; });
  }
}
// ---------------------------------------------------------------- oil
export const OIL = { hi: '#ff7a1f', lo: '#3f9fff', pi: '#7be36a', off: '#8a6a45' };
const pulseTex = (() => { let t = null; return () => t || (t = canvasTex(64, 8, (c, w, h) => { const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(255,255,255,0.35)'); g.addColorStop(0.45, 'rgba(255,255,255,0.35)'); g.addColorStop(0.62, 'rgba(255,255,255,1)'); g.addColorStop(0.8, 'rgba(255,255,255,1)'); g.addColorStop(0.95, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0.35)'); c.clearRect(0, 0, w, h); c.fillStyle = g; c.fillRect(0, 0, w, h); })); })();
// a hose / pipe with an oil glow that runs along it. pts may change every frame (set()).
export class Line {
  constructor(parent, r, base = 'rubber', { period = 0.34, seg = 36, n = 8 } = {}) {
    this.r = r; this.seg = seg; this.n = n; this.period = period; const nv = (seg + 1) * (n + 1); this.geo = new THREE.BufferGeometry();
    for (const [k, s] of [['position', 3], ['normal', 3], ['uv', 2]]) this.geo.setAttribute(k, new THREE.BufferAttribute(new Float32Array(nv * s), s)); const I = []; for (let i = 0; i < seg; i++) for (let j = 0; j < n; j++) { const a = i * (n + 1) + j, b = a + n + 1; I.push(a, b, a + 1, b, b + 1, a + 1); } this.geo.setIndex(I);
    this.m = new THREE.MeshStandardMaterial(PAL[base]); this.mesh = new THREE.Mesh(this.geo, this.m); this.mesh.castShadow = true; this.mesh.frustumCulled = false; parent.add(this.mesh);
    const tx = pulseTex().clone(); tx.needsUpdate = true; this.tx = tx; this.gm = new THREE.MeshBasicMaterial({ map: tx, color: OIL.hi, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); this.glow = new THREE.Mesh(this.geo, this.gm); this.glow.frustumCulled = false; this.glow.renderOrder = 3; parent.add(this.glow);
  }
  set(pts) {
    const C = new THREE.CatmullRomCurve3(pts.map((p) => (p.isVector3 ? p : V(...p))), false, 'centripetal'), P = C.getSpacedPoints(this.seg), { n, seg, r } = this, po = this.geo.attributes.position, no = this.geo.attributes.normal, uv = this.geo.attributes.uv; let L = 0, N0 = null, Tp = null; const Q = new THREE.Quaternion(); this.pts = P;
    for (let i = 0; i <= seg; i++) { const T = P[Math.min(seg, i + 1)].clone().sub(P[Math.max(0, i - 1)]).normalize(); if (!N0) N0 = V(0, 0, 1).cross(T).lengthSq() < 0.05 ? V(1, 0, 0) : V(0, 0, 1); else N0.applyQuaternion(Q.setFromUnitVectors(Tp, T)); Tp = T.clone(); N0.sub(T.clone().multiplyScalar(N0.dot(T))).normalize(); const B = T.clone().cross(N0); if (i) L += P[i].distanceTo(P[i - 1]);
      for (let j = 0; j <= n; j++) { const a = j / n * TAU, c = Math.cos(a), s = Math.sin(a), k = i * (n + 1) + j, nx = N0.x * c + B.x * s, ny = N0.y * c + B.y * s, nz = N0.z * c + B.z * s; no.setXYZ(k, nx, ny, nz); po.setXYZ(k, P[i].x + nx * r, P[i].y + ny * r, P[i].z + nz * r); uv.setXY(k, L / this.period, j / n); } }
    po.needsUpdate = no.needsUpdate = uv.needsUpdate = true; this.len = L; return this;
  }
  flow(on, col, dist, a = 1) { const v = on * a > 0.01; this.glow.visible = v; if (v) { this.gm.color.set(col); this.gm.opacity = 0.95 * on * a; this.tx.offset.x = -((dist / this.period) % 1); } }
  fade(a) { const vis = a > 0.01, tr = a < 0.985; this.mesh.visible = vis; if (this.m.transparent !== tr) { this.m.transparent = tr; this.m.needsUpdate = true; } this.m.opacity = a; this.m.depthWrite = a > 0.6; this.mesh.castShadow = a > 0.6; if (!vis) this.glow.visible = false; }
}
// ---------------------------------------------------------------- hydraulic cylinder with a see-through barrel; pins p0 (base) → p1 (rod eye)
export class Cyl {
  constructor(parent, spec, o = {}) {
    const g = new THREE.Group(); parent.add(g); this.g = g; this.spec = spec; const R = spec.bore / 2, Rb = o.rb || R + 0.017, eye = 0.14, LB = spec.min - eye; this.R = R; this.LB = LB; this.e0 = 0.13; const pt = (this.part = new Part('cyl')); g.add(pt.g);
    const br = (this.bar = pt.node()), rd = (this.rod = pt.node()), Y = (q, k, y, node, r = null) => pt.add(node, q, k, [0, y, 0], r);
    // barrel tube (fades), end caps, gland, pin eyes; y along the axis from the base pin
    this.tubeM = new THREE.MeshStandardMaterial({ ...PAL[o.paint || 'paint'] }); this.tube = new THREE.Mesh(merge([cyl(Rb, Rb, LB - 0.24, 24, true).translate(0, 0.1 + (LB - 0.24) / 2, 0)]), this.tubeM); this.tube.castShadow = true; br.add(this.tube);
    Y(cyl(Rb * 1.0, Rb * 1.0, 0.05, 24), 'paint', 0.085, br); Y(cylZ(0.075, o.w || 0.12, 20), 'paint', 0, br); Y(cylZ(0.036, (o.w || 0.12) + 0.09, 16), 'steel', 0, br);
    Y(cyl(Rb * 1.13, Rb * 1.13, 0.13, 24), 'paint', LB - 0.085, br); Y(cyl(Rb * 0.93, Rb * 0.93, 0.03, 24), 'dark', LB - 0.01, br); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; Y(cyl(0.007, 0.007, 0.02, 6), 'steel', 0, br).translate(Math.cos(a) * Rb, LB - 0.015, Math.sin(a) * Rb); }
    // rod (origin at the rod-eye pin, pointing back to the piston)
    const Lr = spec.min - this.e0 - 0.03, rr = spec.rod / 2; Y(cyl(rr, rr, Lr - 0.05, 22), 'chrome', -Lr / 2 - 0.025, rd); Y(cylZ(0.07, o.w2 || o.w || 0.12, 20), 'cast', 0, rd); Y(cylZ(0.034, (o.w2 || o.w || 0.12) + 0.09, 16), 'steel', 0, rd);
    this.pist = pt.node(rd); Y(cyl(R - 0.001, R - 0.001, 0.09, 24), 'steel', -(Lr + 0.0) + 0.045, this.pist); for (const d of [0.018, 0.045, 0.072]) Y(cyl(R + 0.0004, R + 0.0004, 0.008, 24, true), 'black', -Lr + d, this.pist);
    pt.done();
    const om = (c) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false, transparent: true, opacity: 0.6, depthWrite: false });
    this.oc = new THREE.Mesh(cyl(R * 0.985, R * 0.985, 1, 24), om(OIL.hi)); this.or = new THREE.Mesh(cyl(R * 0.985, R * 0.985, 1, 24, true), om(OIL.lo)); g.add(this.oc, this.or); this.Lr = Lr;
  }
  // look: a = overall opacity, cut = barrel openness 0…1, st: +1 extending, −1 retracting, 0 idle; glow
  set(p0, p1, { a = 1, cut = 0, st = 0, glow = 0 } = {}) {
    const A = V(...p0), B = V(...p1), d = B.clone().sub(A), L = d.length(); this.L = L; this.g.position.copy(A); this.g.quaternion.setFromUnitVectors(_up, d.normalize()); this.rod.position.y = L; this.pistonY = L - this.Lr;
    this.part.look({ a, glow, col: '#ff8a2a' }); const ta = a * (1 - 0.86 * cut); this.tube.visible = ta > 0.01; const tr = ta < 0.985; if (this.tubeM.transparent !== tr) { this.tubeM.transparent = tr; this.tubeM.needsUpdate = true; } this.tubeM.opacity = ta; this.tubeM.depthWrite = ta > 0.6; this.tube.castShadow = a > 0.6;
    this.tubeM.emissive.set('#ff8a2a'); this.tubeM.emissiveIntensity = 0.5 * glow; this.pist.visible = cut > 0.05;
    const y0 = 0.11, y1 = L - this.Lr, y2 = y1 + 0.09, y3 = this.LB - 0.15, col = (m, s) => { m.material.color.set('#9a7a55').lerp(new THREE.Color(s > 0 ? OIL.hi : OIL.lo), Math.min(1, Math.abs(s) * 1.4)); };
    this.oc.visible = this.or.visible = cut > 0.05 && a > 0.05; this.oc.scale.y = Math.max(0.004, y1 - y0); this.oc.position.y = (y0 + y1) / 2; this.or.scale.y = Math.max(0.004, y3 - y2); this.or.position.y = (y2 + y3) / 2; col(this.oc, st); col(this.or, -st); this.oc.material.opacity = 0.85 * cut * a; this.or.material.opacity = 0.62 * cut * a;
    this.vol = [y1 - y0, y3 - y2];
  }
}
// ---------------------------------------------------------------- PERSON (from pieces/vuot-xe-khuat-hyperframes; forward −z), with a hard hat
function ik3(a, b, l1, l2, pole) { const A = V(...a), B = V(...b), d = B.clone().sub(A); let L = Math.min(d.length(), l1 + l2 - 1e-3); const dn = d.clone().normalize(), x = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - x * x)), P = V(...pole), pp = P.sub(dn.clone().multiplyScalar(P.dot(dn))).normalize(); return A.add(dn.multiplyScalar(x)).add(pp.multiplyScalar(h)).toArray(); }
export function buildPerson(P, o = {}) {
  const pt = new Part('person'), c = (k, col, r = 0.75) => { PAL['p' + o.id + k] = { color: col, roughness: r }; return 'p' + o.id + k; }, jk = c('j', o.jacket || '#e8622a'), pn = c('p', o.pants || '#28344d'), sk = c('s', '#c98f6b', 0.6), sh = c('h', '#2a2522'), hat = c('t', o.hat || '#f4f5f6', 0.35), blk = 'black', ref = c('r', '#d9dd8a', 0.4);
  const cap = (a, b, r, k, sx = 1, sz = 1) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), g = new THREE.CapsuleGeometry(r, L, 4, 12); g.scale(sx, 1, sz); between(tmpO, a, b); tmpO.updateMatrix(); g.applyMatrix4(tmpO.matrix); pt.add(null, g, k); };
  cap([P.pelvis[0] - 0.05, P.pelvis[1], P.pelvis[2]], [P.pelvis[0] + 0.05, P.pelvis[1], P.pelvis[2]], 0.125, pn); cap(P.pelvis, P.chest, 0.15, jk, 1.12, 0.74); cap([P.pelvis[0], P.pelvis[1] + 0.13, P.pelvis[2]], [P.pelvis[0], P.pelvis[1] + 0.16, P.pelvis[2]], 0.153, ref, 1.13, 0.76);
  const H = P.head; cap([P.chest[0], P.chest[1] + 0.1, P.chest[2]], H, 0.05, sk); const S = (r, p, k, s = [1, 1, 1]) => { const g = new THREE.SphereGeometry(r, 18, 14); g.scale(...s); g.translate(H[0] + p[0], H[1] + p[1], H[2] + p[2]); pt.add(null, g, k); };
  S(0.095, [0, 0, 0], sk, [0.9, 1.1, 1]); S(0.05, [0, -0.062, -0.05], sk, [1.15, 0.85, 1]); S(0.018, [0, -0.005, -0.1], sk, [0.8, 1.2, 1.2]); for (const s of [-1, 1]) { S(0.011, [s * 0.033, 0.018, -0.088], blk); S(0.02, [s * 0.088, 0, 0], sk, [0.5, 1.2, 0.8]); } S(0.099, [0, 0.0, 0.018], 'p' + o.id + 'h', [0.92, 1.05, 0.95]);
  { const g = new THREE.SphereGeometry(0.128, 24, 12, 0, TAU, 0, PI / 2); g.scale(0.95, 0.95, 1.12); g.translate(H[0], H[1] + 0.04, H[2]); pt.add(null, g, hat); const b = cyl(0.135, 0.14, 0.012, 28); b.scale(0.95, 1, 1.25); b.translate(H[0], H[1] + 0.042, H[2] - 0.02); pt.add(null, b, hat); pt.add(null, rbox(0.03, 0.03, 0.22, 0.01), hat, [H[0], H[1] + 0.158, H[2]]); }
  for (let i = 0; i < 2; i++) { const e = ik3(P.sh[i], P.hand[i], 0.3, 0.28, P.elbowPole[i]), k = ik3(P.hip[i], P.foot[i], 0.44, 0.45, P.kneePole); cap(P.sh[i], e, 0.054, jk); cap(e, P.hand[i], 0.044, jk); { const g = rbox(0.08, 0.08, 0.1, 0.03); g.translate(...P.hand[i]); pt.add(null, g, blk); } cap(P.hip[i], k, 0.075, pn); cap(k, P.foot[i], 0.058, pn); { const g = rbox(0.1, 0.09, 0.27, 0.03); g.translate(P.foot[i][0], P.foot[i][1] - 0.035, P.foot[i][2] - 0.05); pt.add(null, g, sh); } }
  return pt.done();
}

// =====================================================================================================================
//  AXIAL PISTON PUMP (swashplate). Shaft along +x; 9 pistons; cylinder block shown as clear glass so the pistons and the oil in every bore are visible.
//  Piston ball i sits on the swash plane x = xs + y·tan α (α tilts about z): x_i = K.pistonX(θ, i, α). Rotation is negative about +x, so the
//  near half (z > 0) pushes its pistons towards the valve plate (delivery) and the far half (z < 0) draws oil in.
// =====================================================================================================================
export function buildPump(opt = {}) {
  const pt = new Part('pump'), g = pt.g, R = K.pump.R, rb = 0.0125, xs = -0.07, xb0 = -0.012, xb1 = 0.075;      // block from xb0 to xb1, valve plate at xb1
  const st = pt.node(), rotN = pt.node(), sw = pt.node(), pistons = [];
  const caseM = pt.mat('cast');
  if (!opt.bare) {            // back half of the housing, end covers
    pt.add(st, cyl(0.108, 0.108, 0.215, 48, true, PI * 0.5, PI).rotateZ(-PI / 2), 'cast', [0.0, 0, 0]);
    pt.add(st, cyl(0.114, 0.114, 0.215, 48, true, PI * 0.5, PI).rotateZ(-PI / 2), 'cast', [0.0, 0, 0]);
    for (const y of [-1, 1]) pt.add(st, box(0.215, 0.006, 0.003), 'cut', [0.0, y * 0.111, 0]);
    pt.mat('cast').side = THREE.DoubleSide;
  }
  pt.add(st, cylX(0.088, 0.006, 40), 'brass', [xb1 + 0.0035, 0, 0]);                                       // valve plate
  pt.add(st, cylX(0.092, 0.05, 40), 'cast', [xb1 + 0.032, 0, 0]);                                           // end cover with the ports
  for (let i = 0; i < 8; i++) { const a = (i + 0.5) / 8 * TAU; pt.add(st, cylX(0.006, 0.06, 8), 'steel', [xb1 + 0.034, 0.08 * Math.cos(a), 0.08 * Math.sin(a)]); }
  // shaft, bearing
  pt.add(rotN, cylX(0.015, 0.33, 20), 'chrome', [-0.075, 0, 0]); pt.add(rotN, box(0.05, 0.007, 0.007), 'dark', [-0.215, 0.0145, 0]); pt.add(st, new THREE.TorusGeometry(0.03, 0.011, 10, 26).rotateY(PI / 2), 'steel', [-0.185, 0, 0]);
  // cylinder block (glass) with bores; steel spline collar
  const blk = new THREE.Mesh(merge([(() => { const P = []; for (let i = 0; i < 48; i++) P.push([0.073 * Math.cos(i / 48 * TAU), 0.073 * Math.sin(i / 48 * TAU)]); const H = [[0, 0, 0.018]]; for (let i = 0; i < 9; i++) { const a = i * TAU / 9; H.push([R * Math.cos(a), R * Math.sin(a), rb]); } return plate(P, 0, xb1 - xb0, 0, H).applyMatrix4(new THREE.Matrix4().makeBasis(V(0, 1, 0), V(0, 0, 1), V(1, 0, 0))).translate(xb0, 0, 0); })()]), new THREE.MeshStandardMaterial({ color: '#b9cfe0', roughness: 0.12, metalness: 0.3, transparent: true, opacity: 0.36, depthWrite: false, side: THREE.DoubleSide }));
  for (const x of [xb0 + 0.001, xb1 - 0.002]) pt.add(rotN, new THREE.TorusGeometry(0.0722, 0.0016, 8, 60).rotateY(PI / 2), 'steel', [x, 0, 0]);
  blk.renderOrder = 4; rotN.add(blk); pt.add(rotN, cylX(0.024, 0.035, 20), 'steel', [xb0 - 0.018, 0, 0]);
  // retainer plate turns with the block but lies on the swash plane → own node; swash: disc + cradle + tilt arm
  pt.add(sw, cylX(0.082, 0.018, 44), 'paint', [-0.0215, 0, 0]); pt.add(sw, cylX(0.076, 0.003, 44), 'chrome', [-0.0110, 0, 0]); pt.add(sw, plate([[-0.03, -0.045], [-0.03, 0.045], [-0.062, 0.025], [-0.07, 0], [-0.062, -0.025]], -0.055, 0.055, 0.003), 'paint2'); pt.add(sw, rbox(0.016, 0.06, 0.02, 0.004), 'paint2', [-0.024, 0.1, 0]);
  const oilM = (c) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false });
  for (let i = 0; i < 9; i++) { const a = i * TAU / 9, n = pt.node(rotN); n.position.set(0, R * Math.cos(a), R * Math.sin(a)); const slip = pt.node(rotN);
    pt.add(n, cylX(rb - 0.0006, 0.096, 18), 'chrome', [0.062, 0, 0]); pt.add(n, cylX(0.0075, 0.02, 14), 'steel', [0.008, 0, 0]); pt.add(n, new THREE.SphereGeometry(0.0095, 14, 10), 'steel', [0, 0, 0]); pt.add(slip, cylX(0.0145, 0.006, 18), 'brass', [-0.0062, 0, 0]);
    const oil = new THREE.Mesh(cylX(rb - 0.0009, 1, 16), oilM(OIL.lo)); rotN.add(oil); pistons.push({ n, slip, oil, a, i }); }
  pt.done(); pt.add(null, box(1e-4, 1e-4, 1e-4), 'cast'); pt.done();
  function update(th, al, oa = 1) {           // th: shaft angle (rad, magnitude); the shaft turns −th about +x
    rotN.rotation.x = -th; sw.position.x = xs; sw.rotation.z = -al;
    const y = [], M = new THREE.Matrix4();
    for (const p of pistons) {
      const w = p.a - th, X = xs + K.pistonX(-th, p.i, al), dz = Math.sin(w);     // world angle of piston i about +x: y = R cos w, z = R sin w; moving to +x when z > 0
      p.n.position.x = X; p.x = X; p.slip.position.set(X, R * Math.cos(p.a), R * Math.sin(p.a)); p.slip.quaternion.setFromEuler(new THREE.Euler(th, 0, 0)).multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), -al));
      const x0 = X + 0.110, len = Math.max(0.0005, xb1 - x0); p.oil.scale.x = len; p.oil.position.set(x0 + len / 2, R * Math.cos(p.a), R * Math.sin(p.a)); const c = clamp01((dz + 0.12) / 0.24); p.oil.material.color.set(OIL.lo).lerp(new THREE.Color(OIL.hi), c); p.oil.material.transparent = oa < 0.99; p.oil.material.opacity = oa; p.oil.visible = oa > 0.01; p.del = dz;
    }
    blk.material.opacity = 0.3 * oa;
  }
  // studio version: delivery (near half) and suction (far half) pipes on the end cover
  if (!opt.bare) { const x = xb1 + 0.057; const mk = (z, pts) => { pt.add(st, cylX(0.02, 0.014, 24), 'dark', [x + 0.006, 0, z]); return new Line(g, 0.0135, 'glassC', { period: 0.07, seg: 36, n: 12 }).set(pts); }; pt.lines = [mk(0.05, [[x, 0, 0.05], [x + 0.05, 0, 0.05], [x + 0.10, 0.035, 0.06], [x + 0.14, 0.11, 0.07], [x + 0.16, 0.2, 0.08]]), mk(-0.05, [[x + 0.16, -0.2, -0.08], [x + 0.14, -0.11, -0.07], [x + 0.10, -0.035, -0.06], [x + 0.05, 0, -0.05], [x, 0, -0.05]])]; pt.done(); }
  update(0, 0.2);
  return { part: pt, g, update, lines: pt.lines, pistons, xb1, rotN, blk };
}
const clamp01 = (x) => Math.max(0, Math.min(1, x));

// =====================================================================================================================
//  EXCAVATOR (20–22 t class). under: fixed to the ground side; upper: turns by psi about y (positive = boom to the left)
// =====================================================================================================================
const mir = (f) => { for (const s of [-1, 1]) f(s); };
export function buildExcavator() {
  const root = new THREE.Group(), upper = new THREE.Group(); root.add(upper); const P = {}, A = {}; const part = (n, parent = root) => { const p = new Part(n); parent.add(p.g); P[n] = p; return p; };
  const g = K.g, T = K.trk, SW = K.swing;
  // ---------------- UNDERCARRIAGE: X carbody, box track frames, rollers, idler (front), sprocket (rear)
  const un = part('under');
  un.add(null, cyl(0.70, 0.74, 0.16, 48), 'dark', [0, 0.93, 0]); un.add(null, rbox(1.25, 0.3, 0.95, 0.05), 'dark', [0, 0.72, 0]);
  mir((s) => mir((q) => { un.add(null, plate([[-0.16, -0.16], [0.16, -0.16], [0.13, 0.12], [-0.13, 0.12]], 0, 0.40, 0.01), 'dark', [q * 0.45, 0.70, s * 0.30], [0, s > 0 ? q * 0.42 : PI - q * 0.42, 0]); un.add(null, plate([[-0.15, -0.10], [0.15, -0.10], [0.13, 0.10], [-0.13, 0.10]], 0.2, 0.82, 0.01), 'dark', [q * 0.45, 0.50, s * 0.30], [0, s > 0 ? q * 0.42 : PI - q * 0.42, 0]); }));   // X legs: low enough to pass under the upper run of the track
  mir((s) => un.add(null, rbox(0.12, 0.13, 0.22, 0.02), 'cast', [-0.70, 0.86, s * 0.40], [0, s * 0.5, 0]));
  mir((s) => mir((q) => un.add(null, rodG([-0.72, 0.86, s * 0.42 + q * 0.05], [-0.855, 0.832, s * 0.522 + q * 0.05], 0.027), 'cast')));   // hose fittings      // hose outlet blocks
  mir((s) => { const z = s * T.gauge / 2;
    un.add(null, plate([[-1.28, 0.24], [1.2, 0.24], [1.3, 0.34], [1.3, 0.52], [1.05, 0.62], [-1.05, 0.62], [-1.28, 0.54]], -0.13, 0.13, 0.015), 'dark', [0, 0, z]);
    mir((q) => un.add(null, plate([[1.2, 0.36], [1.72, 0.40], [1.72, 0.48], [1.2, 0.52]], -0.02, 0.02, 0.004), 'dark', [0, 0, z + q * 0.13]));   // idler yoke
    for (let i = 0; i < 7; i++) { const x = -1.17 + i * 0.39; un.add(null, cylZ(0.075, 0.2, 20), 'iron', [x, T.yc - T.Rp + 0.045 + 0.075 - 0.02, z]); mir((q) => un.add(null, cylZ(0.095, 0.02, 20), 'iron', [x, T.yc - T.Rp + 0.1, z + q * 0.095])); un.add(null, rbox(0.1, 0.07, 0.27, 0.012), 'dark', [x, T.yc - T.Rp + 0.125, z]); }
    for (const x of [-0.55, 0.55]) { un.add(null, cylZ(0.06, 0.16, 18), 'iron', [x, T.yc + T.Rp - 0.11, z]); un.add(null, box(0.05, 0.14, 0.05), 'dark', [x, T.yc + T.Rp - 0.2, z]); }
  });
  un.done();
  // idlers and sprockets (spin about z)
  A.idlers = []; A.sprockets = []; const ws = part('wheels'), sp = part('sprk'), RT = T.Rp;
  mir((s) => { const z = s * T.gauge / 2, n = ws.node(); n.position.set(T.xi, T.yc, z); ws.add(n, cylZ(RT - 0.045, 0.10, 40), 'iron'); mir((q) => ws.add(n, cylZ(RT - 0.075, 0.028, 40), 'cast', [0, 0, q * 0.06])); ws.add(n, cylZ(0.09, 0.2, 24), 'steel'); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; mir((q) => ws.add(n, cylZ(0.042, 0.006, 16), 'black', [0.17 * Math.cos(a), 0.17 * Math.sin(a), q * 0.0755])); } A.idlers.push(n);
    const m = sp.node(); m.position.set(T.xs, T.yc, z); A.sprockets.push(m);
    // 21-tooth rim: the gaps take the chain bushings (r ≈ 28 mm); phase: K.gap0
    const N = T.teeth, pts = []; for (let i = 0; i < N; i++) { const c = K.gap0 + i * TAU / N, h = TAU / N; for (const [u, r] of [[-0.34, RT + 0.018], [-0.25, RT - 0.008], [-0.14, RT - 0.026], [0, RT - 0.031], [0.14, RT - 0.026], [0.25, RT - 0.008], [0.34, RT + 0.018], [0.5, RT + 0.026]]) pts.push([r * Math.cos(c + u * h), r * Math.sin(c + u * h)]); }
    sp.add(m, plate(pts, -0.032, 0.032, 0, [[0, 0, 0.205]]), 'steel'); A.sprkPts = pts;
    // sprocket flange bolted to the hub; hub cover on the outer side is a separate part (removed in scene 7)
    sp.add(m, cylZ(0.222, 0.03, 40), 'cast', [0, 0, -s * 0.035]); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; sp.add(m, cylZ(0.011, 0.02, 6), 'steel', [0.232 * Math.cos(a), 0.232 * Math.sin(a), s * 0.04]); }
  }); ws.done(); sp.done();
  const cov = part('hubcover'); A.covers = []; mir((s) => { const n = cov.node(); n.position.set(T.xs, T.yc, s * T.gauge / 2); cov.add(n, cylZ(0.2, 0.11, 36), 'cast', [0, 0, s * 0.075]); cov.add(n, cylZ(0.15, 0.03, 32), 'dark', [0, 0, s * 0.14]); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; cov.add(n, cylZ(0.01, 0.02, 6), 'steel', [0.17 * Math.cos(a), 0.17 * Math.sin(a), s * 0.135]); } A.covers.push(n); }); cov.done();
  // travel motor + final drive (right side opened): fixed motor and carrier inside, ring gear on the sprocket hub
  const fd = part('final'), F = K.fd; { const n = fd.node(); n.position.set(T.xs, T.yc, T.gauge / 2); fd.add(n, cylZ(0.13, 0.30, 32), 'cast', [0, 0, -0.24]); fd.add(n, cylZ(0.155, 0.05, 32), 'cast', [0, 0, -0.1]); A.fdRing = fd.node(n); fd.add(A.fdRing, gearG(F.zr, F.zr * F.m / 2, F.m, 0.07, 0.208, 0, K.fdPhase.r), 'iron', [0, 0, 0.075]);
    A.fdSun = fd.node(n); fd.add(A.fdSun, gearG(F.zs, F.zs * F.m / 2, F.m, 0.075, 0, 0, K.fdPhase.s), 'brass', [0, 0, 0.076]); fd.add(A.fdSun, cylZ(0.02, 0.16, 18), 'chrome', [0, 0, 0.06]); A.fdPl = [];
    fd.add(n, plate(Array.from({ length: 48 }, (_, i) => [0.155 * Math.cos(i / 48 * TAU), 0.155 * Math.sin(i / 48 * TAU)]), 0, 0.012, 0, [[0, 0, 0.05]]), 'dark', [0, 0, 0.022]);
    for (let i = 0; i < 3; i++) { const a = K.fdA0 + i * TAU / 3, q = fd.node(n); q.position.set(F.cd * Math.cos(a), F.cd * Math.sin(a), 0.075); fd.add(q, gearG(F.zp, F.zp * F.m / 2, F.m, 0.066, 0, 0.024, K.fdPhase.p[i]), 'steel'); fd.add(n, cylZ(0.022, 0.1, 18), 'chrome', [F.cd * Math.cos(a), F.cd * Math.sin(a), 0.075]); A.fdPl.push(q); } } fd.done();
  // chains: 45 links per side (bushing + two link plates + triple-grouser shoe), instanced
  { const link = merge([cylZ(0.028, 0.17, 12), plate([[-0.115, -0.045], [-0.02, -0.052], [0.12, -0.045], [0.13, 0.02], [0.05, 0.045], [-0.06, 0.05], [-0.12, 0.02]], 0.062, 0.084).translate(-0.095 + 0.0, 0, 0), plate([[-0.115, -0.045], [-0.02, -0.052], [0.12, -0.045], [0.13, 0.02], [0.05, 0.045], [-0.06, 0.05], [-0.12, 0.02]], -0.084, -0.062).translate(-0.095, 0, 0)]);
    const W = T.shoe / 2, sh = merge([box(0.176, 0.014, T.shoe).translate(-0.095, -0.062, 0), ...[-0.075, 0, 0.075].map((x) => plate([[-0.013, 0], [0.013, 0], [0.006, -T.grouser - 0.002], [-0.006, -T.grouser - 0.002]], -W, W).translate(x - 0.095, -0.069, 0))]);
    const mk = (geo, k) => { const m = new THREE.InstancedMesh(geo, tr.mat(k), T.n * 2); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; tr.g.add(m); return m; }; const tr = part('tracks'); A.linkI = mk(link, 'iron'); A.shoeI = mk(sh, 'worn'); }
  // ---------------- SLEWING RING: toothed inner race fixed to the undercarriage, outer race on the upper body; centre swivel joint
  const ring = part('ring'); ring.add(null, gearG(SW.zr, SW.Rr, SW.m, 0.075, SW.Rr + 0.075, 0, 0), 'steel', [0, 1.045, 0], [-PI / 2, 0, 0]); ring.done();
  const ringO = part('ringO', upper); ringO.add(null, cyl(SW.Rr + 0.125, SW.Rr + 0.125, 0.075, 56, true), 'iron', [0, 1.05, 0]); ringO.done();
  const sv = part('swivel'); sv.add(null, cyl(0.085, 0.085, 0.5, 28), 'steel', [0, 0.92, 0]); sv.add(null, cyl(0.12, 0.12, 0.05, 28), 'cast', [0, 0.70, 0]); for (const [i, a] of [0.5, -0.5, PI - 0.5, PI + 0.5].entries()) sv.add(null, rodG([0, 0.74, 0], [0.15 * Math.cos(a), 0.74, 0.15 * Math.sin(a)], 0.02), 'steel'); sv.done();
  const svO = part('swivelO', upper); { const m = svO.mat('glassC'); svO.add(null, cyl(0.128, 0.128, 0.36, 32, true), 'glassC', [0, 1.06, 0]); for (const y of [0.88, 1.24]) svO.add(null, cyl(0.135, 0.135, 0.03, 32), 'cast', [0, y, 0]); for (let i = 0; i < 4; i++) svO.add(null, new THREE.TorusGeometry(0.108, 0.0, 4, 4), 'cast'); svO.add(null, cyl(0.05, 0.05, 0.07, 24), 'cast', [0, 1.285, 0]); } svO.done();
  // four oil grooves of the swivel (two per track): glowing rings
  A.grooves = [0.94, 1.02, 1.10, 1.18].map((y, i) => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.018, 12, 40).rotateX(PI / 2), new THREE.MeshBasicMaterial({ color: i % 2 ? OIL.lo : OIL.hi, toneMapped: false, transparent: true })); m.position.y = y; root.add(m); return m; });
  // ---------------- UPPER FRAME: deck, side members, boom foot brackets, boom cylinder brackets
  const fr = part('frame', upper);
  fr.add(null, plate([[-2.45, 1.10], [1.02, 1.10], [1.12, 1.16], [1.12, 1.30], [-2.6, 1.30], [-2.6, 1.18]], -1.33, -0.42, 0.012), 'paint'); const frR = part('frameR', upper); frR.add(null, plate([[-2.45, 1.10], [1.02, 1.10], [1.12, 1.16], [1.12, 1.30], [-2.6, 1.30], [-2.6, 1.18]], 0.62, 1.33, 0.012), 'paint'); frR.done();
  fr.add(null, plate([[-2.45, 1.10], [-0.75, 1.10], [-0.75, 1.17], [-2.45, 1.17]], -0.5, 0.7), 'dark'); fr.add(null, plate([[0.3, 1.10], [0.72, 1.10], [0.72, 1.16], [0.3, 1.16]], -0.5, 0.7), 'dark'); mir((s) => fr.add(null, box(1.1, 0.06, 0.1), 'dark', [-0.2, 1.13, s * 0.52]));
  mir((s) => { fr.add(null, plate([[-0.75, 1.14], [0.72, 1.14], [0.68, 1.27], [0.46, 1.33], [0.25, 1.72], [0.22, 1.95], [0.10, 2.03], [-0.03, 1.98], [-0.12, 1.7], [-0.5, 1.4]], -0.02, 0.02, 0.004), 'paint2', [0, 0, s * 0.235]); fr.add(null, plate([[0.40, 1.12], [0.70, 1.12], [0.64, 1.22], [0.56, 1.27], [0.47, 1.24]], -0.014, 0.014, 0.003), 'paint2', [0, 0, s * 0.43]); fr.add(null, cylZ(0.05, 0.06, 20), 'steel', [g.A[0], g.A[1], s * 0.27]); });
  fr.add(null, cylZ(0.045, 0.5, 18), 'steel', [g.A[0], g.A[1], 0]); fr.add(null, cylZ(0.04, 0.92, 16), 'steel', [g.D[0], g.D[1], 0]); fr.done();
  // ---------------- COUNTERWEIGHT, HOOD, SIDE BOXES (skin)
  const cw = part('cwt', upper); { const O = []; const n = 14; O.push([-2.05, -1.33]); O.push([-2.05, 1.33]); for (let i = 0; i <= n; i++) { const a = PI / 2 + 0.52 - (i / n) * 1.04 * 1, zz = 1.33 - (i / n) * 2.66, x = -Math.sqrt(2.82 ** 2 - zz * zz); O.push([x, zz]); } const gg = plate(O.map(([x, z]) => [x, -z]), 0, 0.98, 0.05); cw.add(null, gg, 'paint2', [0, 1.10, 0], [-PI / 2, 0, 0]); cw.add(null, box(0.02, 0.1, 1.3), 'dark', [-2.8, 1.75, 0]); mir((s) => cw.add(null, rbox(0.03, 0.09, 0.22, 0.01), 'red', [-2.62, 1.95, s * 1.02], [0, s * 0.36, 0])); } cw.done();
  const sk = part('skin', upper);
  sk.add(null, rbox(1.02, 0.12, 2.5, 0.05), 'paint', [-1.68, 2.08, 0]); sk.add(null, rbox(0.72, 0.17, 1.35, 0.06), 'dark', [-1.72, 2.2, 0.1]); for (let i = 0; i < 7; i++) sk.add(null, box(0.03, 0.01, 1.1), 'black', [-1.98 + i * 0.085, 2.288, 0.1]);
  sk.add(null, cyl(0.055, 0.055, 0.34, 16, true), 'black', [-1.55, 2.4, 0.72]); sk.add(null, cyl(0.055, 0.05, 0.12, 16, true), 'black', [-1.575, 2.6, 0.72], [0, 0, 0.45]);
  mir((s) => { sk.add(null, rbox(0.9, 0.76, 0.03, 0.012), 'paint', [-1.62, 1.69, s * 1.325]); for (let i = 0; i < 6; i++) sk.add(null, box(0.42, 0.03, 0.012), 'dark', [-1.72, 1.5 + i * 0.075, s * 1.343], [s * 0.5, 0, 0]); sk.add(null, box(0.03, 0.09, 0.02), 'black', [-1.24, 1.7, s * 1.345]); });
  sk.add(null, rbox(0.03, 0.72, 2.5, 0.01), 'paint2', [-1.16, 1.70, 0]); sk.done();
  // right side: hydraulic oil tank (behind), diesel tank (front), step + handrail; left: air filter box behind the cab
  const tk = part('tank', upper); tk.add(null, rbox(0.62, 0.86, 0.66, 0.05), 'paint', [-0.80, 1.73, 0.99]); tk.add(null, cyl(0.07, 0.07, 0.05, 20), 'dark', [-0.8, 2.18, 0.92]); tk.add(null, box(0.012, 0.3, 0.05), 'glass', [-0.8, 1.72, 1.325]); tk.done();
  const fu = part('fuel', upper); fu.add(null, rbox(0.86, 0.74, 0.66, 0.05), 'paint', [-0.03, 1.67, 0.99]); fu.add(null, cyl(0.055, 0.055, 0.05, 20), 'dark', [0.1, 2.06, 0.92]); fu.add(null, rbox(0.48, 0.42, 0.62, 0.04), 'paint', [0.66, 1.51, 1.0]); fu.add(null, box(0.4, 0.012, 0.5), 'dark', [0.66, 1.725, 1.0]);
  fu.add(null, pipeG([[0.86, 1.72, 1.28], [0.86, 2.3, 1.28], [0.75, 2.42, 1.28], [-0.4, 2.45, 1.28], [-0.48, 2.36, 1.28], [-0.48, 2.04, 1.28]], 0.016, 40, 8), 'dark'); fu.add(null, rodG([0.3, 2.04, 1.28], [0.3, 2.43, 1.28], 0.014), 'dark'); fu.add(null, rbox(0.05, 0.3, 0.18, 0.02), 'black', [0.92, 2.28, 1.38]); fu.add(null, rodG([0.86, 2.2, 1.28], [0.92, 2.25, 1.36], 0.012), 'black'); fu.done();
  // ---------------- CAB (left, z −1.33 … −0.38, x 0.05 … 1.15), operator inside
  const cb = part('cab', upper); { const z0 = -1.32, z1 = -0.36, zc = (z0 + z1) / 2, W = z1 - z0, dk = 'dark';
    cb.add(null, rbox(1.52, 0.1, W, 0.03), dk, [0.32, 1.36, zc]); cb.add(null, rbox(1.28, 0.09, W, 0.04), 'paint', [0.24, 2.985, zc]); cb.add(null, rbox(0.72, 0.03, W * 0.66, 0.01), 'glass', [0.35, 3.035, zc]);
    const side = (z) => { cb.add(null, rodG([1.10, 1.42, z], [1.02, 2.0, z], 0.032), dk); cb.add(null, rodG([1.02, 2.0, z], [0.84, 2.95, z], 0.032), dk); cb.add(null, rodG([0.28, 1.42, z], [0.28, 2.95, z], 0.03), dk); cb.add(null, rodG([-0.40, 1.42, z], [-0.38, 2.95, z], 0.035), dk); cb.add(null, box(1.3, 0.05, 0.05), dk, [0.24, 2.93, z]); cb.add(null, box(0.66, 0.05, 0.05), dk, [-0.06, 2.05, z]); cb.add(null, rbox(0.64, 0.6, 0.045, 0.02), 'paint', [-0.07, 1.71, z]); cb.add(null, plate([[0.3, 2.02], [1.0, 2.02], [0.84, 2.92], [0.3, 2.92]], -0.004, 0.004), 'glass', [0, 0, z]); cb.add(null, plate([[-0.36, 2.09], [0.26, 2.09], [0.26, 2.9], [-0.34, 2.9]], -0.004, 0.004), 'glass', [0, 0, z]); cb.add(null, plate([[0.32, 1.44], [1.08, 1.44], [1.02, 1.98], [0.32, 1.98]], -0.004, 0.004), 'glass', [0, 0, z]); cb.add(null, box(0.72, 0.045, 0.045), dk, [0.66, 2.0, z]); };
    side(z0 + 0.03); side(z1 - 0.03); cb.add(null, box(0.1, 0.03, 0.03), 'black', [0.36, 1.9, z0 - 0.005]);
    for (const [x, y] of [[1.10, 1.42], [1.02, 2.0], [0.84, 2.95]]) cb.add(null, cylZ(0.032, W - 0.04, 12), dk, [x, y, zc]);
    cb.add(null, box(0.006, 0.58, W - 0.08), 'glass', [1.06, 1.71, zc], [0, 0, 0.137]); cb.add(null, box(0.006, 0.95, W - 0.08), 'glass', [0.93, 2.475, zc], [0, 0, 0.187]); cb.add(null, box(0.03, 0.9, W - 0.06), dk, [-0.39, 1.7, zc]); cb.add(null, box(0.005, 0.8, W - 0.1), 'glass', [-0.39, 2.5, zc]);
    cb.add(null, rodG([0.98, 2.1, zc + 0.1], [0.88, 2.66, zc - 0.2], 0.009), 'black'); mir((s) => cb.add(null, rbox(0.08, 0.09, 0.14, 0.02), 'lens', [0.86, 3.07, zc + s * 0.3]));
    // seat, consoles, two joysticks, travel levers, monitor
    cb.add(null, rbox(0.48, 0.12, 0.46, 0.04), 'seat', [0.02, 1.83, zc]); cb.add(null, rbox(0.12, 0.66, 0.44, 0.05), 'seat', [-0.22, 2.16, zc], [0, 0, 0.1]); cb.add(null, rbox(0.1, 0.2, 0.26, 0.04), 'seat', [-0.27, 2.57, zc]); cb.add(null, box(0.36, 0.36, 0.36), 'black', [0.0, 1.6, zc]);
    mir((s) => { cb.add(null, rbox(0.46, 0.09, 0.13, 0.02), 'black', [0.17, 2.0, zc + s * 0.31]); cb.add(null, cyl(0.02, 0.03, 0.07, 12), 'rubber', [0.36, 2.07, zc + s * 0.31]); cb.add(null, rbox(0.045, 0.13, 0.045, 0.015), 'black', [0.365, 2.16, zc + s * 0.31]); cb.add(null, rodG([0.72, 1.42, zc + s * 0.07], [0.66, 2.02, zc + s * 0.07], 0.01), 'black'); }); cb.add(null, rbox(0.04, 0.17, 0.22, 0.01), 'black', [0.86, 2.22, zc + 0.33], [0, 0.4, 0]);
    const op = buildPerson({ pelvis: [0, 1.93, 0.0], chest: [0, 2.25, 0.05], head: [0, 2.49, 0.0], sh: [[-0.19, 2.33, 0.04], [0.19, 2.33, 0.04]], hand: [[-0.31, 2.17, -0.33], [0.31, 2.17, -0.33]], hip: [[-0.1, 1.9, -0.04], [0.1, 1.9, -0.04]], foot: [[-0.12, 1.47, -0.58], [0.12, 1.47, -0.58]], elbowPole: [[-1, -1.2, 0.4], [1, -1.2, 0.4]], kneePole: [0, 1, -0.6] }, { id: 1, jacket: '#e8622a' }); op.g.rotation.y = -PI / 2; op.g.position.set(0.02, 0, zc); cb.g.add(op.g); A.op = op;
  } cb.done();
  // ---------------- ENGINE: 4-cylinder diesel across the rear (crankshaft along z, flywheel to the right), radiator and fan on the left
  const en = part('engine', upper), EX = -1.72, EY = 1.42; { const G2 = en.g; G2.position.set(EX, EY, 0);
    A.crank = en.node(); A.pist = []; const zc = (i) => -0.40 + i * 0.165, th0 = [0, PI, PI, 0], r = 0.062, l = 0.2; A.eng = { zc, th0, r, l };
    en.add(null, rbox(0.42, 0.18, 0.78, 0.03), 'dark', [0, -0.135, -0.15]); // sump
    en.add(null, box(0.03, 0.40, 0.72), 'eng', [0.17, 0.12, -0.15]); en.add(null, rbox(0.30, 0.10, 0.74, 0.02), 'eng', [0, 0.40, -0.15]); en.add(null, rbox(0.2, 0.08, 0.68, 0.03), 'dark', [0, 0.485, -0.15]);
    en.add(null, box(0.3, 0.42, 0.02), 'eng', [0, 0.12, -0.515]); en.add(null, box(0.3, 0.42, 0.02), 'eng', [0, 0.12, 0.215]);
    en.add(null, pipeG([[0.2, 0.42, -0.42], [0.24, 0.4, -0.2], [0.24, 0.4, 0.1], [0.2, 0.47, 0.2]], 0.032, 24, 10), 'worn'); en.add(null, cylZ(0.085, 0.07, 24), 'cast', [0.2, 0.5, 0.24]); en.add(null, cylZ(0.075, 0.06, 24), 'alu', [0.2, 0.5, 0.32]); en.add(null, pipeG([[0.2, 0.5, 0.36], [0.12, 0.62, 0.3], [0.08, 0.62, 0.1], [0.08, 0.50, -0.05]], 0.03, 24, 10), 'alu');
    for (let i = 0; i < 4; i++) { en.add(null, cyl(0.012, 0.012, 0.09, 8), 'steel', [0.02, 0.55, zc(i)]); en.add(null, pipeG([[0.02, 0.59, zc(i)], [0.1, 0.6, zc(i)], [0.17, 0.45, -0.1 + i * 0.03]], 0.005, 12, 6), 'steel'); }
    en.add(null, cylZ(0.2, 0.05, 40), 'cast', [0, 0, 0.29]); en.add(A.crank, cylZ(0.165, 0.045, 40), 'iron', [0, 0, 0.245]); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; en.add(A.crank, cylZ(0.01, 0.01, 6), 'steel', [0.12 * Math.cos(a), 0.12 * Math.sin(a), 0.27]); }
    for (let i = 0; i < 5; i++) en.add(A.crank, cylZ(0.034, 0.045, 18), 'steel', [0, 0, -0.482 + i * 0.165]); for (let i = 0; i < 4; i++) { const a = PI / 2 + th0[i], c = [r * Math.cos(a), r * Math.sin(a)]; en.add(A.crank, cylZ(0.027, 0.05, 16), 'chrome', [c[0], c[1], zc(i)]); mir((s) => en.add(A.crank, plate([[-0.036, 0.1], [0.036, 0.1], [0.05, 0], [0.085, -0.055], [0.05, -0.095], [-0.05, -0.095], [-0.085, -0.055], [-0.05, 0]], -0.011, 0.011), 'cast', [0, 0, zc(i) + s * 0.038], [0, 0, a - PI / 2])); }
    for (let i = 0; i < 4; i++) { const pg = en.node(), rd = en.node(); en.add(pg, cyl(0.052, 0.052, 0.085, 28), 'alu', [0, 0.02, 0]); for (const y of [0.035, 0.05]) en.add(pg, cyl(0.0528, 0.0528, 0.005, 28, true), 'dark', [0, y, 0]); en.add(rd, plate([[-0.018, -0.1], [0.018, -0.1], [0.013, 0.1], [-0.013, 0.1]], -0.01, 0.01), 'steel'); en.add(rd, cylZ(0.024, 0.03, 16), 'steel', [0, 0.1, 0]); en.add(rd, cylZ(0.04, 0.03, 20), 'steel', [0, -0.1, 0]); const gm = new THREE.Mesh(cyl(0.05, 0.05, 1, 24), new THREE.MeshBasicMaterial({ color: '#ff8a2a', transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); G2.add(gm); A.pist.push({ pg, rd, fire: gm }); en.add(null, cyl(0.0555, 0.0555, 0.2, 28, true, -PI * 0.1, PI * 1.2), 'glassC', [0, 0.255, zc(i)]); }
    A.fan = en.node(); for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; en.add(A.fan, box(0.1, 0.24, 0.012), 'black', [0, 0, 0]).applyMatrix4(new THREE.Matrix4().makeRotationZ(a).multiply(new THREE.Matrix4().makeTranslation(0, 0.18, 0)).multiply(new THREE.Matrix4().makeRotationY(0.5))); } en.add(A.fan, cylZ(0.06, 0.06, 20), 'dark'); A.fan.position.set(0, 0.2, -0.62);
    en.add(null, rbox(0.72, 0.78, 0.09, 0.02), 'dark', [0, 0.2, -0.76]); en.add(null, box(0.62, 0.68, 0.012), 'alu', [0, 0.2, -0.712]);
  } en.done();
  // main pump: two rotating groups in tandem on the flywheel end (scale ×1,55 minh hoạ); small gear pump = pilot pump at the end
  A.pumps = []; const pg = part('pumpM', upper); { pg.g.position.set(EX, EY, 0.34); const s = 1.5, mk = (z0) => { const p = buildPump({ bare: true }); const w = new THREE.Group(); w.scale.setScalar(s); w.rotation.y = -PI / 2; w.position.z = z0; w.add(p.g); pg.g.add(w); A.pumps.push(p); }; mk(0.33); pg.add(null, cylZ(0.055, 0.1, 24), 'cast', [0, 0, 0.575]); pg.add(null, rbox(0.07, 0.11, 0.09, 0.02), 'alu', [0, 0.0, 0.62]); } pg.done();
  // ---------------- MAIN CONTROL VALVE (behind the boom foot): stack of spool sections, pilot caps at both ends
  const mv = part('mcv', upper), MX0 = -0.86, MY0 = 1.42; { const N = 6; for (let i = 0; i < N; i++) { const z = -0.30 + i * 0.115; mv.add(null, rbox(0.30, 0.30, 0.108, 0.012), 'cast', [MX0, MY0, z]); mir((s) => { mv.add(null, cylX(0.034, 0.07, 18), 'alu', [MX0 + s * 0.185, MY0 + 0.02, z]); mv.add(null, cylX(0.012, 0.03, 10), 'steel', [MX0 + s * 0.23, MY0 + 0.02, z]); }); } for (const x of [-0.11, 0.11]) for (const y of [-0.12, 0.12]) mv.add(null, cylZ(0.011, 0.76, 8), 'steel', [MX0 + x, MY0 + y, -0.0125]); for (const i of [1, 4, 5]) mir((s) => mv.add(null, cyl(0.026, 0.026, 0.06, 6), 'steel', [MX0 + 0.03, MY0 + 0.17, -0.30 + i * 0.115 + s * 0.025])); mv.add(null, cylZ(0.042, 0.07, 6), 'steel', [MX0, MY0, 0.36]); mv.add(null, box(0.34, 0.05, 0.76), 'dark', [MX0, MY0 - 0.18, 0]); } mv.done(); A.mcv = [MX0, MY0];
  // lit spool section (bucket) + moving spool end
  A.mcvLit = new THREE.Mesh(rbox(0.304, 0.304, 0.112, 0.012), new THREE.MeshBasicMaterial({ color: OIL.hi, transparent: true, opacity: 0, toneMapped: false, depthWrite: false })); A.mcvLit.position.set(MX0, MY0, -0.30 + 4 * 0.115); upper.add(A.mcvLit);
  // ---------------- SWING MOTOR + two-stage planetary gearbox + pinion (axis vertical, behind the boom foot)
  const sm = part('swingM', upper), px = SW.cd * Math.cos(SW.a), pz = SW.cd * Math.sin(SW.a); { const n = sm.node(); n.position.set(px, 0, pz); sm.add(n, cyl(0.15, 0.17, 0.22, 32), 'cast', [0, 1.29, 0]); sm.add(n, cyl(0.185, 0.185, 0.035, 32), 'cast', [0, 1.185, 0]); sm.add(n, cyl(0.135, 0.135, 0.16, 32), 'paint2', [0, 1.48, 0]); sm.add(n, cyl(0.11, 0.12, 0.2, 28), 'dark', [0, 1.66, 0]); sm.add(n, rbox(0.17, 0.09, 0.15, 0.02), 'cast', [0, 1.79, 0]); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; sm.add(n, cyl(0.01, 0.01, 0.02, 6), 'steel', [0.168 * Math.cos(a), 1.208, 0.168 * Math.sin(a)]); }
    { const u = [Math.cos(SW.a), Math.sin(SW.a)], w = (d, y) => [u[0] * d, y, u[1] * d]; sm.add(null, box(0.13, 0.10, 0.3), 'cast', w(0.68, 1.12), [0, -SW.a, 0]); sm.add(null, box(0.16, 0.035, 0.24), 'cast', w(0.61, 1.185), [0, -SW.a, 0]); sm.add(null, rodG(w(0, 1.29), w(SW.cd - 0.12, 1.29), 0.022), 'cast'); }
    A.pinion = sm.node(); A.pinion.position.set(px, 0, pz); sm.add(A.pinion, gearG(SW.zp, SW.Rp, SW.m, 0.085, 0, 0, K.pinPhase), 'brass', [0, 1.045, 0], [-PI / 2, 0, 0]); sm.add(A.pinion, cyl(0.035, 0.035, 0.2, 18), 'steel', [0, 1.09, 0]); } sm.done();
  // ---------------- BOOM (frame: origin A, x → stick pin)
  const bm = part('boom', upper), BN = bm.node(); A.boom = BN; {
    const up = [[-0.10, 0.14], [0.10, 0.27], [0.957, 0.809], [1.695, 1.177], [1.95, 1.285], [2.27, 1.325], [2.55, 1.29], [2.85, 1.18], [3.15, 1.02], [4.2, 0.665], [5.32, 0.30]], lo = [[5.36, -0.03], [4.3, 0.18], [3.21, 0.399], [2.679, 0.522], [2.31, 0.563], [1.9, 0.522], [1.08, 0.218], [0.35, -0.09], [0.0, -0.155], [-0.13, -0.05]];
    bm.add(BN, plate([...up, ...lo], -0.2, 0.2, 0.02), 'paint'); mir((s) => { bm.add(BN, plate([[4.95, 0.42], [5.36, 0.285], [5.62, 0.205], [5.80, 0.15], [5.87, 0.0], [5.80, -0.14], [5.62, -0.16], [5.3, -0.02], [4.95, 0.05]], -0.028, 0.028, 0.006), 'paint', [0, 0, s * 0.205]); bm.add(BN, cylZ(0.125, 0.05, 28), 'paint2', [g.boom, 0, s * 0.245]); bm.add(BN, cylZ(0.06, 0.03, 20), 'steel', [g.boom, 0, s * 0.28]);
      bm.add(BN, cylZ(0.17, 0.05, 32), 'paint2', [g.C[0], g.C[1], s * 0.215]); bm.add(BN, cylZ(0.05, 0.22, 20), 'steel', [g.C[0], g.C[1], s * 0.33]); bm.add(BN, plate([[2.72, 1.18], [3.45, 0.86], [3.33, 1.14], [3.24, 1.28], [3.08, 1.29], [2.95, 1.24]], -0.022, 0.022, 0.004), 'paint', [0, 0, s * 0.1]); });
    bm.add(BN, cylZ(0.15, 0.40, 28), 'paint2'); bm.add(BN, cylZ(0.036, 0.3, 16), 'steel', [g.F[0], g.F[1], 0]); bm.add(BN, rbox(0.12, 0.13, 0.12, 0.02), 'black', [1.85, 1.10, -0.255]); bm.add(BN, rbox(0.02, 0.10, 0.09, 0.008), 'lens', [1.915, 1.10, -0.255]);
  } bm.done();
  // ---------------- STICK (frame: origin B, x → bucket pin)
  const sk2 = part('stick', upper), SN = sk2.node(); A.stick = SN; {
    sk2.add(SN, plate([[-0.52, 0.10], [-0.50, 0.595], [-0.30, 0.61], [-0.106, 0.544], [0.416, 0.44], [1.3, 0.305], [2.193, 0.168], [2.94, 0.115], [3.03, 0.0], [2.94, -0.105], [2.81, -0.09], [1.3, -0.135], [0.1, -0.175], [-0.075, -0.155]], -0.15, 0.15, 0.014), 'paint');
    mir((s) => { sk2.add(SN, plate([[-0.45, 0.09], [-0.42, 0.60], [-0.60, 0.585], [-0.74, 0.50], [-0.86, 0.36], [-0.93, 0.25], [-0.91, 0.12], [-0.80, 0.08], [-0.62, 0.075]], -0.022, 0.022, 0.004), 'paint', [0, 0, s * 0.105]); sk2.add(SN, plate([[0.02, 0.5], [0.2, 0.62], [0.332, 0.655], [0.44, 0.60], [0.62, 0.40], [0.2, 0.45]], -0.02, 0.02, 0.004), 'paint', [0, 0, s * 0.1]); sk2.add(SN, cylZ(0.09, 0.03, 24), 'paint2', [g.N[0], g.N[1], s * 0.158]); });
    sk2.add(SN, cylZ(0.14, 0.31, 28), 'paint2'); sk2.add(SN, cylZ(0.036, 0.29, 16), 'steel', [g.H[0], g.H[1], 0]); sk2.add(SN, cylZ(0.036, 0.29, 16), 'steel', [g.E[0], g.E[1], 0]); sk2.add(SN, cylZ(0.04, 0.46, 16), 'steel', [g.N[0], g.N[1], 0]);
  } sk2.done();
  // ---------------- LINKAGE: two rocker arms (outside the stick) + H-shaped connecting rod
  const lk = part('link', upper); A.rocker = lk.node(); A.link = lk.node(); {
    const L = g.rocker; mir((s) => { lk.add(A.rocker, plate([[-0.07, 0], [-0.05, -0.055], [0.0, -0.075], [0.06, -0.06], [L * 0.5, -0.05], [L - 0.05, -0.062], [L + 0.05, -0.04], [L + 0.066, 0], [L + 0.05, 0.04], [L - 0.05, 0.062], [L * 0.5, 0.05], [0.06, 0.06], [0, 0.075], [-0.05, 0.055]], -0.022, 0.022, 0.005), 'cast', [0, 0, s * 0.205]); });
    lk.add(A.rocker, cylZ(0.036, 0.48, 16), 'steel', [L, 0, 0]); const M = g.link; mir((s) => lk.add(A.link, plate([[-0.07, 0], [-0.045, -0.055], [0.03, -0.062], [M * 0.5, -0.055], [M - 0.03, -0.06], [M + 0.06, -0.04], [M + 0.07, 0], [M + 0.06, 0.04], [M - 0.03, 0.06], [M * 0.5, 0.055], [0.03, 0.062], [-0.045, 0.055]], -0.03, 0.03, 0.006), 'cast', [0, 0, s * 0.12])); lk.add(A.link, box(0.2, 0.05, 0.2), 'cast', [M * 0.55, 0, 0]);
  } lk.done();
  // ---------------- BUCKET (frame: origin Q, x → tooth tip)
  const bk = part('bucket', upper), KN = bk.node(); A.bucket = KN; { const W = g.W / 2, sh = g.shell, inn = g.cav, th = 0.03;
    const O = sh.slice(1), n = O.length, off = O.map((p, i) => { const a = O[Math.max(0, i - 1)], b = O[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [p[0] + (b[1] - a[1]) / l * th, p[1] - (b[0] - a[0]) / l * th]; });
    const fine = (q) => new THREE.CatmullRomCurve3(q.map((p) => V(p[0], p[1], 0)), false, 'centripetal').getPoints(40).map((p) => [p.x, p.y]); const back = [...fine(O), ...fine(off).reverse()];
    bk.add(KN, plate(back, -W, W), 'worn'); mir((s) => { const S = [...fine(O), [1.33, 0.13], [1.0, 0.10], [0.5, 0.07], [0.14, 0.05], [0.02, 0.14], [-0.02, 0.36]]; bk.add(KN, plate(S, -0.014, 0.014, 0.003), 'worn', [0, 0, s * (W + 0.012)]); bk.add(KN, plate([[1.36, 0.12], [1.40, 0.20], [1.16, 0.36], [1.02, 0.36], [1.0, 0.12], [1.05, 0.085]], -0.012, 0.012, 0.003), 'iron', [0, 0, s * (W + 0.034)]); for (const [x, y] of [[1.08, 0.16], [1.1, 0.29], [1.22, 0.16]]) bk.add(KN, cylZ(0.018, 0.02, 6), 'steel', [x, y, s * (W + 0.05)]);
      bk.add(KN, plate(round([[-0.085, -0.02], [0.0, -0.095], [0.1, -0.06], [0.22, 0.2], [0.32, 0.5], [0.40, 0.76], [0.25, 0.68], [0.05, 0.545], [-0.09, 0.54], [-0.15, 0.45], [-0.11, 0.25]], 4), -0.024, 0.024, 0.004), 'worn', [0, 0, s * 0.2]); bk.add(KN, cylZ(0.085, 0.03, 24), 'cast', [0, 0, s * 0.232]); bk.add(KN, cylZ(0.07, 0.03, 22), 'cast', [g.LP[0], g.LP[1], s * 0.232]); });
    bk.add(KN, cylZ(0.042, 0.52, 18), 'steel'); bk.add(KN, cylZ(0.036, 0.52, 18), 'steel', [g.LP[0], g.LP[1], 0]); bk.add(KN, plate([[1.0, 0.565], [1.17, 0.375], [1.37, 0.165], [1.385, 0.13], [1.33, 0.135], [1.12, 0.35]], -W, W), 'iron');
    for (let i = 0; i < 5; i++) { const z = -W + 0.07 + i * (2 * W - 0.14) / 4; bk.add(KN, plate([[1.29, 0.215], [1.32, 0.10], [1.42, 0.05], [1.487, -0.004], [1.487, 0.006], [1.44, 0.10], [1.36, 0.19]], -0.045, 0.045, 0.006), 'steel', [0, 0, z]); }
  } bk.done();
  // ---------------- CYLINDERS
  const cy = (A.cyl = { bL: new Cyl(upper, g.cyl.b, { w: 0.11 }), bR: new Cyl(upper, g.cyl.b, { w: 0.11 }), a: new Cyl(upper, g.cyl.a, { w: 0.13 }), k: new Cyl(upper, g.cyl.k, { w: 0.13, w2: 0.1 }) });
  // ---------------- HOSES. Every line starts at the control valve and ends on a cylinder port; steel pipe on the structures, rubber across the joints.
  const HL = (A.hose = {}); for (const k of ['bc', 'br', 'ac', 'ar', 'kc', 'kr']) HL[k] = { up: new Line(upper, 0.017, 'rubber', { seg: 30 }), bm: new Line(upper, 0.015, 'dark', { seg: 46 }), jt: new Line(upper, 0.017, 'rubber', { seg: 26 }), st: new Line(upper, 0.015, 'dark', { seg: 20 }) };
  A.pumpL = [new Line(upper, 0.026, 'rubber', { seg: 34 }), new Line(upper, 0.030, 'rubber', { seg: 34 })];
  A.trkL = [0, 1, 2, 3].map(() => new Line(root, 0.017, 'rubber', { seg: 34 })); A.svL = [0, 1, 2, 3].map(() => new Line(upper, 0.016, 'rubber', { seg: 26 })); A.swL = [0, 1].map(() => new Line(upper, 0.015, 'rubber', { seg: 20 }));

  const tm = new THREE.Matrix4(), q = new THREE.Quaternion(), one = V(1, 1, 1);
  // pose of everything that moves with the pins (X = K.pose(t)), cyl looks O = {b,a,k: {a, cut, st, glow}}
  function update(X, O, sp0 = 0) {
    root.position.x = X.bx; upper.rotation.y = X.psi; const zB = 0.335, r2 = (p) => [p[0], p[1], 0];
    BN.position.set(X.A[0], X.A[1], 0); BN.rotation.z = X.thb; SN.position.set(X.B[0], X.B[1], 0); SN.rotation.z = X.ths; KN.position.set(X.Q[0], X.Q[1], 0); KN.rotation.z = X.phi;
    A.rocker.position.set(X.N[0], X.N[1], 0); A.rocker.rotation.z = Math.atan2(X.P[1] - X.N[1], X.P[0] - X.N[0]); A.link.position.set(X.P[0], X.P[1], 0); A.link.rotation.z = Math.atan2(X.L[1] - X.P[1], X.L[0] - X.P[0]);
    cy.bL.set([X.D[0], X.D[1], -zB], [X.C[0], X.C[1], -zB], O.b); cy.bR.set([X.D[0], X.D[1], zB], [X.C[0], X.C[1], zB], O.b); cy.a.set(r2(X.F), r2(X.H), O.a); cy.k.set(r2(X.E), r2(X.P), O.k);
    // hoses
    const bw = (x, y, z) => { const p = K.add(X.A, K.rot([x, y], X.thb)); return [p[0], p[1], z]; }, sw = (x, y, z) => { const p = K.add(X.B, K.rot([x, y], X.ths)); return [p[0], p[1], z]; };
    const port = (c, p0, p1, d, off, z) => { const L = K.dist2(p0, p1), ux = (p1[0] - p0[0]) / L, uy = (p1[1] - p0[1]) / L; return [p0[0] + ux * d - uy * off, p0[1] + uy * d + ux * off, z]; };
    const [mx, my] = A.mcv, top = (i, dz) => [mx + 0.03, my + 0.15, -0.30 + i * 0.115 + dz], zs = { ac: -0.105, ar: -0.063, kc: 0.063, kr: 0.105 }, si = { ac: 1, ar: 1, kc: 4, kr: 4 };
    for (const k of ['ac', 'ar', 'kc', 'kr']) { const z = zs[k], H = HL[k], dz = k[1] === 'c' ? -0.025 : 0.025, e0 = bw(0.42, 0.56, z); H.up.set([top(si[k], dz), [mx + 0.05, my + 0.42, z * 1.2], [-0.42, 2.18, z], bw(0.05, 0.47, z), e0]); }
    const bt = (z, x1) => { const o = [bw(0.42, 0.56, z), bw(0.957, 0.875, z), bw(1.695, 1.243, z), bw(1.95, 1.348, z), bw(2.27, 1.385, z), bw(2.55, 1.352, z), bw(2.80, 1.262, z * 1.0)]; return x1 ? o.concat(x1) : o; };
    // arm cylinder ports: cap side at the base end, rod side near the gland (top of the barrel)
    const aTop = 0.13, ka = Math.sign(1); const ac = port(null, X.F, X.H, 0.17, aTop, 0), ar = port(null, X.F, X.H, cy.a.LB - 0.2, aTop, 0);
    HL.ac.bm.set(bt(-0.105, [bw(2.92, 1.30, -0.14)])); HL.ac.jt.set([bw(2.92, 1.30, -0.14), [ac[0] - 0.10, ac[1] + 0.09, -0.12], [ac[0], ac[1] + 0.02, -0.04], port(null, X.F, X.H, 0.17, 0.07, 0)]);
    const al = (d, off, z) => port(null, X.F, X.H, d, off, z); HL.ar.bm.set(bt(-0.063, [bw(2.90, 1.33, -0.05)])); HL.ar.jt.set([bw(2.90, 1.33, -0.05), al(0.04, 0.17, -0.05), al(0.3, 0.115, -0.05), al(0.7, 0.108, -0.05), al(cy.a.LB - 0.4, 0.108, -0.05), al(cy.a.LB - 0.24, 0.112, -0.03), al(cy.a.LB - 0.2, 0.07, 0)]);
    // bucket lines: along the boom beside the arm cylinder, a rubber loop round the stick joint, then up to the bucket cylinder ports
    const mid = X.thb + ((((X.ths - X.thb) % TAU) - TAU) % TAU) / 2 + PI / 2;      // outer side of the elbow
    for (const [k, z, ze] of [['kc', 0.175, 0.255], ['kr', 0.215, 0.30]]) { const z0 = zs[k]; HL[k].bm.set(bt(z0, [bw(3.0, 1.12, z), bw(3.4, 0.99, z), bw(4.2, 0.72, z), bw(5.0, 0.455, z)])); const c = k === 'kc'; const pe = c ? port(null, X.E, X.P, 0.17, 0.0, 0.075) : port(null, X.E, X.P, cy.k.LB - 0.2, 0, 0.075); const s1 = sw(0.08, 0.40, ze - 0.04);
      HL[k].jt.set([bw(5.0, 0.455, z), bw(5.28, 0.40, ze), [X.B[0] + 0.40 * Math.cos(mid), X.B[1] + 0.40 * Math.sin(mid), ze + 0.05], sw(-0.02, 0.33, ze + 0.02), s1]);
      HL[k].st.set(c ? [s1, sw(0.22, 0.47, 0.19), port(null, X.E, X.P, 0.12, 0.0, 0.14), pe] : [s1, sw(0.3, 0.42, 0.2), port(null, X.E, X.P, 0.35, -0.02, 0.13), port(null, X.E, X.P, 0.8, -0.02, 0.115), port(null, X.E, X.P, cy.k.LB - 0.35, -0.01, 0.115), pe]); }
    // boom cylinder lines: valve → right-hand cylinder ports (the left one is fed by a cross pipe behind the frame, not drawn)
    { const c = cy.bR, cp = port(null, X.D, X.C, 0.17, -0.0, zB), rp = port(null, X.D, X.C, c.LB - 0.2, 0, zB); HL.bc.up.set([top(5, -0.025), [mx + 0.04, my + 0.27, 0.31], [mx + 0.16, my + 0.35, 0.45], [-0.36, 1.72, 0.565], [0.0, 1.60, 0.54], [0.25, 1.43, 0.45], [cp[0] - 0.02, cp[1] + 0.12, 0.40], [cp[0] - 0.05, cp[1] + 0.06, zB]]); HL.br.up.set([top(5, 0.025), [mx + 0.04, my + 0.31, 0.36], [mx + 0.16, my + 0.41, 0.49], [-0.36, 1.80, 0.585], [0.0, 1.69, 0.56], [0.27, 1.56, 0.47], port(null, X.D, X.C, 0.45, 0.13, zB + 0.06), port(null, X.D, X.C, 0.95, 0.11, zB), port(null, X.D, X.C, c.LB - 0.35, 0.105, zB), [rp[0] - 0.05, rp[1] + 0.055, zB]]); }
    // pump → control valve (two pumps), valve → swivel, valve → swing motor
    A.pumpL[0].set([[EX + 0.13, EY + 0.02, 0.80], [EX + 0.24, EY + 0.12, 0.78], [EX + 0.40, EY + 0.24, 0.72], [EX + 0.62, EY + 0.16, 0.68], [mx - 0.07, my + 0.05, 0.60], [mx - 0.01, my + 0.005, 0.50], [mx, my, 0.42], [mx, my, 0.34]]);
    A.pumpL[1].set([[-0.98, 1.36, 0.70], [-1.12, 1.24, 0.62], [EX + 0.28, 1.22, 0.62], [EX + 0.14, 1.26, 0.70], [EX + 0.02, EY - 0.13, 0.74]]);
    A.svL.forEach((l, i) => l.set([[mx + 0.12, my - 0.1, -0.2 + i * 0.09], [mx + 0.26, my - 0.06 + i * 0.015, -0.16 + i * 0.07], [-0.32, 1.40, -0.12 + i * 0.05], [-0.18, 1.22 - i * 0.02, -0.06 + i * 0.04], [-0.12, [1.18, 1.10, 1.02, 0.94][i], -0.035 + i * 0.023]]));
    A.trkL.forEach((l, i) => { const s = i < 2 ? 1 : -1, e = i % 2 ? 0.05 : -0.05; l.set([[-0.06, 0.74, s * (0.05 + (i % 2) * 0.04)], [-0.32, 0.88, s * (0.12 + (i % 2) * 0.05)], [-0.72, 0.86, s * 0.42 + e], [-1.1, 0.72, s * 0.72 + e], [-1.42, T.yc + 0.10, s * 0.80 + e * 0.5], [T.xs + 0.07, T.yc + 0.06 + e, s * 0.86]]); });
    A.swL.forEach((l, i) => l.set([[mx + 0.12, my + 0.1, 0.02 + i * 0.05], [mx + 0.24, my + 0.34, 0.1 + i * 0.05], [px - 0.12, 1.90, pz - 0.03 + i * 0.06], [px - 0.04, 1.84, pz - 0.03 + i * 0.06]]));
    // tracks
    const s0 = sp0; let k = 0; for (const s of [-1, 1]) for (let i = 0; i < T.n; i++) { const a = K.chain(s0 + i * T.pitch), b = K.chain(s0 + (i + 1) * T.pitch); const an = Math.atan2(a[1] - b[1], a[0] - b[0]); q.setFromAxisAngle(V(0, 0, 1), an); tm.compose(V(a[0], a[1], s * T.gauge / 2), q, one); A.linkI.setMatrixAt(k, tm); A.shoeI.setMatrixAt(k++, tm); } A.linkI.instanceMatrix.needsUpdate = A.shoeI.instanceMatrix.needsUpdate = true;
    const w = -s0 / T.Rp; for (const n of A.sprockets) n.rotation.z = w; for (const n of A.covers) n.rotation.z = w; for (const n of A.idlers) n.rotation.z = -s0 / T.Rp;
    A.fdRing.rotation.z = w; A.fdSun.rotation.z = -w * F.zr / F.zs; for (const p of A.fdPl) p.rotation.z = w * F.zr / F.zp; A.pinion.rotation.y = K.pinAng(X.psi) - X.psi;
  }
  function engine(th, fire = 1) { const E = A.eng; A.crank.rotation.z = -th; A.fan.rotation.z = -th * 1.1; const f0 = [0, 3 * PI, PI, 2 * PI]; for (let i = 0; i < 4; i++) { const a = PI / 2 + E.th0[i] - th, cx = E.r * Math.cos(a), cy2 = E.r * Math.sin(a), y = cy2 + Math.sqrt(E.l * E.l - cx * cx), z = E.zc(i), p = A.pist[i]; p.pg.position.set(0, y, z); p.rd.position.set(cx / 2, (cy2 + y) / 2, z); p.rd.rotation.z = Math.atan2(cx, y - cy2); const ps = (((th - f0[i]) % (4 * PI)) + 4 * PI) % (4 * PI), gl = fire * (ps < 2.4 ? Math.exp(-ps / 0.7) * Math.min(1, ps / 0.08) : 0); p.fire.visible = gl > 0.02; p.fire.material.opacity = 0.9 * gl; const y0 = y + 0.063, h = Math.max(0.004, 0.345 - y0); p.fire.scale.y = h; p.fire.position.set(0, y0 + h / 2, z); } }
  return { root, upper, P, A, update, engine };
}

// =====================================================================================================================
//  DUMP TRUCK (3 axles, cab-over, no logo). Local: origin on the ground under the middle of the body, front = −x, right = −z… (parked, does not move)
// =====================================================================================================================
export function buildDumpTruck() {
  const P = new Part('truck'), TR = K.TRUCK, hl = TR.hl, hw = TR.hw, f = TR.floor, t = TR.top, a = (g, k, p, r, n = null) => P.add(n, g, k, p, r);
  mir((s) => a(box(7.6, 0.24, 0.09), 'dark', [-0.95, 0.98, s * 0.42])); for (const x of [-4, -2.6, -1, 0.4, 1.7, 2.7]) a(box(0.1, 0.16, 0.8), 'dark', [x, 0.98, 0]);
  // body: floor, sides with ribs, headboard with canopy, tailgate
  a(box(2 * hl, 0.06, 2 * hw), 'blue', [0, f - 0.03, 0]); for (let i = 0; i < 7; i++) a(box(0.09, 0.12, 2 * hw - 0.1), 'dark', [-hl + 0.3 + i * 0.78, f - 0.12, 0]);
  mir((s) => { a(box(2 * hl, t - f, 0.05), 'blue', [0, (t + f) / 2, s * (hw + 0.025)]); for (let i = 0; i < 7; i++) a(rbox(0.1, t - f + 0.06, 0.08, 0.02), 'blue', [-hl + 0.08 + i * (2 * hl - 0.16) / 6, (t + f) / 2, s * (hw + 0.08)]); a(rbox(2 * hl + 0.1, 0.1, 0.13, 0.03), 'blue', [0, t, s * (hw + 0.045)]); a(box(2 * hl, 0.05, 0.1), 'blue', [0, f + 0.02, s * (hw + 0.08)]); });
  a(box(0.06, t - f + 0.25, 2 * hw + 0.1), 'blue', [-hl - 0.03, (t + f) / 2 + 0.12, 0]); a(rbox(0.62, 0.06, 2 * hw + 0.1, 0.02), 'blue', [-hl - 0.32, t + 0.26, 0]); a(box(0.06, t - f, 2 * hw), 'blue', [hl + 0.03, (t + f) / 2, 0]); for (const z of [-0.8, 0, 0.8]) a(rbox(0.07, t - f, 0.1, 0.02), 'blue', [hl + 0.08, (t + f) / 2, z]);
  // cab (hollow, driver inside)
  const x0 = -5.02, x1 = -3.1, w = 1.2; a(rbox(x1 - x0, 0.95, 2 * w, 0.08), 'white', [(x0 + x1) / 2, 1.42, 0]); a(rbox(1.66, 0.12, 2 * w, 0.05), 'white', [-4.0, 2.86, 0]); a(rbox(0.08, 0.95, 2 * w, 0.03), 'white', [x1 - 0.04, 2.36, 0]);
  mir((s) => { a(rodG([x0 + 0.05, 1.86, s * (w - 0.05)], [x0 + 0.24, 2.84, s * (w - 0.05)], 0.05), 'white'); a(box(0.09, 0.95, 0.06), 'white', [-3.86, 2.36, s * (w - 0.03)]); a(rbox(0.7, 0.95, 0.05, 0.02), 'white', [-3.48, 2.36, s * (w - 0.03)]); a(plate([[x0 + 0.1, 1.9], [-3.9, 1.9], [-3.9, 2.8], [x0 + 0.26, 2.8]], -0.004, 0.004), 'glass', [0, 0, s * (w - 0.03)]); a(box(0.012, 0.95, 0.01), 'dark', [-3.8, 1.42, s * (w + 0.002)]); a(box(0.16, 0.035, 0.03), 'black', [-3.95, 1.7, s * (w + 0.015)]); a(rbox(0.36, 0.05, 0.28, 0.01), 'black', [-4.7, 0.62, s * 1.06]);
    a(rodG([x0 + 0.1, 2.6, s * w], [x0 - 0.05, 2.55, s * (w + 0.28)], 0.014), 'black'); a(rodG([x0 + 0.1, 2.05, s * w], [x0 - 0.05, 2.1, s * (w + 0.28)], 0.014), 'black'); a(rbox(0.07, 0.5, 0.2, 0.03), 'black', [x0 - 0.05, 2.32, s * (w + 0.3)]); a(rbox(0.05, 0.2, 0.3, 0.03), 'lens', [x0 - 0.02, 0.98, s * 0.92]); a(rbox(0.05, 0.1, 0.12, 0.02), 'red', [hl + 0.02, 0.98, s * 0.95]); a(rbox(0.7, 0.42, 0.42, 0.1), 'alu', [-2.2, 0.72, s * 0.86]); a(box(1.9, 0.05, 0.56), 'black', [1.72, 1.17, s * 0.92]); });
  a(box(0.012, 1.0, 2 * w - 0.12), 'glass', [x0 + 0.13, 2.35, 0], [0, 0, -0.19]); a(rbox(0.05, 0.42, 1.7, 0.03), 'dark', [x0 - 0.005, 1.42, 0]); for (let i = 0; i < 4; i++) a(box(0.02, 0.03, 1.6), 'alu', [x0 - 0.04, 1.28 + i * 0.09, 0]); a(rbox(0.2, 0.32, 2 * w, 0.06), 'dark', [x0 + 0.02, 0.82, 0]);
  a(rbox(0.4, 0.3, 2.1, 0.05), 'black', [x0 + 0.42, 1.86, 0]); mir((s) => { a(rbox(0.5, 0.14, 0.5, 0.04), 'seat', [-3.75, 1.86, s * 0.55]); a(rbox(0.14, 0.7, 0.5, 0.05), 'seat', [-3.45, 2.2, s * 0.55]); }); a(new THREE.TorusGeometry(0.23, 0.018, 10, 30).rotateY(PI / 2), 'black', [x0 + 0.72, 2.05, 0.55], [0, 0, -0.5]);
  const dr = buildPerson({ pelvis: [0, 1.98, 0], chest: [0, 2.3, 0.04], head: [0, 2.56, -0.02], sh: [[-0.19, 2.38, 0.03], [0.19, 2.38, 0.03]], hand: [[-0.16, 2.12, -0.42], [0.16, 2.12, -0.42]], hip: [[-0.1, 1.95, -0.04], [0.1, 1.95, -0.04]], foot: [[-0.12, 1.5, -0.6], [0.12, 1.5, -0.6]], elbowPole: [[-1, -1, 0.3], [1, -1, 0.3]], kneePole: [0, 1, -0.6] }, { id: 2, jacket: '#4a6a92', hat: '#f2c230' }); dr.g.rotation.y = PI / 2; dr.g.position.set(-3.75, 0, 0.55); P.g.add(dr.g);
  // wheels: front single, two rear axles dual
  const R = 0.52, tyre = (() => { const W = 0.29, h = W / 2, pr = [[0.29, -h * 0.8], [0.31, -h * 0.96], [R - 0.08, -h], [R - 0.02, -h * 0.9], [R, -h * 0.7], [R, h * 0.7], [R - 0.02, h * 0.9], [R - 0.08, h], [0.31, h * 0.96], [0.29, h * 0.8]]; return () => new THREE.LatheGeometry(pr.map(([r, y]) => new THREE.Vector2(r, y)), 34).rotateX(PI / 2); })();
  const wheel = (x, z, s, inner) => { a(tyre(), 'rubber', [x, R, z]); a(cylZ(0.29, 0.22, 26, true), 'alu', [x, R, z]); a(cylZ(0.29, 0.012, 26), 'alu', [x, R, z + s * (inner ? -0.03 : 0.045)]); a(cylZ(0.12, 0.12, 20), 'dark', [x, R, z + s * 0.08]); for (let i = 0; i < 10; i++) { const q = i / 10 * TAU; a(cylZ(0.016, 0.03, 6), 'steel', [x + 0.17 * Math.cos(q), R + 0.17 * Math.sin(q), z + s * 0.06]); } for (let i = 0; i < 30; i++) { const q = i / 30 * TAU; a(box(0.05, 0.014, 0.25), 'black', [x + (R + 0.004) * Math.cos(q), R + (R + 0.004) * Math.sin(q), z], [0, 0, q + PI / 2]); } };
  mir((s) => { wheel(-4.15, s * 1.0, s); for (const x of [1.05, 2.38]) { wheel(x, s * 1.03, s); wheel(x, s * 0.7, s, true); } }); for (const x of [-4.15, 1.05, 2.38]) a(cylZ(0.07, 1.7, 14), 'dark', [x, R, 0]); for (const x of [1.05, 2.38]) a(new THREE.SphereGeometry(0.2, 18, 12), 'dark', [x, R, 0]);
  P.done(); P.g.position.set(TR.x, 0, TR.z); return P;
}
// =====================================================================================================================
//  STUDIO: cylinder cutaway (scene 2). Shortened barrel (minh hoạ); bore 120 mm, rod 85 mm. Axis vertical; ports on the right side.
// =====================================================================================================================
export function buildCylStudio() {
  const P = new Part('cylS'), R = 0.060, Rb = 0.078, y0 = 0.06, H = 0.56, st = 0.36, rod = P.node(), back = [PI * 0.0, PI];   // back half: z ≤ 0
  const half = (r, h, y, k) => P.add(null, cyl(r, r, h, 48, true, PI / 2, PI), k, [0, y, 0]);
  P.mat('paint').side = THREE.DoubleSide; half(Rb, H, y0 + H / 2, 'paint'); half(R, H, y0 + H / 2, 'steel'); P.mat('steel').side = THREE.DoubleSide;
  const cutS = (x0, x1, yA, yB) => P.add(null, box(x1 - x0, yB - yA, 0.002), 'cut', [(x0 + x1) / 2, (yA + yB) / 2, 0]);       // section faces of the wall (z = 0)
  const py = [y0 + 0.045, y0 + H - 0.045], pr = 0.014;  // port heights
  cutS(-Rb, -R, y0, y0 + H); { let y = y0; for (const p of py) { cutS(R, Rb, y, p - pr); y = p + pr; } cutS(R, Rb, y, y0 + H); }
  // bottom cap (solid back half) + eye, gland at the top
  P.add(null, cyl(Rb, Rb, 0.05, 48, false, PI / 2, PI), 'paint', [0, y0 - 0.025, 0]); cutS(-Rb, Rb, y0 - 0.05, y0); P.add(null, cylZ(0.06, 0.1, 30), 'paint', [0, y0 - 0.095, -0.0]); P.add(null, cylZ(0.03, 0.14, 24), 'steel', [0, y0 - 0.095, 0]);
  P.add(null, cyl(Rb * 1.1, Rb * 1.1, 0.06, 48, false, PI / 2, PI), 'dark', [0, y0 + H + 0.03, 0]); mir((s) => P.add(null, box(Rb * 1.1 - 0.0435, 0.06, 0.002), 'cut', [s * (Rb * 1.1 + 0.0435) / 2, y0 + H + 0.03, 0])); mir((s) => P.add(null, box(0.012, 0.012, 0.004), 'black', [s * 0.049, y0 + H + 0.03, 0.001]));
  // port bosses and pipes to the right
  for (const y of py) { P.add(null, cylX(0.026, 0.035, 24), 'dark', [Rb + 0.02, y, -0.0]); }
  // moving: piston with seals, rod, eye, load plate with a steel weight
  P.add(rod, cyl(R - 0.0006, R - 0.0006, 0.07, 48), 'alu', [0, 0.035, 0]); for (const y of [0.012, 0.035, 0.058]) P.add(rod, cyl(R + 0.0003, R + 0.0003, 0.007, 48, true), 'black', [0, y, 0]); P.add(rod, cyl(0.0425, 0.0425, H + 0.03, 40), 'chrome', [0, 0.07 + (H + 0.03) / 2, 0]); P.add(rod, cylZ(0.055, 0.09, 30), 'cast', [0, 0.07 + H + 0.07, 0]); P.add(rod, cylZ(0.028, 0.13, 24), 'steel', [0, 0.07 + H + 0.07, 0]);
  P.done();
  const om = (c) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false, transparent: true, opacity: 0.86, depthWrite: false }); const lo = new THREE.Mesh(cyl(R - 0.001, R - 0.001, 1, 40, false, PI / 2, PI), om(OIL.hi)), up = new THREE.Mesh(cyl(R - 0.001, R - 0.001, 1, 40, false, PI / 2, PI), om(OIL.lo)); lo.renderOrder = 1; up.renderOrder = 1; lo.material.side = up.material.side = THREE.DoubleSide; P.g.add(lo, up);
  const L1 = new Line(P.g, 0.0125, 'glassC', { period: 0.09, seg: 40, n: 12 }), L2 = new Line(P.g, 0.0125, 'glassC', { period: 0.09, seg: 40, n: 12 }); L1.set([[0.36, py[0] - 0.12, 0.06], [0.27, py[0] - 0.05, 0.03], [0.16, py[0], 0], [R + 0.004, py[0], 0]]); L2.set([[0.36, py[1] + 0.10, 0.06], [0.27, py[1] + 0.05, 0.03], [0.16, py[1], 0], [R + 0.004, py[1], 0]]);
  // slow oil drops inside the two chambers show the direction
  const N = 46, dots = new THREE.InstancedMesh(new THREE.SphereGeometry(0.003, 10, 8), new THREE.MeshBasicMaterial({ color: '#fff2dc', toneMapped: false, transparent: true, opacity: 0.7 }), N * 2); dots.frustumCulled = false; P.g.add(dots); const D = []; { const r = prng(4); for (let i = 0; i < N * 2; i++) D.push([(r() * 2 - 1) * 0.052, r(), 0.004 + 0.0 * r()]); }
  const m4 = new THREE.Matrix4(); const yP = (u) => y0 + 0.012 + st * u + 0.05;       // piston bottom at stroke u
  function update(u, v) {     // u stroke 0…1, v = +1 extending, −1 retracting (smooth)
    const y = yP(u), yt = y + 0.07; rod.position.y = y; const set = (m, a, b) => { m.scale.y = Math.max(1e-3, b - a); m.position.y = (a + b) / 2; }; set(lo, y0 + 0.0015, y); set(up, yt, y0 + H); const c = (m, s) => { const k = new THREE.Color(OIL.lo).lerp(new THREE.Color(OIL.hi), clamp01(s * 2 + 0.5)); m.material.color.copy(k); }; c(lo, v); c(up, -v);
    const d = u * st * 1.6; L1.flow(1, new THREE.Color(OIL.lo).lerp(new THREE.Color(OIL.hi), clamp01(v * 2 + 0.5)), d); L2.flow(1, new THREE.Color(OIL.lo).lerp(new THREE.Color(OIL.hi), clamp01(-v * 2 + 0.5)), -d);
    // the liquid stretches uniformly between the port end and the piston: a drop keeps its relative height
    for (let i = 0; i < N * 2; i++) { const [x, r0] = D[i], low = i < N, a = low ? y0 + 0.008 : yt + 0.008, b = low ? y - 0.008 : y0 + H - 0.008; m4.makeTranslation(low ? x : Math.sign(x) * (0.0468 + 0.009 * Math.abs(x) / 0.052), a + (b - a) * r0, 0.003); if (b - a < 0.01) m4.makeScale(0, 0, 0); dots.setMatrixAt(i, m4); } dots.instanceMatrix.needsUpdate = true;
    return { y, yt };
  }
  return { part: P, g: P.g, update, y0, H, st, yP, L1, L2, py };
}
// =====================================================================================================================
//  STUDIO: one spool of the main control valve with its joystick and the cylinder it feeds (scene 4). Section plane z = 0, front half removed.
//  Ports along x: T1 −0.38 · A −0.20 · P 0 · B +0.20 · T2 +0.38. Lands on A and B are slightly wider than the ports (overlap 0.02 = dead band).
//  spool to the right (+): P → B (cap side, rod runs out to the left), A → T1.   spool to the left (−): P → A (rod side), B → T2.
// =====================================================================================================================
export const VALVE = { sh: 0.075, land: 0.045, port: 0.032, xp: { T1: -0.29, A: -0.15, P: 0, B: 0.15, T2: 0.29 } };
export function buildValveStudio() {
  const P = new Part('valveS'), g = P.g, X = VALVE.xp, w = VALVE.port, bh = 0.052, gh = 0.092, HB = 0.17, HW = 0.50, CP = 0.15, yc = -0.13; P.mat('cut');
  const rect = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  // body section: bore + ring grooves + drilled ducts (A, B upwards; P, T1, T2 downwards)
  const hole = [[-HW - 0.001, -bh]]; for (const k of ['T1', 'A', 'P', 'B', 'T2']) { const x = X[k], dn = k[0] === 'T' || k === 'P'; hole.push([x - w, -bh], [x - w, -gh]); if (dn) hole.push([x - 0.025, -gh], [x - 0.025, -HB - 0.001], [x + 0.025, -HB - 0.001], [x + 0.025, -gh]); hole.push([x + w, -gh], [x + w, -bh]); } hole.push([HW + 0.001, -bh], [HW + 0.001, bh]); for (const k of ['T2', 'B', 'P', 'A', 'T1']) { const x = X[k], u = k === 'A' || k === 'B'; hole.push([x + w, bh], [x + w, gh]); if (u) hole.push([x + 0.025, gh], [x + 0.025, HB + 0.001], [x - 0.025, HB + 0.001], [x - 0.025, gh]); hole.push([x - w, gh], [x - w, bh]); } hole.push([-HW - 0.001, bh]);
  // the hole reaches the outline, so build the section as separate solid cells
  const cells = []; const ks = ['T1', 'A', 'P', 'B', 'T2'].map((k) => X[k]), ed = [-HW, ...ks.flatMap((x) => [x - w, x + w]), HW]; for (let i = 0; i < 6; i++) { const a = ed[2 * i], b = ed[2 * i + 1]; cells.push(rect(a, b, bh, HB), rect(a, b, -HB, -bh)); }
  for (const k of ['T1', 'A', 'P', 'B', 'T2']) { const x = X[k], u = k === 'A' || k === 'B', s = u ? 1 : -1; const f = (y0, y1, a, b) => cells.push(rect(a, b, Math.min(y0, y1), Math.max(y0, y1))); f(-s * gh, -s * HB, x - w, x + w); f(s * gh, s * HB, x - w, x - 0.025); f(s * gh, s * HB, x + 0.025, x + w); }
  for (const c of cells) P.add(null, plate(c, -0.1, 0), 'cast', [0, yc, 0]); P.add(null, box(2 * HW, 2 * HB, 0.02), 'dark', [0, yc, -0.11]); P.add(null, box(2 * HW + 0.03, 0.02, 0.13), 'iron', [0, yc + HB + 0.01, -0.055]); P.add(null, box(2 * HW + 0.03, 0.02, 0.13), 'iron', [0, yc - HB - 0.01, -0.055]);
  // pilot caps with centring springs
  mir((s) => { for (const y of [-1, 1]) P.add(null, plate(rect(HW, HW + CP, 0.06, 0.09), -0.09, 0), 'iron', [s < 0 ? -(2 * HW + CP) : 0, yc + (y < 0 ? -0.15 : 0), 0]); P.add(null, plate(rect(HW + CP - 0.025, HW + CP, -0.06, 0.06), -0.09, 0), 'iron', [s < 0 ? -(2 * HW + 2 * CP - 0.025) : 0, yc, 0]); P.add(null, box(CP, 0.18, 0.015), 'dark', [s * (HW + CP / 2), yc, -0.095]); });
  // spool: round lands and thinner necks
  const sp = P.node(); sp.position.set(0, yc, -0.0); const L = VALVE.land, land = (a, b) => P.add(sp, cylX(bh - 0.0008, b - a, 36), 'chrome', [(a + b) / 2, 0, -0.012]); land(X.A - L, X.A + L); land(X.B - L, X.B + L); mir((s) => land(s > 0 ? 0.405 : -0.485, s > 0 ? 0.485 : -0.405)); P.add(sp, cylX(0.022, 0.96, 28), 'steel', [0, 0, -0.012]); mir((s) => P.add(sp, cylX(0.036, 0.016, 28), 'steel', [s * 0.49, 0, -0.012]));
  // cylinder above: base (cap) end on the right, rod to the left
  const cy = 0.37, Rb = 0.078, R = 0.062, x0 = -0.38, x1 = 0.32; P.mat('paint').side = THREE.DoubleSide; P.add(null, cyl(Rb, Rb, x1 - x0, 44, true, PI / 2, PI).rotateZ(PI / 2).rotateX(0), 'paint', [(x0 + x1) / 2, cy, 0]);
  mir((s) => P.add(null, box(x1 - x0, Rb - R, 0.004), 'cut', [(x0 + x1) / 2, cy + s * (Rb + R) / 2, 0])); P.add(null, box(0.035, 2 * Rb, 0.09), 'paint', [x1 + 0.017, cy, -0.045]); P.add(null, cylZ(0.055, 0.1, 28), 'paint', [x1 + 0.085, cy, -0.03]); P.add(null, cylZ(0.026, 0.13, 20), 'steel', [x1 + 0.085, cy, -0.03]); mir((s) => P.add(null, box(0.05, Rb * 1.08 - 0.04, 0.1), 'dark', [x0 - 0.025, cy + s * (Rb * 1.08 + 0.04) / 2, -0.05]));
  const rn = P.node(); rn.position.set(0, cy, 0); P.add(rn, cylX(R - 0.001, 0.07, 40), 'alu', [0, 0, -0.0]); for (const d of [-0.02, 0, 0.02]) P.add(rn, cylX(R + 0.0002, 0.007, 40, true), 'black', [d, 0, 0]); P.add(rn, cylX(0.04, 0.52, 34), 'chrome', [-0.035 - 0.26, 0, 0]); P.add(rn, cylZ(0.052, 0.09, 26), 'cast', [-0.59, 0, 0]);
  // pilot valve + joystick at the bottom
  const jy = -0.74; P.add(null, rbox(0.34, 0.13, 0.2, 0.02), 'dark', [0, jy, -0.05]); P.add(null, cyl(0.075, 0.1, 0.05, 28), 'iron', [0, jy + 0.085, -0.05]); const js = P.node(); js.position.set(0, jy + 0.10, -0.05); js.scale.setScalar(0.72);
  for (let i = 0; i < 5; i++) P.add(js, cyl(0.058 - i * 0.008, 0.066 - i * 0.008, 0.022, 26), 'rubber', [0, 0.012 + i * 0.021, 0]); P.add(js, cyl(0.013, 0.013, 0.12, 16), 'steel', [0, 0.15, 0]); P.add(js, rbox(0.066, 0.17, 0.075, 0.028, 3), 'cast', [0, 0.28, 0]); P.add(js, rbox(0.085, 0.05, 0.085, 0.022, 3), 'cast', [0, 0.36, 0]); P.add(js, cyl(0.013, 0.013, 0.012, 16), 'red', [0.0, 0.388, 0.012]);
  P.done();
  // oil: flat coloured fills a little behind the section plane
  const fill = (x0_, x1_, y0_, y1_, z = -0.045) => { const m = new THREE.Mesh(box(1, 1, 0.05), new THREE.MeshBasicMaterial({ color: OIL.off, toneMapped: false })); m.set = (a, b, c, d) => { m.scale.set(Math.max(1e-4, b - a), Math.max(1e-4, d - c), 1); m.position.set((a + b) / 2, (c + d) / 2 + yc, z); m.visible = b > a + 1e-4; }; m.set(x0_, x1_, y0_, y1_); g.add(m); return m; };
  const O = { ch: [0, 1, 2].map(() => fill(0, 0.1, -bh, bh)) }; for (const k in X) { const u = k === 'A' || k === 'B'; O[k] = [fill(X[k] - w, X[k] + w, -gh, gh, -0.05), fill(X[k] - 0.025, X[k] + 0.025, u ? gh : -HB, u ? HB : -gh, -0.05)]; } O.pl = fill(-HW - CP, -0.485, -bh - 0.008, bh + 0.008, -0.05); O.pr = fill(0.485, HW + CP, -bh - 0.008, bh + 0.008, -0.05);
  const spr = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshStandardMaterial(PAL.steel)); g.add(m); return m; });
  const oC = new THREE.Mesh(cyl(R - 0.002, R - 0.002, 1, 36, false, PI / 2, PI).rotateZ(PI / 2), new THREE.MeshBasicMaterial({ color: OIL.off, toneMapped: false, transparent: true, opacity: 0.9, side: THREE.DoubleSide })), oR = oC.clone(); oR.material = oC.material.clone(); oR.material.opacity = 0.6; g.add(oC, oR);
  const LN = (r, per, pts) => new Line(g, r, 'glassC', { period: per, seg: 30, n: 12 }).set(pts); const top = yc + HB + 0.02, ry = cy - Rb;
  const lA = LN(0.02, 0.1, [[X.A, top, -0.05], [X.A, top + 0.05, -0.05], [X.A - 0.08, top + 0.11, -0.05], [-0.30, top + 0.15, -0.05], [-0.335, ry - 0.03, -0.05], [-0.335, ry + 0.02, -0.03]]), lB = LN(0.02, 0.1, [[X.B, top, -0.05], [X.B, top + 0.05, -0.05], [X.B + 0.03, top + 0.1, -0.05], [0.26, top + 0.15, -0.05], [0.285, ry - 0.03, -0.05], [0.285, ry + 0.02, -0.03]]);
  const bot = yc - HB - 0.02, lP = LN(0.02, 0.1, [[0.20, bot - 0.10, -0.6], [0.08, bot - 0.09, -0.32], [0.015, bot - 0.075, -0.13], [0, bot - 0.045, -0.06], [0, bot, -0.05]]), lT1 = LN(0.017, 0.1, [[X.T1, bot, -0.05], [X.T1, bot - 0.09, -0.05], [X.T1 - 0.04, bot - 0.15, -0.1], [X.T1 - 0.1, bot - 0.2, -0.2]]), lT2 = LN(0.017, 0.1, [[X.T2, bot, -0.05], [X.T2, bot - 0.06, -0.05], [X.T2 + 0.06, bot - 0.10, -0.1], [X.T2 + 0.16, bot - 0.13, -0.2]]);
  const e = HW + CP / 2, pl = LN(0.009, 0.07, [[-0.10, jy + 0.02, 0.055], [-0.22, jy, 0.055], [-0.42, jy + 0.03, 0.05], [-e + 0.02, jy + 0.16, 0.04], [-e, yc - 0.2, 0.0], [-e, yc - 0.07, -0.02]]), pr = LN(0.009, 0.07, [[0.10, jy + 0.02, 0.055], [0.22, jy, 0.055], [0.42, jy + 0.03, 0.05], [e - 0.02, jy + 0.16, 0.04], [e, yc - 0.2, 0.0], [e, yc - 0.07, -0.02]]);
  const col = (m, c) => { m.material.color.set(c); };
  // j joystick −1…1, s spool −1…1, q cylinder position (m), Q absolute oil travel
  function update(j, s, q, Q, vo) {
    const x = s * VALVE.sh; sp.position.x = x; js.rotation.z = -j * 0.2; const a0 = X.A - L + x, a1 = X.A + L + x, b0 = X.B - L + x, b1 = X.B + L + x;
    O.ch[0].set(-0.405 + x, a0, -bh, bh); O.ch[1].set(a1, b0, -bh, bh); O.ch[2].set(b1, 0.405 + x, -bh, bh); col(O.ch[0], OIL.lo); col(O.ch[1], OIL.hi); col(O.ch[2], OIL.lo);
    const op = Math.abs(vo) > 0.001, cB = op ? (vo > 0 ? OIL.hi : OIL.lo) : OIL.off, cA = op ? (vo > 0 ? OIL.lo : OIL.hi) : OIL.off; for (const k of ['T1', 'T2']) O[k].forEach((m) => col(m, OIL.lo)); O.P.forEach((m) => col(m, OIL.hi)); O.A.forEach((m) => col(m, cA)); O.B.forEach((m) => col(m, cB));
    const xp = 0.17 - q; rn.position.x = xp; const set = (m, a, b) => { m.scale.x = Math.max(1e-3, b - a); m.position.set((a + b) / 2, cy, 0); }; set(oC, xp + 0.035, x1); set(oR, x0, xp - 0.035); col(oC, cB); col(oR, cA);
    lA.flow(1, cA, -q * 3); lB.flow(1, cB, q * 3); lP.flow(1, OIL.hi, Q * 3); lT1.flow(1, OIL.lo, vo > 0 ? Q * 3 : 0); lT2.flow(1, OIL.lo, vo < 0 ? Q * 3 : 0);
    const pL = Math.max(0, j), pR = Math.max(0, -j); col(O.pl, pL > 0.04 ? OIL.pi : '#4d5a4a'); col(O.pr, pR > 0.04 ? OIL.pi : '#4d5a4a'); O.pl.set(-HW - CP + 0.025, -0.485 + x, -bh - 0.008, bh + 0.008); O.pr.set(0.485 + x, HW + CP - 0.025, -bh - 0.008, bh + 0.008); pl.flow(0.35 + 0.65 * pL, pL > 0.04 ? OIL.pi : '#5a6a56', x * 2); pr.flow(0.35 + 0.65 * pR, pR > 0.04 ? OIL.pi : '#5a6a56', -x * 2);
    spr.forEach((m, i) => { const sg = i ? 1 : -1, xa = sg * 0.498 + x, xb = sg * (HW + CP - 0.027), pts = []; for (let k = 0; k <= 90; k++) { const u = k / 90, a = u * TAU * 6; pts.push(V(xa + (xb - xa) * u, yc + 0.037 * Math.cos(a), -0.012 + 0.037 * Math.sin(a))); } m.geometry.dispose(); m.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 150, 0.0048, 6, false); });
    return { x };
  }
  return { part: P, g, update, yc, X, jy, cy };
}

// =====================================================================================================================
//  WORLD: work site, digging bank with a side pit (so the cut is seen from the side), spoil heaps, trees, sky; soil in the bucket and in the truck
// =====================================================================================================================
export function makeEnv(renderer) {
  const sc = new THREE.Scene(), geo = new THREE.SphereGeometry(50, 32, 16), col = [], top = new THREE.Color('#9fc0e6'), hor = new THREE.Color('#e9eef2'), gnd = new THREE.Color('#5a5650'), pos = geo.attributes.position; for (let i = 0; i < pos.count; i++) { const y = pos.getY(i) / 50, c = y > 0 ? hor.clone().lerp(top, Math.pow(y, 0.6)) : hor.clone().lerp(gnd, Math.min(1, -y * 4)); col.push(c.r, c.g, c.b); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); sc.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide }))); const sun = new THREE.Mesh(new THREE.SphereGeometry(4, 12, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(6, 5.6, 5) })); sun.position.set(-25, 35, 15); sc.add(sun); const pm = new THREE.PMREMGenerator(renderer), rt = pm.fromScene(sc, 0.02); pm.dispose(); return rt.texture;
}
function soilTex(seed, base, spread = 30, n = 5200) { const r = prng(seed); return canvasTex(512, 512, (c, w, h) => { c.fillStyle = base; c.fillRect(0, 0, w, h); const b = new THREE.Color(base); for (let i = 0; i < n; i++) { const k = (r() - 0.5) * spread, x = r() * w, y = r() * h, s = 1 + r() * r() * 9; c.fillStyle = `rgba(${Math.round(b.getStyle().match(/\d+/g)[0] * 1 + k)},${Math.round(b.getStyle().match(/\d+/g)[1] * 1 + k * 0.85)},${Math.round(b.getStyle().match(/\d+/g)[2] * 1 + k * 0.7)},${0.35 + 0.5 * r()})`; for (const ox of [-w, 0, w]) { c.beginPath(); c.ellipse(x + ox, y, s, s * (0.5 + 0.5 * r()), r() * 3, 0, 7); c.fill(); } } }); }
const noise2 = (() => { const G = []; const r = prng(77); for (let i = 0; i < 4096; i++) G.push(r()); return (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), u = x - xi, v = y - yi, s = (a) => a * a * (3 - 2 * a), h = (a, b) => G[(((a * 73 + b * 151) % 4096) + 4096) % 4096]; return (h(xi, yi) * (1 - s(u)) + h(xi + 1, yi) * s(u)) * (1 - s(v)) + (h(xi, yi + 1) * (1 - s(u)) + h(xi + 1, yi + 1) * s(u)) * s(v) - 0.5; }; })();
const crownG = (seed) => { const g = new THREE.IcosahedronGeometry(1, 3), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.32 * noise2(x * 2.6 + z * 1.9 + seed * 7, y * 2.8 - z * 2.1 + 5) + 0.16 * noise2(x * 7 + seed, y * 7 + z * 6); p.setXYZ(i, x * k, y * k, z * k); } g.computeVertexNormals(); return g; };
const clodG = (seed) => { const g = new THREE.IcosahedronGeometry(1, 1), p = g.attributes.position, o = new Map(), r = prng(seed); for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map((v) => v.toFixed(3)).join(); if (!o.has(k)) o.set(k, 0.7 + 0.5 * r()); const s = o.get(k); p.setXYZ(i, p.getX(i) * s, p.getY(i) * s * 0.85, p.getZ(i) * s); } g.computeVertexNormals(); return g; };
export const HF = { x0: 3.0, x1: 10.6, z0: -2.3, z1: 0.56, zE: 7.6, floor: -1.55, hb: 0.545 };
export function buildWorld() {
  const g = new THREE.Group(), top = soilTex(3, '#8d7350', 34), dark = soilTex(8, '#6b4a30', 30); top.repeat.set(1, 1); dark.repeat.set(1, 1);
  const topM = new THREE.MeshStandardMaterial({ map: top, roughness: 0.97 }), darkM = new THREE.MeshStandardMaterial({ map: dark, roughness: 0.98, vertexColors: true }), rnd = prng(12);
  // flat ground as quads round the digging field and the side pit (world-scale uv)
  const quad = (x0, z0, x1, z1, y = 0) => { const q = new THREE.PlaneGeometry(x1 - x0, z1 - z0, 1, 1).rotateX(-PI / 2).translate((x0 + x1) / 2, y, (z0 + z1) / 2), p = q.attributes.position, u = q.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / 3, p.getZ(i) / 3); return q; };
  const F = 260, H = HF; const flat = new THREE.Mesh(merge([quad(-F, -F, F, H.z0), quad(-F, H.z0, H.x0, H.zE), quad(-F, H.zE, F, F), quad(H.x1, H.z0, F, H.z1), quad(13.5, H.z1, F, H.zE)]), topM); flat.receiveShadow = true; g.add(flat);
  // the pit beside the bank: floor and three slightly sloping sides (the fourth side is the digging bank)
  const face = (P, k = 1.6) => { const [a, b, c, d] = P, N = 24, M = 8, pos = [], uv = [], cl = [], idx = []; for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { const u = i / N, v = j / M, p = [0, 1, 2].map((q) => (a[q] * (1 - u) + b[q] * u) * (1 - v) + (d[q] * (1 - u) + c[q] * u) * v), n = (j === 0 || j === M ? 0 : 0.09) * noise2(p[0] * 2.3 + p[2] * 2.9 + 7, p[1] * 3); pos.push(p[0] + n, p[1], p[2] + n); uv.push((p[0] + p[2]) / k, p[1] / k); const s = 1.05 - 0.25 * v; cl.push(s, s, s); } for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const q = j * (N + 1) + i; idx.push(q, q + 1, q + N + 1, q + 1, q + N + 2, q + N + 1); } const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); G.setAttribute('color', new THREE.Float32BufferAttribute(cl, 3)); G.setIndex(idx); G.computeVertexNormals(); return G; };
  const y = H.floor, wm = darkM.clone(); wm.side = THREE.DoubleSide; const pf = quad(H.x0 - 0.1, H.z1 - 0.1, 13.6, H.zE + 0.1, y); { const n = pf.attributes.position.count, c = new Float32Array(n * 3).fill(0.95); pf.setAttribute('color', new THREE.BufferAttribute(c, 3)); }
  for (const G of [face([[H.x0, 0, H.z1], [H.x0, 0, H.zE], [H.x0 + 0.35, y, H.zE], [H.x0 + 0.35, y, H.z1]]), face([[H.x0, 0, H.zE], [13.5, 0, H.zE], [13.5, y, H.zE - 0.4], [H.x0, y, H.zE - 0.4]]), face([[13.5, 0, H.zE], [13.5, 0, H.z1], [13.1, y, H.z1], [13.1, y, H.zE]]), face([[H.x1, 0, H.z1], [13.5, 0, H.z1], [13.5, y, H.z1], [H.x1, y, H.z1]]), pf]) { const m = new THREE.Mesh(G, wm); m.receiveShadow = true; g.add(m); }
  // clods lying about, three spoil heaps, grass strip, trees, a small site fence far away
  const cM = new THREE.MeshStandardMaterial({ color: '#77573a', roughness: 1 }), cl = new THREE.InstancedMesh(clodG(5), cM, 520), o = new THREE.Object3D(); for (let i = 0; i < 520; i++) { const inP = i < 170, inB = i >= 170 && i < 330; const x = inP ? 3.6 + rnd() * 9 : inB ? 3 + rnd() * 7.6 : -30 + rnd() * 48, z = inP ? 0.9 + rnd() * 5.8 : inB ? -2.4 - rnd() * 1.4 : (rnd() < 0.5 ? -1 : 1) * (1.7 + rnd() * 9), s = 0.015 + 0.07 * rnd() ** 3; if (!inP && z > H.z1 && x > H.x0 && x < 13.6 && z < H.zE) { o.scale.setScalar(0); } else o.scale.set(s, s, s); o.position.set(x, (inP ? y : 0) + s * 0.4, z); o.rotation.set(rnd() * 6, rnd() * 6, rnd() * 6); o.updateMatrix(); cl.setMatrixAt(i, o.matrix); } cl.castShadow = cl.receiveShadow = true; g.add(cl);
  const heap = (x, z, r, h) => { const G = new THREE.PlaneGeometry(2 * r, 2 * r, 26, 26).rotateX(-PI / 2), p = G.attributes.position, u = G.attributes.uv, c = []; for (let i = 0; i < p.count; i++) { const X = p.getX(i), Z = p.getZ(i), d = Math.hypot(X, Z) / r, e = Math.max(0, 1 - d); p.setY(i, -0.03 + h * Math.min(e * 1.25, 1 - 0.35 * d * d) * (1 + 0.45 * noise2(X * 1.7 + x, Z * 1.7 + z)) * (e > 0 ? 1 : 0)); u.setXY(i, X / 1.8, Z / 1.8); c.push(1, 1, 1); } G.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); G.computeVertexNormals(); const m = new THREE.Mesh(G, darkM); m.position.set(x, 0, z); m.castShadow = m.receiveShadow = true; g.add(m); }; heap(9.5, -7.5, 3.4, 2.0); heap(14.5, -5.4, 3.0, 1.7); heap(-12, -9, 4, 2.2);
  const gr = new THREE.Mesh(merge([quad(-F, -F, F, -17, 0.012), quad(-F, 24, F, F, 0.012)]), new THREE.MeshStandardMaterial({ map: soilTex(21, '#6f8a48', 40), roughness: 1 })); gr.receiveShadow = true; g.add(gr);
  const tk = [], lf = [], lf2 = []; for (let i = 0; i < 46; i++) { const x = -75 + i * 3.4 + rnd() * 2, z = -(34 + rnd() * 26), h = 4.5 + rnd() * 3.5; tk.push(cyl(0.12, 0.2, h * 0.6, 7).translate(x, h * 0.3, z)); for (let k = 0; k < 7; k++) { const s = (0.8 + rnd() * 0.7) * h * 0.2, q = crownG(30 + (i * 4 + k) % 9); q.scale(s, s * 0.85, s); q.translate(x + (rnd() - 0.5) * h * 0.4, h * (0.45 + rnd() * 0.5), z + (rnd() - 0.5) * h * 0.4); (rnd() < 0.5 ? lf : lf2).push(q); } } for (const [l, c] of [[tk, '#5d4a38'], [lf, '#6d9153'], [lf2, '#5d8449']]) g.add(new THREE.Mesh(merge(l), new THREE.MeshStandardMaterial({ color: c, roughness: 1 })));
  // ---- digging field: height map following K.ground, near edge = open cut face with soil layers
  const nx = 152, nz = 26, G = new THREE.PlaneGeometry(1, 1, nx, nz), zc = []; for (let j = 0; j <= nz; j++) { const u = j / nz; zc.push(u < 0.45 ? H.z0 + (u / 0.45) * (-0.98 - H.z0) : u < 0.68 ? -0.98 + (u - 0.45) / 0.23 * (0.98 - H.hb) : -H.hb + (u - 0.68) / 0.32 * (H.hb + H.z1)); } G.setAttribute('color', new THREE.BufferAttribute(new Float32Array((nx + 1) * (nz + 1) * 3), 3));
  const field = new THREE.Mesh(G, darkM.clone()); field.material.side = THREE.DoubleSide; field.receiveShadow = true; field.castShadow = true; field.frustumCulled = false; g.add(field);
  const nf = nx, fm = 12, FG = new THREE.PlaneGeometry(1, 1, nf, fm), faceTex = canvasTex(512, 256, (c, w, h) => { const r = prng(9), L = [['#7d6142', 0, 0.12], ['#6d4c30', 0.12, 0.45], ['#7b563a', 0.45, 0.72], ['#8a6a4c', 0.72, 1]]; for (const [k, a, b] of L) { c.fillStyle = k; c.fillRect(0, a * h, w, (b - a) * h + 1); } for (let i = 0; i < 2600; i++) { const x = r() * w, y2 = r() * h, s = 0.8 + r() * r() * 5, q = r() < 0.5; c.fillStyle = q ? `rgba(40,24,12,${0.15 + 0.3 * r()})` : `rgba(190,150,110,${0.1 + 0.25 * r()})`; for (const ox of [0, -w]) { c.beginPath(); c.ellipse(x + ox, y2, s * 1.4, s * 0.8, r(), 0, 7); c.fill(); } } });
  FG.setAttribute('color', new THREE.BufferAttribute(new Float32Array((nf + 1) * (fm + 1) * 3), 3)); const cface = new THREE.Mesh(FG, new THREE.MeshStandardMaterial({ map: faceTex, roughness: 0.98, side: THREE.DoubleSide, vertexColors: true })); cface.receiveShadow = true; cface.frustumCulled = false; g.add(cface);
  const nrm = (geo) => geo.computeVertexNormals();
  let last = '';
  function ground(tau, R) {
    const key = R + '|' + (tau <= 0 ? 0 : tau >= K.DIG.T ? 9 : tau.toFixed(4)); if (key === last) return; last = key;
    const p = G.attributes.position, u = G.attributes.uv, c = G.attributes.color, hx = []; for (let i = 0; i <= nx; i++) hx.push(K.ground(H.x0 + (H.x1 - H.x0) * i / nx, tau, R));
    for (let j = 0; j <= nz; j++) { const z = zc[j], e = z < -H.hb ? 1 - K.clamp((-H.hb - z) / 0.42) : 1, edge = z <= H.z0 + 1e-6; for (let i = 0; i <= nx; i++) { const x = H.x0 + (H.x1 - H.x0) * i / nx, k = j * (nx + 1) + i, h = hx[i], in0 = i === 0 || i === nx, cutd = h < -0.004; const w = e >= 1 ? 1 : Math.pow(Math.max(0, e), 0.8), n = edge || in0 ? 0 : (cutd && w > 0.5 ? 0.018 : 0.035) * noise2(x * 5.1, z * 5.3 + 9); p.setXYZ(k, x, h * w + n, z); u.setXY(k, x / 1.7, (z + h * 0.8) / 1.7); const d = cutd && w > 0.05 ? 0.92 + 0.14 * noise2(x * 9, z * 9) : 1.28; c.setXYZ(k, d, d, d * (cutd ? 1 : 0.94)); } }
    p.needsUpdate = u.needsUpdate = c.needsUpdate = true; nrm(G);
    const q = FG.attributes.position, v = FG.attributes.uv, d = FG.attributes.color; for (let j = 0; j <= fm; j++) for (let i = 0; i <= nf; i++) { const x = H.x0 + (H.x1 - H.x0) * i / nf, k = j * (nf + 1) + i, f = j / fm, y0 = hx[i], yy = y0 + (H.floor - y0) * f, b = (j === 0 ? 0 : 0.05) * noise2(x * 4 + 3, yy * 4); q.setXYZ(k, x, yy + (j === 0 ? 0.018 * noise2(x * 5.1, H.z1 * 5.3 + 9) : 0), H.z1 + b); v.setXY(k, x / 3, 1 + yy / -H.floor); const s = 1.1 - 0.12 * f; d.setXYZ(k, s, s, s); } q.needsUpdate = v.needsUpdate = d.needsUpdate = true; nrm(FG);
  }
  ground(0, K.PASS[1]);
  // ---- soil in the bucket: bumpy free surface between the side plates (bucket frame)
  const su = 16, sv = 14, SG = new THREE.PlaneGeometry(1, 1, su, sv), soilM = new THREE.MeshStandardMaterial({ map: soilTex(31, '#5f4029', 34), roughness: 1, side: THREE.DoubleSide }), soil = new THREE.Mesh(SG, soilM); soil.castShadow = soil.receiveShadow = true; soil.frustumCulled = false; const ZW = K.g.W / 2 - 0.004;
  function bucketSoil(f, phi) {
    const s = f > 0.004 ? K.soilPoly(f, phi) : null; soil.visible = !!s; bclods.visible = !!s; if (!s) return; const { P, n } = s; let c = -1e9; for (const p of P) c = Math.max(c, p[0] * n[0] + p[1] * n[1]); const on = P.filter((p) => c - (p[0] * n[0] + p[1] * n[1]) < 1e-4); if (on.length < 2) { soil.visible = false; bclods.visible = false; return; } const t = [-n[1], n[0]]; on.sort((a, b) => a[0] * t[0] + a[1] * t[1] - b[0] * t[0] - b[1] * t[1]); const a = on[0], b = on[on.length - 1], len = K.dist2(a, b), am = 0.17 * Math.min(1, len / 0.9) * K.sm(f * 1.4), p = SG.attributes.position, uv = SG.attributes.uv;
    const hgt = (u, v) => am * Math.pow(Math.sin(PI * u), 0.7) * Math.pow(Math.sin(PI * v), 0.5) * (0.8 + 0.9 * noise2(u * 5 + 3, v * 5 + 8)) + 0.03 * noise2(u * 13, v * 11 + 4) * Math.sin(PI * u);
    for (let j = 0; j <= sv; j++) for (let i = 0; i <= su; i++) { const u = i / su, v = j / sv, k = j * (su + 1) + i, h = hgt(u, v); p.setXYZ(k, a[0] + (b[0] - a[0]) * u + n[0] * h, a[1] + (b[1] - a[1]) * u + n[1] * h, -ZW + 2 * ZW * v); uv.setXY(k, u * len / 0.8, v * 1.3); } p.needsUpdate = uv.needsUpdate = true; nrm(SG);
    for (let i = 0; i < BC; i++) { const [u, v, s0, r1, r2] = bcl[i], h = hgt(u, v); o.position.set(a[0] + (b[0] - a[0]) * u + n[0] * (h + s0 * 0.25), a[1] + (b[1] - a[1]) * u + n[1] * (h + s0 * 0.25), -ZW + 0.05 + (2 * ZW - 0.1) * v); o.rotation.set(r1, r2, 0); o.scale.setScalar(s0 * Math.min(1, len / 0.5)); o.updateMatrix(); bclods.setMatrixAt(i, o.matrix); } bclods.instanceMatrix.needsUpdate = true;
  }
  const BC = 70, bcl = [], clM = new THREE.MeshStandardMaterial({ color: '#6a482f', roughness: 1 }), bclods = new THREE.InstancedMesh(clodG(15), clM, BC); { const r = prng(41); for (let i = 0; i < BC; i++) bcl.push([0.08 + 0.84 * r(), r(), 0.018 + 0.05 * r() ** 2, r() * 6, r() * 6]); } bclods.castShadow = true; bclods.frustumCulled = false;
  // ---- falling soil: clods with a birth time (cycle time) and a birth place, free fall until they meet the heap / the ground
  const NC = 900, clods = new THREE.InstancedMesh(clodG(16), clM, NC); clods.castShadow = true; clods.frustumCulled = false; g.add(clods); const CR = []; { const r = prng(52); for (let i = 0; i < NC; i++) CR.push([r(), r(), r(), r(), r(), r(), r()]); }
  const SP = {};
  function spillPlan(R) { if (SP[R]) return SP[R]; const L = [], n = 700; let k = 0; const F0 = K.fillAt(7.5, R); for (let i = 0; i < n; i++) { const want = F0 * (1 - (i + 0.5) / n); while (k < 1400 && K.fillAt(7.5 + k / 400, R) > want) k++; L.push([7.5 + k / 400, 1]); }
    // crumbs: a few drop from the teeth and the edge while the bucket leaves the ground
    for (let i = n; i < NC; i++) L.push([3.3 + 2.9 * ((i - n) / (NC - n)), 0]);
    return (SP[R] = L.map(([tb, dump], i) => { const c = CR[i], X = K.fkC(tb, R), X2 = K.fkC(tb + 0.01, R), lip = (Y) => { const e = K.add(Y.Q, K.rot([lerp(1.05, 1.34, c[0]), lerp(0.05, 0.14, c[1])], Y.phi)); return [e[0], e[1], (c[2] - 0.5) * 2 * (ZW - 0.03)]; }, W = (Y, q) => K.up2w({ bx: 0, psi: Y.psi }, q), p = W(X, lip(X)), p2 = W(X2, lip(X2)); return { tb, dump, p, v: p.map((v, j) => (p2[j] - v) / 0.01 * 0.8 + (j === 1 ? -0.3 * c[3] : (c[3 + j] - 0.5) * 0.5)), s: 0.018 + (dump ? 0.055 : 0.028) * c[5] ** 2, r: c[6] * 9 }; })); }
  const lerp = K.lerp, heapH = (x, z, vol) => { const dx = x - K.TRUCK.x, dz = z - K.TRUCK.z, a = 1.9, h = vol * 0.95; return K.TRUCK.floor + Math.max(0, h * (1 - Math.pow(Math.hypot(dx / a, dz / 1.45), 1.6)) + 0.05 * vol + 0.09 * noise2(x * 2.5, z * 2.5) * Math.min(1, vol * 2)); };
  function falling(tau, R, load) {
    const on = load > 0 && tau > 3.2 && tau < 12.5; clods.visible = on; if (!on) return; const L = spillPlan(R), vol = loadVol(load, tau, R); for (let i = 0; i < NC; i++) { const q = L[i], a = tau - q.tb; let s = 0; if (a > 0 && a < 2.6) { const x = q.p[0] + q.v[0] * a, z = q.p[2] + q.v[2] * a, yy = q.p[1] + q.v[1] * a - 4.905 * a * a, gy = q.dump ? heapH(x, z, vol) : (x > H.x0 && x < H.x1 && Math.abs(z) < H.hb ? K.ground(x, tau, R) : z > H.z1 && x > H.x0 ? H.floor : 0); if (yy > gy + 0.01) { s = q.s; o.position.set(x, yy, z); } else if (!q.dump && a < 2.6) { s = q.s * (1 - K.sm(K.seg(a, 1.8, 2.6))); const y0 = gy + q.s * 0.4; o.position.set(x - q.v[0] * 0.0, y0, z); } } if (!q.dump && s > 0 && !(q.p[1] + q.v[1] * a - 4.905 * a * a > 0)) { const D = q.v[1] * q.v[1] + 19.62 * (q.p[1] - o.position.y), th = (q.v[1] + Math.sqrt(Math.max(0, D))) / 9.81, b = Math.min(a, th); o.position.x = q.p[0] + q.v[0] * b; o.position.z = q.p[2] + q.v[2] * b; } o.scale.setScalar(s); o.rotation.set(q.r + a * 3, q.r * 2 + a * 2, 0); o.updateMatrix(); clods.setMatrixAt(i, o.matrix); } clods.instanceMatrix.needsUpdate = true;
  }
  // ---- soil in the truck body: a heap that grows by what has already landed (fall ≈ 0,55 s); loads before this one: 1 (S1), 3 (S8)
  const loadVol = (load, tau, R) => { const F = K.fillAt(7.5, R), got = load ? Math.max(0, F - K.fillAt(tau - 0.55, R)) * (tau > 7.5 ? 1 : 0) : 0; return ({ 0: 0.25, 1: 0.35, 2: 0.6, 3: 0.85 })[load] + 0.2 * got; };
  const TG = new THREE.PlaneGeometry(2 * K.TRUCK.hl - 0.04, 2 * K.TRUCK.hw - 0.04, 40, 20).rotateX(-PI / 2), tsoil = new THREE.Mesh(TG, soilM); tsoil.position.set(K.TRUCK.x, 0, K.TRUCK.z); tsoil.castShadow = tsoil.receiveShadow = true; g.add(tsoil); let lv = -1;
  function truckSoil(load, tau, R) { const v = loadVol(load, tau, R); if (Math.abs(v - lv) < 1e-5) return; lv = v; const p = TG.attributes.position, u = TG.attributes.uv; for (let i = 0; i < p.count; i++) { p.setY(i, heapH(p.getX(i) + K.TRUCK.x, p.getZ(i) + K.TRUCK.z, v)); u.setXY(i, p.getX(i) / 0.9, p.getZ(i) / 0.9); } p.needsUpdate = u.needsUpdate = true; nrm(TG); }
  return { group: g, ground, soil, bclods, bucketSoil, falling, truckSoil };
}

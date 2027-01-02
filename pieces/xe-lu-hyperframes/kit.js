// Small mesh helpers (three.js primitives only, deterministic).
import * as THREE from 'three';
export const TAU = Math.PI * 2, lerp = (a, b, u) => a + (b - a) * u, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export function prng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export function canvasTex(w, h, draw, rep = [1, 1]) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; return t; }
export const std = (c, r = 0.55, m = 0, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m, ...o });
export const glowM = (c, r, m, o = {}, e = '#ff9a2a') => { const q = std(c, r, m, o); q.emissive.set(e); q.emissiveIntensity = 0; return q; };
export const mesh = (g, geo, m, p, r) => { const o = new THREE.Mesh(geo, m); if (p) o.position.set(...p); if (r) o.rotation.set(...r); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
export const grp = (par, p) => { const g = new THREE.Group(); if (p) g.position.set(...p); par.add(g); return g; };
export const box = (x, y, z) => new THREE.BoxGeometry(x, y, z), cyl = (a, b, h, n = 28, open = false) => new THREE.CylinderGeometry(a, b, h, n, 1, open);
const Y = new THREE.Vector3(0, 1, 0), A = new THREE.Vector3(), B = new THREE.Vector3(), D = new THREE.Vector3();
// put a unit-high cylinder (made with cyl(r, r, 1)) between two points
export const span = (o, a, b) => { A.set(...a); B.set(...b); D.copy(B).sub(A); const L = D.length() || 1e-6; o.position.copy(A).add(B).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(Y, D.multiplyScalar(1 / L)); o.scale.y = L; return o; };
export const rod = (g, a, b, r, m, n = 16) => span(mesh(g, cyl(r, r, 1, n), m), a, b);
export const tube = (g, pts, r, m, seg = 32, n = 12) => mesh(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), seg, r, n), m);
export const lathe = (pts, n = 64) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), n);
export function grid(rows, closedU = false, uvf = null) {
  const pos = [], idx = [], uv = [], n = rows[0].length; rows.forEach((l, i) => l.forEach((p, j) => { pos.push(...p); uv.push(...(uvf ? uvf(p, i, j, n) : [i / (rows.length - 1), j / (n - 1)])); }));
  for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < n - 1; j++) { const a = i * n + j, b = a + 1, c = a + n, d = c + 1; idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  if (closedU) { const N = g.attributes.normal; for (let i = 0; i < rows.length; i++) { const a = i * n, b = a + n - 1, v = new THREE.Vector3(N.getX(a) + N.getX(b), N.getY(a) + N.getY(b), N.getZ(a) + N.getZ(b)).normalize(); N.setXYZ(a, v.x, v.y, v.z); N.setXYZ(b, v.x, v.y, v.z); } }
  return g;
}
export const flipG = (g) => { const ix = g.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; } const n = g.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, -n.getX(i), -n.getY(i), -n.getZ(i)); return g; };
export const rbox = (x, y, z, r = 0.02) => { const s = new THREE.Shape(), a = x / 2 - r, b = y / 2 - r; s.absarc(a, b, r, 0, TAU / 4); s.absarc(-a, b, r, TAU / 4, TAU / 2); s.absarc(-a, -b, r, TAU / 2, TAU * 0.75); s.absarc(a, -b, r, TAU * 0.75, TAU); const g = new THREE.ExtrudeGeometry(s, { depth: z - r, bevelEnabled: true, bevelThickness: r / 2, bevelSize: r / 2, bevelSegments: 3, curveSegments: 6 }); g.translate(0, 0, -(z - r) / 2); return g; };
// body of revolution about +x: open or closed profile [[x, r], …], angle 0 = up, 90° = left (+z); creases above 35°
export function sweep(prof, a0 = 0, a1 = TAU, n = 72, closed = false) {
  const pts = closed ? [...prof, prof[0]] : prof, m = pts.length - 1, nor = [];
  for (let i = 0; i < m; i++) { const dx = pts[i + 1][0] - pts[i][0], dr = pts[i + 1][1] - pts[i][1], L = Math.hypot(dx, dr) || 1; nor.push([-dr / L, dx / L]); }
  const at = (i, e) => { const j = e ? i + 1 : i - 1, k = closed ? (j + m) % m : j, P = nor[i], Q = nor[k]; if (!Q || P[0] * Q[0] + P[1] * Q[1] < 0.82) return P; const v = [P[0] + Q[0], P[1] + Q[1]], L = Math.hypot(...v); return [v[0] / L, v[1] / L]; };
  const pos = [], nrm = [], uv = [], idx = []; let q = 0; const na = Math.max(2, Math.ceil(n * Math.abs(a1 - a0) / TAU));
  for (let i = 0; i < m; i++) { const nA = at(i, 0), nB = at(i, 1);
    for (let j = 0; j <= na; j++) { const a = a0 + (a1 - a0) * j / na, c = Math.cos(a), s = Math.sin(a); for (const [p, nn] of [[pts[i], nA], [pts[i + 1], nB]]) { pos.push(p[0], p[1] * c, p[1] * s); nrm.push(nn[0], nn[1] * c, nn[1] * s); uv.push(p[0], a / TAU); } }
    for (let j = 0; j < na; j++) { const k = q + 2 * j; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); } q += 2 * (na + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); return g;
}
// cut face of a closed profile at angle a
export function capAt(prof, a) { const s = new THREE.Shape(); prof.forEach((p, i) => (i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1]))); const g = new THREE.ShapeGeometry(s), q = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < q.count; i++) { const x = q.getX(i), r = q.getY(i); q.setXYZ(i, x, r * Math.cos(a), r * Math.sin(a)); n.setXYZ(i, 0, -Math.sin(a), Math.cos(a)); } return g; }
// x axis → y axis; the old "up" (angle 0) points forward (−x), angle 90° stays left (+z)
export const X2Y = new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 1, 0), new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, 0, 1));
// casing wall (closed profile of the metal itself) with an open sector lo…hi; the cut faces get their own colour
export function cutaway(g, prof, lo, hi, m, cut, toY = false) { return [[sweep(prof, hi, lo + TAU, 72, true), m], [capAt(prof, lo), cut], [capAt(prof, hi), cut]].map(([q, mt]) => { if (toY) q.applyMatrix4(X2Y); return mesh(g, q, mt); }); }
// ---- gears: outline with Z teeth, tooth 0 centred on angle 0. inner: internal teeth (ring gear)
export function toothLine(Z, rp, inner = false) { const m = 2 * rp / Z, ra = rp + (inner ? -1 : 1) * m, rf = rp - (inner ? -1 : 1) * 1.2 * m, o = [], s = TAU / Z; for (let i = 0; i < Z; i++) for (const [u, r] of [[-0.36, rf], [-0.235, rp], [-0.12, ra], [0.12, ra], [0.235, rp], [0.36, rf]]) { const a = (i + u) * s; o.push([r * Math.cos(a), r * Math.sin(a)]); } return o; }
const circ = (r, n, x = 0, y = 0) => Array.from({ length: n }, (_, i) => [x + r * Math.cos(-i / n * TAU), y + r * Math.sin(-i / n * TAU)]), pth = (q, l) => { l.forEach((p, i) => (i ? q.lineTo(...p) : q.moveTo(...p))); q.closePath(); return q; };
// spur gear about +z (middle at z = 0) with lightening holes; outer > 0: ring gear with internal teeth and that outer radius
export function spur(Z, rp, w, bore, holes = 0, outer = 0) { const pts = toothLine(Z, rp, !!outer), s = new THREE.Shape(); if (outer) { pth(s, circ(outer, 96).reverse()); s.holes.push(pth(new THREE.Path(), pts.slice().reverse())); } else { pth(s, pts); s.holes.push(pth(new THREE.Path(), circ(bore, 28))); for (let i = 0; i < holes; i++) { const a = (i + 0.5) / holes * TAU, q = rp * 0.84, b = bore * 1.3, r1 = (b + q) / 2, r = Math.min((q - b) / 2, r1 * Math.sin(Math.PI / holes) * 0.72); s.holes.push(pth(new THREE.Path(), circ(r, 20, r1 * Math.cos(a), r1 * Math.sin(a)))); } }
  const g = new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false, curveSegments: 1 }); g.translate(0, 0, -w / 2); return g; }
// bevel gear about +z: pitch radius rp at distance d from the apex (0, 0, 0); teeth shrink towards the apex. Tooth 0 on angle 0
export function bevel(Z, rp, d, k = 0.70, bore = 0.02) { const L = toothLine(Z, rp), al = Math.atan(rp / d), rows = []; L.push(L[0]); const ring = (s) => L.map(([x, y]) => { const c = Math.hypot(x, y), e = c - rp, r = rp + e * Math.cos(al); return [x / c * r * s, y / c * r * s, (d - e * Math.sin(al)) * s]; }), disc = (r, z) => L.map(([x, y]) => { const c = Math.hypot(x, y); return [x / c * r, y / c * r, z]; }); rows.push(disc(bore, d + 0.06 * rp), disc(rp * 0.9, d + 0.06 * rp), ring(1), ring(k), disc(bore, d * k + (d > rp ? 0 : 0.0))); const g = grid(rows).toNonIndexed(); g.computeVertexNormals(); return g; }
// edge-sharp copy
export const flat = (g) => { const q = g.index ? g.toNonIndexed() : g; q.computeVertexNormals(); return q; };
// highlight a part: its colour moves towards the glow colour, so it stays saturated in bright light
export const lit = (m, k, e = 0.35) => { m.userData.c0 ??= m.color.clone(); m.userData.g ??= m.emissive.clone(); m.color.copy(m.userData.c0).lerp(m.userData.g, 0.80 * k); m.userData.m0 ??= m.metalness; m.metalness = m.userData.m0 * (1 - 0.8 * k); m.emissiveIntensity = e * k; };
// ---------------------------------------------------------------- additions for this film
// body of revolution about +z: profile [[z, r], …]; angle 0 = up, +90° = towards −x (rear), −90° = towards +x (front)
export const X2Z = new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0), new THREE.Vector3(-1, 0, 0));
export const turnZ = (prof, a0 = 0, a1 = TAU, n = 72, closed = true) => sweep(prof, a0, a1, n, closed).applyMatrix4(X2Z);
export const cutZ = (g, prof, lo, hi, m, cut, n = 72) => [[turnZ(prof, hi, lo + TAU, n), m], [capAt(prof, lo).applyMatrix4(X2Z), cut], [capAt(prof, hi).applyMatrix4(X2Z), cut]].map(([q, mt]) => mesh(g, q, mt));
export const cylZ = (r, h, n = 28, r2 = r) => cyl(r2, r, h, n).rotateX(TAU / 4), cylX = (r, h, n = 28, r2 = r) => cyl(r, r2, h, n).rotateZ(-TAU / 4);
// flat plate from an outline in x–y, thickness along z, centred on z = 0
export function plate(pts, t, holes = [], bev = 0) { const s = new THREE.Shape(); pts.forEach((p, i) => (i ? s.lineTo(...p) : s.moveTo(...p))); for (const [x, y, r] of holes) { const h = new THREE.Path(); h.absarc(x, y, r, 0, TAU, true); s.holes.push(h); } const g = new THREE.ExtrudeGeometry(s, { depth: t - 2 * bev, bevelEnabled: bev > 0, bevelThickness: bev, bevelSize: bev, bevelSegments: 1, curveSegments: 24 }); g.translate(0, 0, -(t - 2 * bev) / 2); return g; }
export const arcPts = (x, y, r, a0, a1, n = 12) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [x + r * Math.cos(a), y + r * Math.sin(a)]; });
// merge all static meshes of a group by material (few draw calls); groups marked userData.live stay as they are
export function bake(g) {
  g.updateMatrixWorld(true); const inv = g.matrixWorld.clone().invert(), by = new Map(), kill = [];
  const walk = (o) => { if (o !== g && o.userData.live) return; if (o.isMesh && !o.isInstancedMesh && !Array.isArray(o.material) && !o.userData.keep) { const k = o.material.uuid + o.renderOrder + o.castShadow; if (!by.has(k)) by.set(k, { m: o.material, ro: o.renderOrder, cs: o.castShadow, l: [] }); by.get(k).l.push(o); kill.push(o); } for (const c of [...o.children]) walk(c); }; walk(g);
  for (const { m, ro, cs, l } of by.values()) { let n = 0; const G = l.map((o) => { const q = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); q.applyMatrix4(inv.clone().multiply(o.matrixWorld)); if (o.matrixWorld.determinant() < 0) { const a = q.attributes.position.array, b = q.attributes.normal.array, u = q.attributes.uv && q.attributes.uv.array; for (let i = 0; i < a.length; i += 9) for (let k = 0; k < 3; k++) { [a[i + 3 + k], a[i + 6 + k]] = [a[i + 6 + k], a[i + 3 + k]]; [b[i + 3 + k], b[i + 6 + k]] = [b[i + 6 + k], b[i + 3 + k]]; } if (u) for (let i = 0; i < u.length; i += 6) for (let k = 0; k < 2; k++) [u[i + 2 + k], u[i + 4 + k]] = [u[i + 4 + k], u[i + 2 + k]]; } n += q.attributes.position.count; return q; });
    const P = new Float32Array(n * 3), N = new Float32Array(n * 3), U = new Float32Array(n * 2); let k = 0; for (const q of G) { P.set(q.attributes.position.array, k * 3); N.set(q.attributes.normal.array, k * 3); if (q.attributes.uv) U.set(q.attributes.uv.array, k * 2); k += q.attributes.position.count; }
    const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.BufferAttribute(P, 3)); q.setAttribute('normal', new THREE.BufferAttribute(N, 3)); q.setAttribute('uv', new THREE.BufferAttribute(U, 2)); const o = new THREE.Mesh(q, m); o.castShadow = cs; o.receiveShadow = true; o.renderOrder = ro; g.add(o); }
  for (const o of kill) { o.removeFromParent(); o.geometry.dispose(); } return g; }
// see-through version of a part: thin, never hides what is behind it
export const ghostM = (c, op = 0.16) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.35, metalness: 0.1, transparent: true, opacity: op, depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true });

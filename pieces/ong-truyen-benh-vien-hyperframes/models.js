// 3D models of the hospital pneumatic tube film. Three.js primitives only, metres, deterministic (seeded PRNG).
//   buildCarrier()  shell Ø122 × 400, two soft rings Ø153,4, foam liner, vials, rolled form, swivel lid (axis = local y)
//   buildStation()  wall station: receiving bay with a turning clear door, screen, keypad, status light (origin = floor, tube axis x = z = 0)
//   buildRig()      side-channel blower + 4-way reversing valve + pipes (origin = valve centre, tube port toward −x)
//   buildDiverter() S-tube turning about the trunk axis between 4 ports (origin = trunk end, ports toward +x)
//   buildStaff()    hospital staff with faces, hands with fingers, scrubs / coat (faces +z); pose() each frame
import * as THREE from 'three';
export function prng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const V = (a) => new THREE.Vector3(...a);
export const M = (o) => new THREE.MeshStandardMaterial(o);
const pl = (c, r = 0.5, m = 0) => M({ color: c, roughness: r, metalness: m });
export const MAT = {
  wall: pl('#dfe7ea', 0.9), wall2: pl('#cfe0e2', 0.9), slab: pl('#8f979f', 0.85), slabCut: pl('#5d666f', 0.9), ceil: pl('#f3f5f6', 0.9), white: pl('#eef1f3', 0.45), off: pl('#d5dade', 0.6),
  steel: pl('#aab2ba', 0.35, 0.8), chrome: pl('#dfe4e9', 0.18, 1), dark: pl('#23282e', 0.6), grey: pl('#7d868f', 0.6), mid: pl('#5b6670', 0.6), blue: pl('#2f6fb0', 0.5), teal: pl('#2c9c94', 0.55), sheet: pl('#c5dcec', 0.95), mattress: pl('#f7f9fa', 0.9),
  wood: pl('#b98d5e', 0.65), green: pl('#4f8f52', 0.9), green2: pl('#3f7a46', 0.95), trunk: pl('#6d5038', 0.9), redB: pl('#b3202c', 0.4), yellow: pl('#f1c232', 0.5), panel: pl('#2b3743', 0.6, 0.2), foam: pl('#5f7386', 0.98), rubber: pl('#1b1e22', 0.9), orange: pl('#ef8a2c', 0.5), motor: pl('#2d5f8c', 0.45, 0.3), brass: pl('#c9a24a', 0.35, 0.9),
  scr: M({ color: '#0d1b26', roughness: 0.2, emissive: '#2aa7d8', emissiveIntensity: 0.55 }), win: M({ color: '#bcdcf2', roughness: 0.1, emissive: '#a9d3ef', emissiveIntensity: 0.55 }), lamp: M({ color: '#ffffff', emissive: '#fff8ea', emissiveIntensity: 1.0 }),
};
MAT.floors = ['#c9d6d2', '#cdd3dc', '#d3d4c8'].map((c) => pl(c, 0.6));
export const mesh = (g, m, p = [0, 0, 0], r = null, parent = null, sh = true) => { const o = new THREE.Mesh(g, m); o.position.set(...p); if (r) o.rotation.set(...r); o.castShadow = sh; o.receiveShadow = true; if (parent) parent.add(o); return o; };
export const box = (w, h, d) => new THREE.BoxGeometry(w, h, d), cyl = (a, b, h, n = 24, open = false) => new THREE.CylinderGeometry(a, b, h, n, 1, open), sph = (r, a = 18, b = 14) => new THREE.SphereGeometry(r, a, b);
export function rbox(w, h, d, r = 0.02, seg = 2) {
  r = Math.min(r, w / 2 - 1e-3, h / 2 - 1e-3, d / 2 - 1e-3); const iw = w / 2 - r, ih = h / 2 - r, s = new THREE.Shape();
  s.moveTo(-iw, -ih); s.lineTo(iw, -ih); s.lineTo(iw, ih); s.lineTo(-iw, ih); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(1e-3, d - 2 * r), bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelSegments: seg, curveSegments: 3 }); g.translate(0, 0, -(d - 2 * r) / 2); g.computeVertexNormals(); return g;
}
const UP = new THREE.Vector3(0, 1, 0);
export function between(o, a, b) { const A = V(a), B = V(b), d = B.clone().sub(A); o.position.copy(A).add(B).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(UP, d.normalize()); return o; }
export function rod(a, b, r, m, parent, n = 10) { const o = mesh(cyl(r, r, V(a).distanceTo(V(b)), n), m, [0, 0, 0], null, parent); return between(o, a, b); }
export function tex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }

// ---- static batching: everything that never moves is merged per material
export class Batch {
  constructor() { this.m = new Map(); this.off = new THREE.Matrix4(); }
  at(x, y, z, ry = 0) { this.off.makeRotationY(ry).setPosition(x, y, z); return this; }
  add(g, mat, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) {
    const mx = this.off.clone().multiply(new THREE.Matrix4().compose(V(p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), V(s)));
    const n = (g.index ? g.toNonIndexed() : g.clone()).applyMatrix4(mx); if (!this.m.has(mat)) this.m.set(mat, []); this.m.get(mat).push(n); return this;
  }
  rod(a, b, r, mat, n = 8) { const o = between(new THREE.Object3D(), a, b), e = new THREE.Euler().setFromQuaternion(o.quaternion); return this.add(cyl(r, r, V(a).distanceTo(V(b)), n), mat, o.position.toArray(), [e.x, e.y, e.z]); }
  build(parent, shadow = true) {
    for (const [mat, gs] of this.m) { let n = 0; for (const g of gs) n += g.attributes.position.count; const P = new Float32Array(n * 3), N = new Float32Array(n * 3); let k = 0; for (const g of gs) { P.set(g.attributes.position.array, k * 3); N.set(g.attributes.normal.array, k * 3); k += g.attributes.position.count; }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); mesh(g, mat, [0, 0, 0], null, parent, shadow); } return parent;
  }
}
// ---- clear tube: almost invisible face-on, bright at the rims
export function clearMat(col = '#cfe6f5', a0 = 0.1, a1 = 0.75) {
  const m = M({ color: col, roughness: 0.12, metalness: 0.05, transparent: true, depthWrite: false, side: THREE.DoubleSide, emissive: col, emissiveIntensity: 0.12 });
  m.userData.u = { a0: { value: a0 }, a1: { value: a1 } };
  m.onBeforeCompile = (s) => { s.uniforms.a0 = m.userData.u.a0; s.uniforms.a1 = m.userData.u.a1; s.fragmentShader = 'uniform float a0; uniform float a1;\n' + s.fragmentShader.replace('#include <opaque_fragment>', '#include <opaque_fragment>\n float fr = 1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition))); gl_FragColor.a = mix(a0, a1, fr * fr * fr) * diffuseColor.a;'); };
  return m;
}
// sweep a circle along a path (pathAt), s0 … s1
export function sweep(K, path, s0, s1, r, n = 20) {
  const ss = []; for (const g of path.segs) { const a = Math.max(s0, g.s), b = Math.min(s1, g.s + g.L); if (b <= a) continue; const k = g.k === 'l' ? 1 : Math.max(2, Math.ceil((b - a) / (g.R * 0.09))); for (let i = 0; i <= k; i++) ss.push(a + (b - a) * i / k - (i === k ? 1e-7 : 0)); }
  const P = [], N = [], I = []; let nx = null;
  ss.forEach((s, i) => { const q = K.pathAt(path, s), d = V(q.d); if (!nx) nx = new THREE.Vector3(0, 0, 1).cross(d).length() > 0.1 ? new THREE.Vector3(0, 0, 1).cross(d).normalize() : new THREE.Vector3(1, 0, 0); nx.sub(d.clone().multiplyScalar(nx.dot(d))).normalize(); const by = d.clone().cross(nx);
    for (let j = 0; j <= n; j++) { const f = j / n * Math.PI * 2, v = nx.clone().multiplyScalar(Math.cos(f)).add(by.clone().multiplyScalar(Math.sin(f))); P.push(q.p[0] + v.x * r, q.p[1] + v.y * r, q.p[2] + v.z * r); N.push(v.x, v.y, v.z); }
    if (i) for (let j = 0; j < n; j++) { const a = (i - 1) * (n + 1) + j, b = a + n + 1; I.push(a, b, a + 1, b, b + 1, a + 1); } });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I); return g;
}

// =================================== CARRIER ===================================
export function buildCarrier(o = {}) {
  const g = new THREE.Group(), capM = pl(o.cap || '#f2b632', 0.38), ringM = M({ color: '#2b2f35', roughness: 1, emissive: '#ffd25c', emissiveIntensity: 0 }), shell = clearMat('#dff1fb', 0.16, 0.85);
  const body = mesh(cyl(0.061, 0.061, 0.33, 40, true), shell, [0, 0, 0], null, g, false); body.renderOrder = 3; mesh(cyl(0.0585, 0.0585, 0.33, 40, true), shell, [0, 0, 0], null, g, false).renderOrder = 2;
  for (const y of [-0.105, 0, 0.105]) mesh(new THREE.TorusGeometry(0.0612, 0.0011, 6, 40), MAT.steel, [0, y, 0], [Math.PI / 2, 0, 0], g, false);
  // foam liner with 5 holes: lower 2/3 of the bore
  const inner = new THREE.Group(); g.add(inner);
  const big = o.load === 'med' || o.load === 'jar', HOLES = big ? [[0, 0]] : [[0, 0.0], [0.031, 0.02], [-0.031, 0.02], [0.022, -0.03], [-0.022, -0.03]];
  const sh = new THREE.Shape(); sh.absarc(0, 0, 0.057, 0, Math.PI * 2); for (const [x, z] of HOLES) { const h = new THREE.Path(); h.absarc(x, -z, big ? 0.0345 : 0.0088, 0, Math.PI * 2, true); sh.holes.push(h); }
  const fg = new THREE.ExtrudeGeometry(sh, { depth: 0.2, bevelEnabled: false, curveSegments: 24 }); fg.rotateX(-Math.PI / 2); const foam = mesh(fg, MAT.foam, [0, -0.15, 0], null, inner);
  for (let k = 0; k < 7; k++) mesh(new THREE.TorusGeometry(0.0572, 0.0012, 5, 36), MAT.mid, [0, -0.14 + k * 0.03, 0], [Math.PI / 2, 0, 0], inner, false);
  const vials = HOLES.slice(0, 4).map(([x, z], i) => { const v = big ? buildLoad(o.load) : buildVial(i % 2 ? '#7a4fb0' : '#c8323c'); v.position.set(x, 0.055, z); inner.add(v); return v; });
  const paper = new THREE.Group(); mesh(cyl(0.0082, 0.0082, 0.17, 18), pl('#fbfaf4', 0.9), [0, 0, 0], null, paper); mesh(cyl(0.0086, 0.0086, 0.012, 18), MAT.blue, [0, 0.02, 0], null, paper); if (!big) { paper.position.set(HOLES[4][0], 0.055, HOLES[4][1]); inner.add(paper); }
  // soft rings near both ends: a clean felt band with fine even ribs that fills the 153,6 mm bore
  const rp = [[0.0605, -0.0175], [0.0745, -0.0175], [0.0762, -0.0155], [0.0767, -0.0125], [0.0767, 0.0125], [0.0762, 0.0155], [0.0745, 0.0175], [0.0605, 0.0175]].map((q) => new THREE.Vector2(...q)), rg = new THREE.LatheGeometry(rp, 72);
  const rings = [-1, 1].map((s) => { const r = new THREE.Group(); r.position.y = s * 0.155; mesh(rg, ringM, [0, 0, 0], null, r); for (const y of [-0.007, 0, 0.007]) mesh(new THREE.TorusGeometry(0.0761, 0.0007, 5, 72), MAT.rubber, [0, y, 0], [Math.PI / 2, 0, 0], r, false); g.add(r); return r; });
  const cp = [[0, 0.028], [0.04, 0.028], [0.052, 0.023], [0.0605, 0.012], [0.061, 0], [0, 0]].map((q) => new THREE.Vector2(...q)).reverse(), cg = new THREE.LatheGeometry(cp, 40);
  mesh(cg, capM, [0, -0.172, 0], [Math.PI, 0, 0], g);
  // lid: disc that swivels aside about a pin at the rim (parallel to the axis)
  const lid = new THREE.Group(); lid.position.set(-0.05, 0.172, 0); g.add(lid); mesh(cg, capM, [0.05, 0, 0], null, lid); mesh(cyl(0.0065, 0.0065, 0.036, 14), MAT.steel, [0, 0.01, 0], null, lid); mesh(rbox(0.05, 0.004, 0.016, 0.001), MAT.dark, [0.05, 0.0265, 0], null, lid);
  const setLid = (u) => { lid.rotation.y = u * 2.5; lid.position.y = 0.172 + 0.006 * Math.sin(Math.min(1, u * 4) * Math.PI / 2); };
  mesh(rbox(0.026, 0.016, 0.003, 0.001), MAT.white, [0, -0.1, 0.0605], null, g, false);
  return { group: g, vials, paper, rings, ringM, capM, shell, setLid, inner, HOLES, foam };
}
// medicine bottle / specimen jar (≈ life size, radius 33 mm)
export function buildLoad(kind) {
  const g = new THREE.Group();
  if (kind === 'med') { mesh(cyl(0.029, 0.029, 0.085, 28), clearMat('#ff9a2e', 0.55, 0.95), [0, 0, 0], null, g, false).renderOrder = 2; mesh(cyl(0.032, 0.032, 0.024, 28), MAT.white, [0, 0.052, 0], null, g); mesh(cyl(0.0295, 0.0295, 0.042, 28, true), MAT.white, [0, -0.004, 0], null, g, false); mesh(cyl(0.0297, 0.0297, 0.01, 28, true), MAT.green, [0, 0.008, 0], null, g, false); }
  else { mesh(cyl(0.031, 0.029, 0.07, 28), clearMat('#e6f4ff', 0.28, 0.95), [0, 0, 0], null, g, false).renderOrder = 2; mesh(cyl(0.029, 0.027, 0.046, 28), clearMat('#ffd9a0', 0.4, 0.7), [0, -0.01, 0], null, g, false); mesh(new THREE.IcosahedronGeometry(0.014, 2), pl('#c9575a', 0.5), [0.002, -0.014, 0.003], null, g, false).scale.set(1.2, 0.8, 1); mesh(cyl(0.034, 0.034, 0.018, 28), pl('#ff7a1a', 0.45), [0, 0.043, 0], null, g); mesh(rbox(0.032, 0.026, 0.002, 0.0008), MAT.white, [0, 0.004, 0.0305], null, g, false); }
  return g;
}
export function buildVial(col = '#c8323c') {
  const g = new THREE.Group(); mesh(cyl(0.0065, 0.0065, 0.09, 18), clearMat('#eaf6fd', 0.2, 0.8), [0, 0, 0], null, g, false).renderOrder = 2; mesh(cyl(0.0056, 0.0056, 0.066, 16), MAT.redB, [0, -0.0105, 0], null, g); mesh(sph(0.0057, 12, 8), MAT.redB, [0, -0.043, 0], null, g);
  mesh(cyl(0.0085, 0.0085, 0.018, 18), pl(col, 0.45), [0, 0.05, 0], null, g); mesh(cyl(0.0067, 0.0067, 0.022, 18, true), MAT.white, [0, 0.013, 0], null, g, false); for (let i = 0; i < 5; i++) mesh(box(0.0006, 0.014, 0.0012 + (i % 3) * 0.0006), MAT.dark, [-0.004 + i * 0.002, 0.013, 0.0067], null, g, false);
  return g;
}

// =================================== STATION ===================================
export function buildStation(o = {}) {   // origin: floor, tube axis x = z = 0; o.back = distance from the axis to the wall
  const g = new THREE.Group(), b = o.back || 0.4, B = new Batch(), y0 = o.bayY - 0.2;   // y0 = pad top (the carrier stands on it)
  const body = MAT.white, trim = MAT.off;
  B.add(rbox(0.5, 1.5, b - 0.1, 0.02), body, [0, y0 + 0.33, -(b + 0.1) / 2]);                       // back cabinet to the wall
  B.add(rbox(0.5, 0.36, 0.3, 0.03), body, [0, y0 - 0.22, 0.02]); B.add(rbox(0.3, 0.42, 0.2, 0.02), body, [0.29, y0 + 0.82, -0.02]);      // base box, control panel beside the clear tube
  B.add(new THREE.LatheGeometry([[0.082, -0.015], [0.115, -0.015], [0.115, 0.015], [0.082, 0.015], [0.082, -0.015]].map((v) => new THREE.Vector2(...v)), 36), MAT.steel, [0, y0 + 0.645, 0]); B.add(rbox(0.42, 0.03, 0.05, 0.01), trim, [0, y0 + 0.645, -0.11]); B.add(rbox(0.1, 0.03, 0.09, 0.01), trim, [-0.17, y0 + 0.645, -0.05]); B.add(cyl(0.079, 0.084, 0.02, 32), MAT.rubber, [0, y0 - 0.012, 0]); B.add(cyl(0.1, 0.1, 0.012, 32), MAT.steel, [0, y0 - 0.026, 0]);
  B.add(rbox(0.012, 0.6, 0.012, 0.004), MAT.steel, [-0.17, y0 + 0.3, 0.02]); B.add(rbox(0.012, 0.6, 0.012, 0.004), MAT.steel, [0.17, y0 + 0.3, 0.02]);
  B.add(rbox(0.25, 0.16, 0.012, 0.005), MAT.dark, [0.29, y0 + 0.93, 0.082]); B.add(box(0.225, 0.135, 0.004), MAT.scr, [0.29, y0 + 0.93, 0.089]);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) B.add(rbox(0.024, 0.024, 0.01, 0.004), MAT.mid, [0.256 + c * 0.034, y0 + 0.815 - r * 0.034, 0.084]);
  B.build(g);
  const keyM = M({ color: '#2fbf71', emissive: '#2fbf71', emissiveIntensity: 0.4, roughness: 0.4 }); mesh(rbox(0.09, 0.026, 0.012, 0.005), keyM, [0.29, y0 + 0.7, 0.084], null, g, false); const numM = M({ color: '#7f8b97', emissive: '#ffd25c', emissiveIntensity: 0, roughness: 0.4 }); mesh(rbox(0.0244, 0.0244, 0.0108, 0.004), numM, [0.29, y0 + 0.781, 0.084], null, g, false);
  const led = M({ color: '#dfe6ea', emissive: '#33d17a', emissiveIntensity: 1.2, roughness: 0.4 }); mesh(new THREE.TorusGeometry(0.098, 0.009, 8, 40), led, [0, y0 + 0.672, 0], [Math.PI / 2, 0, 0], g, false);
  const sig = M({ color: '#ffffff', emissive: '#2ee67a', emissiveIntensity: 0.5, roughness: 0.3 }); mesh(cyl(0.032, 0.036, 0.012, 28), MAT.dark, [0.29, y0 + 1.036, -0.02], null, g, false); const sl = mesh(sph(0.03, 24, 14), sig, [0.29, y0 + 1.045, -0.02], null, g, false); sl.scale.y = 1.25;
  const cm = clearMat('#d8ecf7', 0.1, 0.7); mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.6, 24, 1, true, Math.PI / 2, Math.PI), cm, [0, y0 + 0.3, 0], null, g, false);
  const door = new THREE.Group(); g.add(door); door.position.y = y0 + 0.3; mesh(new THREE.CylinderGeometry(0.083, 0.083, 0.59, 24, 1, true, -Math.PI / 2, Math.PI), cm, [0, 0, 0], null, door, false); for (const y of [-0.29, 0.29]) mesh(new THREE.TorusGeometry(0.083, 0.004, 6, 24, Math.PI), MAT.steel, [0, y, 0], [Math.PI / 2, 0, 0], door, false); mesh(rbox(0.02, 0.12, 0.016, 0.005), MAT.dark, [0.06, 0, 0.065], null, door, false);
  return { group: g, setDoor: (u) => { door.rotation.y = u * 2.9; }, led, sig, keyM, numM, padY: y0 };
}

// =================================== BLOWER + VALVE ===================================
export const RIG = { rv: 0.16, rp: 0.05, bx: 0.12, by: -0.86, br: 0.24 };
export function rigPaths(K, tubeEnd = -0.9) {
  const p = (P, R = 0.1) => K.mkPath(P, R), y1 = -0.6;
  const loop = [[0.24, y1, 0], [0.24, -0.36, 0], [0.62, -0.36, 0], [0.62, 0.4, 0], [0, 0.4, 0]];
  return { suckA: p([[tubeEnd, 0, 0], [-0.045, 0, 0], [0, -0.045, 0], [0, y1, 0]], 0.03), suckB: p([...loop, [0, 0.045, 0], [0.045, 0, 0], [0.46, 0, 0]], 0.03), pushA: p([[0.46, 0, 0], [0.045, 0, 0], [0, -0.045, 0], [0, y1, 0]], 0.03), pushB: p([...loop, [0, 0.045, 0], [-0.045, 0, 0], [tubeEnd, 0, 0]], 0.03),
    ring: { segs: [{ k: 'a', s: 0, L: 1.72 * Math.PI * 0.19, c: [0.12, -0.86, 0], n: K.nrm([0.12, -0.23, 0]), u: K.nrm([-0.23, -0.12, 0]), R: 0.19 }], L: 1.72 * Math.PI * 0.19 } };
}
export function buildRig(K, o = {}) {
  const g = new THREE.Group(), B = new Batch(), hose = o.clear ? clearMat('#bfe2f6', 0.14, 0.8) : pl(o.col || '#c3cad1', 0.4, 0.2), rp = RIG.rp, tm = (P, R, m = hose) => { const p = K.mkPath(P, R), q = mesh(sweep(K, p, 0, p.L, rp, 24), m, [0, 0, 0], null, g, !o.clear); return q; };
  // pipes (S port → blower inlet; blower outlet → loop round the filter → N port; E port → filter)
  tm([[0, -0.13, 0], [0, -0.63, 0]], 0.1); tm([[0.24, -0.63, 0], [0.24, -0.36, 0], [0.62, -0.36, 0], [0.62, 0.4, 0], [0, 0.4, 0], [0, 0.13, 0]], 0.1); tm([[0.13, 0, 0], [0.34, 0, 0]], 0.1);
  if (!o.noTube) tm([[-0.13, 0, 0], [o.tubeEnd || -0.4, 0, 0]], 0.1);
  for (const [x, y, v] of [[0, -0.17, 1], [0, 0.17, 1], [-0.17, 0, 0], [0.17, 0, 0], [0, -0.56, 1], [0.24, -0.56, 1]]) B.add(cyl(0.062, 0.062, 0.026, 24), MAT.steel, [x, y, 0], v ? [0, 0, 0] : [0, 0, Math.PI / 2]);
  // intake / exhaust filter (open to the room)
  B.add(cyl(0.075, 0.075, 0.16, 28), MAT.off, [0.42, 0, 0], [0, 0, Math.PI / 2]); for (let k = 0; k < 7; k++) B.add(new THREE.TorusGeometry(0.0755, 0.004, 6, 28), MAT.mid, [0.356 + k * 0.021, 0, 0], [0, Math.PI / 2, 0]);
  // valve body: ring + back plate, clear front; four ports 90° apart, one turning plate
  const ringG = new THREE.LatheGeometry([[0.13, -0.075], [0.16, -0.075], [0.16, 0.075], [0.13, 0.075], [0.13, -0.075]].map((q) => new THREE.Vector2(...q)), 48); B.add(ringG, MAT.steel, [0, 0, 0], [Math.PI / 2, 0, 0]); B.add(cyl(0.155, 0.155, 0.012, 40), MAT.mid, [0, 0, -0.08], [Math.PI / 2, 0, 0]);
  mesh(cyl(0.155, 0.155, 0.006, 40), clearMat('#e8f5fc', 0.06, 0.5), [0, 0, 0.078], [Math.PI / 2, 0, 0], g, false);
  for (let k = 0; k < 8; k++) { const f = (k + 0.5) / 8 * Math.PI * 2; B.add(cyl(0.007, 0.007, 0.012, 6), MAT.chrome, [Math.cos(f) * 0.146, Math.sin(f) * 0.146, 0.08], [Math.PI / 2, 0, 0]); }
  const vane = new THREE.Group(); g.add(vane); mesh(rbox(0.254, 0.014, 0.14, 0.004), pl('#ffb13d', 0.4, 0.2), [0, 0, 0], null, vane); mesh(cyl(0.02, 0.02, 0.15, 20), MAT.chrome, [0, 0, 0], [Math.PI / 2, 0, 0], vane);
  B.add(rbox(0.11, 0.11, 0.12, 0.012), MAT.motor, [0, 0, -0.15]);                                                                 // valve motor
  // side-channel blower: channel ring, impeller with blades, finned motor, feet
  const bx = RIG.bx, by = RIG.by, housing = new THREE.LatheGeometry([[0.115, -0.03], [0.15, -0.062], [0.19, -0.072], [0.23, -0.06], [0.25, -0.02], [0.25, 0.02], [0.236, 0.04]].map((q) => new THREE.Vector2(...q)), 56);
  const hm = MAT.steel.clone(); hm.side = THREE.DoubleSide;
  B.add(housing, hm, [bx, by, 0], [Math.PI / 2, 0, 0]); B.add(cyl(0.13, 0.13, 0.03, 40), MAT.steel, [bx, by, -0.05], [Math.PI / 2, 0, 0]); for (let k = 0; k < 10; k++) { const f = k / 10 * Math.PI * 2 + 0.3; B.add(cyl(0.008, 0.008, 0.02, 6), MAT.chrome, [bx + Math.cos(f) * 0.243, by + Math.sin(f) * 0.243, 0.035], [Math.PI / 2, 0, 0]); }
  mesh(cyl(0.236, 0.236, 0.006, 48), clearMat('#e3f2fb', 0.06, 0.5), [bx, by, 0.045], [Math.PI / 2, 0, 0], g, false);
  B.add(rbox(0.12, 0.09, 0.09, 0.012), MAT.steel, [bx - 0.12, by + 0.255, 0]); B.add(rbox(0.12, 0.09, 0.09, 0.012), MAT.steel, [bx + 0.12, by + 0.255, 0]);
  B.add(cyl(0.115, 0.115, 0.26, 36), MAT.motor, [bx, by, -0.21], [Math.PI / 2, 0, 0]); for (let k = 0; k < 24; k++) { const f = k / 24 * Math.PI * 2; B.add(box(0.006, 0.022, 0.24), MAT.motor, [bx + Math.sin(f) * 0.124, by + Math.cos(f) * 0.124, -0.21], [0, 0, -f]); } B.add(cyl(0.125, 0.12, 0.05, 36), MAT.dark, [bx, by, -0.36], [Math.PI / 2, 0, 0]); B.add(rbox(0.1, 0.07, 0.1, 0.01), MAT.motor, [bx, by + 0.15, -0.2]);
  B.add(rbox(0.52, 0.025, 0.36, 0.008), MAT.dark, [bx, by - 0.3, -0.12]); for (const s of [-1, 1]) B.add(rbox(0.05, 0.13, 0.12, 0.01), MAT.steel, [bx + s * 0.16, by - 0.235, -0.02]);
  const imp = new THREE.Group(); imp.position.set(bx, by, 0); g.add(imp); mesh(cyl(0.16, 0.16, 0.02, 48), MAT.chrome, [0, 0, 0], [Math.PI / 2, 0, 0], imp); mesh(cyl(0.035, 0.035, 0.05, 20), MAT.dark, [0, 0, 0.01], [Math.PI / 2, 0, 0], imp); const bl = new THREE.InstancedMesh(box(0.062, 0.005, 0.04), MAT.chrome, 40), q = new THREE.Object3D(); for (let k = 0; k < 40; k++) { const f = k / 40 * Math.PI * 2; q.position.set(Math.cos(f) * 0.19, Math.sin(f) * 0.19, 0); q.rotation.set(0, 0, f + 0.25); q.updateMatrix(); bl.setMatrixAt(k, q.matrix); } imp.add(bl); for (let k = 0; k < 5; k++) { const f = k / 5 * Math.PI * 2; mesh(cyl(0.02, 0.02, 0.024, 16), MAT.dark, [Math.cos(f) * 0.095, Math.sin(f) * 0.095, 0], [Math.PI / 2, 0, 0], imp, false); }
  B.build(g);
  const lamp = M({ color: '#dfe6ea', emissive: o.col || '#38b6ff', emissiveIntensity: 0 }); mesh(new THREE.TorusGeometry(0.262, 0.011, 8, 56), lamp, [bx, by, 0.02], null, g, false);
  // vane angle: suction 135°, pressure 45° (u = 0 … 1)
  return { group: g, set: (u, spin) => { vane.rotation.z = (135 - 90 * u) * Math.PI / 180; imp.rotation.z = -spin; }, lamp, hose };
}

// =================================== DIVERTER ===================================
export function buildDiverter(K) {      // local: trunk axis = x, trunk end at 0, ports at x = SLEN; the S-tube turns about x
  const g = new THREE.Group(), B = new Batch(), L = K.SLEN, of = K.OF, d = K.TUBE.R * Math.tan(K.TH / 2), s = K.mkPath([[0, 0, 0], [d, 0, 0], [L - d, of, 0], [L, of, 0]]);
  const st = new THREE.Group(); g.add(st); const sm = clearMat('#ff6a00', 0.82, 1); mesh(sweep(K, s, 0.006, s.L - 0.006, 0.08, 28), sm, [0, 0, 0], null, st, false).renderOrder = 2;
  for (const q of [0.014, s.L - 0.016]) { const a = K.pathAt(s, q), m = pl('#ffb13d', 0.4, 0.3); m.side = THREE.DoubleSide; const r = mesh(cyl(0.09, 0.09, 0.024, 32, true), m, a.p, null, st); r.quaternion.setFromUnitVectors(UP, V(a.d)); }
  // yoke from the shaft to the moving end + ring gear at the fixed end
  mesh(rbox(0.02, 0.11, 0.05, 0.006), MAT.steel, [L - 0.05, 0.05, 0], null, st); mesh(cyl(0.02, 0.02, 0.05, 16), MAT.chrome, [L - 0.028, 0, 0], [0, 0, Math.PI / 2], st);
  mesh(new THREE.TorusGeometry(0.128, 0.01, 8, 48), MAT.brass, [0.035, 0, 0], [0, Math.PI / 2, 0], st); const tg = new THREE.InstancedMesh(box(0.018, 0.012, 0.007), MAT.brass, 48), q = new THREE.Object3D(); for (let k = 0; k < 48; k++) { const f = k / 48 * Math.PI * 2; q.position.set(0.035, Math.cos(f) * 0.14, Math.sin(f) * 0.14); q.rotation.set(f, 0, 0); q.updateMatrix(); tg.setMatrixAt(k, q.matrix); } st.add(tg);
  mesh(new THREE.TorusGeometry(0.104, 0.014, 8, 40), MAT.steel, [0.035, 0, 0], [0, Math.PI / 2, 0], st);
  const pin = new THREE.Group(); pin.position.set(0.035, 0.174, 0); g.add(pin); mesh(cyl(0.026, 0.026, 0.022, 14), MAT.steel, [0, 0, 0], [0, 0, Math.PI / 2], pin); for (let k = 0; k < 10; k++) { const f = (k + 0.5) / 10 * Math.PI * 2; mesh(box(0.02, 0.012, 0.007), MAT.steel, [0, Math.cos(f) * 0.029, Math.sin(f) * 0.029], [f, 0, 0], pin, false); } B.add(cyl(0.035, 0.035, 0.14, 22), MAT.motor, [0.13, 0.174, 0], [0, 0, Math.PI / 2]);
  // frame: two end plates with sockets, four posts
  const plate = (holes) => { const sh = new THREE.Shape(); sh.moveTo(-0.33, -0.33); sh.lineTo(0.33, -0.33); sh.lineTo(0.33, 0.33); sh.lineTo(-0.33, 0.33); sh.closePath(); for (const [y, z] of holes) { const h = new THREE.Path(); h.absarc(-z, y, 0.081, 0, Math.PI * 2, true); sh.holes.push(h); } const e = new THREE.ExtrudeGeometry(sh, { depth: 0.012, bevelEnabled: false, curveSegments: 20 }); e.rotateY(Math.PI / 2); return e; };
  B.add(plate(Object.values(K.PORT)), MAT.panel, [L + 0.002, 0, 0]); B.add(plate([[0, 0]]), MAT.panel, [-0.014, 0, 0]);
  const ports = {}; for (const [k, [dy, dz]] of Object.entries(K.PORT)) { const m = M({ color: '#dfe6ea', roughness: 0.4, emissive: '#ffffff', emissiveIntensity: 0.1 }); for (const x of [L - 0.002, L + 0.02]) mesh(new THREE.TorusGeometry(0.0905, 0.0085, 10, 40), m, [x, dy, dz], [0, Math.PI / 2, 0], g, false); ports[k] = m; }
  for (const [dy, dz] of Object.values(K.PORT)) { const t = new THREE.LatheGeometry([[0.081, 0], [0.094, 0], [0.094, 0.05], [0.081, 0.05]].map((v) => new THREE.Vector2(...v)), 28); B.add(t, MAT.steel, [L + 0.064, dy, dz], [0, 0, Math.PI / 2]); }
  for (const y of [-0.32, 0.32]) for (const z of [-0.32, 0.32]) B.add(rbox(L, 0.022, 0.022, 0.005), MAT.steel, [L / 2, y, z]);
  B.build(g); return { group: g, set: (a) => { st.rotation.x = a; pin.rotation.x = -a * 48 / 10; }, sm, ports };
}

// =================================== STAFF ===================================
const headPt = (x, y, z, k = 1) => { const jaw = y < -0.1 ? 1 - 0.32 * Math.pow(Math.min(1, (-0.1 - y) / 0.9), 1.4) : 1, back = z < 0 ? 1.08 : 1, cu = Math.min(1, Math.max(0, (-0.25 - y) / 0.4)), chin = 1 + 0.05 * cu * cu * (3 - 2 * cu) * Math.min(1, Math.max(0, z * 4)), cheek = 1 + 0.035 * Math.exp(-Math.pow((y + 0.22) / 0.25, 2)) * Math.max(0, z); return [x * 0.0735 * jaw * cheek * k, y * 0.113 * k, z * 0.09 * back * jaw * 0.98 * chin * k]; };
function headGeo(k = 1, keep = null) {
  const g = new THREE.SphereGeometry(1, 72, 60), p = g.attributes.position, dir = [];
  for (let i = 0; i < p.count; i++) { const d = [p.getX(i), p.getY(i), p.getZ(i)]; dir.push(d); p.setXYZ(i, ...headPt(...d, k)); }
  if (keep) { const ix = g.index.array, out = []; for (let i = 0; i < ix.length; i += 3) if (keep(dir[ix[i]]) && keep(dir[ix[i + 1]]) && keep(dir[ix[i + 2]])) out.push(ix[i], ix[i + 1], ix[i + 2]); g.setIndex(out); }
  g.computeVertexNormals(); return g;
}
// hair / cap: a shell from the crown down to the exact line y = lim(z), thinning to the skin at its edge
function hairGeo(k, lim, edge = 1.012, puff = 0) {
  const n = 80, m = 26, P = [], I = [];
  for (let j = 0; j <= n; j++) { const f = j / n * Math.PI * 2; let a = 0, b = Math.PI; for (let q = 0; q < 30; q++) { const c = (a + b) / 2, z = Math.sin(f) * Math.sin(c); if (Math.cos(c) > lim(z, Math.cos(f) * Math.sin(c))) a = c; else b = c; }
    for (let i = 0; i <= m; i++) { const u = i / m, th = a * u, w = u > 0.8 ? Math.sqrt(Math.max(0, 1 - Math.pow((u - 0.8) / 0.2, 2))) : 1, kk = edge + (k + puff * Math.sin(u * Math.PI) - edge) * w; P.push(...headPt(Math.cos(f) * Math.sin(th), Math.cos(th), Math.sin(f) * Math.sin(th), kk)); } }
  for (let j = 0; j < n; j++) for (let i = 0; i < m; i++) { const a = j * (m + 1) + i, b = a + m + 1; I.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}
function ikv(A, B, l1, l2, pole) { const d = B.clone().sub(A); const L = Math.min(d.length(), l1 + l2 - 1e-3), n = d.normalize(), x = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - x * x)), P = pole.clone().sub(n.clone().multiplyScalar(pole.dot(n))).normalize(); return A.clone().add(n.multiplyScalar(x)).add(P.multiplyScalar(h)); }
export function buildStaff(o = {}) {
  const g = new THREE.Group(), up = new THREE.Group(); up.position.y = 0.93; g.add(up); const Y = (y) => y - 0.93;
  const top = pl(o.top || '#2f9e97', 0.85), pants = pl(o.pants || o.top || '#2f9e97', 0.88), skin = pl(o.skin || '#e0ab86', 0.55), hairM = pl(o.hair || '#1c1613', 0.6), shoe = pl(o.shoe || '#f1f3f5', 0.5), glove = o.glove ? pl(o.glove, 0.45) : skin.clone(), eyes = [], lids = [], coat = o.coat ? pl('#f4f6f8', 0.85) : null, dark = pl('#17191c', 0.5);
  const under = top, mainM = coat || top; glove.userData.glove = !!o.glove;
  // torso: lathe with an oval section
  const prof = o.coat ? [[0.25, 0.5], [0.232, 0.62], [0.205, 0.78], [0.178, 0.92], [0.158, 1.06], [0.166, 1.2], [0.176, 1.31], [0.168, 1.37], [0.12, 1.415], [0.062, 1.435]] : [[0.198, 0.79], [0.196, 0.85], [0.18, 0.94], [0.146, 1.08], [0.155, 1.2], [0.168, 1.31], [0.16, 1.37], [0.112, 1.41], [0.06, 1.43]];
  const tg = new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, Y(y))), 36); tg.scale(1, 1, 0.64); tg.computeVertexNormals(); mainM.side = THREE.DoubleSide; mesh(tg, mainM, [0, 0, 0], null, up);
  mesh(cyl(0.045, 0.052, 0.12, 18), skin, [0, Y(1.455), -0.006], [0.12, 0, 0], up);
  const vee = (w, h, m, z, y) => { const s = new THREE.Shape(); s.moveTo(-w, 0); s.lineTo(0, -h); s.lineTo(w, 0); s.closePath(); return mesh(new THREE.ShapeGeometry(s), m, [0, Y(y), z], [-0.34, 0, 0], up, false); };
  if (o.coat) { vee(0.062, 0.16, under, 0.1, 1.405); vee(0.04, 0.075, skin, 0.102, 1.405); for (const s of [-1, 1]) mesh(rbox(0.05, 0.19, 0.008, 0.003), coat, [s * 0.052, Y(1.32), 0.1], [-0.22, s * 0.25, s * -0.3], up); mesh(box(0.003, 0.62, 0.004), pl('#b9c2ca', 0.8), [0.004, Y(0.92), 0.114], [0.02, 0, 0], up, false); for (const y of [1.16, 1.02, 0.88]) mesh(cyl(0.006, 0.006, 0.004, 10), MAT.grey, [0.014, Y(y), 0.106 + (1.16 - y) * 0.05], [Math.PI / 2, 0, 0], up, false); for (const s of [-1, 1]) mesh(rbox(0.09, 0.1, 0.006, 0.002), coat, [s * 0.09, Y(0.85), 0.108], [0, s * 0.45, 0], up); }
  else if (!o.noEyes) { vee(0.05, 0.085, skin, 0.1, 1.405); for (const s of [-1, 1]) mesh(rbox(0.014, 0.105, 0.006, 0.002), pl('#ffffff', 0.8), [s * 0.027, Y(1.362), 0.114], [-0.32, 0, s * -0.53], up, false); mesh(rbox(0.075, 0.08, 0.006, 0.002), top, [0.07, Y(1.21), 0.093], [0.05, 0.4, 0], up); }
  mesh(rbox(0.05, 0.068, 0.005, 0.002), MAT.white, [-0.07, Y(1.2), 0.1], [0.04, -0.35, 0], up, false); mesh(box(0.034, 0.02, 0.002), MAT.blue, [-0.07, Y(1.215), 0.1035], [0.04, -0.35, 0], up, false);
  if (o.steth) { const sm = pl('#20262c', 0.4), t = mesh(new THREE.TorusGeometry(0.078, 0.006, 8, 30), sm, [0, Y(1.405), -0.004], [Math.PI / 2 + 0.35, 0, 0], up); t.scale.set(1, 0.9, 1); for (const [p, q] of [[[0.072, 1.415, 0.035], [0.07, 1.392, 0.088]], [[0.07, 1.392, 0.088], [0.066, 1.33, 0.113]], [[0.066, 1.33, 0.113], [0.052, 1.2, 0.108]], [[-0.072, 1.415, 0.035], [-0.07, 1.392, 0.088]], [[-0.07, 1.392, 0.088], [-0.066, 1.33, 0.113]], [[-0.066, 1.33, 0.113], [-0.035, 1.24, 0.112]]]) { rod([p[0], Y(p[1]), p[2]], [q[0], Y(q[1]), q[2]], 0.0055, sm, up); mesh(sph(0.0055, 8, 6), sm, [q[0], Y(q[1]), q[2]], null, up); } mesh(cyl(0.018, 0.018, 0.01, 18), MAT.chrome, [0.052, Y(1.185), 0.108], [Math.PI / 2, 0, 0], up); }
  // head
  const hd = new THREE.Group(); hd.position.set(0, Y(1.505), 0.0); up.add(hd); const f = new THREE.Group(); f.position.set(0, 0.075, 0.012); hd.add(f); mesh(headGeo(), skin, [0, 0, 0], null, f);
  mesh(sph(1, 18, 14), skin, [0, -0.012, 0.0855], [-0.22, 0, 0], f).scale.set(0.0105, 0.021, 0.0115); mesh(sph(1, 14, 10), skin, [0, -0.026, 0.0905], null, f).scale.set(0.0095, 0.0078, 0.0085);
  for (const s of [-1, 1]) { mesh(sph(1, 10, 8), skin, [s * 0.0085, -0.0285, 0.086], null, f).scale.set(0.0065, 0.0055, 0.0075); mesh(sph(1, 12, 10), skin, [s * 0.0735, -0.008, -0.006], [0, s * 0.35, 0], f).scale.set(0.009, 0.026, 0.017); if (o.noEyes) continue;
    mesh(sph(1, 16, 12), pl('#fbfbf8', 0.25), [s * 0.0305, 0.012, 0.0742], [0, s * 0.3, 0], f, false).scale.set(0.0155, 0.0094, 0.0085);
    const e = new THREE.Group(); e.position.set(s * 0.0296, 0.0118, 0.0797); e.userData = { x: s * 0.0296, y: 0.0118 }; f.add(e); eyes.push(e); mesh(sph(1, 14, 12), pl(o.eye || '#4a2d1a', 0.2), [0, 0, 0], null, e, false).scale.set(0.0074, 0.0078, 0.0042); mesh(sph(1, 10, 8), dark, [0, 0, 0.0024], null, e, false).scale.set(0.0037, 0.0039, 0.0024); mesh(sph(1, 8, 6), pl('#ffffff', 0.1), [0.0024, 0.0028, 0.0042], null, e, false).scale.set(0.0014, 0.0014, 0.001);
    const lid = mesh(sph(1, 16, 10), skin, [s * 0.0305, 0.0128, 0.0752], [0, s * 0.3, 0], f, false); lid.scale.set(0.0162, 0.0002, 0.0092); lids.push(lid); const up_ = mesh(new THREE.TorusGeometry(0.0156, 0.0014, 6, 20, Math.PI), dark, [s * 0.0305, 0.0118, 0.0793], [0.1, s * 0.3, 0], f, false); up_.scale.set(1, 0.68, 1);
    const br = mesh(new THREE.TorusGeometry(0.024, 0.0021, 6, 16, 1.15), hairM, [s * 0.0315, 0.0165, 0.0795], [0, s * 0.35, Math.PI / 2 - 0.575], f, false); br.scale.set(0.95, 0.92, 1); }
  if (o.mask) { const mk = mesh(headGeo(1.045, ([x, y, z]) => z > 0.18 && y < -0.02 && y > -0.93), pl('#8fc7dd', 0.95), [0, -0.001, 0.003], null, f); mk.material.side = THREE.DoubleSide; const nb = mesh(sph(1, 14, 10), mk.material, [0, -0.02, 0.087], null, f); nb.scale.set(0.02, 0.026, 0.017); for (const s of [-1, 1]) rod([s * 0.066, -0.018, 0.035], [s * 0.076, 0.004, -0.008], 0.0014, MAT.white, f, 6); }
  else if (!o.noLips) { const lip = pl(o.lip || '#b9605a', 0.5); for (const [y, tw, sy, z] of [[-0.0375, 0.0021, 0.6, 0.0772], [-0.0378, 0.0027, 0.7, 0.0766]]) { const a = mesh(new THREE.TorusGeometry(0.0235, tw, 8, 24, 1.36), lip, [0, y, z], [0.12, 0, -Math.PI / 2 - 0.68], f, false); a.scale.set(0.95, sy, 1); } }
  if (o.glasses) { for (const s of [-1, 1]) { mesh(new THREE.TorusGeometry(0.019, 0.0016, 6, 24), dark, [s * 0.0305, 0.011, 0.0925], null, f, false).scale.set(1.05, 0.82, 1); rod([s * 0.0505, 0.014, 0.0915], [s * 0.078, 0.012, 0.0], 0.0014, dark, f, 6); } rod([-0.0105, 0.014, 0.095], [0.0105, 0.014, 0.095], 0.0014, dark, f, 6); }
  const lim = (z, x) => (z > 0 ? 0.13 + 0.5 * z - 0.1 * Math.max(0, z) * Math.abs(x) : 0.13 + 0.66 * z); hairM.side = THREE.DoubleSide;
  if (o.capC) { const cm = pl(o.capC, 0.9); cm.side = THREE.DoubleSide; mesh(hairGeo(1.03, lim), hairM, [0, 0, -0.001], null, f); mesh(hairGeo(1.12, (z) => 0.24 + 0.34 * z, 1.035, 0.03), cm, [0, 0.002, -0.003], null, f, false); const bt = mesh(sph(0.056, 18, 12), cm, [0, 0.045, -0.046], null, f); bt.scale.set(1.15, 0.8, 1); }
  else { mesh(hairGeo(1.095, lim, 1.008, 0.015), hairM, [0, 0.001, -0.001], null, f); if (o.bun) { mesh(sph(0.034, 22, 16), hairM, [0, 0.05, -0.108], null, f); mesh(new THREE.TorusGeometry(0.022, 0.0065, 8, 24), pl('#2c9c94', 0.7), [0, 0.046, -0.094], [0.4, 0, 0], f); } }
  // limbs
  if (o.coat) for (const s of [-1, 1]) { const y = mesh(sph(1, 40, 28), coat, [s * 0.128, Y(1.348), -0.004], [0, 0, s * -0.2], up); y.scale.set(0.092, 0.058, 0.0545); }   // shoulder yoke: carries the sleeve into the coat
  const tap = (r0, r1, m) => { const q = new THREE.Group(); mesh(cyl(r1, r0, 1, o.coat ? 40 : 16), m, [0, 0.5, 0], null, q); g.add(q); return q; };
  const setT = (q, a, b) => { q.position.copy(a); const d = b.clone().sub(a), L = d.length(); q.quaternion.setFromUnitVectors(UP, d.normalize()); q.scale.set(1, L, 1); };
  const fore = o.coat ? mainM : skin;
  const arms = [-1, 1].map((s) => ({ s, sh: mesh(o.coat ? sph(0.0535, 40, 28) : sph(0.056, 16, 12), mainM, [0, 0, 0], null, g), u: tap(0.054, 0.044, fore), el: mesh(sph(0.043, 14, 10), fore, [0, 0, 0], null, g), f: tap(0.042, o.coat ? 0.04 : 0.028, fore), sl: o.coat ? null : tap(0.0565, 0.058, mainM), h: buildHand(glove, s) }));
  for (const a of arms) g.add(a.h.group);
  const legs = [-1, 1].map((s) => { const L = { s, t: tap(0.077, 0.06, pants), k: mesh(sph(0.062, 14, 10), pants, [0, 0, 0], null, g), c: tap(0.062, 0.05, pants), an: mesh(cyl(0.034, 0.034, 0.08, 12), skin, [0, 0, 0], null, g), sh: new THREE.Group() }; const S = L.sh; mesh(rbox(0.088, 0.022, 0.25, 0.01), MAT.white, [0, 0.011, 0.045], null, S); mesh(sph(1, 16, 12), shoe, [0, 0.036, 0.09], null, S).scale.set(0.043, 0.036, 0.078); mesh(sph(1, 16, 12), shoe, [0, 0.046, -0.01], null, S).scale.set(0.041, 0.046, 0.072); g.add(S); return L; });
  mesh(sph(1, 20, 14), pants, [0, 0.86, 0], null, g).scale.set(0.155, 0.11, 0.1);
  const m4 = new THREE.Matrix4();
  function pose(P = {}) {   // all targets in the person's own frame: hand:[l,r] wrist points, dir:[l,r] finger directions, lean, twist, head:[pitch, yaw], foot:[l,r]
    up.rotation.set(P.lean || 0, P.twist || 0, 0); up.updateMatrix(); m4.copy(up.matrix); hd.rotation.set((P.head || [0, 0])[0], (P.head || [0, 0])[1], 0);
    arms.forEach((a, i) => { const S = new THREE.Vector3(a.s * 0.178, Y(1.355), -0.005).applyMatrix4(m4), H = V((P.hand && P.hand[i]) || [a.s * 0.26, 0.86, 0.06]), pole = V((P.elbow && P.elbow[i]) || [a.s * 0.75, -0.7, -0.6]); const mx = 0.536, d = H.clone().sub(S); if (d.length() > mx) H.copy(S).add(d.normalize().multiplyScalar(mx)); const E = ikv(S, H, 0.285, 0.255, pole); a.sh.position.copy(S); setT(a.u, S, E); a.el.position.copy(E); setT(a.f, E, H); if (a.sl) setT(a.sl, S, S.clone().lerp(E, 0.62));
      const fd = P.dir && P.dir[i] ? V(P.dir[i]).normalize() : H.clone().sub(E).normalize(); a.h.place(H, fd, V((P.palm && P.palm[i]) || [-a.s, -0.25, 0.1]), (P.curl && P.curl[i]) ?? 0.45, (P.point || [0, 0])[i], P.grip && P.grip[i], (P.gu && P.gu[i]) || 0); });
    { const gz = P.gaze || [0, 0]; eyes.forEach((e) => { e.position.x = e.userData.x + gz[0] * 0.0045; e.position.y = e.userData.y + gz[1] * 0.0035; }); lids.forEach((l) => { l.scale.y = 0.0002 + 0.0108 * (P.blink || 0); }); }
    legs.forEach((l, i) => { const Hp = new THREE.Vector3(l.s * 0.085, 0.87, 0), F = V((P.foot && P.foot[i]) || [l.s * 0.1, 0.0, 0.0]), A = F.clone().add(new THREE.Vector3(0, 0.085, 0)), Kn = ikv(Hp, A, 0.4, 0.4, new THREE.Vector3(l.s * 0.08, 0, 1)); setT(l.t, Hp, Kn); l.k.position.copy(Kn); setT(l.c, Kn, A.clone().add(new THREE.Vector3(0, 0.015, 0))); l.an.position.copy(A).add(new THREE.Vector3(0, -0.01, 0)); l.sh.position.copy(F); l.sh.rotation.y = l.s * 0.14; });
  }
  pose({}); return { group: g, pose, head: hd };
}
function buildHand(m, s) {     // local: fingers along +y, palm normal +z. A gripped cylinder of radius r runs along x with its axis at (·, 0.086, R)
  const g = new THREE.Group(), tx = s > 0 ? -1 : 1, FL = [0.036, 0.025, 0.02];      // thumb and index on the tx side (left hand −x, right hand +x)
  mesh(sph(1, 20, 14), m, [0, 0.05, 0], null, g).scale.set(0.041, 0.05, 0.0175); mesh(sph(1, 16, 12), m, [0, 0.078, 0], null, g).scale.set(0.039, 0.018, 0.013); mesh(sph(1, 14, 10), m, [tx * 0.024, 0.032, 0.006], [0, 0, tx * -0.35], g).scale.set(0.018, 0.03, 0.015);
  mesh(cyl(0.029, 0.034, 0.05, 20), m, [0, -0.004, 0], null, g).scale.z = 0.86; if (m.userData.glove) mesh(new THREE.TorusGeometry(0.0335, 0.0032, 8, 24), m, [0, -0.028, 0], [Math.PI / 2, 0, 0], g).scale.y = 0.88;
  const fs = [0, 1, 2, 3].map((i) => { const k = tx * (1.5 - i), z = [1, 1.08, 1.02, 0.82][i], L = FL.map((v) => v * z), J = []; let par = g; const r = [0.0088, 0.0082, 0.0075]; L.forEach((l, q) => { const a = new THREE.Group(); a.position.set(q ? 0 : k * 0.0185, q ? L[q - 1] : 0.084, 0); par.add(a); mesh(new THREE.CapsuleGeometry(r[q] * (i === 3 ? 0.88 : 1), l, 4, 10), m, [0, l / 2, 0], null, a); J.push(a); par = a; }); return { J, L }; });
  const th = [0.036, 0.03].map((l, i) => { const q = new THREE.Group(); mesh(new THREE.CapsuleGeometry(i ? 0.0092 : 0.0108, l, 4, 10), m, [0, l / 2, 0], null, q); g.add(q); return q; }), vv = (a) => new THREE.Vector3(...a);
  const bx = new THREE.Vector3(), mt = new THREE.Matrix4(), mixv = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u);
  return { group: g, place(p, dir, palm, curl, point, r, gu) {
    const y = dir.clone().normalize(), z = palm.clone(); z.sub(y.clone().multiplyScalar(z.dot(y))).normalize(); bx.crossVectors(y, z); mt.makeBasis(bx, y, z); g.quaternion.setFromRotationMatrix(mt); g.position.copy(p);
    const R = Math.max((r || 0.02) + 0.0086, 0.0195), as = (l) => Math.asin(Math.min(0.96, l / 2 / R));
    fs.forEach(({ J, L }, i) => { const G = [as(L[0]), as(L[0]) + as(L[1]), as(L[1]) + as(L[2])], c = curl * (0.85 + 0.12 * i), Q = point ? (i === 0 ? [0.12, 0.1, 0.05] : [1.35, 1.5, 0.9]) : [c * 0.8, c * 1.1, c * 0.8]; J.forEach((a, q) => { a.rotation.x = Q[q] + (G[q] - Q[q]) * gu; }); });
    const B = [tx * 0.03, 0.022, 0.006], be = R > 0.04 ? -0.42 : 0.35, T0 = point ? [tx * 0.004, 0.066, 0.034] : [tx * (0.052 - 0.02 * curl), 0.074, 0.012 + 0.03 * curl], T1 = [tx * 0.024, 0.086 - Math.cos(be) * (R + 0.002), R + Math.sin(be) * (R + 0.002)], T = mixv(T0, T1, gu), a = vv(B), b = vv(T), d = b.clone().sub(a), l = Math.min(d.length(), 0.0655); b.copy(a).add(d.normalize().multiplyScalar(l)); const e = ikv(a, b, 0.036, 0.03, new THREE.Vector3(tx * 0.8, -0.5, -0.2));
    th[0].position.copy(a); th[0].quaternion.setFromUnitVectors(UP, e.clone().sub(a).normalize()); th[1].position.copy(e); th[1].quaternion.setFromUnitVectors(UP, b.clone().sub(e).normalize());
  } };
}
// wrist position, finger direction and palm normal for gripping a cylinder at point C (axis A points to the index-finger side)
export function gripAt(side, C, A, d, r) { const a = V(A).normalize(), D = V(d); D.sub(a.clone().multiplyScalar(D.dot(a))).normalize(); const n = a.clone().cross(D).multiplyScalar(side > 0 ? -1 : 1), R = Math.max(r + 0.0086, 0.0195); return { w: V(C).sub(a.clone().multiplyScalar(0.0277)).sub(D.clone().multiplyScalar(0.086)).sub(n.clone().multiplyScalar(R)).toArray(), d: D.toArray(), n: n.toArray() }; }

// =================================== FURNITURE (into a Batch, room frame: x right, y up from the floor) ===================================
export const FURN = {
  bed(B, x, z, blanket = MAT.sheet) {      // hospital bed seen from the side: head at −x
    B.add(rbox(1.95, 0.05, 0.85, 0.02), MAT.off, [x, 0.5, z]); B.add(rbox(1.25, 0.12, 0.82, 0.05), MAT.mattress, [x + 0.33, 0.6, z]); B.add(rbox(0.78, 0.12, 0.82, 0.05), MAT.mattress, [x - 0.62, 0.72, z], [0, 0, -0.42]); B.add(rbox(1.1, 0.1, 0.88, 0.045), blanket, [x + 0.4, 0.665, z]); B.add(rbox(0.34, 0.12, 0.5, 0.05), MAT.white, [x - 0.78, 0.87, z], [0, 0, -0.42]);
    B.add(rbox(0.04, 0.6, 0.86, 0.015), MAT.blue, [x - 1.0, 0.78, z]); B.add(rbox(0.04, 0.4, 0.86, 0.015), MAT.blue, [x + 0.99, 0.62, z]); for (const sx of [-0.8, 0.8]) for (const sz of [-0.34, 0.34]) { B.rod([x + sx, 0.48, z + sz], [x + sx, 0.12, z + sz], 0.02, MAT.steel); B.add(cyl(0.055, 0.055, 0.03, 16), MAT.dark, [x + sx, 0.057, z + sz], [Math.PI / 2, 0, 0]); } for (const sz of [0.43, -0.43]) { B.rod([x - 0.45, 0.86, z + sz], [x + 0.45, 0.86, z + sz], 0.013, MAT.chrome); for (let k = 0; k < 4; k++) B.rod([x - 0.45 + k * 0.3, 0.52, z + sz], [x - 0.45 + k * 0.3, 0.86, z + sz], 0.009, MAT.chrome); }
  },
  patient(B, x, z, hair = MAT.dark) { const sk = FURN.skin; B.add(sph(0.1, 18, 14), sk, [x - 0.76, 1.0, z], [0, 0, 0], [1, 1.1, 0.95]); B.add(sph(0.105, 16, 12), hair, [x - 0.8, 1.02, z], [0, 0, 0], [0.95, 1.08, 0.98]); B.add(rbox(0.5, 0.2, 0.42, 0.09), MAT.wall2, [x - 0.42, 0.82, z], [0, 0, -0.42]); B.add(rbox(1.15, 0.17, 0.5, 0.08), MAT.sheet, [x + 0.42, 0.75, z]); B.rod([x - 0.45, 0.9, z + 0.24], [x - 0.1, 0.77, z + 0.27], 0.036, sk); B.add(sph(0.035, 10, 8), sk, [x - 0.07, 0.765, z + 0.27]); },
  iv(B, x, z) { B.rod([x, 0.06, z], [x, 1.95, z], 0.012, MAT.chrome); for (let k = 0; k < 5; k++) { const f = k / 5 * Math.PI * 2; B.rod([x, 0.1, z], [x + Math.cos(f) * 0.25, 0.05, z + Math.sin(f) * 0.25], 0.011, MAT.steel); } B.rod([x - 0.12, 1.95, z], [x + 0.12, 1.95, z], 0.008, MAT.chrome); B.add(rbox(0.1, 0.2, 0.035, 0.015), MAT.sheet, [x + 0.11, 1.82, z]); B.add(rbox(0.07, 0.12, 0.08, 0.01), MAT.white, [x, 1.3, z + 0.05]); },
  monitor(B, x, y, z) { B.add(rbox(0.46, 0.34, 0.06, 0.02), MAT.white, [x, y, z]); B.add(box(0.4, 0.27, 0.005), MAT.scr, [x, y + 0.01, z + 0.033]); B.rod([x, y - 0.17, z - 0.02], [x, y - 0.3, z - 0.1], 0.015, MAT.steel); },
  curtain(B, x, z0, z1, h = 2.2) { for (let k = 0; k < 14; k++) B.add(cyl(0.035, 0.04, h - 0.3, 10), k % 2 ? MAT.sheet : MAT.wall2, [x + (k % 2 ? 0.02 : -0.02), 0.25 + h / 2 - 0.1, z0 + (z1 - z0) * k / 13]); B.rod([x, h + 0.06, z0 - 0.05], [x, h + 0.06, z1 + 0.05], 0.014, MAT.chrome); },
  counter(B, x, z, w, d = 0.6, h = 0.9, front = MAT.white, n = 3) { B.add(rbox(w, h - 0.06, d, 0.01), front, [x, (h - 0.06) / 2 + 0.02, z]); B.add(rbox(w + 0.04, 0.04, d + 0.04, 0.012), MAT.mid, [x, h - 0.02, z]); for (let k = 0; k < n; k++) { const cx = x - w / 2 + (k + 0.5) * w / n; B.add(rbox(w / n - 0.03, h - 0.2, 0.012, 0.004), MAT.off, [cx, h / 2 - 0.02, z + d / 2 + 0.004]); B.rod([cx - 0.08, h - 0.24, z + d / 2 + 0.025], [cx + 0.08, h - 0.24, z + d / 2 + 0.025], 0.006, MAT.chrome); } },
  computer(B, x, y, z) { B.add(rbox(0.5, 0.3, 0.025, 0.01), MAT.dark, [x, y + 0.3, z]); B.add(box(0.46, 0.26, 0.004), MAT.scr, [x, y + 0.3, z + 0.014]); B.add(rbox(0.05, 0.16, 0.03, 0.01), MAT.dark, [x, y + 0.08, z - 0.02]); B.add(rbox(0.2, 0.012, 0.15, 0.004), MAT.dark, [x, y + 0.006, z]); B.add(rbox(0.4, 0.015, 0.13, 0.005), MAT.off, [x, y + 0.008, z + 0.2]); },
  shelf(B, x, z, w, rows, seed = 1) { const rnd = prng(seed), cols = [MAT.white, MAT.blue, MAT.teal, MAT.orange, MAT.yellow, MAT.redB, MAT.sheet]; B.add(rbox(w, 2.05, 0.03, 0.005), MAT.off, [x, 1.05, z - 0.16]); for (const s of [-1, 1]) B.add(rbox(0.03, 2.05, 0.34, 0.005), MAT.off, [x + s * w / 2, 1.05, z]); for (let r = 0; r <= rows; r++) { const y = 0.12 + r * 1.86 / rows; B.add(rbox(w, 0.025, 0.33, 0.005), MAT.off, [x, y, z]); if (r === rows) break; let c = -w / 2 + 0.05; while (c < w / 2 - 0.12) { const bw = 0.06 + rnd() * 0.1, bh = 0.12 + rnd() * (1.86 / rows - 0.2); if (c + bw > w / 2 - 0.03) break; if (rnd() < 0.18) B.add(cyl(bw / 2.4, bw / 2.4, bh * 0.8, 14), cols[Math.floor(rnd() * 7)], [x + c + bw / 2, y + 0.013 + bh * 0.4, z + 0.04]); else B.add(rbox(bw, bh, 0.2, 0.006), cols[Math.floor(rnd() * 7)], [x + c + bw / 2, y + 0.013 + bh / 2, z + 0.03]); c += bw + 0.012; } } },
  window(B, x, y, z, w, h) { B.add(box(w, h, 0.02), MAT.win, [x, y, z + 0.012]); for (const s of [-1, 0, 1]) B.add(box(0.045, h + 0.045, 0.05), MAT.white, [x + s * w / 2, y, z + 0.02]); for (const s of [-1, 1]) B.add(box(w + 0.09, 0.045, 0.05), MAT.white, [x, y + s * h / 2, z + 0.022]); },
  door(B, x, z) { B.add(box(0.98, 2.12, 0.05), MAT.off, [x, 1.06, z + 0.01]); B.add(rbox(0.86, 2.02, 0.04, 0.01), MAT.wood, [x, 1.02, z + 0.035]); B.add(box(0.2, 0.7, 0.01), MAT.win, [x + 0.16, 1.35, z + 0.058]); B.rod([x - 0.33, 0.95, z + 0.09], [x - 0.33, 1.2, z + 0.09], 0.012, MAT.chrome); },
  stool(B, x, z) { B.add(cyl(0.17, 0.17, 0.06, 24), MAT.teal, [x, 0.62, z]); B.rod([x, 0.08, z], [x, 0.6, z], 0.02, MAT.chrome); for (let k = 0; k < 5; k++) { const f = k / 5 * Math.PI * 2; B.rod([x, 0.1, z], [x + Math.cos(f) * 0.24, 0.05, z + Math.sin(f) * 0.24], 0.014, MAT.dark); } },
  microscope(B, x, y, z) { B.add(rbox(0.16, 0.03, 0.2, 0.01), MAT.white, [x, y + 0.015, z]); B.add(rbox(0.05, 0.26, 0.05, 0.015), MAT.white, [x, y + 0.15, z - 0.07]); B.add(rbox(0.12, 0.015, 0.12, 0.004), MAT.dark, [x, y + 0.12, z + 0.02]); B.add(rbox(0.07, 0.07, 0.15, 0.02), MAT.white, [x, y + 0.29, z]); B.rod([x - 0.022, y + 0.32, z + 0.02], [x - 0.022, y + 0.4, z + 0.09], 0.014, MAT.dark); B.rod([x + 0.022, y + 0.32, z + 0.02], [x + 0.022, y + 0.4, z + 0.09], 0.014, MAT.dark); B.rod([x, y + 0.26, z + 0.02], [x, y + 0.17, z + 0.02], 0.016, MAT.chrome); },
  centrifuge(B, x, y, z) { B.add(rbox(0.42, 0.24, 0.4, 0.05), MAT.white, [x, y + 0.12, z]); B.add(cyl(0.17, 0.18, 0.05, 32), MAT.grey, [x, y + 0.26, z]); B.add(box(0.16, 0.05, 0.004), MAT.scr, [x + 0.08, y + 0.1, z + 0.203]); },
  analyzer(B, x, z) { B.add(rbox(1.15, 0.95, 0.7, 0.04), MAT.white, [x, 0.5, z]); B.add(rbox(1.15, 0.42, 0.55, 0.05), MAT.off, [x, 1.2, z - 0.07]); B.add(rbox(0.75, 0.26, 0.02, 0.005), MAT.win, [x - 0.12, 1.2, z + 0.21]); B.add(rbox(0.3, 0.22, 0.03, 0.01), MAT.dark, [x + 0.42, 1.58, z]); B.add(box(0.27, 0.19, 0.005), MAT.scr, [x + 0.42, 1.58, z + 0.018]); B.add(box(1.12, 0.05, 0.01), MAT.blue, [x, 0.86, z + 0.352]); for (let k = 0; k < 8; k++) { B.add(cyl(0.012, 0.012, 0.08, 10), MAT.redB, [x - 0.45 + k * 0.07, 1.02, z + 0.27]); B.add(cyl(0.014, 0.014, 0.018, 10), k % 2 ? MAT.blue : MAT.yellow, [x - 0.45 + k * 0.07, 1.07, z + 0.27]); } },
  fridge(B, x, z) { B.add(rbox(0.75, 1.95, 0.65, 0.03), MAT.white, [x, 1.0, z]); B.add(rbox(0.6, 1.4, 0.02, 0.005), MAT.win, [x, 1.15, z + 0.33]); for (let r = 0; r < 4; r++) for (let k = 0; k < 5; k++) B.add(rbox(0.08, 0.16, 0.02, 0.005), MAT.redB, [x - 0.2 + k * 0.1, 0.62 + r * 0.33, z + 0.338]); B.rod([x + 0.33, 0.9, z + 0.36], [x + 0.33, 1.5, z + 0.36], 0.012, MAT.chrome); },
  opTable(B, x, z) { B.add(rbox(0.5, 0.08, 0.5, 0.03), MAT.steel, [x, 0.05, z]); B.add(rbox(0.22, 0.75, 0.22, 0.03), MAT.steel, [x, 0.45, z]); B.add(rbox(1.95, 0.1, 0.56, 0.04), MAT.dark, [x, 0.88, z]); B.add(sph(0.1, 16, 12), FURN.skin, [x - 0.78, 1.03, z]); B.add(sph(0.108, 16, 12), MAT.sheet, [x - 0.83, 1.05, z]); B.add(rbox(1.55, 0.2, 0.62, 0.09), MAT.teal, [x + 0.12, 1.02, z]); B.add(rbox(0.3, 0.02, 0.24, 0.005), MAT.sheet, [x - 0.05, 1.125, z]); },
  opLamp(B, x, z, top = 3) { B.rod([x, top, z], [x, 2.55, z], 0.03, MAT.white); B.rod([x, 2.55, z], [x + 0.5, 2.45, z], 0.022, MAT.white); B.rod([x, 2.6, z], [x - 0.45, 2.5, z], 0.022, MAT.white); for (const [dx, y, r] of [[0.5, 2.36, 0.3], [-0.45, 2.42, 0.24]]) { B.add(cyl(r * 0.8, r, 0.1, 32), MAT.white, [x + dx, y, z]); for (let k = 0; k < 7; k++) { const f = k / 6 * Math.PI * 2, q = k === 6 ? 0 : r * 0.62; B.add(cyl(r * 0.2, r * 0.2, 0.012, 16), MAT.lamp, [x + dx + Math.cos(f) * q, y - 0.055, z + Math.sin(f) * q]); } } },
  cart(B, x, z) { for (const y of [0.35, 0.85]) B.add(rbox(0.6, 0.02, 0.42, 0.006), MAT.chrome, [x, y, z]); for (const sx of [-1, 1]) for (const sz of [-1, 1]) { B.rod([x + sx * 0.28, 0.08, z + sz * 0.19], [x + sx * 0.28, 0.95, z + sz * 0.19], 0.011, MAT.chrome); B.add(cyl(0.04, 0.04, 0.02, 14), MAT.dark, [x + sx * 0.28, 0.04, z + sz * 0.19], [Math.PI / 2, 0, 0]); } B.add(rbox(0.24, 0.05, 0.16, 0.01), MAT.sheet, [x - 0.1, 0.885, z]); B.add(cyl(0.035, 0.035, 0.1, 16), MAT.win, [x + 0.16, 0.91, z]); },
  tree(B, x, z, h, seed) { const r = prng(seed); B.rod([x, 0, z], [x, h * 0.5, z], 0.09, MAT.trunk); for (let k = 0; k < 9; k++) { const f = r() * 6.28, q = r() * h * 0.22; B.add(new THREE.IcosahedronGeometry(h * (0.17 + r() * 0.08), 2), k % 2 ? MAT.green : MAT.green2, [x + Math.cos(f) * q, h * (0.5 + r() * 0.38), z + Math.sin(f) * q]); } },
};
FURN.skin = pl('#dca47e', 0.6);

export function makeEnv(renderer) {
  const sc = new THREE.Scene(), geo = new THREE.SphereGeometry(50, 32, 16), col = [], top = new THREE.Color('#b9d2ea'), hor = new THREE.Color('#eef2f5'), gnd = new THREE.Color('#6b6a68'), pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) { const y = pos.getY(i) / 50, c = y > 0 ? hor.clone().lerp(top, Math.pow(y, 0.6)) : hor.clone().lerp(gnd, Math.min(1, -y * 4)); col.push(c.r, c.g, c.b); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); sc.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  for (const p of [[-25, 35, 15], [25, 30, 25]]) { const s = new THREE.Mesh(sph(5, 12, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 4.8, 4.5) })); s.position.set(...p); sc.add(s); }
  const pm = new THREE.PMREMGenerator(renderer), rt = pm.fromScene(sc, 0.02); pm.dispose(); return rt.texture;
}

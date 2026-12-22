// 3D models for "Máy gặt đập liên hợp" — Three.js primitives only, metres, deterministic (seeded PRNG).
// Local frames: forward = −z, right = +x, up = +y.
//   buildCombine(): origin = ground, midway between the tracks, at the track centre (see GD.MC in gd-time.js for the layout).
//   buildPerson(): skeleton posed in its parent's frame each frame (pose()). Rice: instanced clumps / tillers / stubble / cards.
// Reference machine (research.md): tracked rice combine, axial-flow spike-tooth drum, 2 m header, ≈70 hp diesel. No logos.
import * as THREE from 'three';

const DEG = Math.PI / 180;
export function prng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// ---------------------------------------------------------------- materials (registered per part so the scene can dim / highlight)
export const PART = {};          // part name → [{m, c (base colour), e (base emissive)}]
let CUR = 'misc';
const M = (o, kind = 'std', part = CUR) => {
  const m = kind === 'basic' ? new THREE.MeshBasicMaterial(o) : kind === 'lambert' ? new THREE.MeshLambertMaterial(o) : new THREE.MeshStandardMaterial(o);
  (PART[part] = PART[part] || []).push({ m, c: m.color.clone(), e: m.emissive ? m.emissive.clone() : null, o: m.opacity, tr: m.transparent });
  return m;
};
export function canvasTex(w, h, draw, rep = [1, 1], srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); t.anisotropy = 4;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t;
}

// ---------------------------------------------------------------- geometry helpers
export function roundedBox(w, h, d, r = 0.04, seg = 2) {
  r = Math.min(r, w / 2 - 1e-3, h / 2 - 1e-3, d / 2 - 1e-3);
  const s = new THREE.Shape(), x = w / 2 - r, y = h / 2 - r;
  s.moveTo(-x, -h / 2); s.lineTo(x, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -y); s.lineTo(w / 2, y); s.quadraticCurveTo(w / 2, h / 2, x, h / 2);
  s.lineTo(-x, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, y); s.lineTo(-w / 2, -y); s.quadraticCurveTo(-w / 2, -h / 2, -x, -h / 2);
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(1e-3, d - 2 * r), bevelEnabled: true, bevelThickness: r, bevelSize: r * 0.999, bevelSegments: seg, curveSegments: 3 });
  g.translate(0, 0, -(d - 2 * r) / 2); g.computeVertexNormals(); return g;
}
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (r0, r1, h, n = 20, open = false) => new THREE.CylinderGeometry(r0, r1, h, n, 1, open);
// side-profile extrusion: pts [[z, y], …], extruded along x over [x0, x1]
function sideExtrude(pts, x0, x1, bevel = 0.02) {
  const s = new THREE.Shape(); pts.forEach(([z, y], i) => (i ? s.lineTo(-z, y) : s.moveTo(-z, y)));
  const w = x1 - x0, g = new THREE.ExtrudeGeometry(s, { depth: Math.max(0.001, w - 2 * bevel), bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 1, curveSegments: 8 });
  g.translate(0, 0, bevel); g.rotateY(Math.PI / 2); g.translate(x0, 0, 0); g.computeVertexNormals(); return g;
}
function mesh(g, m, p = [0, 0, 0], r = null, parent = null, shadow = true) {
  const o = new THREE.Mesh(g, m); o.position.set(p[0], p[1], p[2]); if (r) o.rotation.set(r[0], r[1], r[2]);
  o.castShadow = shadow; o.receiveShadow = true; if (parent) parent.add(o); return o;
}
const _up = new THREE.Vector3(0, 1, 0);
function between(o, a, b) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A);
  o.position.copy(A).add(B).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(_up, d.clone().normalize()); return o;
}
function rod(a, b, r, m, parent, n = 10) { const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const o = new THREE.Mesh(cyl(r, r, L, n), m); o.castShadow = true; o.receiveShadow = true; between(o, a, b); parent.add(o); return o; }
// merge geometries (positions + normals [+ colors]) — non-indexed
export function merge(list) {
  const pos = [], nor = [], col = [], uv = []; let hasC = false;
  for (const g0 of list) { const g = g0.index ? g0.toNonIndexed() : g0; if (g.attributes.color) hasC = true; }
  for (const g0 of list) {
    const g = g0.index ? g0.toNonIndexed() : g0; if (!g.attributes.normal) g.computeVertexNormals();
    const p = g.attributes.position, n = g.attributes.normal, c = g.attributes.color, u = g.attributes.uv;
    for (let i = 0; i < p.count; i++) { pos.push(p.getX(i), p.getY(i), p.getZ(i)); nor.push(n.getX(i), n.getY(i), n.getZ(i)); if (hasC) { if (c) col.push(c.getX(i), c.getY(i), c.getZ(i)); else col.push(1, 1, 1); } uv.push(u ? u.getX(i) : 0, u ? u.getY(i) : 0); }
  }
  const out = new THREE.BufferGeometry(); out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); out.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); out.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  if (hasC) out.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); return out;
}
const tr = (g, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) => { const m = new THREE.Matrix4().compose(new THREE.Vector3(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), new THREE.Vector3(...s)); g.applyMatrix4(m); return g; };
const paintG = (g, c) => { const col = new THREE.Color(c), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[3 * i] = col.r; a[3 * i + 1] = col.g; a[3 * i + 2] = col.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
// cylinder geometry between two points (for merging)
function rodG(a, b, r, n = 6) { const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const g = cyl(r, r, L, n); const o = new THREE.Object3D(); between(o, a, b); o.updateMatrix(); g.applyMatrix4(o.matrix); return g; }
// helical screw flight along x: from x0 to x1, inner r0 → outer r1, pitch p, hand ±1
function flightG(x0, x1, r0, r1, p, hand = 1, seg = 18) {
  const turns = Math.abs(x1 - x0) / p, N = Math.max(8, Math.round(turns * seg)), pos = [], idx = [];
  for (let i = 0; i <= N; i++) { const u = i / N, x = x0 + (x1 - x0) * u, a = hand * u * turns * Math.PI * 2; for (const r of [r0, r1]) pos.push(x, Math.cos(a) * r, Math.sin(a) * r); if (i) { const k = 2 * i; idx.push(k - 2, k - 1, k, k - 1, k + 1, k); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
// closed loop of points [z, y] → belt / track sweep with rectangular section (width along x)
function sweepLoop(pts, x0, x1, th) {
  const n = pts.length, pos = [], idx = [];
  const nrm = (i) => { const a = pts[(i - 1 + n) % n], b = pts[(i + 1) % n]; let dz = b[0] - a[0], dy = b[1] - a[1]; const l = Math.hypot(dz, dy) || 1; return [dy / l, -dz / l]; };
  for (let i = 0; i < n; i++) { const [z, y] = pts[i], [nz, ny] = nrm(i); for (const [x, o] of [[x0, th / 2], [x1, th / 2], [x1, -th / 2], [x0, -th / 2]]) pos.push(x, y + ny * o, z + nz * o); }
  for (let i = 0; i < n; i++) { const a = 4 * i, b = 4 * ((i + 1) % n); for (let k = 0; k < 4; k++) { const k2 = (k + 1) % 4; idx.push(a + k, b + k, a + k2, a + k2, b + k, b + k2); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
// convex hull of circles in (z, y), sampled, oriented so that the bottom run goes +z; resampled to N points
export function hullLoop(circles, N = 140) {
  const P = []; for (const [z, y, r] of circles) for (let i = 0; i < 72; i++) { const a = i / 72 * Math.PI * 2; P.push([z + Math.cos(a) * r, y + Math.sin(a) * r]); }
  P.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = []; for (const p of P) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
  const H = lo.slice(0, -1).concat(up.slice(0, -1));   // counter-clockwise in (z, y): lower hull goes +z ✓
  const L = [0]; for (let i = 1; i <= H.length; i++) L.push(L[i - 1] + Math.hypot(H[i % H.length][0] - H[i - 1][0], H[i % H.length][1] - H[i - 1][1]));
  const tot = L[H.length], out = [];
  for (let k = 0; k < N; k++) { const s = k / N * tot; let i = 0; while (L[i + 1] < s) i++; const u = (s - L[i]) / (L[i + 1] - L[i]), a = H[i], b = H[(i + 1) % H.length]; out.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]); }
  return { pts: out, len: tot };
}
export function loopAt(lp, s) { const n = lp.pts.length, f = ((s / lp.len) % 1 + 1) % 1 * n, i = Math.floor(f), u = f - i, a = lp.pts[i], b = lp.pts[(i + 1) % n]; const z = a[0] + (b[0] - a[0]) * u, y = a[1] + (b[1] - a[1]) * u; return [z, y, Math.atan2(b[1] - a[1], b[0] - a[0])]; }

// ---------------------------------------------------------------- PERSON
function ik(a, b, l1, l2, pole) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A); let L = d.length();
  L = Math.min(L, l1 + l2 - 1e-3); const dn = d.clone().normalize();
  const x = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  const P = new THREE.Vector3(...pole); const pp = P.sub(dn.clone().multiplyScalar(P.dot(dn))).normalize();
  return A.clone().add(dn.multiplyScalar(x)).add(pp.multiplyScalar(h)).toArray();
}
const strawTex = canvasTex(128, 128, (c, w, h) => {
  const r = prng(5); c.fillStyle = '#d8c48e'; c.fillRect(0, 0, w, h);
  for (let a = 0; a < 64; a++) { c.strokeStyle = `rgba(${150 + r() * 40},${125 + r() * 30},${70 + r() * 20},0.5)`; c.lineWidth = 1.2; c.beginPath(); c.moveTo(w / 2, h / 2); c.lineTo(w / 2 + Math.cos(a / 64 * 6.283) * w, h / 2 + Math.sin(a / 64 * 6.283) * w); c.stroke(); }
  for (let k = 1; k < 7; k++) { c.strokeStyle = 'rgba(120,95,50,0.35)'; c.lineWidth = 1.5; c.beginPath(); c.arc(w / 2, h / 2, k * 10, 0, 7); c.stroke(); }
});
// person: o = {shirt, pants, skin, hat: 'non'|'cap'|null, scale, part}
export function buildPerson(o = {}) {
  const part = o.part || 'people'; const P = (c, r = 0.75) => M({ color: c, roughness: r, metalness: 0 }, 'std', part);
  const shirt = P(o.shirt || '#3d5a80'), pants = P(o.pants || '#2b2b33', 0.85), skin = P(o.skin || '#c98d66', 0.6), shoe = P('#2a2420', 0.7);
  const root = new THREE.Group(), g = new THREE.Group(); root.add(g); g.scale.setScalar(o.scale || 1);
  const cap = (r, L, m) => { const c = new THREE.Mesh(new THREE.CapsuleGeometry(r, L, 3, 8), m); c.castShadow = true; c.receiveShadow = true; g.add(c); return c; };
  const torso = cap(0.15, 0.3, shirt); torso.scale.set(1.1, 1, 0.72);
  const hips = cap(0.13, 0.12, pants); hips.scale.set(1.3, 1, 0.88);
  const belt = o.belt && mesh(cyl(0.158, 0.158, 0.05, 20), P('#3a2c20', 0.6), [0, 0, 0], null, g); if (belt) belt.scale.set(1.1, 1, 0.78);   // belt over the shirt–trouser seam
  const neck = cap(0.05, 0.1, skin);
  const headG = new THREE.Group(); g.add(headG);
  mesh(new THREE.SphereGeometry(0.095, 16, 12), skin, [0, 0, 0], null, headG).scale.set(0.92, 1.1, 1.02);
  const hairM = P('#1b1612', 0.9);
  if (o.hairBack) {   // hair: crown cap ending above the brows + back/sides only (skin between brim and eyes)
  mesh(new THREE.SphereGeometry(0.1, 14, 6, 0, Math.PI * 2, 0, Math.PI * 0.3), hairM, [0, 0.022, 0.008], null, headG).scale.set(0.95, 1.05, 1.06);
  mesh(new THREE.SphereGeometry(0.1, 12, 8, -0.08 * Math.PI, 1.16 * Math.PI, 0, Math.PI * 0.62), hairM, [0, 0.012, 0.012], null, headG).scale.set(0.95, 1.05, 1.06);
  } else mesh(new THREE.SphereGeometry(0.101, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.5), hairM, [0, 0.014, 0.012], null, headG).scale.set(0.95, 1.05, 1.06);
  mesh(new THREE.SphereGeometry(0.018, 6, 4), skin, [0, -0.005, -0.098], null, headG);   // nose
  for (const sx of [-1, 1]) { mesh(new THREE.SphereGeometry(0.022, 6, 5), skin, [sx * 0.088, -0.005, 0.0], null, headG, false).scale.set(0.5, 1, 0.8);   // ears
    mesh(new THREE.SphereGeometry(0.011, 6, 4), P('#1a1410', 0.4), [sx * 0.033, 0.018, -0.088], null, headG, false);                              // eyes
    mesh(box(0.032, 0.007, 0.01), P('#1b1612', 0.9), [sx * 0.034, 0.038, -0.091], [0, 0, sx * 0.12], headG, false); }                               // brows
  mesh(box(0.04, 0.008, 0.01), P('#8a4a3a', 0.6), [0, -0.045, -0.088], null, headG, false);                                                         // mouth
  if (o.hat === 'non') {   // nón lá: shallow cone with rings
    const hm = M({ color: '#e8d9a8', map: strawTex, roughness: 0.85, side: THREE.DoubleSide }, 'std', part);
    mesh(new THREE.ConeGeometry(0.24, 0.16, 28, 1, true), hm, [0, 0.13, 0], null, headG);
    mesh(new THREE.TorusGeometry(0.235, 0.006, 4, 28), P('#bfa970'), [0, 0.052, 0], [Math.PI / 2, 0, 0], headG);
  } else if (o.hat === 'cap') {
    const cm = P(o.capCol || '#e8e2d0', 0.7);
    mesh(new THREE.SphereGeometry(0.108, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.5), cm, [0, 0.02, 0.005], null, headG);
    mesh(cyl(0.1, 0.1, 0.012, 16), cm, [0, 0.025, -0.09], null, headG).scale.set(0.9, 1, 0.7);
  }
  const uArm = [cap(0.052, 0.2, shirt), cap(0.052, 0.2, shirt)], fArm = [cap(0.044, 0.2, o.sleeve === 'short' ? skin : shirt), cap(0.044, 0.2, o.sleeve === 'short' ? skin : shirt)];
  const hands = [0, 1].map(() => mesh(new THREE.SphereGeometry(0.045, 10, 8), skin, [0, 0, 0], null, g));
  const thigh = [cap(0.072, 0.3, pants), cap(0.072, 0.3, pants)], shin = [cap(0.056, 0.32, o.shorts ? skin : pants), cap(0.056, 0.32, o.shorts ? skin : pants)];
  const shoes = [0, 1].map(() => mesh(roundedBox(0.09, 0.06, 0.23, 0.025), o.barefoot ? skin : shoe, [0, 0, 0], null, g));
  const setCap = (c, a, b, len) => { between(c, a, b); const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); c.scale.y = Math.max(0.2, L / len); };
  const pose = (Q) => {
    { const d = [Q.chest[0] - Q.pelvis[0], Q.chest[1] - Q.pelvis[1], Q.chest[2] - Q.pelvis[2]], l = Math.hypot(...d) || 1, u = d.map((v) => v / l), at = (k) => Q.pelvis.map((v, j) => v + u[j] * k);
      if (belt) { setCap(hips, at(-0.03), at(0.06), 0.12); between(belt, at(0.045), at(0.095)); belt.scale.y = 1; } else setCap(hips, [Q.pelvis[0], Q.pelvis[1] - 0.02, Q.pelvis[2]], [Q.pelvis[0], Q.pelvis[1] + 0.05, Q.pelvis[2]], 0.12); }
    setCap(torso, Q.pelvis, Q.chest, 0.3);
    const nb = [Q.chest[0] + (Q.head[0] - Q.chest[0]) * 0.35, Q.chest[1] + 0.1, Q.chest[2] + (Q.head[2] - Q.chest[2]) * 0.35];
    setCap(neck, nb, Q.head, 0.1); headG.position.set(...Q.head); headG.rotation.set(Q.headPitch || 0, Q.headYaw || 0, 0, 'YXZ');
    for (let i = 0; i < 2; i++) {
      const e = ik(Q.sh[i], Q.hand[i], 0.29, 0.29, Q.elbowPole[i]);
      setCap(uArm[i], Q.sh[i], e, 0.2); setCap(fArm[i], e, Q.hand[i], 0.2); hands[i].position.set(...Q.hand[i]);
      const k = ik(Q.hip[i], Q.foot[i], 0.44, 0.45, Q.kneePole);
      setCap(thigh[i], Q.hip[i], k, 0.3); setCap(shin[i], k, Q.foot[i], 0.32);
      shoes[i].position.set(Q.foot[i][0], Q.foot[i][1] - 0.04, Q.foot[i][2] - 0.05); shoes[i].rotation.set(0, Q.footYaw || 0, 0);
    }
  };
  return { group: root, inner: g, pose, hands, head: headG };
}
// sickle (liềm): crescent steel blade + wooden handle; origin = grip, handle along −y, blade curls forward (−z)
export function buildSickle(part = 'people') {
  const g = new THREE.Group();
  mesh(cyl(0.016, 0.014, 0.16, 8), M({ color: '#7a5230', roughness: 0.7 }, 'std', part), [0, 0.02, 0], null, g);
  const bl = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.012, 3, 18, Math.PI * 1.05), M({ color: '#b8bcc0', roughness: 0.3, metalness: 0.85 }, 'std', part));
  bl.scale.set(1, 1, 0.25); bl.rotation.set(0, Math.PI / 2, Math.PI * 0.5); bl.position.set(0, 0.1, -0.12); bl.castShadow = true; g.add(bl);
  return g;
}

// ---------------------------------------------------------------- RICE
// colours: stalk / leaf greens turning to straw, ripe grain gold
const RC = { stalk: '#a8a24e', stalk2: '#c2b15a', leaf: '#8f9a44', leaf2: '#b9a95a', grain: '#e2b33c', grain2: '#cf9a2a', stub: '#9b8f4a' };
function tillerParts(rnd, H, lean, az, opt = {}) {
  // one tiller: stalk from y0 to H (local), leaning by `lean` towards azimuth `az`; drooping panicle with grains; 1–2 leaves
  const parts = [], y0 = opt.y0 || 0, dir = [Math.sin(az), 0, Math.cos(az)];
  const P = (h) => [dir[0] * Math.sin(lean) * h, h * Math.cos(lean), dir[2] * Math.sin(lean) * h];
  const top = P(H);
  parts.push(paintG(rodG(P(y0), top, opt.sr ?? 0.0042, opt.sn ?? 3), rnd() < 0.5 ? RC.stalk : RC.stalk2));
  // leaves: flat curved strips
  for (let l = 0; l < (opt.leaves ?? 2); l++) {
    const h0 = y0 + (0.18 + 0.22 * l + 0.05 * rnd()) * (H / 0.8), a2 = az + (l ? 2.3 : -0.9) + rnd() * 0.6, L = 0.3 + 0.15 * rnd(), w = 0.011;
    const pts = [], o = P(h0), d = [Math.sin(a2), 0, Math.cos(a2)];
    for (let k = 0; k <= 4; k++) { const u = k / 4, out = L * u * 0.55, up = L * (0.85 * u - 0.75 * u * u); pts.push([o[0] + d[0] * out, o[1] + up, o[2] + d[2] * out]); }
    const pos = []; const side = [d[2], 0, -d[0]];
    for (let k = 0; k < 4; k++) { const a = pts[k], b = pts[k + 1], wa = w * (1 - k / 4), wb = w * (1 - (k + 1) / 4);
      const A0 = [a[0] - side[0] * wa, a[1], a[2] - side[2] * wa], A1 = [a[0] + side[0] * wa, a[1], a[2] + side[2] * wa], B0 = [b[0] - side[0] * wb, b[1], b[2] - side[2] * wb], B1 = [b[0] + side[0] * wb, b[1], b[2] + side[2] * wb];
      pos.push(...A0, ...A1, ...B0, ...A1, ...B1, ...B0); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); parts.push(paintG(g, rnd() < 0.5 ? RC.leaf : RC.leaf2));
  }
  // panicle: arc drooping outward/down from the top; grains along it and on 2 side branches
  const pd = [dir[0], 0, dir[2]], PL = 0.2 + 0.05 * rnd(), seg = 5, pp = [top];
  for (let k = 1; k <= seg; k++) { const u = k / seg, ang = (0.25 + 1.55 * u) * (0.9 + 0.2 * rnd()); const prev = pp[k - 1], st = PL / seg; pp.push([prev[0] + pd[0] * Math.sin(ang) * st, prev[1] + Math.cos(ang) * st, prev[2] + pd[2] * Math.sin(ang) * st]); }
  for (let k = 0; k < seg; k++) parts.push(paintG(rodG(pp[k], pp[k + 1], 0.0028, 3), RC.stalk2));
  const grain = (p, d) => { const g = new THREE.OctahedronGeometry(0.0042, 0); g.scale(1, 2.0, 1); const o = new THREE.Object3D(); o.position.set(...p); o.quaternion.setFromUnitVectors(_up, new THREE.Vector3(...d).normalize()); o.updateMatrix(); g.applyMatrix4(o.matrix); return paintG(g, rnd() < 0.7 ? RC.grain : RC.grain2); };
  for (let k = 1; k <= seg; k++) {
    const a = pp[k - 1], b = pp[k], d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    for (const s of [-1, 1]) { const side = [pd[2] * s, 0, -pd[0] * s]; parts.push(grain([b[0] + side[0] * 0.007, b[1] - 0.004, b[2] + side[2] * 0.007], [d[0] + side[0] * 0.3, d[1] - 0.2, d[2] + side[2] * 0.3])); }
    if (!opt.lite && (k === 2 || k === 3)) for (const s of [-1, 1]) { const side = [pd[2] * s, 0, -pd[0] * s]; const e = [b[0] + side[0] * 0.035, b[1] - 0.04, b[2] + side[2] * 0.035]; parts.push(paintG(rodG(b, e, 0.002, 3), RC.stalk2)); parts.push(grain(e, [side[0], -1, side[2]])); parts.push(grain([e[0] - side[0] * 0.012, e[1] + 0.014, e[2] - side[2] * 0.012], [side[0], -0.7, side[2]])); }
  }
  return parts;
}
export function riceGeos() {
  const rnd = prng(42);
  // clump (a "hill"): 5 tillers
  const cl = []; for (let k = 0; k < 5; k++) { const az = k / 5 * Math.PI * 2 + rnd() * 0.6; const g = tillerParts(rnd, 0.74 + 0.1 * rnd(), 0.06 + 0.1 * rnd(), az, { lite: true, leaves: k % 2 ? 1 : 2, sr: 0.0028 }); g.forEach((q) => q.translate(Math.sin(az) * 0.02, 0, Math.cos(az) * 0.02)); cl.push(...g); }
  const clump = merge(cl);
  // single tiller above the cut (base at y 0 = cut height 0,17 m), panicle drooping towards +z
  const tl = tillerParts(rnd, 0.62, 0.04, 0, { leaves: 1, sr: 0.0026, sn: 6 });
  const tiller = merge(tl);
  // stubble: 5 short stubs
  const st = []; for (let k = 0; k < 5; k++) { const az = k / 5 * Math.PI * 2 + rnd(); const b = [Math.sin(az) * 0.022, 0, Math.cos(az) * 0.022]; st.push(paintG(rodG(b, [b[0] * 1.6, 0.16 + 0.02 * rnd(), b[2] * 1.6], 0.0055, 4), k % 2 ? RC.stub : '#b3a35a')); }
  const stubble = merge(st);
  // far card: two crossed quads with a painted clump
  const tex = canvasTex(128, 256, (c, w, h) => {
    const r = prng(7); c.clearRect(0, 0, w, h);
    for (let k = 0; k < 7; k++) { const x0 = w / 2 + (r() - 0.5) * 18, x1 = w / 2 + (r() - 0.5) * 70, yt = 70 + r() * 40; c.strokeStyle = r() < 0.5 ? '#9c9746' : '#b9aa58'; c.lineWidth = 3; c.beginPath(); c.moveTo(x0, h); c.quadraticCurveTo(x0, yt + 30, x1, yt); c.stroke();
      c.strokeStyle = '#d9a934'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, yt); c.quadraticCurveTo(x1 + (x1 - w / 2) * 0.5, yt - 10, x1 + (x1 - w / 2) * 0.6 + (r() - 0.5) * 10, yt + 45); c.stroke(); }
    for (let k = 0; k < 4; k++) { c.strokeStyle = '#8f9a44'; c.lineWidth = 4; c.beginPath(); const xx = w / 2 + (r() - 0.5) * 20; c.moveTo(xx, h); c.quadraticCurveTo(xx + (r() - 0.5) * 50, 150, xx + (r() - 0.5) * 100, 120 + r() * 40); c.stroke(); }
  }, [1, 1]);
  const q1 = new THREE.PlaneGeometry(0.42, 0.9); q1.translate(0, 0.45, 0); const q2 = q1.clone(); q2.rotateY(Math.PI / 2);
  const card = merge([q1, q2]);
  return { clump, tiller, stubble, card, cardTex: tex };
}
export const RICE_COL = RC;

// ---------------------------------------------------------------- SACK (bao dứa PP dệt): one deformable lathe-like mesh
// woven polypropylene: cream weave + 2 green stripes near the mouth (no print)
export const SACK_TEX = canvasTex(128, 256, (c, w, h) => {
  const r = prng(31); c.fillStyle = '#ecebe2'; c.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 3) { c.fillStyle = `rgba(150,148,130,${0.18 + 0.1 * r()})`; c.fillRect(0, y, w, 1); }
  for (let x = 0; x < w; x += 3) { c.fillStyle = `rgba(255,255,250,${0.25 + 0.1 * r()})`; c.fillRect(x, 0, 1, h); }
  for (const y of [18, 30]) { c.fillStyle = '#3f8a4a'; c.fillRect(0, y, w, 6); }
  for (let i = 0; i < 40; i++) { c.fillStyle = 'rgba(120,100,70,0.12)'; c.fillRect(r() * w, 120 + r() * 136, 6 + r() * 20, 2 + r() * 4); }   // field dust low on the sack
});
const checkerTex = canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#9aa1a8'; c.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 16) for (let x = 0; x < w; x += 16) { const o = ((y / 16) % 2) * 8; c.save(); c.translate(x + o + 4, y + 4); c.rotate(((x / 16 + y / 16) % 2 ? 1 : -1) * 0.7); c.fillStyle = '#c4cad0'; c.fillRect(-4, -1.2, 8, 2.4); c.fillStyle = '#6c737a'; c.fillRect(-4, 1.2, 8, 0.8); c.restore(); } }, [3, 3]);
const SNR = 22, SNV = 18;
export function sackGeo() {
  const n = 1 + (SNV + 1) * (SNR + 1), pos = new Float32Array(n * 3), uv = new Float32Array(n * 2), idx = [];
  for (let j = 0; j <= SNV; j++) for (let i = 0; i <= SNR; i++) { const k = 1 + j * (SNR + 1) + i; uv[2 * k] = i / SNR * 2; uv[2 * k + 1] = 1 - j / SNV; }
  uv[0] = 0.5; uv[1] = 1;
  for (let i = 0; i < SNR; i++) idx.push(0, 1 + i + 1, 1 + i);
  for (let j = 0; j < SNV; j++) for (let i = 0; i < SNR; i++) { const a = 1 + j * (SNR + 1) + i, b = a + SNR + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(idx); return g;
}
// fill 0…1 (grain top = 0,8·fill of the height), tie 0…1 (mouth gathered + tied), H height, R body half-width, Rm mouth radius
export function sackShape(g, fill, tie, H = 0.76, R = 0.21, Rm = 0.16) {
  const p = g.attributes.position.array, gt = 0.8 * Math.max(0.001, fill), k = Math.min(1, fill * 1.8);
  const ssm = (u) => { u = u < 0 ? 0 : u > 1 ? 1 : u; return u * u * (3 - 2 * u); };
  const prof = (v) => {
    const vb = Math.min(1, v / Math.max(gt, 0.12)), rxF = R * (0.8 + 0.2 * Math.sin(Math.PI * (0.15 + 0.85 * vb))) * (v < 0.04 ? 0.9 : 1), rzF = rxF * 0.68;
    const rxE = Rm * (0.82 + 0.26 * ssm(v / 0.7)) + 0.01 * Math.sin(v * 11), rzE = Rm * (0.16 + 0.84 * ssm((v - 0.6) / 0.4));
    let rx, rz;
    if (v <= gt) { rx = rxE + (rxF - rxE) * k; rz = rzE + (rzF - rzE) * k; }
    else { const w = ssm((v - gt) / 0.24), rxg = rxE + (R * 0.86 - rxE) * k, rzg = rzE + (R * 0.58 - rzE) * k; rx = rxg + (rxE - rxg) * w; rz = rzg + (rzE - rzg) * w; }
    if (tie > 0 && v > gt) {   // gathered neck + short tail above the grain
      const u = (v - gt) / Math.max(0.05, 1 - gt), neck = ssm(u / 0.45), rxT = R * 0.75 + (0.03 - R * 0.75) * neck + (u > 0.6 ? 0.02 * (u - 0.6) / 0.4 : 0), rzT = Math.min(rxT * 0.7, R * 0.5);
      rx = rx + (rxT - rx) * tie; rz = rz + (rzT - rz) * tie; }
    return [rx, rz];
  };
  p[0] = 0; p[1] = 0.004; p[2] = 0;
  for (let j = 0; j <= SNV; j++) {
    const v = j / SNV; let y = v;
    if (tie > 0 && v > gt) y = gt + (v - gt) * (1 + (0.2 / Math.max(0.05, 1 - gt) - 1) * tie);
    const [rx, rz] = prof(v);
    for (let i = 0; i <= SNR; i++) { const a = i / SNR * Math.PI * 2, kk = 3 * (1 + j * (SNR + 1) + i), wob = 1 + 0.035 * Math.sin(a * 5 + j * 1.7) * (v > gt ? 1 : 0.3);
      p[kk] = Math.cos(a) * rx * wob; p[kk + 1] = y * H; p[kk + 2] = Math.sin(a) * rz * wob; }
  }
  g.attributes.position.needsUpdate = true; g.computeVertexNormals(); return g;
}
// lying full tied sack (axis along +x from the origin, flat side down) for the rows on the field
export const SACK_LIE_Q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, 1), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0)));
export const SACK_LIE_Y = 0.21 * 0.68;

// ---------------------------------------------------------------- COMBINE
// layout constants shared with gd-time.js (GD.MC)
export function buildCombine(MC) {
  const g = new THREE.Group(), parts = {}, A = {};
  const P = (name) => { CUR = name; const p = new THREE.Group(); p.name = name; g.add(p); parts[name] = p; return p; };
  const paint = (c, r = 0.45, m = 0.2) => M({ color: c, roughness: r, metalness: m });
  const knobRed = () => paint('#c8302a', 0.35, 0.2);
  // ============ SHELL (outer skin): body, hopper skin, cab frame, roof, engine hood, chassis, steps ============
  const shell = P('shell');
  const skin = paint('#d9dcd6', 0.38, 0.15), dark = paint('#3a3f45', 0.6, 0.3), frameM = paint('#2c3035', 0.6, 0.35), roof = paint('#f2f2ee', 0.35, 0.1), grill = paint('#4a4f55', 0.7, 0.3);
  const lens = M({ color: '#f6f8fa', roughness: 0.1, metalness: 0.2, emissive: '#fff6e0', emissiveIntensity: 0.25 }), amber = M({ color: '#ffa030', roughness: 0.3, emissive: '#ff8a00', emissiveIntensity: 0.25 });
  const stripe = paint('#4f6f8a', 0.45, 0.2), steelHeat = paint('#8a7a68', 0.5, 0.7);
  const louvre = canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#c9ccc6'; c.fillRect(0, 0, w, h); for (let y = 6; y < h; y += 12) { c.fillStyle = '#3c4146'; c.fillRect(8, y, w - 16, 6); c.fillStyle = '#eef0ec'; c.fillRect(8, y + 6, w - 16, 1.5); } });
  const louvreM = M({ color: '#ffffff', map: louvre, roughness: 0.5, metalness: 0.2 });
  const deckM = M({ color: '#ffffff', map: checkerTex, roughness: 0.45, metalness: 0.65 }), railM = paint('#e8c440', 0.4, 0.35), knobM = paint('#1d1f22', 0.35, 0.2), knobR = paint('#c8302a', 0.35, 0.2);
  const mirrorM = M({ color: '#cfe0ee', roughness: 0.05, metalness: 0.95 }), glassLvl = M({ color: '#9fb8c8', roughness: 0.08, metalness: 0.3, transparent: true, opacity: 0.6 });
  const sackM = M({ color: '#ffffff', map: SACK_TEX, roughness: 0.85, metalness: 0, side: THREE.DoubleSide });
  // threshing body (left): side profile extruded across x
  const B = MC.body;
  mesh(sideExtrude([[B.z0, B.y0], [B.z1, B.y0], [B.z1, 1.78], [B.z1 - 0.3, B.y1], [B.z0 + 0.15, B.y1], [B.z0, B.y1 - 0.2]], B.x0, B.x1, 0.03), skin, [0, 0, 0], null, shell);
  mesh(box(0.012, 0.06, B.z1 - B.z0 - 0.2), stripe, [B.x0 - 0.004, 1.55, (B.z0 + B.z1) / 2], null, shell);
  mesh(box(0.012, 0.42, 1.0), louvreM, [B.x0 - 0.006, 1.05, 1.15], null, shell);                 // side vent (sieve area)
  for (const z of [0.2, 0.9, 1.6]) mesh(box(0.02, 0.9, 0.02), dark, [B.x0 - 0.01, 1.2, z], null, shell);   // panel seams
  // handrail on top of the body
  for (const z of [-0.2, 0.6, 1.4]) rod([B.x0 + 0.1, B.y1, z], [B.x0 + 0.1, B.y1 + 0.25, z], 0.015, dark, shell);
  rod([B.x0 + 0.1, B.y1 + 0.25, -0.2], [B.x0 + 0.1, B.y1 + 0.25, 1.4], 0.015, dark, shell);
  // belt covers (nắp che dây curoa) on the left side + small vents
  { const bc = paint('#d2d5cf', 0.4, 0.15); mesh(roundedBox(0.05, 1.1, 0.95, 0.04), bc, [B.x0 - 0.17, 1.2, -0.45], null, shell);
    mesh(roundedBox(0.05, 0.5, 0.75, 0.04), bc, [B.x0 - 0.17, 0.88, 0.55], null, shell);
    for (const [y, z] of [[1.6, -0.75], [0.85, -0.2], [1.1, 0.75]]) mesh(cyl(0.012, 0.012, 0.02, 8), dark, [B.x0 - 0.2, y, z], [0, 0, Math.PI / 2], shell);
    for (let i = 0; i < 6; i++) mesh(box(0.012, 0.018, 0.4), dark, [B.x0 - 0.2, 1.45 + i * 0.05, -0.45], null, shell); }
  // rear straw hood + chaff outlet
  mesh(roundedBox(0.62, 0.42, 0.3, 0.05), dark, [MC.drum.x, 1.2, B.z1 + 0.12], null, shell);
  mesh(box(0.66, 0.06, 0.32), skin, [MC.drum.x, 1.43, B.z1 + 0.14], null, shell);
  // grain hopper (phễu) behind the operator + its base housing; bagging platform at the right rear (see bagStation below)
  const T = MC.tank, BG = MC.bag;
  { const hw = T.x1 - T.x0, hd = T.z1 - T.z0;
    A.tankSkin = mesh(roundedBox(hw, T.y1 - T.y0, hd, 0.05), skin, [(T.x0 + T.x1) / 2, (T.y0 + T.y1) / 2, (T.z0 + T.z1) / 2], null, shell);
    mesh(box(hw + 0.03, 0.035, hd + 0.03), frameM, [(T.x0 + T.x1) / 2, T.y1 + 0.005, (T.z0 + T.z1) / 2], null, shell);                    // top rim
    mesh(box(hw - 0.12, 0.012, hd - 0.12), grill, [(T.x0 + T.x1) / 2, T.y1 + 0.02, (T.z0 + T.z1) / 2], null, shell);                       // mesh lid
    for (let i = 0; i < 6; i++) mesh(box(0.012, 0.016, hd - 0.12), frameM, [T.x0 + 0.08 + i * (hw - 0.16) / 5, T.y1 + 0.03, (T.z0 + T.z1) / 2], null, shell);
    mesh(box(0.012, 0.05, hd - 0.1), stripe, [T.x1 + 0.004, T.y0 + 0.18, (T.z0 + T.z1) / 2], null, shell);
    mesh(roundedBox(0.16, 0.26, 0.012, 0.005), glassLvl, [T.x1 - 0.16, (T.y0 + T.y1) / 2, T.z1 + 0.006], null, shell, false);           // level window on the rear face
    // funnel: pyramid frustum from the hopper floor down to the outlet box
    const fun = new THREE.CylinderGeometry(0.11, 0.5, 0.18, 4, 1, true); fun.rotateY(Math.PI / 4); fun.scale(hw / 0.72, 1, hd / 0.72);
    const fm = mesh(fun, skin, [(T.x0 + T.x1) / 2 + 0.12, T.y0 - 0.09, (T.z0 + T.z1) / 2 + 0.08], null, shell); fm.material = skin;
    // base housing under the hopper (engine air intake louvres on the outer face)
    const hb = { x0: 0.3, x1: 1.12, z0: -0.25, z1: 0.6, y0: 0.72, y1: 1.66 };
    mesh(roundedBox(hb.x1 - hb.x0, hb.y1 - hb.y0, hb.z1 - hb.z0, 0.03), skin, [(hb.x0 + hb.x1) / 2, (hb.y0 + hb.y1) / 2, (hb.z0 + hb.z1) / 2], null, shell);
    for (let i = 0; i < 9; i++) mesh(box(0.03, 0.022, 0.5), grill, [hb.x1 + 0.008, 0.95 + i * 0.07, 0.17], [0.5, 0, 0], shell);           // louvre slats
    mesh(box(0.02, 0.7, 0.04), frameM, [hb.x1 + 0.01, 1.22, -0.1], null, shell); mesh(box(0.02, 0.7, 0.04), frameM, [hb.x1 + 0.01, 1.22, 0.44], null, shell); }
  // chassis rails + engine bay under the cab
  for (const x of [-0.65, 0.65]) mesh(box(0.12, 0.12, 2.6), frameM, [x, 0.72, 0.05], null, shell);
  const E = MC.eng;
  mesh(roundedBox(E.x1 - E.x0, E.y1 - E.y0, E.z1 - E.z0, 0.03), skin, [(E.x0 + E.x1) / 2, (E.y0 + E.y1) / 2, (E.z0 + E.z1) / 2], null, shell);
  mesh(box(0.012, E.y1 - E.y0 - 0.12, E.z1 - E.z0 - 0.2), louvreM, [E.x1 + 0.006, (E.y0 + E.y1) / 2, (E.z0 + E.z1) / 2], null, shell);
  // exhaust: vertical pipe behind the cab with rain cap
  rod([E.x1 - 0.06, 1.72, E.z1 + 0.02], [E.x1 - 0.06, 2.85, E.z1 + 0.02], 0.04, dark, shell);
  mesh(cyl(0.06, 0.06, 0.22, 12), steelHeat, [E.x1 - 0.06, 2.3, E.z1 + 0.02], null, shell);
  mesh(cyl(0.05, 0.05, 0.02, 12), dark, [E.x1 - 0.06, 2.87, E.z1 + 0.02], [0.4, 0, 0], shell);
  // open operator station (sàn lái, ghế ngồi, mái che): deck plate, seat, side console with levers, steering levers, canopy on 4 posts
  const C = MC.cab, cxm = (C.x0 + C.x1) / 2, czm = (C.z0 + C.z1) / 2;
  mesh(box(C.x1 - C.x0 + 0.06, 0.05, C.z1 - C.z0), deckM, [cxm, C.y0, czm], null, shell);
  mesh(box(C.x1 - C.x0 + 0.06, 0.1, 0.04), frameM, [cxm, C.y0 - 0.06, C.z0], null, shell);
  // front dash: instrument panel + steering levers (2 tay lái) + key; side console (left) with header / threshing / speed levers
  mesh(roundedBox(0.4, 0.3, 0.12, 0.04), grill, [C.seat[0], C.y0 + 0.3, C.z0 + 0.1], null, shell); mesh(cyl(0.05, 0.07, 0.16, 12), grill, [C.seat[0], C.y0 + 0.08, C.z0 + 0.12], null, shell);
  mesh(roundedBox(0.44, 0.05, 0.16, 0.02), paint('#1a1d22', 0.25, 0.4), [C.seat[0], C.y0 + 0.47, C.z0 + 0.15], [-0.45, 0, 0], shell);       // gauges
  for (const dx of [-0.13, 0.13]) { rod([C.seat[0] + dx, C.y0 + 0.42, C.z0 + 0.22], [C.seat[0] + dx, C.y0 + 0.74, C.z0 + 0.3], 0.013, dark, shell, 8); mesh(new THREE.SphereGeometry(0.028, 10, 8), knobM, [C.seat[0] + dx, C.y0 + 0.75, C.z0 + 0.3], null, shell); }
  A.key = mesh(box(0.012, 0.05, 0.03), paint('#d0b040', 0.3, 0.8), [C.seat[0] + 0.2, C.y0 + 0.44, C.z0 + 0.22], null, shell, false);
  mesh(roundedBox(0.16, 0.42, 0.62, 0.03), grill, [C.x0 + 0.1, C.y0 + 0.21, czm + 0.05], null, shell);                                          // side console
  for (const [k, z] of [-0.2, -0.05, 0.1, 0.24].entries()) { const lx = C.x0 + 0.1, lz = czm + z; rod([lx, C.y0 + 0.42, lz], [lx + 0.03, C.y0 + 0.66 - k * 0.02, lz - 0.05], 0.009, dark, shell, 6); mesh(new THREE.SphereGeometry(0.024, 8, 6), k === 1 ? knobR : knobM, [lx + 0.03, C.y0 + 0.67 - k * 0.02, lz - 0.05], null, shell); }
  // seat: cushion, backrest, armrest
  const seatM = paint('#2e2f33', 0.8, 0);
  mesh(roundedBox(0.44, 0.1, 0.42, 0.045), seatM, [C.seat[0], C.seat[1], C.seat[2]], null, shell);
  mesh(roundedBox(0.44, 0.5, 0.1, 0.045), seatM, [C.seat[0], C.seat[1] + 0.3, C.seat[2] + 0.22], [-0.12, 0, 0], shell);
  mesh(box(0.2, 0.22, 0.2), frameM, [C.seat[0], C.y0 + 0.13, C.seat[2] + 0.02], null, shell);                                                // seat base
  mesh(roundedBox(0.06, 0.05, 0.3, 0.02), seatM, [C.seat[0] + 0.25, C.seat[1] + 0.2, C.seat[2] + 0.02], null, shell);
  // canopy (mái che): 4 slim posts + roof with a lip, work lights, beacon, mirrors
  const px0 = C.x0 + 0.04, px1 = C.x1 - 0.02, pz0 = C.z0 + 0.04, pz1 = C.z1 - 0.04;
  for (const [x, z] of [[px0, pz0], [px1, pz0], [px0, pz1], [px1, pz1]]) rod([x, C.y0 + 0.02, z], [x, C.y1, z], 0.022, frameM, shell, 10);
  rod([px0, C.y0 + 0.62, pz0], [px1, C.y0 + 0.62, pz0], 0.016, frameM, shell, 8);                                                               // front grab rail
  rod([px1, C.y0 + 0.62, pz0], [px1, C.y0 + 0.62, pz1], 0.016, frameM, shell, 8);                                                               // right side rail
  mesh(roundedBox(C.x1 - C.x0 + 0.22, 0.07, C.z1 - C.z0 + 0.32, 0.03), roof, [cxm, C.y1 + 0.03, czm - 0.05], null, shell);
  mesh(box(C.x1 - C.x0 + 0.24, 0.035, 0.03), frameM, [cxm, C.y1 - 0.01, C.z0 - 0.21], null, shell);
  for (const x of [C.x0 + 0.1, C.x1 - 0.1]) { mesh(roundedBox(0.15, 0.08, 0.06, 0.02), frameM, [x, C.y1 - 0.04, C.z0 - 0.2], null, shell, false); mesh(new THREE.CircleGeometry(0.03, 14), lens, [x, C.y1 - 0.04, C.z0 - 0.235], [0, Math.PI, 0], shell, false); }
  mesh(cyl(0.05, 0.06, 0.09, 12), amber, [C.x1 - 0.1, C.y1 + 0.11, C.z1 - 0.1], null, shell, false);                                            // beacon
  for (const sx of [-1, 1]) { const x = sx < 0 ? px0 : px1; rod([x, C.y0 + 1.0, pz0], [x + sx * 0.24, C.y0 + 1.06, pz0 - 0.05], 0.011, frameM, shell, 6);
    mesh(roundedBox(0.03, 0.2, 0.13, 0.02), frameM, [x + sx * 0.26, C.y0 + 1.04, pz0 - 0.05], null, shell); mesh(new THREE.PlaneGeometry(0.11, 0.17), mirrorM, [x + sx * 0.26, C.y0 + 1.04, pz0 - 0.064], [0, Math.PI, 0], shell, false); }
  // headlights on the front of the deck
  for (const x of [C.x0 + 0.12, C.x1 - 0.12]) { mesh(roundedBox(0.16, 0.1, 0.06, 0.02), frameM, [x, C.y0 - 0.12, C.z0 - 0.02], null, shell, false); mesh(new THREE.CircleGeometry(0.035, 14), lens, [x, C.y0 - 0.12, C.z0 - 0.055], [0, Math.PI, 0], shell, false); }
  // steps on the right front (ground → deck)
  for (const y of [0.3, 0.62, 0.96]) mesh(box(0.3, 0.025, 0.2), deckM, [C.x1 + 0.1, y, C.z0 + 0.25], null, shell);
  for (const z of [C.z0 + 0.15, C.z0 + 0.35]) rod([C.x1 + 0.25, 0.28, z], [C.x1 + 0.25, C.y0, z], 0.013, dark, shell, 6);
  rod([C.x1 + 0.25, C.y0, C.z0 + 0.35], [px1, C.y0 + 0.62, pz0 + 0.3], 0.013, dark, shell, 6);
  // operator (seated): set by the scene through A.operator.pose
  const op = buildPerson({ shirt: '#4a6fa5', pants: '#2e3440', hat: 'cap', capCol: '#f0ead8', part: 'shell' });
  shell.add(op.group); A.operator = op;
  const sx = C.seat[0], sy = C.seat[1] + 0.06, sz = C.seat[2];
  op.pose({ pelvis: [sx, sy + 0.1, sz + 0.05], chest: [sx, sy + 0.45, sz + 0.02], head: [sx, sy + 0.72, sz - 0.04], sh: [[sx - 0.18, sy + 0.55, sz + 0.02], [sx + 0.18, sy + 0.55, sz + 0.02]],
    hand: [[sx - 0.13, C.y0 + 0.75, C.z0 + 0.3], [sx + 0.13, C.y0 + 0.75, C.z0 + 0.3]], hip: [[sx - 0.1, sy + 0.1, sz + 0.02], [sx + 0.1, sy + 0.1, sz + 0.02]], foot: [[sx - 0.12, C.y0 + 0.06, sz - 0.42], [sx + 0.12, C.y0 + 0.06, sz - 0.42]],
    elbowPole: [[-1, -1, 0.3], [1, -1, 0.3]], kneePole: [0, 0.4, -1], headPitch: 0.15 });
  A.glass = [];
  // ============ BAGGING PLATFORM (sàn đóng bao): checker-plate floor, railings, ladder, outlet box with 2 outlets ============
  { const fx = (BG.x0 + BG.x1) / 2, fz = (BG.z0 + BG.z1) / 2;
    mesh(box(BG.x1 - BG.x0, 0.04, BG.z1 - BG.z0), deckM, [fx, BG.floor - 0.02, fz], null, shell);
    for (const z of [BG.z0 + 0.05, BG.z1 - 0.03]) mesh(box(BG.x1 - BG.x0, 0.08, 0.05), frameM, [fx, BG.floor - 0.07, z], null, shell);
    for (const x of [BG.x0 + 0.03, BG.x1 - 0.03]) mesh(box(0.05, 0.08, BG.z1 - BG.z0), frameM, [x, BG.floor - 0.07, fz], null, shell);
    rod([BG.x1 - 0.05, BG.floor - 0.1, BG.z1 - 0.05], [0.9, 0.62, 0.7], 0.022, frameM, shell, 8);                                               // brace to the chassis
    const ry = BG.floor, post = (x, z) => rod([x, ry, z], [x, ry + 0.95, z], 0.02, railM, shell, 8);
    const zr = 1.66;   // outer side open from the front up to zr: the drop edge where full sacks are pushed off
    for (const [x, z] of [[BG.x1 - 0.02, zr], [BG.x1 - 0.02, BG.z1 - 0.02], [0.72, BG.z1 - 0.02]]) post(x, z);
    for (const h of [0.95, 0.5]) { rod([BG.x1 - 0.02, ry + h, zr], [BG.x1 - 0.02, ry + h, BG.z1 - 0.02], 0.017, railM, shell, 8); rod([BG.x1 - 0.02, ry + h, BG.z1 - 0.02], [0.72, ry + h, BG.z1 - 0.02], 0.017, railM, shell, 8); }
    mesh(box(0.025, 0.06, BG.z1 - zr), railM, [BG.x1 - 0.02, ry + 0.03, (zr + BG.z1) / 2], null, shell);                                    // toe board
    // ladder at the rear (ground → platform)
    for (const x of [0.32, 0.62]) rod([x, 0.2, BG.z1 + 0.12], [x, ry + 0.85, BG.z1 + 0.02], 0.016, railM, shell, 8);
    for (const y of [0.3, 0.58]) mesh(box(0.3, 0.025, 0.12), deckM, [0.47, y, BG.z1 + 0.1 - (y - 0.3) * 0.08], null, shell);
    // outlet box (bộ chia 2 cửa) under the funnel, running rearwards above the sacks
    const ob = BG.box; mesh(roundedBox(ob.x1 - ob.x0, ob.y1 - ob.y0, ob.z1 - ob.z0, 0.02), skin, [(ob.x0 + ob.x1) / 2, (ob.y0 + ob.y1) / 2, (ob.z0 + ob.z1) / 2], null, shell);
    rod([BG.sx, T.y0 - 0.15, T.z1 - 0.05], [BG.sx, ob.y1 - 0.02, ob.z0 + 0.12], 0.07, skin, shell, 14);                                       // chute from the funnel
    // spare empty sacks, folded, on the floor
    mesh(roundedBox(0.42, 0.07, 0.3, 0.02), sackM, [0.5, ry + 0.035, 1.68], [0, 0.15, 0], shell); }
  // feeder housing top cover (shell)
  const F = MC.feed, fLen = Math.hypot(F.z1 - F.z0, F.y1 - F.y0), fAng = Math.atan2(F.y1 - F.y0, F.z1 - F.z0);
  const fTop = mesh(box(F.w + 0.04, 0.03, fLen), skin, [0, 0, 0], null, shell); fTop.position.set(F.x, (F.y0 + F.y1) / 2 + F.h, (F.z0 + F.z1) / 2); fTop.rotation.x = -fAng;
  // header lift cylinder
  rod([F.x + 0.25, 0.62, -0.5], [F.x + 0.25, 0.68, -1.25], 0.035, paint('#c8a030', 0.4, 0.6), shell);
  // ============ TRACKS ============
  const trk = P('tracks');
  const rub = paint('#24262a', 0.9, 0), steelD = paint('#4b5058', 0.5, 0.6), steelL = paint('#8a9099', 0.4, 0.7);
  const TK = MC.track, lp = hullLoop(TK.circles, 150); A.trackLoop = lp;
  A.lugs = [];
  for (const sx of [-1, 1]) {
    const xc = sx * TK.x, x0 = xc - TK.w / 2, x1 = xc + TK.w / 2;
    mesh(sweepLoop(lp.pts, x0, x1, 0.045), rub, [0, 0, 0], null, trk);
    // lugs (chevrons) — instanced, placed every frame along the loop
    const lg = merge([tr(box(TK.w * 0.5, 0.035, 0.05), [-TK.w * 0.23, 0, 0], [0, 0.35, 0]), tr(box(TK.w * 0.5, 0.035, 0.05), [TK.w * 0.23, 0, 0], [0, -0.35, 0])]);
    const im = new THREE.InstancedMesh(lg, rub, TK.lugN); im.position.x = xc; im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; trk.add(im); A.lugs.push(im);
    // side frame between the rollers
    mesh(box(0.06, 0.2, 1.75), steelD, [xc - sx * 0.02, 0.3, -0.03], null, trk);
    mesh(box(0.012, 0.13, 1.5), steelL, [xc + sx * (TK.w / 2 + 0.012), 0.33, -0.03], null, trk);                                  // outer guard plate
    for (const z of [-0.6, -0.1, 0.4]) mesh(cyl(0.035, 0.035, 0.014, 14), steelD, [xc + sx * (TK.w / 2 + 0.02), 0.33, z], [0, 0, Math.PI / 2], trk);   // holes in the guard
    rod([xc, 0.42, -1.02], [xc, 0.42, -0.65], 0.03, steelD, trk, 8); rod([xc, 0.32, 0.98], [xc, 0.32, 0.62], 0.03, steelD, trk, 8);    // axle arms
    mesh(cyl(0.022, 0.022, 0.3, 10), paint('#c8a030', 0.4, 0.6), [xc, 0.36, 0.72], [Math.PI / 2, 0, 0], trk);                       // idler tension cylinder
    // sprocket (front, drive), idler (rear), bottom rollers, carrier roller
    const spin = [];
    const wheelG = (r, teeth) => { const w = new THREE.Group(); mesh(cyl(r, r, TK.w * 0.55, 24), steelD, [0, 0, 0], [0, 0, Math.PI / 2], w); mesh(cyl(r * 0.45, r * 0.45, TK.w * 0.62, 16), steelL, [0, 0, 0], [0, 0, Math.PI / 2], w);
      for (let k = 0; k < (teeth || 6); k++) { const a = k / (teeth || 6) * Math.PI * 2; mesh(box(TK.w * 0.58, teeth ? 0.05 : 0.03, teeth ? 0.06 : r * 0.9), teeth ? steelD : steelL, [0, Math.cos(a) * (teeth ? r : r * 0.5), Math.sin(a) * (teeth ? r : r * 0.5)], [a, 0, 0], w); }
      return w; };
    for (const [z, y, r, teeth] of TK.wheels) { const w = wheelG(r, teeth); w.position.set(xc, y, z); trk.add(w); spin.push({ w, r }); }
    (A.trackWheels = A.trackWheels || []).push(...spin);
  }
  // ============ WHEELS (thought-experiment variant for the "sink" scene) ============
  const wh = P('wheels'); wh.visible = false; A.wheels = [];
  const tyre = paint('#202226', 0.9, 0), rimM = paint('#c9a43a', 0.45, 0.5);
  for (const [x, z] of [[-0.85, -0.95], [0.85, -0.95], [-0.85, 0.95], [0.85, 0.95]]) {
    const w = new THREE.Group(); w.position.set(x, 0.55, z); wh.add(w);
    mesh(new THREE.TorusGeometry(0.42, 0.14, 10, 26), tyre, [0, 0, 0], [0, Math.PI / 2, 0], w).scale.set(1, 1, 1.4);
    mesh(cyl(0.3, 0.3, 0.26, 18), rimM, [0, 0, 0], [0, 0, Math.PI / 2], w);
    for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2; mesh(box(0.34, 0.05, 0.08), tyre, [0, Math.cos(a) * 0.55, Math.sin(a) * 0.55], [a, 0, 0], w); }
    A.wheels.push(w);
  }
  // ============ HEADER: pan (platform, walls, dividers) ============
  const H = MC.head, pan = P('pan');
  const panM = paint('#6f767e', 0.5, 0.45), panM2 = paint('#d9dcd6', 0.4, 0.15), divM = paint('#e6c34a', 0.4, 0.2);
  // floor: slopes up from the knife to the back wall
  { const fl = mesh(box(H.x1 - H.x0, 0.02, H.zb - H.zk), panM, [0, 0, 0], null, pan); fl.position.set((H.x0 + H.x1) / 2, (H.yk + 0.025 + H.yb) / 2, (H.zk + H.zb) / 2); fl.rotation.x = -Math.atan2(H.yb - (H.yk + 0.025), H.zb - H.zk); fl.scale.z = Math.hypot(H.yb - H.yk - 0.025, H.zb - H.zk) / (H.zb - H.zk); }
  // back wall with the feeder opening
  const bw = (x0, x1) => mesh(box(x1 - x0, 0.75, 0.03), panM2, [(x0 + x1) / 2, H.yb + 0.37, H.zb], null, pan);
  bw(H.x0, F.x - F.w / 2); bw(F.x + F.w / 2, H.x1);
  mesh(box(F.w, 0.75 - F.h - 0.1, 0.03), panM2, [F.x, H.yb + 0.1 + F.h + (0.75 - F.h - 0.1) / 2, H.zb], null, pan);
  // side walls with pointed crop dividers
  A.panSideL = new THREE.Group(); pan.add(A.panSideL);
  for (const x of [H.x0, H.x1]) {
    const par = x === H.x0 ? A.panSideL : pan;
    mesh(sideExtrude([[H.zk - 0.05, H.yk - 0.02], [H.zb, H.yb - 0.02], [H.zb, H.yb + 0.78], [H.zk + 0.15, H.yb + 0.6], [H.zk - 0.05, H.yk + 0.3]], x - 0.015, x + 0.015, 0.005), panM2, [0, 0, 0], null, par);
    mesh(sideExtrude([[H.zk - 0.42, H.yk + 0.05], [H.zk - 0.05, H.yk - 0.03], [H.zk - 0.05, H.yk + 0.32]], x - 0.035, x + 0.035, 0.01), divM, [0, 0, 0], null, par);
    rod([x, H.yk + 0.3, H.zk - 0.06], [x, H.yk + 0.62, H.zk + 0.3], 0.014, panM, par, 6);                                     // divider rod (thanh rẽ lúa)
    for (const zz of [H.zk + 0.2, H.zk + 0.45]) mesh(box(0.045, 0.5, 0.03), panM, [x + (x < 0 ? -0.02 : 0.02), H.yb + 0.25, zz], null, par);   // side wall ribs
  }
  // top beam over the back wall + reel support arms
  mesh(box(H.x1 - H.x0 + 0.06, 0.08, 0.08), panM, [(H.x0 + H.x1) / 2, H.yb + 0.78, H.zb], null, pan);
  const R = MC.reel;
  for (const x of [H.x0 - 0.04, H.x1 + 0.04]) { rod([x, H.yb + 0.78, H.zb], [x, R.y + 0.05, R.z], 0.03, panM, pan); }
  // ============ CUTTER BAR: fixed guards (ngón chắn) + reciprocating knife (lưỡi dao) ============
  const cut = P('cutter');
  const guardM = paint('#5b6168', 0.35, 0.75), knifeM = paint('#e9edf0', 0.2, 0.9), barM = paint('#3d4248', 0.5, 0.6);
  const nG = Math.round((H.x1 - H.x0 - 0.04) / H.pitch);
  { const gs = []; for (let i = 0; i < nG; i++) { const x = H.x0 + 0.04 + (i + 0.5) * H.pitch;
      const s = new THREE.Shape(); s.moveTo(-0.0, 0); s.lineTo(0.022, -0.02); s.lineTo(0.016, -0.12); s.lineTo(0, -0.15); s.lineTo(-0.016, -0.12); s.lineTo(-0.022, -0.02); s.lineTo(0, 0);
      const gg = new THREE.ExtrudeGeometry(s, { depth: 0.012, bevelEnabled: false }); gg.rotateX(Math.PI / 2); gg.translate(x, H.yk - 0.012, H.zk + 0.01);   // finger below the knife
      gs.push(gg); const top = new THREE.ExtrudeGeometry(s, { depth: 0.008, bevelEnabled: false }); top.scale(0.8, 0.55, 1); top.rotateX(Math.PI / 2); top.translate(x, H.yk + 0.016, H.zk + 0.01); gs.push(top); }
    mesh(merge(gs), guardM, [0, 0, 0], null, cut); }
  mesh(box(H.x1 - H.x0, 0.03, 0.05), barM, [(H.x0 + H.x1) / 2, H.yk - 0.02, H.zk + 0.035], null, cut);    // cutter-bar beam
  const knife = new THREE.Group(); cut.add(knife); A.knife = knife;
  { const ks = []; for (let i = 0; i < nG; i++) { const x = H.x0 + 0.04 + (i + 0.5) * H.pitch;
      const s = new THREE.Shape(); s.moveTo(-0.037, 0); s.lineTo(0.037, 0); s.lineTo(0.009, -0.075); s.lineTo(-0.009, -0.075); s.lineTo(-0.037, 0);
      const kg = new THREE.ExtrudeGeometry(s, { depth: 0.004, bevelEnabled: false }); kg.rotateX(Math.PI / 2); kg.translate(x, H.yk + 0.004, H.zk + 0.012); ks.push(kg); }
    mesh(merge(ks), knifeM, [0, 0, 0], null, knife);
    mesh(box(H.x1 - H.x0 - 0.02, 0.008, 0.018), barM, [(H.x0 + H.x1) / 2, H.yk + 0.004, H.zk + 0.02], null, knife); }
  // knife drive (wobble box at the left end)
  mesh(roundedBox(0.12, 0.14, 0.14, 0.02), barM, [H.x0 - 0.08, H.yk + 0.08, H.zk + 0.1], null, cut);
  // ============ REEL (guồng gạt): 5 bats with tines that stay pointing down (cam-controlled) ============
  const reel = P('reel');
  const reelM = paint('#e0b23a', 0.45, 0.3), tineM = paint('#30353b', 0.6, 0.2), reelS = paint('#7a8189', 0.4, 0.6);
  const spider = new THREE.Group(); spider.position.set(0, R.y, R.z); reel.add(spider); A.reelSpider = spider;
  mesh(cyl(0.035, 0.035, R.x1 - R.x0 + 0.1, 10), reelS, [(R.x0 + R.x1) / 2, 0, 0], [0, 0, Math.PI / 2], spider);
  for (const x of [R.x0, (R.x0 + R.x1) / 2, R.x1]) for (let k = 0; k < R.nBat; k++) { const a = k / R.nBat * Math.PI * 2; rod([x, 0, 0], [x, Math.cos(a) * R.r, Math.sin(a) * R.r], 0.016, reelS, spider, 6); }
  for (const x of [R.x0, (R.x0 + R.x1) / 2, R.x1]) { const ring = mesh(new THREE.TorusGeometry(R.r, 0.012, 4, R.nBat), reelS, [x, 0, 0], [0, Math.PI / 2, 0], spider); ring.rotation.z = Math.PI / 2; }
  A.bats = [];
  { const tg = []; for (let i = 0; i <= 18; i++) { const x = R.x0 + (R.x1 - R.x0) * i / 18; tg.push(rodG([x, 0, 0], [x, -0.17, -0.025], 0.006, 4), rodG([x, -0.17, -0.025], [x, -0.23, 0.0], 0.006, 4)); } const tines = merge(tg);
    for (let k = 0; k < R.nBat; k++) { const b = new THREE.Group(); reel.add(b); mesh(cyl(0.024, 0.024, R.x1 - R.x0, 8), reelM, [(R.x0 + R.x1) / 2, 0, 0], [0, 0, Math.PI / 2], b); mesh(tines, tineM, [0, 0, 0], null, b); A.bats.push(b); } }
  // ============ CROSS AUGER (vít tải ngang): two opposite flights pushing to the feeder mouth ============
  const aug = P('auger'); const AU = MC.aug;
  const augM = paint('#9aa1a8', 0.35, 0.7), flM = paint('#cfd5da', 0.3, 0.8);
  const augRot = new THREE.Group(); augRot.position.set(0, AU.y, AU.z); aug.add(augRot); A.auger = augRot;
  mesh(cyl(AU.r0, AU.r0, H.x1 - H.x0 - 0.06, 18), augM, [(H.x0 + H.x1) / 2, 0, 0], [0, 0, Math.PI / 2], augRot);
  mesh(flightG(H.x0 + 0.04, F.x - F.w / 2 + 0.02, AU.r0, AU.r1, AU.p, 1), flM, [0, 0, 0], null, augRot);
  mesh(flightG(H.x1 - 0.04, F.x + F.w / 2 - 0.02, AU.r0, AU.r1, AU.p, -1), flM, [0, 0, 0], null, augRot);
  for (let k = 0; k < 4; k++) { const a = k / 4 * Math.PI * 2; for (const dx of [-0.15, 0.0, 0.15]) rod([F.x + dx, 0, 0], [F.x + dx, Math.cos(a) * AU.r1 * 1.05, Math.sin(a) * AU.r1 * 1.05], 0.009, augM, augRot, 5); }   // retractable fingers
  // ============ FEEDER (băng xích cào): housing sides + chain with slats ============
  const fed = P('feeder');
  const fM = paint('#b9bec4', 0.45, 0.35), chainM = paint('#3a3f45', 0.5, 0.7), slatM = paint('#e8a33a', 0.4, 0.4);
  const fg = new THREE.Group(); fg.position.set(F.x, F.y0, F.z0); fg.rotation.x = -fAng; fed.add(fg); A.feederFrame = fg;    // local: +z along the incline, y up from the floor
  for (const sx of [-1, 1]) mesh(box(0.02, F.h, fLen), fM, [sx * F.w / 2, F.h / 2, fLen / 2], null, fg);
  mesh(box(F.w, 0.02, fLen), fM, [0, 0, fLen / 2], null, fg);
  A.feedLoop = { len: 2 * fLen + Math.PI * 0.16, L: fLen };
  for (const z of [0.08, fLen - 0.08]) mesh(cyl(0.07, 0.07, F.w - 0.06, 14), chainM, [0, 0.1, z], [0, 0, Math.PI / 2], fg);
  for (const sx of [-1, 1]) for (const yy of [0.03, 0.17]) mesh(box(0.025, 0.012, fLen - 0.16), chainM, [sx * (F.w / 2 - 0.06), yy, fLen / 2], null, fg);
  A.slats = new THREE.InstancedMesh(box(F.w - 0.1, 0.025, 0.03), slatM, 16); A.slats.castShadow = true; A.slats.frustumCulled = false; fg.add(A.slats);
  // ============ THRESHING DRUM (trống răng đinh, dọc trục) + CONCAVE (lưới cong) ============
  const D = MC.drum, drum = P('drum');
  const drM = paint('#8c949c', 0.35, 0.75), spM = paint('#e9ecef', 0.25, 0.9), barD = paint('#5a6168', 0.45, 0.7);
  const dr = new THREE.Group(); dr.position.set(D.x, D.y, 0); drum.add(dr); A.drum = dr;
  mesh(cyl(D.rc, D.rc, D.z1 - D.z0, 20), drM, [0, 0, (D.z0 + D.z1) / 2], [Math.PI / 2, 0, 0], dr);
  { const sp = [], bars = []; const nb = 6, ns = 11;
    for (let b = 0; b < nb; b++) for (let i = 0; i < ns; i++) { const z = D.z0 + 0.18 + (D.z1 - D.z0 - 0.25) * i / (ns - 1), a = b / nb * Math.PI * 2 + i * 0.13 + (b % 2) * 0.05;
      sp.push(rodG([Math.cos(a) * (D.rc + 0.02), Math.sin(a) * (D.rc + 0.02), z], [Math.cos(a) * D.r, Math.sin(a) * D.r, z], 0.011, 6)); }
    for (let b = 0; b < nb; b++) { const pts = []; for (let i = 0; i < 2; i++) { const z = D.z0 + 0.18 + (D.z1 - D.z0 - 0.25) * i, a = b / nb * Math.PI * 2 + i * 0.13 * (ns - 1) + (b % 2) * 0.05; pts.push([Math.cos(a) * (D.rc + 0.015), Math.sin(a) * (D.rc + 0.015), z]); } bars.push(rodG(pts[0], pts[1], 0.022, 6)); }
    mesh(merge(sp), spM, [0, 0, 0], null, dr); mesh(merge(bars), barD, [0, 0, 0], null, dr); }
  mesh(flightG(0, 0.18, D.rc * 0.6, D.r * 0.95, 0.3, 1), spM, [0, 0, D.z0], [0, -Math.PI / 2, 0], dr);   // infeed impeller at the front
  mesh(new THREE.ConeGeometry(D.rc, 0.16, 18), drM, [0, 0, D.z0 - 0.02], [-Math.PI / 2, 0, 0], dr);
  const conc = P('concave'); const cM = paint('#7c848d', 0.4, 0.7);
  { const gs = []; const a0 = -Math.PI * 0.92, a1 = -Math.PI * 0.08;
    for (let i = 0; i <= 15; i++) { const z = D.z0 + 0.05 + (D.z1 - D.z0 - 0.1) * i / 15; const tg = new THREE.TorusGeometry(D.rg, 0.008, 4, 18, a1 - a0); tg.rotateZ(a0); tg.translate(D.x, D.y, z); gs.push(tg); }
    for (let k = 0; k <= 12; k++) { const a = a0 + (a1 - a0) * k / 12; gs.push(rodG([D.x + Math.cos(a) * D.rg, D.y + Math.sin(a) * D.rg, D.z0 + 0.05], [D.x + Math.cos(a) * D.rg, D.y + Math.sin(a) * D.rg, D.z1 - 0.05], 0.006, 4)); }
    mesh(merge(gs), cM, [0, 0, 0], null, conc); }
  // top cover of the drum (inner, shown with the drum in cutaways as a dim half shell) — part of the shell skin above
  // ============ SIEVE (sàng lắc, 2 lớp) ============
  const S = MC.sieve, sv = P('sieve');
  const svF = paint('#8e969e', 0.4, 0.6);
  const holes = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#c8ced4'; c.fillRect(0, 0, w, h); c.fillStyle = '#000'; for (let y = 8; y < h; y += 16) for (let x = 8 + ((y / 16) % 2) * 8; x < w; x += 16) { c.beginPath(); c.arc(x, y, 4.6, 0, 7); c.fill(); } }, [5, 8]);
  const sieveDeckM = M({ color: '#d8dde2', map: holes, alphaMap: holes, alphaTest: 0.5, roughness: 0.35, metalness: 0.7, side: THREE.DoubleSide });
  const svG = new THREE.Group(); sv.add(svG); A.sieve = svG;
  const sw = S.x1 - S.x0, sl = S.z1 - S.z0;
  for (const x of [S.x0, S.x1]) mesh(box(0.02, 0.12, sl), svF, [x, S.y, (S.z0 + S.z1) / 2], null, svG);
  mesh(box(sw, 0.1, 0.02), svF, [(S.x0 + S.x1) / 2, S.y - 0.01, S.z0], null, svG);
  { const lv = []; for (let i = 0; i < 26; i++) lv.push(tr(box(sw - 0.04, 0.004, 0.035), [(S.x0 + S.x1) / 2, S.y + 0.04, S.z0 + 0.05 + i * (sl - 0.1) / 25], [-0.5, 0, 0])); mesh(merge(lv), svF, [0, 0, 0], null, svG); }   // upper louvre deck
  mesh(new THREE.PlaneGeometry(sw - 0.04, sl - 0.06), sieveDeckM, [(S.x0 + S.x1) / 2, S.y - 0.05, (S.z0 + S.z1) / 2], [-Math.PI / 2, 0, 0], svG);                                                // lower deck with holes
  // pitman arm (tay biên) at the rear end
  A.pitman = rod([S.x0 - 0.04, S.y - 0.02, S.z1 - 0.1], [S.x0 - 0.04, S.y - 0.2, S.z1 + 0.05], 0.015, svF, sv);
  // ============ FAN (quạt) ============
  const FN = MC.fan, fan = P('fan');
  const fanH = paint('#9ba3ab', 0.45, 0.5), bladeM = paint('#d6dbe0', 0.3, 0.7);
  { const hs = new THREE.CylinderGeometry(FN.rh, FN.rh, FN.x1 - FN.x0, 24, 1, true, Math.PI * 0.0, Math.PI * 1.45); const h = mesh(hs, fanH, [(FN.x0 + FN.x1) / 2, FN.y, FN.z], [0, 0, Math.PI / 2], fan); h.material.side = THREE.DoubleSide; h.rotation.x = Math.PI * 0.62; }
  const fr = new THREE.Group(); fr.position.set(0, FN.y, FN.z); fan.add(fr); A.fan = fr;
  mesh(cyl(0.03, 0.03, FN.x1 - FN.x0 + 0.06, 10), fanH, [(FN.x0 + FN.x1) / 2, 0, 0], [0, 0, Math.PI / 2], fr);
  for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; const bl = mesh(box(FN.x1 - FN.x0 - 0.06, 0.012, FN.r - 0.04), bladeM, [(FN.x0 + FN.x1) / 2, 0, 0], null, fr); bl.rotation.x = a; bl.geometry = bl.geometry.clone().translate(0, 0, (FN.r - 0.04) / 2 + 0.035); }
  // ============ CLEAN-GRAIN AUGER + ELEVATOR (vít tải lúa lên bồn) ============
  const LF = MC.lift, lift = P('lift');
  const tubeM = M({ color: '#b8c4cc', roughness: 0.2, metalness: 0.3, transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide });
  const flL = paint('#e6eaee', 0.3, 0.8);
  mesh(cyl(LF.r, LF.r, LF.x1 - LF.x0, 16, true), tubeM, [(LF.x0 + LF.x1) / 2, LF.y0, LF.z], [0, 0, Math.PI / 2], lift, false);
  mesh(cyl(LF.r, LF.r, LF.y1 - LF.y0, 16, true), tubeM, [LF.x1, (LF.y0 + LF.y1) / 2, LF.z], null, lift, false);
  rod([LF.x1, LF.y1, LF.z], [LF.x1 + 0.22, LF.y1 - 0.05, LF.z], LF.r * 0.9, tubeM, lift, 12);   // spout into the hopper
  const lh = new THREE.Group(); lh.position.set(0, LF.y0, LF.z); lift.add(lh); A.liftH = lh;
  mesh(flightG(LF.x0, LF.x1, 0.012, LF.r * 0.85, 0.12, 1), flL, [0, 0, 0], null, lh);
  const lv = new THREE.Group(); lv.position.set(LF.x1, 0, LF.z); lift.add(lv); A.liftV = lv;
  { const fgv = flightG(LF.y0, LF.y1, 0.012, LF.r * 0.85, 0.13, 1); fgv.rotateZ(Math.PI / 2); mesh(fgv, flL, [0, 0, 0], null, lv); }
  // ============ RETURNS (vít tải hồi): trough at the sieve end → inclined tube back to the drum front ============
  const RT = MC.ret, ret = P('returns');
  mesh(cyl(RT.r, RT.r, RT.x1 - RT.x0, 14, true), tubeM.clone(), [(RT.x0 + RT.x1) / 2, RT.y0, RT.z0], [0, 0, Math.PI / 2], ret, false);
  { const a = [RT.x0, RT.y0, RT.z0], b = [RT.x0, RT.y1, RT.z1]; const t = rod(a, b, RT.r, tubeM.clone(), ret, 14); t.castShadow = false;
    const rh = new THREE.Group(); ret.add(rh); between(rh, a, b); A.retTube = rh; const L = Math.hypot(b[1] - a[1], b[2] - a[2]);
    const fl = flightG(-L / 2, L / 2, 0.01, RT.r * 0.85, 0.11, 1); fl.rotateZ(Math.PI / 2); A.retFlight = mesh(fl, flL.clone(), [0, 0, 0], null, rh); }
  // ============ HOPPER FILL (inside the hopper) ============
  const tk = P('tank');
  const fillM = M({ color: '#e0b040', roughness: 0.85, metalness: 0 });
  const fillG = new THREE.Group(); fillG.position.set((T.x0 + T.x1) / 2, T.y0 + 0.02, (T.z0 + T.z1) / 2); tk.add(fillG); A.fill = fillG;
  const fb = mesh(box(T.x1 - T.x0 - 0.08, 1, T.z1 - T.z0 - 0.08), fillM, [0, 0.5, 0], null, fillG); A.fillBox = fb;
  const heap = mesh(new THREE.ConeGeometry(0.3, 0.12, 20), fillM, [0, 1.06, 0], null, fillG); heap.scale.set(1.1, 1, 1.0); A.fillHeap = heap;
  { const gw = new THREE.BoxGeometry(T.x1 - T.x0 - 0.02, T.y1 - T.y0 - 0.02, T.z1 - T.z0 - 0.02);
    const gm = new THREE.MeshBasicMaterial({ color: '#bcd6ee', transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide });
    const gb = new THREE.Mesh(gw, gm); gb.position.set((T.x0 + T.x1) / 2, (T.y0 + T.y1) / 2, (T.z0 + T.z1) / 2); gb.renderOrder = 2; tk.add(gb);
    const ge = new THREE.LineSegments(new THREE.EdgesGeometry(gw), new THREE.LineBasicMaterial({ color: '#f4f8ff' })); ge.position.copy(gb.position); tk.add(ge);
    for (const [dx, dy] of [[0.006, 0], [0, 0.006], [-0.006, 0], [0, -0.006]]) { const e2 = ge.clone(); e2.position.x += dx; e2.position.y += dy; tk.add(e2); }
    A.tankGlass = [gb, ge]; }
  // ============ CUTAWAY HOUSING (vỏ cắt dọc): floor / grain pan, back wall, cut edges — only in the inside scenes ============
  { const hs = P('housing'), Bd = MC.body, xw = 0.31, floorM = paint('#3b4047', 0.7, 0.3), wallM = paint('#4a5058', 0.75, 0.25), cutM = M({ color: '#ff8a2a', roughness: 0.5, emissive: '#ff6a00', emissiveIntensity: 0.45 });
    const zl = Bd.z1 - Bd.z0, zc = (Bd.z0 + Bd.z1) / 2;
    mesh(box(xw - Bd.x0, 0.03, zl), floorM, [(Bd.x0 + xw) / 2, Bd.y0 + 0.015, zc], null, hs);                       // floor (khay hứng)
    A.backLo = mesh(box(0.025, 1.4 - Bd.y0, zl), wallM, [xw, (Bd.y0 + 1.4) / 2, zc], null, hs);                       // back wall, lower
    A.backHi = mesh(box(0.025, Bd.y1 - 1.4, zl), wallM, [xw, (1.4 + Bd.y1) / 2, zc], null, hs);                       // back wall, upper
    mesh(box(xw - Bd.x0, 0.06, 0.03), wallM, [(Bd.x0 + xw) / 2, Bd.y0 + 0.03, Bd.z0], null, hs);                       // low end lips
    mesh(box(xw - Bd.x0, 0.06, 0.03), wallM, [(Bd.x0 + xw) / 2, Bd.y0 + 0.03, Bd.z1], null, hs);
    mesh(box(0.025, 0.1, zl), wallM, [Bd.x0, Bd.y0 + 0.05, zc], null, hs);                                            // near side: cut low
    const ce = (a, b) => { const o = rod(a, b, 0.016, cutM, hs, 6); o.castShadow = false; };
    ce([Bd.x0, Bd.y0 + 0.1, Bd.z0], [Bd.x0, Bd.y0 + 0.1, Bd.z1]);                                                     // orange cut edges
    ce([Bd.x0, Bd.y0 + 0.1, Bd.z0], [Bd.x0, Bd.y1 - 0.2, Bd.z0]); ce([Bd.x0, Bd.y0 + 0.1, Bd.z1], [Bd.x0, 1.78, Bd.z1]);
    A.cutBack = new THREE.Group(); hs.add(A.cutBack); const cb = (a, b) => { const o = rod(a, b, 0.016, cutM, A.cutBack, 6); o.castShadow = false; };
    cb([xw, Bd.y1, Bd.z0], [xw, Bd.y1, Bd.z1]); cb([xw, Bd.y0, Bd.z1], [xw, Bd.y1, Bd.z1]); cb([xw, Bd.y0, Bd.z0], [xw, Bd.y1, Bd.z0]);
    hs.visible = false; }
  // ============ BAGGING (đóng bao): 2 outlets with hoop + hooks, diverter lever, 2 hanging sacks, the bagging worker ============
  { const unl = P('unload'), BG = MC.bag, ob = BG.box;
    const steel = paint('#8e959c', 0.4, 0.7), dk = paint('#33383e', 0.5, 0.5);
    const sackM2 = M({ color: '#ffffff', map: SACK_TEX, roughness: 0.85, metalness: 0, side: THREE.DoubleSide });
    const grainTop = M({ color: '#e2b23e', roughness: 0.9, metalness: 0 });
    A.sacks = [];
    for (const z of BG.sz) {
      mesh(cyl(0.075, 0.075, ob.y0 - BG.spY + 0.02, 16, true), steel, [BG.sx, (ob.y0 + BG.spY) / 2, z], null, unl).material.side = THREE.DoubleSide;   // outlet tube
      mesh(new THREE.TorusGeometry(BG.Rm + 0.01, 0.009, 6, 24), dk, [BG.sx, BG.mouth + 0.005, z], [Math.PI / 2, 0, 0], unl);                         // hoop
      for (let k = 0; k < 4; k++) { const a = k / 4 * Math.PI * 2 + Math.PI / 4, hx = BG.sx + Math.cos(a) * (BG.Rm + 0.01), hz = z + Math.sin(a) * (BG.Rm + 0.01);
        rod([BG.sx + Math.cos(a) * 0.075, ob.y0 + 0.01, z + Math.sin(a) * 0.075], [hx, BG.mouth + 0.01, hz], 0.006, dk, unl, 5);                    // hoop stays
        rod([hx, BG.mouth + 0.01, hz], [hx + Math.cos(a) * 0.02, BG.mouth - 0.035, hz + Math.sin(a) * 0.02], 0.005, steel, unl, 5); }             // sack hooks
      const g = sackGeo(); sackShape(g, 0, 0, BG.mouth - BG.floor, BG.R, BG.Rm);
      const sm_ = mesh(g, sackM2, [BG.sx, BG.floor, z], null, unl);
      const top = mesh(new THREE.CircleGeometry(1, 20), grainTop, [BG.sx, BG.floor + 0.2, z], [-Math.PI / 2, 0, 0], unl, false);
      A.sacks.push({ mesh: sm_, g, top, z });
    }
    // diverter lever (cần gạt): pivot on the outlet box, handle towards the worker (−x); swings in z between the outlets
    const lv = new THREE.Group(); lv.position.set(BG.sx, ob.y1 + 0.02, (BG.sz[0] + BG.sz[1]) / 2); unl.add(lv); A.lever = lv;
    mesh(cyl(0.03, 0.03, 0.06, 12), dk, [0, 0, 0], [0, 0, Math.PI / 2], lv);
    rod([0, 0, 0], [-0.25, 0.1, 0], 0.012, dk, lv, 8); mesh(cyl(0.02, 0.02, 0.1, 10), knobRed(), [-0.28, 0.11, 0], [0, 0, Math.PI / 2 - 0.4], lv);   // rotation.z tilts it over to the far side (+x) when nobody holds it
    // falling sack (tied) — posed by the scene
    { const g = sackGeo(); sackShape(g, 1, 1, BG.mouth - BG.floor, BG.R, BG.Rm); A.fallSack = mesh(g, sackM2, [0, 0, 0], null, unl); A.fallSack.visible = false; A.sackLieGeo = g; }
    // the bagging worker (người đóng bao): posed per frame in his own frame (forward −z), standing on the platform facing the outlets (+x)
    const wk = buildPerson({ shirt: '#5d7f9a', pants: '#2c3036', hat: 'non', part: 'unload', sleeve: 'long', barefoot: false, belt: true, hairBack: true });
    wk.group.position.set(BG.wk[0], BG.floor, BG.wk[1]); wk.group.rotation.y = -Math.PI / 2; unl.add(wk.group); A.bagger = wk; }
  // ============ ENGINE (động cơ dầu, 4 xi lanh, đặt ngang dưới cabin) ============
  const eng = P('engine'); const EN = MC.engine;
  const blockM = paint('#55606a', 0.5, 0.55), headM = paint('#3d464e', 0.45, 0.6), cover = paint('#c43c2c', 0.4, 0.3), radM = paint('#2a2e33', 0.6, 0.3), alu = paint('#b9c0c6', 0.3, 0.8);
  mesh(roundedBox(EN.L, 0.3, 0.3, 0.03), blockM, [EN.x, EN.y, EN.z], null, eng);
  mesh(roundedBox(EN.L * 0.96, 0.12, 0.28, 0.02), headM, [EN.x, EN.y + 0.21, EN.z], null, eng);
  mesh(roundedBox(EN.L * 0.85, 0.07, 0.2, 0.03), cover, [EN.x, EN.y + 0.3, EN.z], null, eng);
  for (let k = 0; k < 4; k++) { const x = EN.x - EN.L * 0.36 + k * EN.L * 0.24; rod([x, EN.y + 0.24, EN.z - 0.15], [x, EN.y + 0.12, EN.z - 0.24], 0.022, alu, eng, 8); mesh(cyl(0.016, 0.016, 0.06, 8), alu, [x, EN.y + 0.36, EN.z + 0.04], null, eng); }
  mesh(box(EN.L * 0.9, 0.06, 0.06), alu, [EN.x, EN.y + 0.12, EN.z - 0.27], null, eng);                // intake manifold
  mesh(roundedBox(EN.L * 0.9, 0.12, 0.26, 0.04), blockM, [EN.x, EN.y - 0.2, EN.z], null, eng);        // oil pan
  mesh(new THREE.SphereGeometry(0.09, 14, 10), alu, [EN.x + 0.1, EN.y + 0.15, EN.z + 0.24], null, eng);   // turbo
  mesh(box(0.06, 0.48, 0.62), radM, [EN.x + EN.L / 2 + 0.16, EN.y + 0.05, EN.z], null, eng);          // radiator (right side)
  const efan = new THREE.Group(); efan.position.set(EN.x + EN.L / 2 + 0.08, EN.y + 0.05, EN.z); eng.add(efan); A.engFan = efan;
  for (let k = 0; k < 6; k++) { const b = mesh(box(0.01, 0.2, 0.07), alu, [0, 0.1, 0], [0.4, 0, 0], efan); b.geometry = b.geometry.clone().translate(0, 0.1, 0); b.position.set(0, 0, 0); b.rotation.set(k / 6 * Math.PI * 2, 0, 0.35); }
  // crank pulley (left end) + jackshaft to the left side of the machine
  const J = MC.belt.J;
  const crank = new THREE.Group(); crank.position.set(EN.x - EN.L / 2 - 0.05, J.y, J.z); eng.add(crank); A.crank = crank;
  mesh(cyl(0.12, 0.12, 0.05, 20), alu, [0, 0, 0], [0, 0, Math.PI / 2], crank); for (let k = 0; k < 4; k++) mesh(box(0.06, 0.2, 0.025), headM, [0, 0, 0], [k * Math.PI / 4, 0, 0], crank);
  // ============ BELTS + PULLEYS (left side plane, x = MC.belt.x) and hydraulic lines ============
  const bel = P('belts'); A.belts = []; A.pulleys = [];
  const BL = MC.belt;
  const js = new THREE.Group(); js.position.set(0, J.y, J.z); bel.add(js); A.jack = js;
  mesh(cyl(0.025, 0.025, EN.x - EN.L / 2 - 0.05 - BL.x, 10), alu, [(EN.x - EN.L / 2 - 0.05 + BL.x) / 2, 0, 0], [0, 0, Math.PI / 2], js);
  const pulleyMesh = (p) => { const w = new THREE.Group(); w.position.set(BL.x - (p.dx || 0), p.y, p.z); bel.add(w);
    mesh(cyl(p.r, p.r, 0.035, 26), alu, [0, 0, 0], [0, 0, Math.PI / 2], w); mesh(cyl(p.r * 0.35, p.r * 0.35, 0.05, 12), headM, [0, 0, 0], [0, 0, Math.PI / 2], w);
    for (let k = 0; k < 3; k++) mesh(box(0.012, p.r * 1.6, 0.02), headM, [-0.02, 0, 0], [k * Math.PI / 3, 0, 0], w);
    A.pulleys.push({ w, r: p.r, id: p.id }); return w; };
  for (const p of BL.pulleys) pulleyMesh(p);
  const dashTex = canvasTex(64, 8, (c, w, h) => { c.fillStyle = '#2b2b2b'; c.fillRect(0, 0, w, h); c.fillStyle = '#4a4a4a'; c.fillRect(0, 0, w / 2, h); }, [1, 1]);
  for (const b of BL.belts) {
    const pa = BL.pulleys.find((q) => q.id === b[0]), pb = BL.pulleys.find((q) => q.id === b[1]);
    const pts = beltLoop([pa.z, pa.y, pa.r + 0.01], [pb.z, pb.y, pb.r + 0.01]);
    const x = BL.x - (pb.dx || pa.dx || 0);
    const curve = new THREE.CatmullRomCurve3(pts.map(([z, y]) => new THREE.Vector3(x, y, z)), true);
    const tex = dashTex.clone(); tex.needsUpdate = true; tex.wrapS = THREE.RepeatWrapping; const L = curve.getLength(); tex.repeat.set(Math.round(L / 0.08), 1);
    const mat = M({ color: '#ffffff', map: tex, roughness: 0.7, metalness: 0, emissive: '#000000' });
    const tm = mesh(new THREE.TubeGeometry(curve, Math.max(40, Math.round(L * 40)), 0.013, 4, true), mat, [0, 0, 0], null, bel);
    A.belts.push({ id: b[2], mesh: tm, mat, tex, L });
  }
  // hydraulic lines (bơm dầu → mô tơ thuỷ lực ở bánh sao xích)
  const hyd = P('hyd');
  const hM = M({ color: '#d9b030', roughness: 0.4, metalness: 0.3, emissive: '#000000' }); A.hydM = hM;
  mesh(roundedBox(0.22, 0.2, 0.2, 0.03), paint('#3a4048', 0.4, 0.6), [MC.hyd.pump[0], MC.hyd.pump[1], MC.hyd.pump[2]], null, hyd);
  mesh(cyl(0.05, 0.05, 0.08, 12), paint('#3a4048', 0.4, 0.6), [MC.hyd.pump[0] + 0.15, MC.hyd.pump[1], MC.hyd.pump[2]], [0, 0, Math.PI / 2], hyd);   // pump drive flange
  for (const sx of [-1, 1]) { const mot = [sx * (TK.x - TK.w / 2 - 0.08), TK.wheels[0][1], TK.wheels[0][0]];
    mesh(cyl(0.08, 0.08, 0.12, 16), paint('#3a4048', 0.4, 0.6), mot, [0, 0, Math.PI / 2], hyd);
    const c = new THREE.CatmullRomCurve3([new THREE.Vector3(...MC.hyd.pump), new THREE.Vector3(sx < 0 ? -1.3 : 0.0, 0.42, -0.8), new THREE.Vector3(mot[0], mot[1] + 0.05, mot[2] + 0.12)]);
    mesh(new THREE.TubeGeometry(c, 24, 0.016, 5), hM, [0, 0, 0], null, hyd); }
  // ============ shell edge lines (for the "bóng mờ" ghost) ============
  const eg = []; g.updateMatrixWorld(true); const opSet = new Set(); op.group.traverse((o) => opSet.add(o));
  shell.traverse((o) => { if (o.isMesh && !opSet.has(o) && o.geometry && o.geometry.attributes.position.count < 4000 && !A.glass.includes(o)) { const e = new THREE.EdgesGeometry(o.geometry, 32); e.applyMatrix4(o.matrixWorld); eg.push(e); } });
  const ep = []; for (const e of eg) { const p = e.attributes.position; for (let i = 0; i < p.count; i++) ep.push(p.getX(i), p.getY(i), p.getZ(i)); }
  const eG = new THREE.BufferGeometry(); eG.setAttribute('position', new THREE.Float32BufferAttribute(ep, 3));
  A.edges = new THREE.LineSegments(eG, new THREE.LineBasicMaterial({ color: '#dfeaf5', transparent: true, opacity: 0.5, depthWrite: false })); A.edges.visible = false; g.add(A.edges);
  CUR = 'misc';
  return { group: g, parts, A };
}
// belt loop around two pulleys in (z, y): outer tangents + arcs
function beltLoop(a, b) {
  const [z1, y1, r1] = a, [z2, y2, r2] = b, dz = z2 - z1, dy = y2 - y1, d = Math.hypot(dz, dy), th = Math.atan2(dy, dz), be = Math.acos((r1 - r2) / d);
  const pts = []; const arc = (zc, yc, r, a0, a1) => { const n = 14; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; pts.push([zc + Math.cos(a) * r, yc + Math.sin(a) * r]); } };
  arc(z1, y1, r1, th + be, th + Math.PI * 2 - be); arc(z2, y2, r2, th - be, th + be);
  return pts;
}

// ---------------------------------------------------------------- wooden threshing tub (bồ) with a slatted ladder inside
export function buildTub() {
  CUR = 'people'; const g = new THREE.Group();
  const w = M({ color: '#8a5a32', roughness: 0.8, side: THREE.DoubleSide }), w2 = M({ color: '#6b4426', roughness: 0.8 });
  mesh(new THREE.CylinderGeometry(0.62, 0.48, 0.55, 22, 1, true), w, [0, 0.28, 0], null, g);
  mesh(cyl(0.48, 0.48, 0.03, 22), w2, [0, 0.02, 0], null, g);
  for (const y of [0.1, 0.45]) mesh(new THREE.TorusGeometry(0.5 + y * 0.22, 0.012, 4, 24), M({ color: '#3a3a3a', roughness: 0.5, metalness: 0.6 }), [0, y, 0], [Math.PI / 2, 0, 0], g);
  const lad = new THREE.Group(); lad.position.set(0, 0.1, 0.1); lad.rotation.x = -0.45; g.add(lad);
  for (const x of [-0.25, 0.25]) mesh(box(0.04, 0.04, 0.9), w2, [x, 0.3, 0], [0.5, 0, 0], lad);
  for (let k = 0; k < 6; k++) mesh(cyl(0.015, 0.015, 0.5, 6), w2, [0, 0.07 + k * 0.08, -0.33 + k * 0.13], [0, 0, Math.PI / 2], lad);
  CUR = 'misc'; return g;
}
// single long blade on skids with a push handle (the failed first try)
export function buildBladeTool() {
  CUR = 'blade'; const g = new THREE.Group();
  const st = M({ color: '#d9dde1', roughness: 0.25, metalness: 0.9 }), wd = M({ color: '#7a5230', roughness: 0.7 });
  mesh(box(2.0, 0.004, 0.09), st, [0, 0.17, 0], null, g);
  mesh(box(2.0, 0.03, 0.03), wd, [0, 0.19, 0.05], null, g);
  for (const x of [-1.0, 1.0]) { mesh(box(0.05, 0.04, 0.6), wd, [x, 0.02, 0.2], null, g); rod([x, 0.04, 0.05], [x, 0.19, 0.05], 0.015, wd, g, 6); rod([x, 0.19, 0.05], [x * 0.3, 0.95, 1.1], 0.016, wd, g, 6); }
  rod([-0.3, 0.95, 1.1], [0.3, 0.95, 1.1], 0.018, wd, g, 6);
  CUR = 'misc'; return g;
}

// ---------------------------------------------------------------- WORLD: paddy ground (mud), dike (bờ) with grass, canal water, far tree line, sky
export function buildWorld(W) {
  CUR = 'world'; const g = new THREE.Group(), rnd = prng(11);
  const mud = canvasTex(512, 512, (c, w, h) => { c.fillStyle = '#6d5a40'; c.fillRect(0, 0, w, h); for (let i = 0; i < 5000; i++) { const k = rnd(); c.fillStyle = k < 0.5 ? 'rgba(60,48,32,0.35)' : 'rgba(120,104,74,0.25)'; c.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 4, 1 + rnd() * 2); } for (let i = 0; i < 40; i++) { c.fillStyle = 'rgba(90,100,105,0.18)'; c.beginPath(); c.ellipse(rnd() * w, rnd() * h, 20 + 40 * rnd(), 8 + 20 * rnd(), rnd() * 3, 0, 7); c.fill(); } }, [60, 60]);
  const mudM = M({ color: '#ffffff', map: mud, roughness: 0.95 });
  const gr = mesh(new THREE.PlaneGeometry(240, 240), mudM, [W.dikeX0 - 120, 0, -20], [-Math.PI / 2, 0, 0], g, false);
  // dike: trapezoid along z with grass
  const grassT = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#5f7f3a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 4000; i++) { c.fillStyle = rnd() < 0.5 ? 'rgba(40,70,25,0.5)' : 'rgba(130,160,70,0.4)'; c.fillRect(rnd() * w, rnd() * h, 1.5, 3 + rnd() * 4); } }, [2, 60]);
  const grassM = M({ color: '#ffffff', map: grassT, roughness: 0.95 });
  { const s = new THREE.Shape(); s.moveTo(W.dikeX0, -0.1); s.lineTo(W.dikeX0 + 0.5, W.dikeH); s.lineTo(W.dikeX1 - 0.5, W.dikeH); s.lineTo(W.dikeX1, -0.6); s.lineTo(W.dikeX0, -0.6);
    const dg = new THREE.ExtrudeGeometry(s, { depth: 240, bevelEnabled: false }); dg.translate(0, 0, -140); mesh(dg, grassM, [0, 0, 0], null, g, false); }
  // canal water + far bank
  const waterM = M({ color: '#5b6f63', roughness: 0.12, metalness: 0.35 });
  mesh(new THREE.PlaneGeometry(W.canalW, 240), waterM, [W.dikeX1 + W.canalW / 2, W.waterY, -20], [-Math.PI / 2, 0, 0], g, false);
  const bank2 = mesh(box(30, 1.0, 240), grassM, [W.dikeX1 + W.canalW + 15, -0.2, -20], null, g, false);
  // tree line (dừa / tre): bumpy dark green band far away + a few coconut palms on the far bank
  const tl = []; const r2 = prng(3);
  for (let i = 0; i < 70; i++) { const a = -0.9 * Math.PI + i / 70 * 1.8 * Math.PI, R = 150 + r2() * 20; const s = new THREE.SphereGeometry(6 + r2() * 6, 8, 6); s.scale(1, 0.9 + r2() * 0.6, 1); s.translate(Math.sin(a) * R, 2 + r2() * 3, -20 - Math.cos(a) * R); tl.push(s); }
  mesh(merge(tl), M({ color: '#3f5a33', roughness: 1, flatShading: true }), [0, 0, 0], null, g, false);
  const palms = new THREE.Group(); g.add(palms);
  const trunk = M({ color: '#7d6a55', roughness: 0.9 }), frond = M({ color: '#4f7a36', roughness: 0.8, side: THREE.DoubleSide });
  for (let i = 0; i < 9; i++) { const x = W.dikeX1 + W.canalW + 3 + r2() * 8, z = -60 + i * 11 + r2() * 5, h = 6 + r2() * 3, lean = (r2() - 0.5) * 0.3;
    const top = [x + lean * h, h, z]; rod([x, 0.3, z], top, 0.13, trunk, palms, 7);
    for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2; const f = new THREE.PlaneGeometry(0.5, 2.6); f.translate(0, -1.3, 0); const o = mesh(f, frond, top, null, palms, false); o.rotation.set(1.1, a, 0, 'YXZ'); } }
  CUR = 'misc';
  return { group: g, palms };
}

// image-based lighting for metals / glass
export function makeEnv(renderer) {
  const sc = new THREE.Scene(), geo = new THREE.SphereGeometry(50, 32, 16), col = [], top = new THREE.Color('#9fc0e6'), hor = new THREE.Color('#f0ead8'), gnd = new THREE.Color('#6a5a40');
  const pos = geo.attributes.position; for (let i = 0; i < pos.count; i++) { const y = pos.getY(i) / 50, c = y > 0 ? hor.clone().lerp(top, Math.pow(y, 0.6)) : hor.clone().lerp(gnd, Math.min(1, -y * 4)); col.push(c.r, c.g, c.b); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  sc.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  const sun = new THREE.Mesh(new THREE.SphereGeometry(4, 12, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(6, 5.6, 5) })); sun.position.set(-25, 35, 15); sc.add(sun);
  const pm = new THREE.PMREMGenerator(renderer); const rt = pm.fromScene(sc, 0.02); pm.dispose(); return rt.texture;
}

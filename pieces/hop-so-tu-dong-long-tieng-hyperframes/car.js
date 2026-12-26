// 3D models for "Vượt xe ở chỗ khuất" — Three.js primitives only, metres, deterministic (seeded PRNG for textures).
// Person, motorbike, materials and helpers are reused from pieces/diem-mu-xe-tai-hyperframes/models.js (the channel's first 3D video).
// Local frames: forward = −z, right = +x, up = +y.
//   buildLoco()/buildCoach(): origin = front coupler face on the rail-top level, centred on the track; the body extends to +z (rotate to run).
//   buildBike(): origin = ground between the wheels. buildPerson(): skeleton posed in its parent's frame (pose() each frame).
import * as THREE from 'three';

const DEG = Math.PI / 180;
export function prng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// ---------------------------------------------------------------- materials
export const MATS = [];               // every material, so the scene can tint / ghost them
export const INT_MATS = [];
const M = (o, kind = 'std') => { const m = kind === 'phys' ? new THREE.MeshPhysicalMaterial(o) : kind === 'basic' ? new THREE.MeshBasicMaterial(o) : new THREE.MeshStandardMaterial(o); MATS.push(m); return m; };
function canvasTex(w, h, draw, rep = [1, 1], srgb = true) {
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
// side-profile extrusion: pts [[z, y], …] in the parent's frame, width along x (centred on x0)
function sideExtrude(pts, width, bevel = 0.02) {
  const s = new THREE.Shape(); pts.forEach(([z, y], i) => (i ? s.lineTo(-z, y) : s.moveTo(-z, y)));
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(0.001, width - 2 * bevel), bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 8 });
  g.translate(0, 0, -(width - 2 * bevel) / 2); g.rotateY(Math.PI / 2); g.computeVertexNormals(); return g;
}
function mesh(g, m, p = [0, 0, 0], r = null, parent = null, shadow = true) {
  const o = new THREE.Mesh(g, m); o.position.set(p[0], p[1], p[2]); if (r) o.rotation.set(r[0], r[1], r[2]);
  o.castShadow = shadow; o.receiveShadow = true; if (parent) parent.add(o); return o;
}
// cylinder (or any Y-aligned geometry) between two points
const _up = new THREE.Vector3(0, 1, 0);
function between(o, a, b) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A);
  o.position.copy(A).add(B).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(_up, d.clone().normalize()); return o;
}
function rod(a, b, r, m, parent, n = 10) { const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const o = new THREE.Mesh(cyl(r, r, L, n), m); o.castShadow = true; between(o, a, b); parent.add(o); return o; }

// ---------------------------------------------------------------- shared materials
const paint = (c, r = 0.38) => M({ color: c, roughness: r, metalness: 0.15 });
export const MAT = {
  cab: M({ color: '#e8ebee', roughness: 0.32, metalness: 0.12 }),
  cabDark: M({ color: '#2a2f36', roughness: 0.6, metalness: 0.2 }),
  black: M({ color: '#16181c', roughness: 0.7, metalness: 0.1 }),
  plastic: M({ color: '#25282d', roughness: 0.85, metalness: 0.0 }),
  chrome: M({ color: '#d8dde3', roughness: 0.18, metalness: 1.0 }),
  steel: M({ color: '#8d949c', roughness: 0.45, metalness: 0.8 }),
  alu: M({ color: '#c6ccd2', roughness: 0.3, metalness: 0.9 }),
  chassis: M({ color: '#1e2126', roughness: 0.65, metalness: 0.35 }),
  rimSteel: M({ color: '#c9ced4', roughness: 0.35, metalness: 0.75 }),
  rimDark: M({ color: '#3b4048', roughness: 0.5, metalness: 0.6 }),
  glass: M({ color: '#9fb6c8', roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide }),
  glassDark: M({ color: '#1a2530', roughness: 0.08, metalness: 0.4 }),
  mirror: M({ color: '#b9c9d8', roughness: 0.05, metalness: 1.0 }),
  lens: M({ color: '#f4f7fa', roughness: 0.1, metalness: 0.2, emissive: '#fff6e0', emissiveIntensity: 0.15 }),
  amber: M({ color: '#ff9b2a', roughness: 0.3, emissive: '#ff8a00', emissiveIntensity: 0.0 }),
  amberR: M({ color: '#ff9b2a', roughness: 0.3, emissive: '#ff8a00', emissiveIntensity: 0.0 }),   // right indicators (blink)
  red: M({ color: '#c41d1d', roughness: 0.3, emissive: '#ff1a10', emissiveIntensity: 0.35 }),
  interior: M({ color: '#3a3f47', roughness: 0.8 }),
  seat: M({ color: '#4a3c33', roughness: 0.75 }),
};
// tyre with tread (lathe profile, canvas tread texture)
const treadTex = canvasTex(64, 512, (g, w, h) => {
  g.fillStyle = '#2b2d31'; g.fillRect(0, 0, w, h); g.fillStyle = '#121315';
  for (let y = 0; y < h; y += 16) { g.fillRect(6, y, 14, 9); g.fillRect(44, y + 8, 14, 9); g.fillRect(24, y + 3, 16, 3); }
  g.fillRect(29, 0, 6, h);
}, [1, 1]);
MAT.tyre = M({ color: '#ffffff', map: treadTex, roughness: 0.92, metalness: 0 });
MAT.tyreSide = M({ color: '#26282c', roughness: 0.9 });

// ---------------------------------------------------------------- truck wheels
// lathe profile of a 12R22.5 tyre: r 0.29 (bead) … 0.535 (tread), width 0.30. Axis along x after rotation.
function tyreGeo(R = 0.535, rIn = 0.29, W = 0.3, n = 32) {
  const pts = [], hw = W / 2;
  const prof = [[rIn, -hw * 0.82], [rIn + 0.03, -hw * 0.95], [R - 0.09, -hw], [R - 0.03, -hw * 0.93], [R, -hw * 0.7], [R + 0.004, 0], [R, hw * 0.7], [R - 0.03, hw * 0.93], [R - 0.09, hw], [rIn + 0.03, hw * 0.95], [rIn, hw * 0.82]];
  for (const [r, y] of prof) pts.push(new THREE.Vector2(r, y));
  const g = new THREE.LatheGeometry(pts, n); g.rotateZ(Math.PI / 2); return g;
}
const TYRE_G = tyreGeo(), RIM_DISC = (() => {
  const pts = [[0.0, 0.0], [0.17, 0.0], [0.2, 0.05], [0.285, 0.06], [0.295, 0.075], [0.295, -0.11], [0.285, -0.12]].map(([r, y]) => new THREE.Vector2(r, y));
  const g = new THREE.LatheGeometry(pts, 28); g.rotateZ(Math.PI / 2); return g;
})();
const HUB_G = cyl(0.12, 0.13, 0.12, 20), NUT_G = cyl(0.018, 0.018, 0.04, 6), HOLE_G = cyl(0.035, 0.035, 0.02, 10);
// one wheel (tyre + steel rim with hand holes + hub with 10 nuts); side = +1 if the outer face points to +x
function wheel(side = 1, dual = false) {
  const g = new THREE.Group();
  const t = new THREE.Mesh(TYRE_G, [MAT.tyre]); t.castShadow = t.receiveShadow = true; g.add(t);
  const sideWall = mesh(cyl(0.5, 0.5, 0.28, 32, true), MAT.tyreSide, [0, 0, 0], [0, 0, Math.PI / 2], g); sideWall.scale.set(1, 1, 1); sideWall.visible = false;
  const rim = mesh(RIM_DISC, MAT.rimSteel, [0, 0, 0], [0, 0, 0], g); rim.scale.x = side * (dual ? -1 : 1) * -1;
  const face = side * 0.065;
  mesh(HUB_G, MAT.rimDark, [face, 0, 0], [0, 0, Math.PI / 2], g);
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; mesh(NUT_G, MAT.chrome, [face + side * 0.07, Math.cos(a) * 0.1, Math.sin(a) * 0.1], [0, 0, Math.PI / 2], g, false); }
  for (let i = 0; i < 8; i++) { const a = (i + 0.5) / 8 * Math.PI * 2; mesh(HOLE_G, MAT.black, [face - side * 0.005, Math.cos(a) * 0.215, Math.sin(a) * 0.215], [0, 0, Math.PI / 2], g, false); }
  return g;
}
// axle with single (steer) or dual wheels; returns {group, spin: [groups to rotate], steer: [pivot groups]}
function axle(z, track, dual, parent, steer = false) {
  const g = new THREE.Group(); g.position.set(0, 0.535, z); parent.add(g);
  const spin = [], piv = [];
  mesh(cyl(0.07, 0.07, track - 0.3, 12), MAT.chassis, [0, 0, 0], [0, 0, Math.PI / 2], g);
  if (!steer) mesh(new THREE.SphereGeometry(0.2, 14, 10), MAT.chassis, [0, 0, 0], null, g).scale.set(1.1, 0.9, 1.0);   // diff housing
  for (const s of [-1, 1]) {
    const p = new THREE.Group(); p.position.x = s * track / 2; g.add(p); piv.push(p);
    if (dual) { for (const k of [0, 1]) { const w = wheel(s, k === 0); w.position.x = s * (k ? 0.17 : -0.17); p.add(w); spin.push(w); } }
    else { const w = wheel(s); p.add(w); spin.push(w); }
  }
  return { g, spin, piv };
}

// ---------------------------------------------------------------- PERSON (rider / driver)
// Skeleton points given in the parent frame each frame via pose(); limbs are capsules solved by 2-bone IK.
function ik(a, b, l1, l2, pole) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A); let L = d.length();
  L = Math.min(L, l1 + l2 - 1e-3); const dn = d.clone().normalize();
  const x = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  const P = new THREE.Vector3(...pole); const pp = P.sub(dn.clone().multiplyScalar(P.dot(dn))).normalize();
  return A.clone().add(dn.multiplyScalar(x)).add(pp.multiplyScalar(h)).toArray();
}
export function buildPerson(o = {}) {
  const jacket = paint(o.jacket || '#ff7a1a', 0.75), pants = paint(o.pants || '#28344d', 0.85), skin = paint('#c98f6b', 0.6), shoe = paint('#2a2522', 0.55);
  const glove = paint(o.glove || '#1e1f22', 0.7), cuffM = paint('#26282c', 0.7), sole = paint('#121212', 0.8), hemM = paint('#1d2433', 0.85);
  const g = new THREE.Group();
  // parts that fade out when the camera goes into the rider's eye (head, neck, torso); arms, gloves and legs stay
  const jacketF = jacket.clone(), skinF = skin.clone(), fadeMats = [jacketF, skinF], fadeObjs = [];
  const cap = (r, L, m, fade = false) => { const c = new THREE.Mesh(new THREE.CapsuleGeometry(r, L, 4, 10), m); c.castShadow = true; c.receiveShadow = true; g.add(c); if (fade) fadeObjs.push(c); return c; };
  const torso = cap(0.15, 0.3, jacketF, true); torso.scale.set(1.12, 1, 0.74);
  const hips = cap(0.13, 0.12, pants); hips.scale.set(1.35, 1, 0.9);
  const neck = cap(0.048, 0.08, skinF, true);
  const zipM = paint('#2a2c30', 0.5), collarM = jacketF;
  const zip = cap(0.009, 0.3, zipM, true);
  const collar = mesh(new THREE.TorusGeometry(0.07, 0.024, 8, 20), collarM, [0, 0, 0], null, g); fadeObjs.push(collar);
  const headG = new THREE.Group(); g.add(headG); fadeObjs.push(headG);
  // face: head, cheeks, nose, chin, eyes (recessed behind the visor)
  mesh(new THREE.SphereGeometry(0.093, 20, 14), skinF, [0, 0, 0], null, headG).scale.set(0.9, 1.1, 1.0);
  mesh(new THREE.SphereGeometry(0.05, 12, 10), skinF, [0, -0.062, -0.05], null, headG).scale.set(1.15, 0.85, 1.0);    // chin / jaw
  const nose = mesh(new THREE.ConeGeometry(0.016, 0.04, 8), skinF, [0, -0.005, -0.1], [-Math.PI / 2 + 0.25, 0, 0], headG);
  for (const s of [-1, 1]) { mesh(new THREE.SphereGeometry(0.011, 8, 6), MAT.black, [s * 0.033, 0.018, -0.086], null, headG, false); mesh(new THREE.SphereGeometry(0.03, 10, 8), skinF, [s * 0.05, -0.03, -0.068], null, headG).scale.set(1, 0.8, 0.7); }
  if (o.helmet) {
    // ¾ helmet: white shell (top all round, sides + back down to the jaw), black rims, red stripe, smoked visor with a highlight, chin strap
    const hc = M({ color: o.helmet, roughness: 0.22, metalness: 0.05 }), rimM = paint('#151517', 0.5), strM = paint(o.stripe || '#d2262b', 0.3);
    const visM = M({ color: '#1d2a36', roughness: 0.04, metalness: 0.4, transparent: true, opacity: 0.62, depthWrite: false });
    fadeMats.push(hc, rimM, strM, visM);
    const R = 0.142, tb = 0.36 * Math.PI, tl = 0.8 * Math.PI;
    const top = mesh(new THREE.SphereGeometry(R, 26, 14, 0, Math.PI * 2, 0, tb), hc, [0, 0.012, 0.006], null, headG); top.scale.set(0.95, 1, 1.1);
    const sideB = mesh(new THREE.SphereGeometry(R, 22, 10, -Math.PI / 6 - 0.05, Math.PI * 4 / 3 + 0.1, tb - 0.01, tl - tb), hc, [0, 0.012, 0.006], null, headG); sideB.scale.set(0.95, 1, 1.1);
    sideB.material = hc; sideB.geometry.computeVertexNormals();
    // rims: brow edge (front arc) and lower edge (sides + back)
    const arc = (rad, y, span, mid) => { const geo = new THREE.TorusGeometry(rad, 0.011, 6, 28, span); geo.rotateX(-Math.PI / 2); geo.rotateY(mid - span / 2); const m = new THREE.Mesh(geo, rimM); m.position.set(0, y + 0.012, 0.006); m.scale.set(0.95, 1, 1.1); headG.add(m); return m; };
    arc(R * Math.sin(tb) + 0.002, R * Math.cos(tb), Math.PI * 0.62, Math.PI / 2);
    arc(R * Math.sin(tl) + 0.002, R * Math.cos(tl), Math.PI * 4 / 3, -Math.PI / 2);
    // stripe over the top (front-to-back band)
    for (const ph of [Math.PI * 1.5, Math.PI * 0.5]) { const s = mesh(new THREE.SphereGeometry(R + 0.002, 3, 12, ph - 0.09, 0.18, 0.02, Math.PI * 0.55), strM, [0, 0.012, 0.006], null, headG, false); s.scale.set(0.95, 1, 1.1); }
    // smoked visor over the eyes, with a light streak
    const visor = mesh(new THREE.SphereGeometry(R + 0.012, 22, 8, Math.PI * 1.5 - 1.0, 2.0, tb - 0.06, 0.24 * Math.PI), visM, [0, 0.012, 0.006], null, headG, false); visor.scale.set(0.95, 1, 1.1);
    const hl = mesh(new THREE.SphereGeometry(R + 0.014, 10, 3, Math.PI * 1.5 - 0.55, 0.42, tb + 0.06, 0.03 * Math.PI), M({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.6, transparent: true, opacity: 0.55, depthWrite: false }), [0, 0.012, 0.006], null, headG, false); hl.scale.set(0.95, 1, 1.1); fadeMats.push(hl.material);
    // vent on top, chin strap (both sides under the jaw)
    mesh(roundedBox(0.035, 0.018, 0.09, 0.008), rimM, [0, 0.15, -0.02], [0.2, 0, 0], headG);
    for (const s of [-1, 1]) { const st = mesh(new THREE.CapsuleGeometry(0.006, 0.11, 2, 6), rimM, [0, 0, 0], null, headG, false); between(st, [s * 0.085, -0.075, 0.03], [s * 0.012, -0.118, -0.045]); }
  } else {
    const hair = mesh(new THREE.SphereGeometry(0.1, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), paint('#1b1612', 0.9), [0, 0.012, 0.01], null, headG); hair.scale.set(0.95, 1.05, 1.06);
  }
  // arms: upper arm + elbow + forearm + dark cuff + glove (mitt round the grip, thumb on top)
  const uArm = [cap(0.054, 0.2, jacket), cap(0.054, 0.2, jacket)], fArm = [cap(0.046, 0.19, jacket), cap(0.046, 0.19, jacket)];
  const elb = [0, 1].map(() => mesh(new THREE.SphereGeometry(0.056, 10, 8), jacket, [0, 0, 0], null, g));
  const cuffs = [cap(0.05, 0.03, cuffM), cap(0.05, 0.03, cuffM)];
  const hands = [0, 1].map((i) => { const h = new THREE.Group(); g.add(h); mesh(roundedBox(0.085, 0.075, 0.095, 0.03), glove, [0, 0.005, 0.0], null, h); mesh(new THREE.CapsuleGeometry(0.018, 0.04, 2, 6), glove, [(i ? -1 : 1) * 0.03, 0.035, -0.03], [0.9, 0, 0], h); return h; });
  // legs: thigh, knee, shin, trouser hem, shoe (sole + upper + toe)
  const thigh = [cap(0.075, 0.3, pants), cap(0.075, 0.3, pants)], shin = [cap(0.058, 0.32, pants), cap(0.058, 0.32, pants)];
  const knee = [0, 1].map(() => mesh(new THREE.SphereGeometry(0.07, 10, 8), pants, [0, 0, 0], null, g));
  const hems = [cap(0.064, 0.02, hemM), cap(0.064, 0.02, hemM)];
  const shoes = [0, 1].map(() => { const s = new THREE.Group(); g.add(s); mesh(roundedBox(0.1, 0.025, 0.27, 0.01), sole, [0, -0.032, -0.02], null, s); mesh(roundedBox(0.092, 0.075, 0.2, 0.03), shoe, [0, 0.01, 0.01], null, s); const toe = mesh(new THREE.SphereGeometry(0.048, 10, 8), shoe, [0, -0.005, -0.1], null, s); toe.scale.set(1, 0.7, 1.1); return s; });
  const setCap = (c, a, b, len) => { between(c, a, b); const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); c.scale.y = Math.max(0.2, L / len); };
  const along = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
  const pose = (P) => {
    // P: {pelvis, chest, head, sh:[l,r], hand:[l,r], hip:[l,r], foot:[l,r], elbowPole, kneePole}
    setCap(hips, [P.pelvis[0], P.pelvis[1] - 0.02, P.pelvis[2]], [P.pelvis[0], P.pelvis[1] + 0.05, P.pelvis[2]], 0.12);
    setCap(torso, P.pelvis, P.chest, 0.3); torso.scale.x = 1.12; torso.scale.z = 0.74;
    setCap(zip, [P.pelvis[0], P.pelvis[1] + 0.02, P.pelvis[2] - 0.112], [P.chest[0], P.chest[1] + 0.1, P.chest[2] - 0.108], 0.3);
    const nb = [P.chest[0], P.chest[1] + 0.1, P.chest[2] - 0.01];
    collar.position.set(nb[0], nb[1] + 0.035, nb[2] + 0.005); collar.rotation.set(Math.PI / 2 - 0.2, 0, 0);
    setCap(neck, nb, P.head, 0.08); headG.position.set(P.head[0], P.head[1], P.head[2]); headG.rotation.set(P.headPitch || 0, P.headYaw || 0, 0);
    for (let i = 0; i < 2; i++) {
      const e = ik(P.sh[i], P.hand[i], 0.3, 0.28, P.elbowPole[i]);
      setCap(uArm[i], P.sh[i], e, 0.2); elb[i].position.set(...e);
      const wr = along(e, P.hand[i], 0.86);
      setCap(fArm[i], e, wr, 0.19); setCap(cuffs[i], along(e, P.hand[i], 0.78), wr, 0.03);
      hands[i].position.set(...P.hand[i]);
      const k = ik(P.hip[i], P.foot[i], 0.44, 0.45, P.kneePole);
      setCap(thigh[i], P.hip[i], k, 0.3); knee[i].position.set(...k); setCap(shin[i], k, P.foot[i], 0.32);
      setCap(hems[i], along(k, P.foot[i], 0.82), along(k, P.foot[i], 0.9), 0.02);
      shoes[i].position.set(P.foot[i][0], P.foot[i][1] - 0.035, P.foot[i][2] - 0.04); shoes[i].rotation.set(P.footPitch ? P.footPitch[i] : 0, 0, 0);
    }
  };
  // f = 0 … 1: head, neck and torso fade out (camera in the rider's eye); gloves, arms and legs stay
  let lastF = -1;
  for (const m of fadeMats) { m.userData.baseT = m.transparent; m.userData.op0 = m.opacity; }
  const setFade = (f) => {
    if (Math.abs(f - lastF) < 1e-4) return; lastF = f;
    for (const m of fadeMats) {
      const tr = m.userData.baseT || f > 0.001;
      if (m.transparent !== tr) { m.transparent = tr; m.needsUpdate = true; }
      m.opacity = m.userData.op0 * (1 - f);
    }
    for (const ob of fadeObjs) ob.visible = f < 0.999;
  };
  return { group: g, pose, setFade, mats: [jacket, pants] };
}

// ---------------------------------------------------------------- MOTORBIKE (underbone, ≈ 1,9 m) + rider
export function buildBike(o = {}) {
  const body = M({ color: o.body || '#b8bfc8', roughness: 0.28, metalness: 0.55 }), trim = paint('#1c1e22', 0.5), grey = paint('#9aa1a9', 0.45);
  const ambL = M({ color: '#ff9b2a', roughness: 0.3, emissive: '#ff8a00', emissiveIntensity: 0 }), ambR = M({ color: '#ff9b2a', roughness: 0.3, emissive: '#ff8a00', emissiveIntensity: 0 });
  const tail = M({ color: '#b81a1a', roughness: 0.3, emissive: '#ff1a10', emissiveIntensity: 0.3 }), head = M({ color: '#f4f7fa', roughness: 0.1, emissive: '#fff4d6', emissiveIntensity: 0.6 });
  const root = new THREE.Group();               // world placement
  const g = new THREE.Group(); root.add(g);     // lean / bob
  const WB = 1.23, zf = -WB / 2, zr = WB / 2, R = 0.3, spokes = [], blurs = [];
  const blurM = M({ color: '#3a3d42', roughness: 0.6, transparent: true, opacity: 0.55, depthWrite: false });
  // wheels: tyre torus + rim + cast spokes + hub + brake disc
  const mkWheel = (front) => {
    const w = new THREE.Group();
    mesh(new THREE.TorusGeometry(0.245, 0.055, 12, 30), MAT.black, [0, 0, 0], [0, Math.PI / 2, 0], w).scale.set(1, 1, 1.0);
    mesh(new THREE.TorusGeometry(0.2, 0.013, 6, 30), MAT.alu, [0, 0, 0], [0, Math.PI / 2, 0], w);
    mesh(cyl(0.2, 0.2, 0.045, 30, true), MAT.alu, [0, 0, 0], [0, 0, Math.PI / 2], w);
    mesh(cyl(0.05, 0.05, 0.12, 14), MAT.alu, [0, 0, 0], [0, 0, Math.PI / 2], w);
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; const s = mesh(box(0.016, 0.16, 0.024), trim, [0, Math.cos(a) * 0.12, Math.sin(a) * 0.12], [a, 0, 0], w); spokes.push(s); }
    const bl = mesh(cyl(0.19, 0.19, 0.03, 30), blurM, [0, 0, 0], [0, 0, Math.PI / 2], w, false); blurs.push(bl); bl.visible = false;
    if (front) mesh(cyl(0.11, 0.11, 0.008, 24), MAT.steel, [-0.06, 0, 0], [0, 0, Math.PI / 2], w);
    else mesh(cyl(0.09, 0.09, 0.05, 20), grey, [-0.04, 0, 0], [0, 0, Math.PI / 2], w);   // drum
    return w;
  };
  const fw = mkWheel(true), rw = mkWheel(false); fw.position.set(0, R, zf); rw.position.set(0, R, zr); g.add(fw, rw);
  // steering: fork + front mudguard + headlight cowl + handlebar + mirrors (a group rotated about the steering axis)
  const steer = new THREE.Group(); steer.position.set(0, 0.95, -0.43); steer.rotation.x = 0; g.add(steer);
  const rake = 26 * DEG;
  const forkTop = [0, 0.0, 0], forkBot = [0, R - 0.95, zf + 0.43];
  for (const s of [-1, 1]) { rod([s * 0.075, 0.02, 0.0], [s * 0.075, forkBot[1] + 0.12, forkBot[2] + 0.06], 0.022, MAT.chrome, steer); rod([s * 0.075, forkBot[1] + 0.12, forkBot[2] + 0.06], [s * 0.075, forkBot[1], forkBot[2]], 0.027, grey, steer); }
  const fg = mesh(cyl(0.34, 0.34, 0.12, 20, true, 0), body, [0, R - 0.95, zf + 0.43], [0, 0, Math.PI / 2], steer);
  fg.geometry = new THREE.CylinderGeometry(0.33, 0.33, 0.12, 20, 1, true, -0.2, 1.9); fg.material = body; fg.material.side = THREE.DoubleSide;
  // headlight cowl (front fairing on the handlebar): rounded shape + lens + speedo
  mesh(roundedBox(0.3, 0.17, 0.22, 0.06), body, [0, 0.1, -0.03], [-0.25, 0, 0], steer);
  mesh(new THREE.SphereGeometry(0.08, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), head, [0, 0.1, -0.15], [-Math.PI / 2 - 0.25, 0, 0], steer).scale.set(1.3, 1, 0.7);
  mesh(cyl(0.05, 0.05, 0.02, 16), MAT.glassDark, [0, 0.19, 0.04], [-0.6, 0, 0], steer);
  mesh(cyl(0.017, 0.017, 0.7, 10), MAT.chrome, [0, 0.12, 0.05], [0, 0, Math.PI / 2], steer);
  for (const s of [-1, 1]) {
    mesh(cyl(0.022, 0.022, 0.12, 10), trim, [s * 0.3, 0.12, 0.05], [0, 0, Math.PI / 2], steer);
    rod([s * 0.21, 0.13, 0.05], [s * 0.26, 0.13, -0.05], 0.007, grey, steer);    // brake lever
    rod([s * 0.2, 0.13, 0.04], [s * 0.27, 0.34, 0.04], 0.008, MAT.chrome, steer); // mirror stalk
    const mh = mesh(cyl(0.045, 0.045, 0.02, 18), trim, [s * 0.285, 0.38, 0.045], [Math.PI / 2, 0, 0], steer); mh.scale.set(1.3, 1, 0.9);
    const mg = mesh(cyl(0.04, 0.04, 0.004, 18), MAT.mirror, [s * 0.285, 0.38, 0.06], [Math.PI / 2, 0, 0], steer); mg.scale.set(1.3, 1, 0.9);
    mesh(box(0.05, 0.03, 0.04), s < 0 ? ambL : ambR, [s * 0.13, 0.06, -0.13], null, steer);   // front indicators
  }
  // leg shield / front body (underbone), underbone frame cover, footboard
  mesh(sideExtrude([[-0.52, 0.93], [-0.38, 0.95], [-0.3, 0.62], [-0.18, 0.4], [0.02, 0.36], [0.05, 0.46], [-0.12, 0.52], [-0.3, 0.86], [-0.42, 0.98]], 0.34, 0.03), body, [0, 0, 0], null, g);
  mesh(sideExtrude([[-0.5, 0.9], [-0.44, 0.92], [-0.36, 0.6], [-0.22, 0.42], [-0.26, 0.4], [-0.42, 0.62]], 0.4, 0.02), trim, [0, 0, 0], null, g);
  // engine: crankcase + cylinder with fins + magneto cover
  mesh(roundedBox(0.24, 0.24, 0.34, 0.05), grey, [0, 0.33, 0.03], null, g);
  const cylG = new THREE.Group(); cylG.position.set(0, 0.36, -0.17); cylG.rotation.x = 1.25; g.add(cylG);
  for (let i = 0; i < 5; i++) mesh(box(0.17, 0.012, 0.15), grey, [0, -0.02 + i * 0.03, 0], null, cylG);
  mesh(box(0.11, 0.15, 0.1), MAT.steel, [0, 0.04, 0], null, cylG);
  mesh(cyl(0.1, 0.1, 0.04, 20), MAT.alu, [-0.13, 0.33, 0.06], [0, 0, Math.PI / 2], g);
  // exhaust: header pipe under the engine to a muffler on the right, heat shield, chrome tip
  const ex = new THREE.CatmullRomCurve3([[0.03, 0.3, -0.24], [0.06, 0.16, -0.2], [0.12, 0.13, 0.0], [0.16, 0.2, 0.22]].map((p) => new THREE.Vector3(...p)));
  mesh(new THREE.TubeGeometry(ex, 16, 0.022, 8), MAT.steel, [0, 0, 0], null, g);
  rod([0.17, 0.21, 0.18], [0.18, 0.34, 0.74], 0.055, MAT.black, g, 16);
  const hs = rod([0.2, 0.23, 0.28], [0.21, 0.33, 0.62], 0.062, MAT.chrome, g, 16); hs.scale.x = 0.6;
  rod([0.18, 0.34, 0.74], [0.185, 0.357, 0.8], 0.032, MAT.chrome, g, 12);
  // swingarm, rear shocks, chain case
  for (const s of [-1, 1]) { rod([s * 0.1, 0.32, 0.12], [s * 0.1, R, zr], 0.022, trim, g); rod([s * 0.115, R + 0.03, zr - 0.04], [s * 0.115, 0.76, zr - 0.2], 0.026, MAT.chrome, g); rod([s * 0.115, 0.52, zr - 0.1], [s * 0.115, 0.7, zr - 0.18], 0.034, MAT.red, g); }
  mesh(roundedBox(0.04, 0.1, 0.6, 0.02), trim, [-0.13, 0.3, 0.34], [0.03, 0, 0], g);
  // rear body: side covers + seat base + rear cowl, seat, tail light, rear mudguard, plate
  mesh(sideExtrude([[-0.12, 0.5], [-0.05, 0.8], [0.84, 0.86], [0.9, 0.74], [0.6, 0.62], [0.3, 0.5]], 0.3, 0.03), body, [0, 0, 0], null, g);
  mesh(sideExtrude([[-0.05, 0.5], [0.05, 0.66], [0.3, 0.62], [0.25, 0.48]], 0.33, 0.02), trim, [0, 0, 0], null, g);
  const seat = mesh(new THREE.CapsuleGeometry(0.12, 0.5, 4, 12), paint('#151618', 0.6), [0, 0.86, 0.34], [Math.PI / 2, 0, 0], g); seat.scale.set(1.15, 1, 0.45);
  mesh(roundedBox(0.2, 0.06, 0.06, 0.02), tail, [0, 0.77, 0.9], [0.4, 0, 0], g);
  for (const s of [-1, 1]) mesh(box(0.05, 0.03, 0.04), s < 0 ? ambL : ambR, [s * 0.13, 0.74, 0.92], null, g);
  mesh(cyl(0.33, 0.33, 0.1, 16, true), trim, [0, R, zr], [0, 0, Math.PI / 2], g).geometry = new THREE.CylinderGeometry(0.33, 0.33, 0.1, 16, 1, true, 3.6, 1.6);
  mesh(box(0.18, 0.12, 0.01), M({ color: '#eceff2', roughness: 0.5 }), [0, 0.6, 0.98], [0.2, 0, 0], g);
  // footrests (rider), passenger pegs, gear pedal
  mesh(cyl(0.016, 0.016, 0.5, 8), MAT.chrome, [0, 0.3, -0.02], [0, 0, Math.PI / 2], g);
  for (const s of [-1, 1]) mesh(cyl(0.022, 0.022, 0.08, 8), MAT.black, [s * 0.22, 0.3, -0.02], [0, 0, Math.PI / 2], g);
  mesh(cyl(0.012, 0.012, 0.36, 6), MAT.chrome, [0, 0.36, 0.42], [0, 0, Math.PI / 2], g);
  // rider
  const P = buildPerson({ jacket: o.jacket || '#ff7a1a', helmet: o.helmet || '#f1f2f4', stripe: o.stripe, pants: o.pants || '#2a3550' }); g.add(P.group); P.group.visible = !o.noRider;
  // side-stand (left, behind the footrest): folded up while riding, swung down when parked
  const stand = rod([-0.14, 0.3, 0.12], [-0.34, 0.02, 0.2], 0.018, MAT.black, g); stand.visible = false;
  const st = { foot: 0 };
  function update(r, t) {
    // r: {x,z,a,y,v,foot,dist,headYaw}
    root.position.set(r.x, r.y || 0, r.z); root.rotation.order = 'YXZ'; root.rotation.y = r.a; root.rotation.x = r.pitch || 0;
    const roll = -(r.dist || 0) / R; fw.rotation.x = roll; rw.rotation.x = roll;
    // spokes strobe above ≈ 25°/frame: show a blurred disc instead (v / R rad/s, 30 fps)
    const fast = (r.v || 0) / R / 30 * 57.3 > 25; for (const sp of spokes) sp.visible = !fast; for (const b of blurs) b.visible = fast;
    const on = (k) => (k ? (Math.floor((t || 0) * 1.5 * 2) % 2 === 0 ? 2.6 : 0) : 0);
    ambL.emissiveIntensity = on(r.blinkL); ambR.emissiveIntensity = on(r.blinkR); ambL.color.set(ambL.emissiveIntensity > 0 ? '#ffc060' : '#c9782a'); ambR.color.set(ambR.emissiveIntensity > 0 ? '#ffc060' : '#c9782a');
    tail.emissiveIntensity = r.brake ? 3.0 : 0.35;
    steer.rotation.y = r.steer || 0;
    const f = r.foot || 0;
    g.rotation.z = -0.07 * f - (r.roll || 0);         // leans onto the left foot when stopped / onto the side-stand when parked
    stand.visible = !!r.stand;
    const lean = 0.06 * f;
    // lunge (0…1): rider thrown forward ≈ 15° at an impact, arms braced on the bars
    const L = r.lunge || 0;
    const pel = [0, 0.95, 0.19 - 0.02 * L], chest = [0, 1.25 - 0.02 * f - 0.03 * L, 0.07 - 0.1 * L];
    const sh = [[-0.19, 1.31 - 0.03 * L, 0.06 - 0.1 * L], [0.19, 1.31 - 0.03 * L, 0.06 - 0.1 * L]];
    // hands follow the grips (steering axis ≈ vertical through (0, ·, −0,43))
    const th = r.steer || 0, cs = Math.cos(th), sn = Math.sin(th);
    const hand = [-1, 1].map((sd) => { const x = sd * 0.3, z = 0.05; return [x * cs + z * sn, 1.07, -0.43 + (-x * sn + z * cs)]; });
    const hip = [[-0.1, 0.92, 0.17], [0.1, 0.92, 0.17]];
    const footL = [lerp(-0.22, -0.37, f), lerp(0.33, 0.06 + lean, f), lerp(-0.02, -0.1, f)], footR = [0.22, 0.33, -0.02];
    P.pose({ pelvis: pel, chest, head: [0, 1.5 - 0.05 * L, 0.02 - 0.15 * L], sh, hand, hip, foot: [footL, footR], elbowPole: [[-0.6, -1, 0.5], [0.6, -1, 0.5]], kneePole: [0, 0.5, -1], headYaw: r.headYaw || 0, headPitch: (r.headPitch || 0) + 0.15 * L });
    P.setFade(r.eyeFade || 0);
  }
  return { group: root, body: g, person: P.group, update, mats: [body, ...P.mats], lamps: { ambL, ambR, tail } };
}
const lerp = (a, b, u) => a + (b - a) * u;
export { canvasTex, mesh, rod, between, cyl, box, sideExtrude, paint, M };

// image-based lighting for metals / glass: a soft sky dome rendered into a PMREM env map
export function makeEnv(renderer) {
  const sc = new THREE.Scene(), geo = new THREE.SphereGeometry(50, 32, 16), col = [], top = new THREE.Color('#9fc0e6'), hor = new THREE.Color('#e9eef2'), gnd = new THREE.Color('#5a5650');
  const pos = geo.attributes.position; for (let i = 0; i < pos.count; i++) { const y = pos.getY(i) / 50, c = y > 0 ? hor.clone().lerp(top, Math.pow(y, 0.6)) : hor.clone().lerp(gnd, Math.min(1, -y * 4)); col.push(c.r, c.g, c.b); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  sc.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  const sun = new THREE.Mesh(new THREE.SphereGeometry(4, 12, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(6, 5.6, 5) })); sun.position.set(-25, 35, 15); sc.add(sun);
  const pm = new THREE.PMREMGenerator(renderer); const rt = pm.fromScene(sc, 0.02); pm.dispose(); return rt.texture;
}


// =====================================================================================================================
//  LIGHT WHEELS (tyre lathe + steel or alloy rim). Axis along x. side = +1: outer face to +x.
// =====================================================================================================================
function tyreLathe(R, rIn, W, n = 28) {
  const hw = W / 2, prof = [[rIn, -hw * 0.82], [rIn + 0.02, -hw * 0.96], [R - 0.06, -hw], [R - 0.02, -hw * 0.92], [R, -hw * 0.66], [R + 0.003, 0], [R, hw * 0.66], [R - 0.02, hw * 0.92], [R - 0.06, hw], [rIn + 0.02, hw * 0.96], [rIn, hw * 0.82]];
  const g = new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), n); g.rotateZ(Math.PI / 2); return g;
}
const TRK_TYRE = tyreLathe(0.36, 0.2, 0.2), CAR_TYRE = tyreLathe(0.30, 0.19, 0.185);
const rimWhite = M({ color: '#d8dbde', roughness: 0.4, metalness: 0.5 }), hubDark = M({ color: '#2b2e33', roughness: 0.5, metalness: 0.5 });
function truckWheel(side, inner = false) {
  const w = new THREE.Group(), blur = [];
  const t = new THREE.Mesh(TRK_TYRE, MAT.tyre); t.castShadow = t.receiveShadow = true; w.add(t);
  const face = side * (inner ? -0.02 : 0.06);
  mesh(cyl(0.2, 0.2, 0.15, 24, true), rimWhite, [0, 0, 0], [0, 0, Math.PI / 2], w);
  mesh(cyl(0.2, 0.2, 0.01, 24), rimWhite, [face, 0, 0], [0, 0, Math.PI / 2], w);
  mesh(cyl(0.09, 0.1, 0.06, 18), hubDark, [face + side * 0.03, 0, 0], [0, 0, Math.PI / 2], w);
  const nuts = new THREE.Group(); w.add(nuts);
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; mesh(cyl(0.014, 0.014, 0.03, 6), MAT.chrome, [face + side * 0.03, Math.cos(a) * 0.065, Math.sin(a) * 0.065], [0, 0, Math.PI / 2], nuts, false); }
  for (let i = 0; i < 6; i++) { const a = (i + 0.5) / 6 * Math.PI * 2; mesh(cyl(0.03, 0.03, 0.012, 10), MAT.black, [face + side * 0.004, Math.cos(a) * 0.14, Math.sin(a) * 0.14], [0, 0, Math.PI / 2], nuts, false); }
  return { w, nuts };
}
function carWheel(side) {
  const w = new THREE.Group();
  const t = new THREE.Mesh(CAR_TYRE, MAT.tyre); t.castShadow = t.receiveShadow = true; w.add(t);
  const face = side * 0.07, alloy = M({ color: '#c9cdd2', roughness: 0.25, metalness: 0.85 });
  mesh(cyl(0.19, 0.19, 0.14, 26, true), hubDark, [0, 0, 0], [0, 0, Math.PI / 2], w);
  mesh(cyl(0.19, 0.19, 0.02, 26), M({ color: '#18191c', roughness: 0.7 }), [face - side * 0.03, 0, 0], [0, 0, Math.PI / 2], w);
  mesh(new THREE.TorusGeometry(0.182, 0.014, 6, 28), alloy, [face, 0, 0], [0, Math.PI / 2, 0], w);
  const spokes = new THREE.Group(); w.add(spokes);
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; mesh(box(0.025, 0.14, 0.045), alloy, [face - side * 0.005, Math.cos(a) * 0.1, Math.sin(a) * 0.1], [a, 0, 0], spokes); }
  mesh(cyl(0.05, 0.05, 0.03, 16), alloy, [face, 0, 0], [0, 0, Math.PI / 2], w);
  const blur = mesh(cyl(0.175, 0.175, 0.02, 26), M({ color: '#8d9298', roughness: 0.4, metalness: 0.6, transparent: true, opacity: 0.8, depthWrite: false }), [face - side * 0.004, 0, 0], [0, 0, Math.PI / 2], w, false);
  blur.visible = false;
  return { w, spokes, blur };
}
const blinkOn = (t) => Math.floor(t * 1.5 * 2) % 2 === 0;

// =====================================================================================================================
//  SMALL TRUCK — generic 2–2,5 t cab-over light truck with a tarp body (thùng mui bạt), research §6:
//  ≈ 5,9 × 1,95 × 2,9 m, wheelbase 3,36 m, cab width 1,86 m, tyres ≈ 7.00-15 (Ø ≈ 0,72 m), dual rear wheels. No logo, no brand.
//  Local: origin on the ground at the footprint centre, forward −z (cab front at z = −2,95), +x right.
// =====================================================================================================================
export function buildTruck(o = {}) {
  const g = new THREE.Group(), root = new THREE.Group(); root.add(g);
  const white = M({ color: o.cab || '#eef0f1', roughness: 0.32, metalness: 0.1 }), dark = paint('#24272c', 0.6), grey = paint('#8f969e', 0.5), black = MAT.black;
  const ZF = -2.95, ZB = -1.32, HW = 0.93;
  // ---- chassis: two rails, cross members, fuel tank (left), battery box (right), spare wheel under the rear, exhaust
  for (const s of [-1, 1]) mesh(box(0.08, 0.2, 5.3), MAT.chassis, [s * 0.42, 0.72, 0.2], null, g);
  for (const z of [-1.9, -0.6, 0.6, 1.5, 2.6]) mesh(box(0.84, 0.08, 0.08), MAT.chassis, [0, 0.72, z], null, g);
  mesh(roundedBox(0.36, 0.36, 0.8, 0.08), M({ color: '#b9bec4', roughness: 0.3, metalness: 0.8 }), [-0.72, 0.6, -0.55], null, g);
  mesh(roundedBox(0.34, 0.3, 0.42, 0.03), black, [0.7, 0.62, -0.7], null, g);
  mesh(cyl(0.33, 0.33, 0.19, 20), MAT.tyreSide, [0, 0.52, 2.35], null, g);
  rod([0.3, 0.45, -1.2], [0.6, 0.42, 0.9], 0.04, MAT.steel, g); mesh(cyl(0.1, 0.1, 0.5, 14), MAT.steel, [0.62, 0.45, 0.55], [Math.PI / 2, 0, 0], g);
  // side under-run guards (silver rails) between the axles
  for (const s of [-1, 1]) for (const y of [0.52, 0.72]) mesh(box(0.04, 0.07, 2.2), MAT.alu, [s * 0.98, y, -0.15], null, g);
  // ---- cab: lower shell + roof + pillars + glass (hollow so the driver shows through the glass)
  mesh(roundedBox(2 * HW, 0.6, ZB - ZF, 0.07), white, [0, 1.03, (ZF + ZB) / 2], null, g);                       // lower cab (doors, front panel)
  mesh(roundedBox(2 * HW, 0.09, 1.5, 0.04), white, [0, 2.14, -2.06], null, g);                                    // roof
  mesh(roundedBox(2 * HW - 0.1, 0.12, 1.2, 0.05), white, [0, 2.22, -1.98], null, g);                              // roof cap
  mesh(roundedBox(2 * HW, 0.85, 0.07, 0.03), white, [0, 1.72, ZB - 0.035], null, g);                              // rear wall (upper)
  for (const s of [-1, 1]) {
    const ap = new THREE.Mesh(roundedBox(0.09, 0.82, 0.1, 0.03), white); ap.position.set(s * (HW - 0.045), 1.72, ZF + 0.07); ap.rotation.x = -0.16; ap.castShadow = true; g.add(ap);   // A-pillar
    mesh(roundedBox(0.07, 0.8, 0.55, 0.03), white, [s * (HW - 0.035), 1.72, ZB - 0.29], null, g);                 // quarter panel behind the door window
    mesh(box(0.012, 0.66, 0.85), MAT.glass, [s * (HW - 0.02), 1.7, -2.33], null, g, false);                      // door window
    mesh(box(0.06, 0.05, 1.0), white, [s * (HW - 0.03), 2.06, -2.33], null, g);                                    // door frame top
    mesh(box(0.008, 0.6, 0.012), dark, [s * (HW + 0.002), 1.04, -1.75], null, g);                                 // door seam
    mesh(box(0.03, 0.035, 0.16), MAT.chrome, [s * (HW + 0.01), 1.22, -1.88], null, g);                             // handle
    mesh(roundedBox(0.3, 0.05, 0.36, 0.015), black, [s * 0.82, 0.55, -1.72], null, g);                             // step
    const arch = mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.26, 20, 1, true, Math.PI * 0.5 + 0.2, Math.PI - 0.4), black, [s * 0.8, 0.36, -1.85], [0, 0, Math.PI / 2], g); arch.material = paint('#1b1d20', 0.7); arch.material.side = THREE.DoubleSide;
    // mirror: two tubular arms from the A-pillar, tall black head with glass, small wide-angle mirror below
    rod([s * HW, 1.95, ZF + 0.22], [s * 1.2, 1.9, ZF + 0.32], 0.014, black, g); rod([s * HW, 1.45, ZF + 0.22], [s * 1.2, 1.5, ZF + 0.32], 0.014, black, g);
    rod([s * 1.2, 1.9, ZF + 0.32], [s * 1.2, 1.5, ZF + 0.32], 0.014, black, g);
    const mh = new THREE.Group(); mh.position.set(s * 1.24, 1.74, ZF + 0.32); mh.rotation.y = s * 0.12; g.add(mh);
    mesh(roundedBox(0.17, 0.32, 0.06, 0.02), black, [0, 0, 0], null, mh); mesh(box(0.14, 0.28, 0.004), MAT.mirror, [0, 0, 0.032], null, mh, false);
    mesh(roundedBox(0.15, 0.13, 0.05, 0.02), black, [0, -0.25, 0], null, mh); mesh(box(0.12, 0.1, 0.004), MAT.mirror, [0, -0.25, 0.027], null, mh, false);
  }
  // windscreen (slightly raked) + rubber frame, wipers, sun visor strip
  const ws = mesh(box(1.72, 0.72, 0.012), MAT.glass, [0, 1.7, ZF + 0.07], [-0.16, 0, 0], g, false);
  mesh(box(1.8, 0.04, 0.05), black, [0, 1.33, ZF + 0.02], null, g); mesh(box(1.8, 0.04, 0.05), black, [0, 2.06, ZF + 0.13], [-0.16, 0, 0], g);
  for (const wx of [-0.55, 0.15]) rod([wx, 1.37, ZF - 0.0], [wx + 0.5, 1.45, ZF + 0.01], 0.01, black, g);
  // front face: grille band with slats, headlights (rectangular, at the corners), indicators, bumper, fog lamps, plate (blank)
  mesh(roundedBox(1.3, 0.24, 0.03, 0.02), dark, [0, 1.15, ZF - 0.01], null, g);
  for (let i = 0; i < 4; i++) mesh(box(1.24, 0.025, 0.02), grey, [0, 1.06 + i * 0.06, ZF - 0.025], null, g, false);
  const headL = M({ color: '#f4f7fa', roughness: 0.08, metalness: 0.2, emissive: '#fff4d6', emissiveIntensity: 0.5 });
  const ambL = M({ color: '#c9782a', roughness: 0.3, emissive: '#ff8a00', emissiveIntensity: 0 }), ambR = M({ color: '#c9782a', roughness: 0.3, emissive: '#ff8a00', emissiveIntensity: 0 });
  const tail = M({ color: '#a8191a', roughness: 0.3, emissive: '#ff1a10', emissiveIntensity: 0.35 });
  for (const s of [-1, 1]) {
    mesh(roundedBox(0.36, 0.2, 0.05, 0.03), black, [s * 0.66, 0.9, ZF - 0.02], null, g);
    mesh(roundedBox(0.24, 0.15, 0.03, 0.03), headL, [s * 0.62, 0.9, ZF - 0.045], null, g, false);
    mesh(roundedBox(0.08, 0.15, 0.03, 0.02), s < 0 ? ambL : ambR, [s * 0.8, 0.9, ZF - 0.045], null, g, false);
    mesh(box(0.03, 0.05, 0.1), s < 0 ? ambL : ambR, [s * (HW + 0.012), 1.18, ZF + 0.4], null, g, false);        // side repeater
    mesh(cyl(0.045, 0.045, 0.03, 14), MAT.lens, [s * 0.68, 0.62, ZF - 0.09], [Math.PI / 2, 0, 0], g, false);
  }
  mesh(roundedBox(1.92, 0.2, 0.16, 0.05), paint('#55595f', 0.5), [0, 0.64, ZF - 0.03], null, g);                 // bumper
  mesh(box(0.42, 0.11, 0.01), M({ color: '#f1f3f5', roughness: 0.5 }), [0, 0.64, ZF - 0.115], null, g, false);    // plate (blank)
  // interior: dash, binnacle, steering wheel (left-hand drive), seats, driver
  mesh(roundedBox(1.74, 0.24, 0.32, 0.04), MAT.interior, [0, 1.36, ZF + 0.25], null, g);
  mesh(roundedBox(0.4, 0.1, 0.08, 0.02), black, [-0.45, 1.52, ZF + 0.32], [-0.4, 0, 0], g);
  const sw = new THREE.Group(); sw.position.set(-0.45, 1.5, ZF + 0.5); sw.rotation.x = -0.9; g.add(sw);
  mesh(new THREE.TorusGeometry(0.2, 0.018, 10, 40), black, [0, 0, 0], null, sw);
  for (const a of [0, Math.PI, -Math.PI / 2]) mesh(roundedBox(0.14, 0.04, 0.015, 0.006), black, [Math.cos(a) * 0.12, Math.sin(a) * 0.12, -0.01], [0, 0, a], sw);
  mesh(cyl(0.06, 0.06, 0.04, 20), black, [0, 0, 0], [Math.PI / 2, 0, 0], sw);
  for (const s of [-1, 1]) { mesh(roundedBox(0.5, 0.12, 0.45, 0.04), MAT.seat, [s * 0.45, 1.35, -1.75], null, g); mesh(roundedBox(0.5, 0.62, 0.12, 0.04), MAT.seat, [s * 0.45, 1.72, -1.5], [0.12, 0, 0], g); }
  const drv = buildPerson({ jacket: '#5a6f8f', pants: '#2b2b30', glove: '#d9a07c' }); g.add(drv.group);
  drv.pose({ pelvis: [-0.45, 1.48, -1.68], chest: [-0.45, 1.82, -1.66], head: [-0.45, 2.0, -1.78], sh: [[-0.64, 1.9, -1.68], [-0.26, 1.9, -1.68]], hand: [[-0.62, 1.55, -2.38], [-0.28, 1.55, -2.38]],
    hip: [[-0.55, 1.44, -1.7], [-0.35, 1.44, -1.7]], foot: [[-0.56, 0.98, -2.45], [-0.34, 0.98, -2.48]], elbowPole: [[-1, -1, 0.3], [1, -1, 0.3]], kneePole: [0, 1, -0.6] });
  // ---- cargo body: steel floor + drop sides with ribs (blue), headboard, tailgate; tarp over a frame (dark blue canvas with seams and ropes)
  const bodyC = M({ color: o.box || '#2f6aa8', roughness: 0.45, metalness: 0.3 });
  const Z0 = -1.18, Z1 = 2.95, ZL = Z1 - Z0, ZC = (Z0 + Z1) / 2, BW = 1.0;
  mesh(box(2 * BW, 0.1, ZL), dark, [0, 0.98, ZC], null, g);
  for (const s of [-1, 1]) {
    mesh(box(0.04, 0.5, ZL), bodyC, [s * BW, 1.28, ZC], null, g);
    for (let i = 0; i <= 6; i++) mesh(box(0.06, 0.5, 0.05), bodyC, [s * (BW + 0.01), 1.28, Z0 + 0.05 + i * (ZL - 0.1) / 6], null, g);   // posts
    mesh(box(0.06, 0.05, ZL), M({ color: '#d6d9dc', roughness: 0.4, metalness: 0.6 }), [s * (BW + 0.015), 1.53, ZC], null, g);        // top rail
    for (const y of [1.15, 1.4]) mesh(box(0.05, 0.03, ZL), bodyC, [s * (BW + 0.02), y, ZC], null, g, false);                         // ribs
  }
  mesh(box(2 * BW, 0.5, 0.04), bodyC, [0, 1.28, Z0], null, g);
  mesh(box(2 * BW, 0.5, 0.04), bodyC, [0, 1.28, Z1], null, g);
  for (const sx of [-0.6, 0.6]) mesh(box(0.08, 0.06, 0.06), MAT.chrome, [sx, 1.28, Z1 + 0.03], null, g);          // tailgate latches
  const tarpT = canvasTex(256, 128, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(0,0,0,0.18)'; for (let x = 0; x < w; x += 64) c.fillRect(x, 0, 3, h); c.fillStyle = 'rgba(255,255,255,0.12)'; for (let x = 6; x < w; x += 64) c.fillRect(x, 0, 2, h); c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(0, h - 10, w, 3); }, [4, 1]);
  const tarp = M({ color: o.tarp || '#24466f', map: tarpT, roughness: 0.92 });
  mesh(roundedBox(2 * BW + 0.04, 1.32, ZL + 0.02, 0.07), tarp, [0, 2.22, ZC], null, g);
  for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { const z = Z0 + 0.2 + i * (ZL - 0.4) / 8; rod([s * (BW + 0.03), 1.6, z], [s * (BW + 0.05), 1.53, z + 0.05], 0.008, paint('#d8d2b8', 0.8), g); }   // tie-down ropes
  // ---- rear: light clusters on the rear cross member, under-run bar (red/white), mud flaps, plate (yellow, blank)
  const stripe = canvasTex(64, 8, (c, w, h) => { for (let x = 0; x < w; x += 16) { c.fillStyle = '#d0201c'; c.fillRect(x, 0, 8, h); c.fillStyle = '#f2f2f2'; c.fillRect(x + 8, 0, 8, h); } }, [6, 1]);
  mesh(box(1.8, 0.1, 0.08), M({ color: '#ffffff', map: stripe, roughness: 0.5 }), [0, 0.5, Z1 - 0.1], null, g);
  for (const s of [-1, 1]) {
    mesh(roundedBox(0.36, 0.14, 0.06, 0.02), black, [s * 0.74, 0.82, Z1 - 0.02], null, g);
    mesh(box(0.11, 0.1, 0.02), tail, [s * 0.66, 0.82, Z1 + 0.012], null, g, false);
    mesh(box(0.09, 0.1, 0.02), s < 0 ? ambL : ambR, [s * 0.8, 0.82, Z1 + 0.012], null, g, false);
    mesh(box(0.06, 0.1, 0.02), MAT.lens, [s * 0.9, 0.82, Z1 + 0.012], null, g, false);
    mesh(box(0.5, 0.42, 0.015), black, [s * 0.72, 0.42, 2.0], null, g);
  }
  mesh(box(0.34, 0.16, 0.01), M({ color: '#f2c230', roughness: 0.5 }), [0, 0.66, Z1 + 0.01], null, g, false);
  // ---- wheels: front single (track 1,40), rear dual (track 1,42)
  const wheels = [];
  const fz = -1.85, rz = 1.51, R = 0.36;
  for (const s of [-1, 1]) { const w = truckWheel(s); w.w.position.set(s * 0.7, R, fz); g.add(w.w); wheels.push(w); }
  for (const s of [-1, 1]) for (const k of [0, 1]) { const w = truckWheel(s, k === 0); w.w.position.set(s * (0.71 + (k ? 0.11 : -0.11)), R, rz); g.add(w.w); wheels.push(w); }
  for (const s of [-1, 1]) mesh(box(0.5, 0.04, 0.9), black, [s * 0.75, 0.9, rz], null, g);   // rear mudguards under the body
  mesh(cyl(0.05, 0.05, 1.3, 10), MAT.chassis, [0, R, rz], [0, 0, Math.PI / 2], g); mesh(new THREE.SphereGeometry(0.15, 12, 8), MAT.chassis, [0, R, rz], null, g);
  function update(r, t) {
    root.position.set(r.x, r.y || 0, r.z); root.rotation.order = 'YXZ'; root.rotation.y = r.a; root.rotation.x = r.pitch || 0;
    const ang = -(r.dist || 0) / R; for (const w of wheels) w.w.rotation.x = ang;
    const on = (k) => (k && blinkOn(t) ? 2.6 : 0);
    ambL.emissiveIntensity = on(r.blinkL); ambR.emissiveIntensity = on(r.blinkR);
    ambL.color.set(ambL.emissiveIntensity ? '#ffc060' : '#c9782a'); ambR.color.set(ambR.emissiveIntensity ? '#ffc060' : '#c9782a');
    tail.emissiveIntensity = r.brake ? 3.0 : 0.35;
  }
  return { group: root, update, driver: drv };
}

// =====================================================================================================================
//  SEDAN — generic B-segment saloon (research §6): 4,43 × 1,73 × 1,475 m, wheelbase 2,55 m, tyres 185/60 R15 (Ø ≈ 0,60 m).
//  Local: origin on the ground at the footprint centre, forward −z. No logo, no brand.
// =====================================================================================================================
export function buildCar(o = {}) {
  const root = new THREE.Group(), g = new THREE.Group(); root.add(g);
  const paintM = M({ color: o.color || '#e9ecef', roughness: 0.22, metalness: 0.35 }), black = MAT.black, dark = paint('#141518', 0.5);
  const L2 = 2.215, WB2 = 1.275, R = 0.30, HW = 0.865;
  // body: closed side profile with the wheel arches cut in, extruded across the width with a big bevel (watertight), then bent:
  // narrower towards both ends in plan, tucked in above the shoulder (tumblehome). Same bend for glass, pillars and roof so they sit flush.
  const bend = (g, top = 0.7, k = 0.08, kz = 0.12) => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), z = p.getZ(i), e = Math.max(0, Math.abs(z) - 1.6) / 0.62, t = Math.max(0, y - top) / 0.75; p.setX(i, p.getX(i) * (1 - kz * e * e) * (1 - k * Math.min(1, t) * Math.min(1, t) * 4)); } g.computeVertexNormals(); return g; };
  const ext = (P, W, b, seg = 3) => { const sh = new THREE.Shape(); P.forEach(([z, y], i) => (i ? sh.lineTo(-z, y) : sh.moveTo(-z, y))); const gg = new THREE.ExtrudeGeometry(sh, { depth: W - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: seg, curveSegments: 8 }); gg.translate(0, 0, -(W - 2 * b) / 2); gg.rotateY(Math.PI / 2); return gg; };
  const pts = [];
  const arch = (zc) => { const r = 0.37, n = 16; for (let i = 0; i <= n; i++) { const th = -0.1 + (Math.PI + 0.2) * (i / n); pts.push([zc + r * Math.cos(th), 0.3 + r * Math.sin(th)]); } };
  pts.push([-2.12, 0.2], [-2.2, 0.3], [-2.225, 0.45], [-2.21, 0.6], [-2.12, 0.72], [-1.85, 0.78], [-1.4, 0.83], [-0.95, 0.89], [0.4, 0.93], [1.55, 0.95], [2.0, 0.93], [2.17, 0.86], [2.215, 0.7], [2.21, 0.45], [2.16, 0.24]);
  arch(WB2); arch(-WB2);
  const body = mesh(bend(ext(pts, 2 * HW, 0.1, 4)), paintM, [0, 0, 0], null, g);
  const glassM = M({ color: '#151c24', roughness: 0.06, metalness: 0.55, envMapIntensity: 1.2 });
  const gpro = [[-0.95, 0.86], [-0.32, 1.4], [0.76, 1.42], [1.55, 0.92]];
  mesh(bend(ext(gpro, 1.5, 0.05), 0.86, 0.06, 0.1), glassM, [0, 0, 0], null, g);
  // roof skin and C-pillars in body colour, on the glass surface
  mesh(bend(ext([[-0.36, 1.39], [-0.3, 1.435], [0.74, 1.455], [0.82, 1.4]], 1.48, 0.03), 0.86, 0.06, 0.1), paintM, [0, 0, 0], null, g);
  for (const sd of [-1, 1]) {
    mesh(bend(ext([[0.74, 1.425], [1.0, 1.425], [1.56, 0.9], [1.22, 0.9]], 0.06, 0.01, 1).translate(sd * 0.735, 0, 0), 0.86, 0.06, 0.1), paintM, [0, 0, 0], null, g);              // C-pillars
    mesh(bend(ext([[-0.97, 0.88], [-0.88, 0.88], [-0.29, 1.4], [-0.36, 1.41]], 0.06, 0.01, 1).translate(sd * 0.735, 0, 0), 0.86, 0.06, 0.1), paintM, [0, 0, 0], null, g);   // A-pillars
  }
  for (const s of [-1, 1]) {
    mesh(box(0.03, 0.44, 0.07), dark, [s * 0.705, 1.14, 0.33], [0, 0, s * -0.17], g);                                                 // B-pillar (black)
    for (const z of [-0.95, 0.33, 1.42]) mesh(box(0.008, 0.48, 0.01), dark, [s * (HW + 0.002), 0.6, z], null, g, false);             // door seams
    for (const z of [-0.2, 0.95]) mesh(roundedBox(0.03, 0.03, 0.14, 0.01), MAT.chrome, [s * (HW + 0.01), 0.82, z], null, g, false);    // handles
    // side mirror: black base + body-colour housing + glass
    mesh(box(0.14, 0.06, 0.12), dark, [s * 0.76, 0.95, -0.82], null, g);
    mesh(roundedBox(0.18, 0.12, 0.1, 0.04), paintM, [s * 0.9, 1.0, -0.8], null, g);
    mesh(box(0.15, 0.09, 0.005), MAT.mirror, [s * 0.9, 1.0, -0.745], null, g, false);
  }
  // front: headlights (swept clusters), grille (black, chrome bar), lower intake, fog lamps, plate (white, blank)
  const headM = M({ color: '#f4f7fa', roughness: 0.08, metalness: 0.3, emissive: '#fff4d6', emissiveIntensity: 0.6 });
  const ambL = M({ color: '#c9782a', roughness: 0.3, emissive: '#ff8a00', emissiveIntensity: 0 }), ambR = M({ color: '#c9782a', roughness: 0.3, emissive: '#ff8a00', emissiveIntensity: 0 });
  const tail = M({ color: '#a3161a', roughness: 0.25, emissive: '#ff1a10', emissiveIntensity: 0.3 });
  for (const s of [-1, 1]) {
    const hl = mesh(roundedBox(0.36, 0.1, 0.12, 0.03), dark, [s * 0.5, 0.63, -2.15], [0.3, s * 0.15, 0], g);
    mesh(roundedBox(0.3, 0.065, 0.04, 0.02), headM, [s * 0.5, 0.635, -2.2], [0.3, s * 0.15, 0], g, false);
    mesh(box(0.06, 0.04, 0.03), s < 0 ? ambL : ambR, [s * 0.68, 0.63, -2.12], [0, s * 0.45, 0], g, false);
    mesh(cyl(0.03, 0.03, 0.02, 12), MAT.lens, [s * 0.6, 0.28, -2.21], [Math.PI / 2, 0, 0], g, false);
    // tail light clusters
    mesh(roundedBox(0.4, 0.11, 0.08, 0.03), tail, [s * 0.52, 0.78, 2.17], [0, s * -0.12, 0], g, false);
    mesh(box(0.1, 0.04, 0.02), s < 0 ? ambL : ambR, [s * 0.45, 0.72, 2.205], null, g, false);
  }
  mesh(roundedBox(0.56, 0.1, 0.05, 0.03), black, [0, 0.55, -2.215], null, g);
  mesh(box(0.54, 0.02, 0.02), MAT.chrome, [0, 0.575, -2.24], null, g, false);
  mesh(roundedBox(1.3, 0.12, 0.08, 0.04), black, [0, 0.27, -2.19], null, g);
  mesh(box(0.4, 0.09, 0.01), M({ color: '#f2f4f6', roughness: 0.5 }), [0, 0.42, -2.235], null, g, false);
  mesh(box(0.4, 0.09, 0.01), M({ color: '#f2f4f6', roughness: 0.5 }), [0, 0.55, 2.22], null, g, false);
  mesh(roundedBox(1.3, 0.12, 0.08, 0.04), black, [0, 0.3, 2.17], null, g);                                   // rear bumper
  mesh(cyl(0.03, 0.03, 0.12, 10), MAT.chrome, [0.45, 0.2, 2.16], [Math.PI / 2, 0, 0], g);
  // details: bonnet crown, front bumper lip, plate recess, wiper arms at the base of the windscreen
  mesh(roundedBox(1.4, 0.05, 0.12, 0.02), black, [0, 0.2, -2.12], null, g);
  mesh(box(0.45, 0.13, 0.012), dark, [0, 0.42, -2.228], null, g, false);
  for (const s of [-1, 1]) { rod([s * 0.62, 0.93, -0.9], [s * 0.04, 0.955, -0.86], 0.011, MAT.black, g, 6); rod([s * 0.3, 0.935, -0.9], [s * 0.3, 0.91, -1.0], 0.012, MAT.black, g, 6); }
  mesh(box(1.5, 0.1, 3.9), dark, [0, 0.2, 0], null, g);                                                    // underbody
  const wheels = [];
  for (const z of [-WB2, WB2]) for (const s of [-1, 1]) { const w = carWheel(s); w.w.position.set(s * 0.765, R, z); w.p0 = w.w.position.clone(); g.add(w.w); wheels.push(w); }
  const XA = new THREE.Vector3(1, 0, 0);
  function update(r, t) {
    root.position.set(r.x, r.y || 0, r.z); root.rotation.order = 'YXZ'; root.rotation.y = r.a; root.rotation.x = r.pitch || 0;
    const ang = -(r.dist || 0) / R, fast = (r.v || 0) / R / 30 * 57.3 > 25, bp = r.bodyPitch || 0;
    g.rotation.x = bp;   // body-only pitch (suspension): the wheels are counter-placed so they stay on the road
    for (const w of wheels) { w.w.position.copy(w.p0).applyAxisAngle(XA, -bp); w.w.rotation.x = ang - bp; w.spokes.visible = !fast; w.blur.visible = fast; }
    const on = (k) => (k && blinkOn(t) ? 2.6 : 0);
    ambL.emissiveIntensity = on(r.blinkL); ambR.emissiveIntensity = on(r.blinkR);
    tail.emissiveIntensity = r.brake ? 3.2 : 0.3;
  }
  return { group: root, update };
}

// =====================================================================================================================
//  ROADS. A ribbon builder over a centreline sampler f(s) → {x, y, z, fx, fz} (unit forward in xz). Right = (−fz, fx).
// =====================================================================================================================
function ribbon(f, s0, s1, d0, d1, yo, step, arrays) {
  const P = arrays.P, U = arrays.U, I = arrays.I; let n0 = P.length / 3;
  const N = Math.max(1, Math.ceil((s1 - s0) / step));
  for (let i = 0; i <= N; i++) {
    const s = s0 + (s1 - s0) * i / N, p = f(s), rx = -p.fz, rz = p.fx;
    for (const d of [d0, d1]) { P.push(p.x + rx * d, p.y + yo + (p.dy ? p.dy(d) : 0), p.z + rz * d); U.push(d / 4, s / 8); }
    if (i) { const a = n0 + (i - 1) * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
}
function arraysGeo(A) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(A.P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(A.U, 2)); g.setIndex(A.I); g.computeVertexNormals(); return g; }
const newA = () => ({ P: [], U: [], I: [] });

const asphaltTex = (() => { const rnd = prng(77); return canvasTex(512, 512, (c, w, h) => {
  c.fillStyle = '#505257'; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 12000; i++) { const k = 55 + Math.floor(rnd() * 60); c.fillStyle = `rgba(${k},${k},${k + 3},0.55)`; c.fillRect(rnd() * w, rnd() * h, 1.6, 1.6); }
  for (let i = 0; i < 40; i++) { c.fillStyle = 'rgba(28,28,30,0.10)'; c.beginPath(); c.ellipse(rnd() * w, rnd() * h, 20 + 70 * rnd(), 8 + 30 * rnd(), rnd() * 3, 0, 7); c.fill(); }
  c.fillStyle = 'rgba(30,30,32,0.18)'; for (const x of [150, 362]) c.fillRect(x, 0, 46, h);   // wheel tracks (polished, darker)
}, [1, 1]); })();
const dirtTex = (() => { const rnd = prng(78); return canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#9a8a6c'; c.fillRect(0, 0, w, h); for (let i = 0; i < 5000; i++) { const k = rnd(); c.fillStyle = k < 0.4 ? 'rgba(120,104,80,0.6)' : k < 0.7 ? 'rgba(150,138,110,0.6)' : 'rgba(96,110,62,0.5)'; c.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 3, 2 + rnd() * 3); } }, [1, 1]); })();
const grassTex = (() => { const rnd = prng(31); return canvasTex(512, 512, (c, w, h) => {
  c.fillStyle = '#6a7d42'; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) { const k = rnd(); c.fillStyle = k < 0.5 ? `rgba(70,${92 + Math.floor(rnd() * 40)},40,0.6)` : k < 0.8 ? `rgba(${118 + Math.floor(rnd() * 30)},${112 + Math.floor(rnd() * 30)},66,0.5)` : 'rgba(100,90,62,0.45)'; c.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 3, 2 + rnd() * 3); }
}, [1, 1]); })();
export const ROADM = {
  asphalt: M({ color: '#ffffff', map: asphaltTex, roughness: 0.93 }),
  shoulder: M({ color: '#ffffff', map: dirtTex, roughness: 0.97 }),
  white: M({ color: '#eeede6', roughness: 0.65, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
  yellow: M({ color: '#e9b41f', roughness: 0.65, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
  grass: M({ color: '#ffffff', map: grassTex, roughness: 0.97 }),
};
// markings along a road: edge lines (white, solid, 15 cm at d = ±3,35) + centre line (yellow 15 cm): solid where solid(s), else 3 m dashes every 9 m
function markings(f, s0, s1, solid, g, yo = 0.012) {
  const W = newA(), Y = newA();
  for (const d of [-3.35, 3.35]) ribbon(f, s0, s1, d - 0.075, d + 0.075, yo, 2, W);
  let s = s0;
  while (s < s1) {
    if (solid(s)) { let e = s; while (e < s1 && solid(e)) e += 0.5; ribbon(f, s, Math.min(e, s1), -0.075, 0.075, yo, 1.5, Y); s = e; }
    else { const k = Math.floor(s / 9) * 9, a = Math.max(s, k), b = Math.min(k + 3, s1); if (b > a && !solid(a)) { let bb = a; while (bb < b && !solid(bb)) bb += 0.25; ribbon(f, a, bb, -0.075, 0.075, yo, 1.5, Y); } s = k + 9; }
  }
  const mw = new THREE.Mesh(arraysGeo(W), ROADM.white), my = new THREE.Mesh(arraysGeo(Y), ROADM.yellow); mw.receiveShadow = my.receiveShadow = true; g.add(mw, my);
}

// ---------------------------------------------------------------- traffic signs (QCVN 41:2024 shapes; pictograms simplified)
function signTex(kind) {
  return canvasTex(256, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    const car = (x, y, s, col) => { c.fillStyle = col; c.beginPath(); c.roundRect(x - 20 * s, y - 14 * s, 40 * s, 30 * s, 6 * s); c.fill(); c.fillRect(x - 24 * s, y + 4 * s, 48 * s, 12 * s); c.fillStyle = '#ffffff'; c.fillRect(x - 13 * s, y - 9 * s, 26 * s, 10 * s); c.fillStyle = col; c.fillRect(x - 22 * s, y + 16 * s, 9 * s, 8 * s); c.fillRect(x + 13 * s, y + 16 * s, 9 * s, 8 * s); };
    if (kind === 'P125' || kind === 'DP133') {
      c.fillStyle = '#ffffff'; c.beginPath(); c.arc(128, 128, 120, 0, 7); c.fill();
      if (kind === 'P125') { c.strokeStyle = '#d21f1b'; c.lineWidth = 26; c.beginPath(); c.arc(128, 128, 107, 0, 7); c.stroke(); car(92, 124, 1.25, '#d21f1b'); car(164, 124, 1.25, '#111111'); }
      else { c.strokeStyle = '#222'; c.lineWidth = 6; c.beginPath(); c.arc(128, 128, 116, 0, 7); c.stroke(); car(92, 124, 1.25, '#8c8c8c'); car(164, 124, 1.25, '#8c8c8c'); c.strokeStyle = '#111'; c.lineWidth = 14; c.beginPath(); c.moveTo(48, 208); c.lineTo(208, 48); c.stroke(); }
    } else if (kind === 'W201a') {
      const tri = (m) => { c.beginPath(); c.moveTo(w / 2, 14 + m); c.lineTo(w - 10 - m * 1.1, h - 30 - m * 0.55); c.lineTo(10 + m * 1.1, h - 30 - m * 0.55); c.closePath(); };
      c.fillStyle = '#d21f1b'; tri(0); c.fill(); c.fillStyle = '#f7c925'; tri(22); c.fill();
      c.strokeStyle = '#111'; c.lineWidth = 16; c.lineCap = 'butt'; c.beginPath(); c.moveTo(146, 200); c.lineTo(146, 140); c.quadraticCurveTo(146, 104, 112, 104); c.stroke();
      c.fillStyle = '#111'; c.beginPath(); c.moveTo(84, 104); c.lineTo(116, 80); c.lineTo(116, 128); c.closePath(); c.fill();
    }
  }, [1, 1]);
}
export function buildSign(kinds, poleH = 2.4) {
  const g = new THREE.Group(), pole = paint('#9aa0a6', 0.45);
  const n = kinds.length; mesh(cyl(0.035, 0.035, poleH + 0.8 * n, 10), pole, [0, (poleH + 0.8 * n) / 2, 0], null, g);
  kinds.forEach((k, i) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 0.75), M({ map: signTex(k), transparent: true, alphaTest: 0.4, roughness: 0.5 })); m.position.set(0, poleH + 0.42 + (n - 1 - i) * 0.82, 0.045); g.add(m);
    const back = new THREE.Mesh(new THREE.CircleGeometry(0.36, 24), paint('#8e949a', 0.5)); back.position.set(0, m.position.y, 0.035); back.rotation.y = Math.PI; g.add(back);
  });
  return g;
}

// ---------------------------------------------------------------- vegetation (instanced): trunks + 2 crown shapes
function forest(list, g) {
  const n = list.length, o = new THREE.Object3D();
  const trunkM = M({ color: '#5b4636', roughness: 0.9 }), leafA = M({ color: '#4c7a36', roughness: 0.85, flatShading: true }), leafB = M({ color: '#3a6a2e', roughness: 0.85, flatShading: true }), leafC = M({ color: '#6b8a3a', roughness: 0.85, flatShading: true });
  const tr = new THREE.InstancedMesh(cyl(0.1, 0.15, 1, 7), trunkM, n), cA = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), leafA, n), cB = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), leafB, n), cC = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), leafC, n);
  list.forEach(([x, y, z, k, kind], i) => {
    const H = (kind ? 5.5 : 3.4) * k;
    o.position.set(x, y + H / 2, z); o.rotation.set(0, 0, 0); o.scale.set(k, H, k); o.updateMatrix(); tr.setMatrixAt(i, o.matrix);
    o.position.set(x, y + H + 0.6 * k, z); o.scale.set(1.8 * k, (kind ? 2.6 : 1.7) * k, 1.8 * k); o.rotation.set(0, i, 0); o.updateMatrix(); cA.setMatrixAt(i, o.matrix);
    o.position.set(x + 0.7 * k, y + H + 1.3 * k, z + 0.3 * k); o.scale.set(1.25 * k, (kind ? 1.9 : 1.2) * k, 1.25 * k); o.updateMatrix(); cB.setMatrixAt(i, o.matrix);
    o.position.set(x - 0.6 * k, y + H + 0.9 * k, z - 0.5 * k); o.scale.set(1.1 * k, 1.1 * k, 1.1 * k); o.updateMatrix(); cC.setMatrixAt(i, o.matrix);
  });
  for (const m of [tr, cA, cB, cC]) { m.castShadow = true; m.receiveShadow = true; g.add(m); }
}

// =====================================================================================================================
//  WORLD A: the curve on the hillside (vx-time.js → RA)
// =====================================================================================================================
export function buildWorldA(K) {
  const g = new THREE.Group(), rnd = prng(101), RA = K.RA;
  const f = (s) => { const p = K.PA(s); return { x: p.x, y: 0, z: p.z, fx: p.fx, fz: p.fz }; };
  const S0 = -420, S1 = RA.LC + 620;
  // asphalt (top y = 0), shoulders (gravel/earth), skirt down to the grass (y −0,15)
  const A = newA(), SH = newA(), SK = newA();
  ribbon(f, S0, S1, -3.5, 3.5, 0, 1.5, A);
  ribbon(f, S0, S1, 3.5, 4.6, -0.02, 1.5, SH); ribbon(f, S0, S1, -4.6, -3.5, -0.02, 1.5, SH);
  const fs = (s) => ({ ...f(s), dy: (d) => (Math.abs(d) > 5 ? -0.14 : 0) });
  ribbon(fs, S0, S1, 4.6, 5.6, -0.02, 2, SK); ribbon(fs, S0, S1, -5.6, -4.6, -0.02, 2, SK);
  const ma = new THREE.Mesh(arraysGeo(A), ROADM.asphalt); ma.receiveShadow = true; g.add(ma);
  const ms = new THREE.Mesh(arraysGeo(SH), ROADM.shoulder); ms.receiveShadow = true; g.add(ms);
  const mk = new THREE.Mesh(arraysGeo(SK), ROADM.shoulder); mk.receiveShadow = true; g.add(mk);
  markings(f, S0, S1, (s) => s >= RA.solid[0] && s <= RA.solid[1], g);
  // ground
  const gm = mesh(new THREE.PlaneGeometry(1400, 1400), ROADM.grass, [-150, -0.15, 0], [-Math.PI / 2, 0, 0], g, false); gm.receiveShadow = true;
  ROADM.grass.map.repeat.set(140, 140);
  // the cut hillside inside the curve: earth cut slope (reddish-yellow laterite with streaks) → grassy top with trees
  const cutT = (() => { const r2 = prng(5); return canvasTex(512, 128, (c, w, h) => { c.fillStyle = '#b07a4a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { c.fillStyle = r2() < 0.5 ? 'rgba(150,96,56,0.5)' : 'rgba(196,150,100,0.45)'; c.fillRect(r2() * w, r2() * h, 2 + r2() * 4, 8 + r2() * 40); } for (let i = 0; i < 160; i++) { c.fillStyle = 'rgba(86,112,52,0.75)'; c.beginPath(); c.ellipse(r2() * w, r2() * h * 0.5, 4 + r2() * 12, 3 + r2() * 6, 0, 0, 7); c.fill(); } }, [14, 1]); })();
  const cutM = M({ color: '#ffffff', map: cutT, roughness: 0.95 });
  const R0 = RA.HILL_R0;
  const slope = [[R0 + 0.6, -0.15], [R0, 0.4], [R0 - 1.2, 3.2], [R0 - 2.4, 6.4], [R0 - 3.4, 9.0], [R0 - 4.2, 10.6]].map(([r, y]) => new THREE.Vector2(r, y));
  const hs = new THREE.Mesh(new THREE.LatheGeometry(slope.reverse(), 160), cutM); hs.position.set(RA.C[0], 0, RA.C[1]); hs.receiveShadow = true; g.add(hs);
  const top = [[R0 - 4.2, 10.6], [R0 - 8, 12.2], [R0 - 16, 13.6], [R0 - 30, 15.0], [0.01, 16.2]].map(([r, y]) => new THREE.Vector2(r, y));
  const ht = new THREE.Mesh(new THREE.LatheGeometry(top.reverse(), 160), ROADM.grass); ht.position.copy(hs.position); ht.receiveShadow = true; g.add(ht);
  // trees: on the hill top (dense near the rim — that is what blocks the view), along both straights, outside the curve
  const T = [];
  const hillY = (r) => (r > R0 - 4.2 ? 10.6 : r > R0 - 8 ? lerp(10.6, 12.2, (R0 - 4.2 - r) / 3.8) : r > R0 - 16 ? lerp(12.2, 13.6, (R0 - 8 - r) / 8) : lerp(13.6, 16, clamp01((R0 - 16 - r) / 30)));
  for (let i = 0; i < 260; i++) { const r = R0 - 5 - rnd() * 34, a = rnd() * Math.PI * 2; T.push([RA.C[0] + r * Math.cos(a), hillY(r) - 0.2, RA.C[1] + r * Math.sin(a), 0.8 + rnd() * 0.6, rnd() < 0.5 ? 1 : 0]); }
  for (let s = S0; s < S1; s += 6 + rnd() * 9) {
    const p = f(s);
    for (const side of [-1, 1]) {
      if (rnd() < 0.35) continue;
      const d = side * (8 + rnd() * 16), x = p.x - p.fz * d, z = p.z + p.fx * d;
      if (Math.hypot(x - RA.C[0], z - RA.C[1]) < R0 + 3) continue;
      T.push([x, -0.15, z, 0.8 + rnd() * 0.7, rnd() < 0.4 ? 1 : 0]);
    }
  }
  // scattered trees further out
  for (let i = 0; i < 240; i++) { const x = -500 + rnd() * 700, z = -300 + rnd() * 700; let ok = true; for (let s = S0; s < S1; s += 10) { const p = f(s); if (Math.hypot(x - p.x, z - p.z) < 14) { ok = false; break; } } if (Math.hypot(x - RA.C[0], z - RA.C[1]) < R0 + 2) ok = false; if (ok) T.push([x, -0.15, z, 0.9 + rnd() * 0.7, rnd() < 0.5 ? 1 : 0]); }
  // keep the rider in view: drop any tree whose trunk or crown comes within reach of the camera → rider line (whole film, road A)
  const LINES = [];
  for (let t = 0; t < K.DUR; t += 0.1) { const st = K.state(t); if (st.road !== 'A') continue; const c = K.cams(t).main.pos; LINES.push([c, [st.bike.x, 1.0, st.bike.z]]); }
  const dSeg = (p, a, b) => { const ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], ap = [p[0] - a[0], p[1] - a[1], p[2] - a[2]]; const u = clamp01((ab[0] * ap[0] + ab[1] * ap[1] + ab[2] * ap[2]) / (ab[0] ** 2 + ab[1] ** 2 + ab[2] ** 2)); return Math.hypot(ap[0] - ab[0] * u, ap[1] - ab[1] * u, ap[2] - ab[2] * u); };
  const TK = T.filter(([x, y, z, k, kind]) => {
    const H = (kind ? 5.5 : 3.4) * k, pts = [[x, y + H * 0.5, z, 0.4], [x, y + H + 0.6 * k, z, 1.9 * k + 0.4], [x, y + H + 1.4 * k, z, 1.5 * k + 0.4]];
    for (const [a, b] of LINES) { if (Math.hypot(a[0] - x, a[2] - z) > Math.hypot(a[0] - b[0], a[2] - b[2]) + 12) continue; for (const [px, py, pz, r] of pts) if (dSeg([px, py, pz], a, b) < r) return false; }
    return true;
  });
  forest(TK, g);
  // bushes on the shoulders' outer edge
  const bushM = M({ color: '#557d38', roughness: 0.9, flatShading: true }), BN = [];
  for (let s = S0; s < S1; s += 3 + rnd() * 5) { const p = f(s); for (const side of [-1, 1]) { if (rnd() < 0.4) continue; const d = side * (6.0 + rnd() * 2.5), x = p.x - p.fz * d, z = p.z + p.fx * d; if (Math.hypot(x - RA.C[0], z - RA.C[1]) < R0 + 0.3) continue; BN.push([x, z, 0.5 + rnd() * 0.6]); } }
  { const im = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), bushM, BN.length), o = new THREE.Object3D(); BN.forEach(([x, z, k], i) => { o.position.set(x, -0.15 + 0.35 * k, z); o.scale.set(1.3 * k, 0.75 * k, 1.1 * k); o.rotation.y = i; o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.castShadow = im.receiveShadow = true; g.add(im); }
  // guide posts (cọc tiêu) on the outside edge of the curve: white, red top band, every 5 m
  const postM = paint('#f1f1ee', 0.55), redM = M({ color: '#d0201c', roughness: 0.4, emissive: '#400', emissiveIntensity: 0.2 });
  for (let s = -10; s <= RA.LC + 10; s += 5) { const p = K.WA(s, 5.0); mesh(box(0.15, 0.8, 0.15), postM, [p.x, 0.25, p.z], [0, p.a, 0], g); mesh(box(0.155, 0.14, 0.155), redM, [p.x, 0.58, p.z], [0, p.a, 0], g, false); }
  // power poles along straight 1 (right side)
  const poleM = paint('#b5b2aa', 0.8);
  for (let s = -400; s < -20; s += 40) { const p = K.WA(s, 7.5); const q = new THREE.Group(); q.position.set(p.x, -0.15, p.z); g.add(q); mesh(cyl(0.11, 0.17, 8.4, 10), poleM, [0, 4.2, 0], null, q); mesh(box(1.4, 0.1, 0.1), poleM, [0, 7.9, 0], null, q); }
  // signs: P.125 + W.201a before the curve (right side, facing the rider), DP.133 after the solid line ends
  const sa = buildSign(['W201a', 'P125']); { const p = K.WA(RA.signA, 5.2); sa.position.set(p.x, -0.15, p.z); sa.rotation.y = p.a; } g.add(sa);
  const se = buildSign(['DP133']); { const p = K.WA(RA.signEnd, 5.2); se.position.set(p.x, -0.15, p.z); se.rotation.y = p.a; } g.add(se);
  // a few houses far off straight 2 (village), tube-house boxes with tiled roofs
  const hm = [paint('#e9d8a6', 0.85), paint('#d8e3cf', 0.85), paint('#f1c6a8', 0.85), paint('#e8e4da', 0.85)], roof = paint('#8a5a44', 0.9);
  for (let i = 0; i < 12; i++) { const s = RA.LC + 260 + i * 22 + rnd() * 8, p = K.WA(s, (i % 2 ? -1 : 1) * (16 + rnd() * 6)); const w = 5 + rnd() * 3, h = 4 + Math.floor(rnd() * 2) * 3.3; const b = mesh(box(w, h, 9), hm[i % 4], [p.x, h / 2 - 0.15, p.z], [0, p.a, 0], g); const rf = mesh(box(w + 0.3, 0.3, 9.4), roof, [p.x, h - 0.05, p.z], [0, p.a, 0], g); }
  return { group: g };
}
const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);

// =====================================================================================================================
//  WORLD B: the humped river bridge (vx-time.js → RB). Road on an embankment (side slopes 1 : 1,5) up the 6 % ramps, a three-span
//  concrete deck over the river (|u| < 26) with concrete railings; W-beam guard rail along the ramps.
// =====================================================================================================================
export function buildWorldB(K) {
  const g = new THREE.Group(), RB = K.RB, XB = RB.XB, rnd = prng(202);
  const f = (u) => ({ x: XB, y: K.yB(u), z: -u, fx: 0, fz: -1 });
  const U0 = -320, U1 = 320;
  const A = newA(), SH = newA();
  ribbon(f, U0, U1, -3.5, 3.5, 0, 1, A);
  ribbon(f, U0, U1, 3.5, 4.3, -0.02, 1, SH); ribbon(f, U0, U1, -4.3, -3.5, -0.02, 1, SH);
  const ma = new THREE.Mesh(arraysGeo(A), ROADM.asphalt); ma.receiveShadow = true; g.add(ma);
  const ms = new THREE.Mesh(arraysGeo(SH), ROADM.shoulder); ms.receiveShadow = true; g.add(ms);
  markings(f, U0, U1, (u) => Math.abs(u) < 115, g);
  // embankment side slopes (where the road is above the plain and not over the river)
  const EM = newA();
  for (const side of [-1, 1]) {
    for (const [a, b] of [[-RB.u0 - 2, -RB.deck], [RB.deck, RB.u0 + 2]]) {
      const N = Math.ceil((b - a) / 1); let n0 = EM.P.length / 3;
      for (let i = 0; i <= N; i++) { const u = a + (b - a) * i / N, y = K.yB(u) - 0.02, h = y + 0.15, out = 4.3 + 1.5 * h;
        EM.P.push(XB + side * 4.3, y, -u, XB + side * out, -0.16, -u); EM.U.push(0, u / 6, h / 3, u / 6);
        if (i) { const q = n0 + (i - 1) * 2; if (side > 0) EM.I.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); else EM.I.push(q, q + 2, q + 1, q + 1, q + 2, q + 3); } }
    }
  }
  const emM = M({ color: '#ffffff', map: grassTex.clone(), roughness: 0.97 }); emM.map.repeat.set(1, 1); emM.map.needsUpdate = true;
  const em = new THREE.Mesh(arraysGeo(EM), emM); em.receiveShadow = true; em.material.side = THREE.DoubleSide; g.add(em);
  // bridge deck: slab under the carriageway following the profile, girders, fascia, piers, abutments
  const conc = M({ color: '#b9b6ae', roughness: 0.88 }), concD = M({ color: '#9b978e', roughness: 0.9 });
  const DK = newA(), FA = newA();
  ribbon((u) => ({ ...f(u), y: K.yB(u) - 0.85 }), -RB.deck, RB.deck, -4.4, 4.4, 0, 1, DK);
  for (const side of [-1, 1]) { const N = 52; let n0 = FA.P.length / 3; for (let i = 0; i <= N; i++) { const u = -RB.deck + 2 * RB.deck * i / N, y = K.yB(u); FA.P.push(XB + side * 4.4, y + 0.25, -u, XB + side * 4.4, y - 0.85, -u); FA.U.push(0, 0, 0, 0); if (i) { const q = n0 + (i - 1) * 2; if (side > 0) FA.I.push(q, q + 2, q + 1, q + 1, q + 2, q + 3); else FA.I.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } } }
  const dk = new THREE.Mesh(arraysGeo(DK), concD); dk.material.side = THREE.DoubleSide; g.add(dk);
  const fa = new THREE.Mesh(arraysGeo(FA), conc); fa.castShadow = true; fa.receiveShadow = true; fa.material.side = THREE.DoubleSide; g.add(fa);
  // curbs + concrete railing (posts every 2 m, two rails) on the deck; W-beam guard rail on the ramps
  const railM = M({ color: '#d8d6cf', roughness: 0.7 });
  for (const side of [-1, 1]) {
    const CU = newA(); ribbon((u) => ({ ...f(u), y: K.yB(u) + 0.2 }), -RB.deck - 2, RB.deck + 2, side > 0 ? 3.6 : -4.4, side > 0 ? 4.4 : -3.6, 0, 1, CU);
    const cu = new THREE.Mesh(arraysGeo(CU), conc); cu.receiveShadow = true; g.add(cu);
    for (const [y0, w] of [[0.95, 0.14], [0.55, 0.1]]) { const RL = newA(); ribbon((u) => ({ ...f(u), y: K.yB(u) + 0.2 + y0 }), -RB.deck - 2, RB.deck + 2, side * 4.1 - 0.12, side * 4.1 + 0.12, 0, 1, RL); const rl = new THREE.Mesh(arraysGeo(RL), railM); rl.castShadow = true; g.add(rl); const RS = newA(); ribbon((u) => ({ ...f(u), y: K.yB(u) + 0.2 + y0 - w, dy: (d) => (d > side * 4.1 ? 0 : 0) }), -RB.deck - 2, RB.deck + 2, side * 4.1 - 0.12, side * 4.1 + 0.12, 0, 1, RS); }
    for (let u = -RB.deck - 2; u <= RB.deck + 2; u += 2) { const y = K.yB(u); mesh(box(0.2, 0.95, 0.2), railM, [XB + side * 4.1, y + 0.2 + 0.47, -u], null, g); }
    // W-beam on posts along both ramps (outside the shoulder)
    for (const [a, b] of [[-RB.u0 + 4, -RB.deck - 2], [RB.deck + 2, RB.u0 - 4]]) {
      const WBm = newA(); ribbon((u) => ({ ...f(u), y: K.yB(u) + 0.62 }), a, b, side * 4.45 - 0.0, side * 4.45 + 0.0001, 0, 1, WBm);
      const beam = newA(); { const N = Math.ceil(b - a); let n0 = 0; for (let i = 0; i <= N; i++) { const u = a + (b - a) * i / N, y = K.yB(u); beam.P.push(XB + side * 4.45, y + 0.48, -u, XB + side * 4.45, y + 0.78, -u); beam.U.push(0, 0, 0, 0); if (i) { const q = n0 + (i - 1) * 2; beam.I.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } } }
      const bm = new THREE.Mesh(arraysGeo(beam), M({ color: '#c8ccd0', roughness: 0.35, metalness: 0.8, side: THREE.DoubleSide })); bm.castShadow = true; g.add(bm);
      for (let u = a; u <= b; u += 4) { const y = K.yB(u); mesh(box(0.1, 0.9, 0.1), MAT.steel, [XB + side * 4.55, y + 0.3, -u], null, g); }
    }
  }
  // piers (two, at u = ±9) and abutments (u = ±26)
  for (const u of [-9, 9]) { const y = K.yB(u) - 0.85; for (const dx of [-2.2, 2.2]) mesh(cyl(0.45, 0.45, y + 3.2, 16), conc, [XB + dx, (y - 3.2) / 2, -u], null, g); mesh(box(6.8, 0.7, 1.2), conc, [XB, y - 0.35, -u], null, g); }
  for (const u of [-RB.deck, RB.deck]) mesh(box(9.4, K.yB(u) + 3.4, 1.4), concD, [XB, (K.yB(u) - 3.4) / 2 - 0.4, -u - Math.sign(u) * 0.2], null, g);
  // river: water + banks; ground on both sides with a gap for the river (|z| < 22)
  const water = M({ color: '#4f6f6a', roughness: 0.15, metalness: 0.2 });
  mesh(new THREE.PlaneGeometry(1400, 48), water, [XB, -2.2, 0], [-Math.PI / 2, 0, 0], g, false).receiveShadow = true;
  for (const side of [-1, 1]) {
    const bank = mesh(new THREE.PlaneGeometry(1400, 7.6), M({ color: '#ffffff', map: dirtTex, roughness: 0.95 }), [XB, -1.2, side * 25.0], [-Math.PI / 2 + side * 0.28, 0, 0], g, false); bank.receiveShadow = true;
    const gp = mesh(new THREE.PlaneGeometry(1400, 700), ROADM.grass, [XB, -0.15, side * (28.6 + 350)], [-Math.PI / 2, 0, 0], g, false); gp.receiveShadow = true;
  }
  // rice paddies (lighter green with dikes) along the road, bamboo clumps and trees along the river, a few houses
  const paddyT = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#8fae4a'; c.fillRect(0, 0, w, h); const r2 = prng(9); for (let i = 0; i < 4000; i++) { c.fillStyle = r2() < 0.5 ? 'rgba(120,160,60,0.5)' : 'rgba(150,180,80,0.5)'; c.fillRect(r2() * w, r2() * h, 2, 2); } c.fillStyle = '#7c6d4c'; c.fillRect(0, 0, w, 5); c.fillRect(0, 0, 5, h); }, [1, 1]);
  const paddyM = M({ color: '#ffffff', map: paddyT, roughness: 0.9 });
  for (const side of [-1, 1]) for (const zs of [-1, 1]) { const p = mesh(new THREE.PlaneGeometry(160, 220), paddyM, [XB + side * (RB.u0 > 0 ? 95 : 95), -0.13, zs * (30 + 110)], [-Math.PI / 2, 0, 0], g, false); p.receiveShadow = true; paddyM.map.repeat.set(6, 8); }
  const T = [];
  for (let x = XB - 400; x < XB + 400; x += 5 + rnd() * 9) for (const side of [-1, 1]) { if (Math.abs(x - XB) < 14 || rnd() < 0.3) continue; T.push([x, -0.15, side * (31 + rnd() * 6), 0.9 + rnd() * 0.6, rnd() < 0.5 ? 1 : 0]); }
  for (let u = -320; u < 320; u += 8 + rnd() * 10) for (const side of [-1, 1]) { if (Math.abs(u) < RB.u0 + 6 || rnd() < 0.4) continue; T.push([XB + side * (12 + rnd() * 6), -0.15, -u, 0.8 + rnd() * 0.5, 0]); }
  for (let i = 0; i < 160; i++) { const x = XB - 500 + rnd() * 1000, z = -400 + rnd() * 800; if (Math.abs(x - XB) < 40 || Math.abs(z) < 32) continue; T.push([x, -0.15, z, 1 + rnd() * 0.6, rnd() < 0.5 ? 1 : 0]); }
  forest(T, g);
  const hm = [paint('#e9d8a6', 0.85), paint('#d8e3cf', 0.85), paint('#f1c6a8', 0.85), paint('#e8e4da', 0.85)], roof = paint('#8a5a44', 0.9);
  for (let i = 0; i < 14; i++) { const u = (i < 7 ? -1 : 1) * (130 + (i % 7) * 18 + rnd() * 6), side = i % 2 ? -1 : 1, w = 5 + rnd() * 3, h = 4 + Math.floor(rnd() * 2) * 3.3; mesh(box(9, h, w), hm[i % 4], [XB + side * 18, h / 2 - 0.15, -u], null, g); mesh(box(9.4, 0.3, w + 0.3), roof, [XB + side * 18, h - 0.05, -u], null, g); }
  // signs: P.125 at the foot of each ramp (right side)
  const s1 = buildSign(['P125']); s1.position.set(XB + 5.0, -0.15, RB.u0 - 5); g.add(s1);
  const s2 = buildSign(['P125']); s2.position.set(XB - 5.0, -0.15, -(RB.u0 + 12)); s2.rotation.y = Math.PI; g.add(s2);
  return { group: g };
}

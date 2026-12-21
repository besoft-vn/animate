// 3D models for "Điểm mù xe tải" — Three.js primitives only, metres, deterministic (seeded PRNG for textures).
// Local frames: forward = −z, right = +x, up = +y.
//   buildTractor(): origin = steer-axle centre on the ground. buildTrailer(): origin = kingpin projected to the ground.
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
  const jacket = paint(o.jacket || '#ff7a1a', 0.75), pants = paint(o.pants || '#28344d', 0.85), skin = paint('#d9a07c', 0.6), shoe = paint('#1d1d1f', 0.6);
  const glove = paint(o.glove || '#202124', 0.7);
  const g = new THREE.Group();
  const cap = (r, L, m) => { const c = new THREE.Mesh(new THREE.CapsuleGeometry(r, L, 4, 10), m); c.castShadow = true; c.receiveShadow = true; g.add(c); return c; };
  const torso = cap(0.15, 0.3, jacket); torso.scale.set(1.12, 1, 0.74);
  const hips = cap(0.13, 0.12, pants); hips.scale.set(1.35, 1, 0.9);
  const neck = cap(0.05, 0.1, skin);
  const headG = new THREE.Group(); g.add(headG);
  mesh(new THREE.SphereGeometry(0.095, 18, 14), skin, [0, 0, 0], null, headG).scale.set(0.92, 1.1, 1.02);
  if (o.helmet) {
    const hc = paint(o.helmet, 0.3);
    const shell = mesh(new THREE.SphereGeometry(0.142, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.62), hc, [0, 0.015, 0.006], null, headG); shell.scale.set(0.95, 1.0, 1.1);
    const visor = mesh(new THREE.SphereGeometry(0.152, 20, 10, -Math.PI * 0.32 - Math.PI / 2, Math.PI * 0.64, Math.PI * 0.30, Math.PI * 0.26), M({ color: '#10161d', roughness: 0.06, metalness: 0.6 }), [0, 0.005, -0.004], null, headG);
    visor.scale.set(0.95, 1.0, 1.1);
    mesh(box(0.02, 0.03, 0.2), MAT.black, [0, 0.14, 0.02], null, headG);   // vent ridge
    // strap
  } else {
    const hair = mesh(new THREE.SphereGeometry(0.102, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), paint('#1b1612', 0.9), [0, 0.012, 0.01], null, headG); hair.scale.set(0.95, 1.05, 1.06);
  }
  const uArm = [cap(0.055, 0.2, jacket), cap(0.055, 0.2, jacket)], fArm = [cap(0.047, 0.2, jacket), cap(0.047, 0.2, jacket)];
  const hands = [0, 1].map(() => mesh(new THREE.SphereGeometry(0.048, 10, 8), glove, [0, 0, 0], null, g));
  const thigh = [cap(0.075, 0.3, pants), cap(0.075, 0.3, pants)], shin = [cap(0.058, 0.32, pants), cap(0.058, 0.32, pants)];
  const shoes = [0, 1].map(() => { const s = mesh(roundedBox(0.1, 0.08, 0.25, 0.03), shoe, [0, 0, 0], null, g); return s; });
  const setCap = (c, a, b, len) => { between(c, a, b); const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); c.scale.y = Math.max(0.2, L / len); };
  const pose = (P) => {
    // P: {pelvis, chest, head, sh:[l,r], hand:[l,r], hip:[l,r], foot:[l,r], elbowPole, kneePole}
    setCap(hips, [P.pelvis[0], P.pelvis[1] - 0.02, P.pelvis[2]], [P.pelvis[0], P.pelvis[1] + 0.05, P.pelvis[2]], 0.12);
    setCap(torso, P.pelvis, P.chest, 0.3);
    const nb = [P.chest[0], P.chest[1] + 0.1, P.chest[2] - 0.01];
    setCap(neck, nb, P.head, 0.1); headG.position.set(P.head[0], P.head[1], P.head[2]); headG.rotation.set(P.headPitch || 0, P.headYaw || 0, 0);
    for (let i = 0; i < 2; i++) {
      const e = ik(P.sh[i], P.hand[i], 0.29, 0.29, P.elbowPole[i]);
      setCap(uArm[i], P.sh[i], e, 0.2); setCap(fArm[i], e, P.hand[i], 0.2); hands[i].position.set(...P.hand[i]);
      const k = ik(P.hip[i], P.foot[i], 0.44, 0.45, P.kneePole);
      setCap(thigh[i], P.hip[i], k, 0.3); setCap(shin[i], k, P.foot[i], 0.32);
      shoes[i].position.set(P.foot[i][0], P.foot[i][1] - 0.035, P.foot[i][2] - 0.06); shoes[i].rotation.set(P.footPitch ? P.footPitch[i] : 0, 0, 0);
    }
  };
  return { group: g, pose, mats: [jacket, pants] };
}

// ---------------------------------------------------------------- MOTORBIKE (underbone, ≈ 1,9 m) + rider
export function buildBike(o = {}) {
  const body = M({ color: o.body || '#b8bfc8', roughness: 0.28, metalness: 0.55 }), trim = paint('#1c1e22', 0.5), grey = paint('#9aa1a9', 0.45);
  const root = new THREE.Group();               // world placement
  const g = new THREE.Group(); root.add(g);     // lean / bob
  const WB = 1.23, zf = -WB / 2, zr = WB / 2, R = 0.3;
  // wheels: tyre torus + rim + cast spokes + hub + brake disc
  const mkWheel = (front) => {
    const w = new THREE.Group();
    mesh(new THREE.TorusGeometry(0.245, 0.055, 12, 30), MAT.black, [0, 0, 0], [0, Math.PI / 2, 0], w).scale.set(1, 1, 1.0);
    mesh(new THREE.TorusGeometry(0.2, 0.013, 6, 30), MAT.alu, [0, 0, 0], [0, Math.PI / 2, 0], w);
    mesh(cyl(0.2, 0.2, 0.045, 30, true), MAT.alu, [0, 0, 0], [0, 0, Math.PI / 2], w);
    mesh(cyl(0.05, 0.05, 0.12, 14), MAT.alu, [0, 0, 0], [0, 0, Math.PI / 2], w);
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; const s = mesh(box(0.016, 0.16, 0.024), trim, [0, Math.cos(a) * 0.12, Math.sin(a) * 0.12], [a, 0, 0], w); }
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
  mesh(new THREE.SphereGeometry(0.08, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), MAT.lens, [0, 0.1, -0.15], [-Math.PI / 2 - 0.25, 0, 0], steer).scale.set(1.3, 1, 0.7);
  mesh(cyl(0.05, 0.05, 0.02, 16), MAT.glassDark, [0, 0.19, 0.04], [-0.6, 0, 0], steer);
  mesh(cyl(0.017, 0.017, 0.7, 10), MAT.chrome, [0, 0.12, 0.05], [0, 0, Math.PI / 2], steer);
  for (const s of [-1, 1]) {
    mesh(cyl(0.022, 0.022, 0.12, 10), trim, [s * 0.3, 0.12, 0.05], [0, 0, Math.PI / 2], steer);
    rod([s * 0.21, 0.13, 0.05], [s * 0.26, 0.13, -0.05], 0.007, grey, steer);    // brake lever
    rod([s * 0.2, 0.13, 0.04], [s * 0.27, 0.34, 0.04], 0.008, MAT.chrome, steer); // mirror stalk
    const mh = mesh(cyl(0.045, 0.045, 0.02, 18), trim, [s * 0.285, 0.38, 0.045], [Math.PI / 2, 0, 0], steer); mh.scale.set(1.3, 1, 0.9);
    const mg = mesh(cyl(0.04, 0.04, 0.004, 18), MAT.mirror, [s * 0.285, 0.38, 0.06], [Math.PI / 2, 0, 0], steer); mg.scale.set(1.3, 1, 0.9);
    mesh(box(0.05, 0.03, 0.04), MAT.amber, [s * 0.13, 0.06, -0.13], null, steer);   // front indicators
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
  mesh(roundedBox(0.2, 0.06, 0.06, 0.02), MAT.red, [0, 0.77, 0.9], [0.4, 0, 0], g);
  for (const s of [-1, 1]) mesh(box(0.05, 0.03, 0.04), MAT.amber, [s * 0.13, 0.74, 0.92], null, g);
  mesh(cyl(0.33, 0.33, 0.1, 16, true), trim, [0, R, zr], [0, 0, Math.PI / 2], g).geometry = new THREE.CylinderGeometry(0.33, 0.33, 0.1, 16, 1, true, 3.6, 1.6);
  mesh(box(0.18, 0.12, 0.01), M({ color: '#eceff2', roughness: 0.5 }), [0, 0.6, 0.98], [0.2, 0, 0], g);
  // footrests (rider), passenger pegs, gear pedal
  mesh(cyl(0.016, 0.016, 0.5, 8), MAT.chrome, [0, 0.3, -0.02], [0, 0, Math.PI / 2], g);
  for (const s of [-1, 1]) mesh(cyl(0.022, 0.022, 0.08, 8), MAT.black, [s * 0.22, 0.3, -0.02], [0, 0, Math.PI / 2], g);
  mesh(cyl(0.012, 0.012, 0.36, 6), MAT.chrome, [0, 0.36, 0.42], [0, 0, Math.PI / 2], g);
  // rider
  const P = buildPerson({ jacket: o.jacket || '#ff7a1a', helmet: o.helmet || '#ff9d2e', pants: '#2a3550' }); g.add(P.group);
  const st = { foot: 0 };
  function update(r, t) {
    // r: {x,z,a,y,v,foot,dist,headYaw}
    root.position.set(r.x, r.y || 0, r.z); root.rotation.y = r.a;
    const roll = -(r.dist || 0) / R; fw.rotation.x = roll; rw.rotation.x = roll;
    const f = r.foot || 0;
    g.rotation.z = -0.07 * f;                         // leans onto the left foot when stopped
    const lean = 0.06 * f;
    const pel = [0, 0.95, 0.19], chest = [0, 1.25 - 0.02 * f, 0.07];
    const sh = [[-0.19, 1.31, 0.06], [0.19, 1.31, 0.06]], hand = [[-0.3, 1.07, -0.38], [0.3, 1.07, -0.38]];
    const hip = [[-0.1, 0.92, 0.17], [0.1, 0.92, 0.17]];
    const footL = [lerp(-0.22, -0.37, f), lerp(0.33, 0.06 + lean, f), lerp(-0.02, -0.1, f)], footR = [0.22, 0.33, -0.02];
    P.pose({ pelvis: pel, chest, head: [0, 1.5, 0.02], sh, hand, hip, foot: [footL, footR], elbowPole: [[-1, -1.2, 0.4], [1, -1.2, 0.4]], kneePole: [0, 0.5, -1], headYaw: r.headYaw || 0, headPitch: r.headPitch || 0 });
  }
  return { group: root, update, mats: [body, ...P.mats] };
}
const lerp = (a, b, u) => a + (b - a) * u;

// ---------------------------------------------------------------- TRACTOR (6×4 cab-over, HOWO class, generic, no logos)
export function buildTractor() {
  const g = new THREE.Group(), cabG = new THREE.Group(); g.add(cabG);
  const C = MAT.cab, D = MAT.cabDark, ghost = [];
  const X = 1.245, ZF = -1.5, ZB = 0.75, Y0 = 1.05, YR = 3.3;
  // --- chassis rails + cross members
  for (const s of [-1, 1]) mesh(box(0.09, 0.28, 6.7), MAT.chassis, [s * 0.43, 0.95, 1.95], null, g);
  for (const z of [-0.9, 0.9, 2.4, 3.9, 5.2]) mesh(box(0.78, 0.12, 0.1), MAT.chassis, [0, 0.95, z], null, g);
  // --- cab shell (separate panels: you can sit inside and look out)
  const P = (w, h, d, p, m = C, r = 0.025) => { const o = mesh(roundedBox(w, h, d, r), m, p, null, cabG); return o; };
  P(2.49, 0.95, 0.09, [0, 1.52, ZF + 0.045]);                              // front panel below the windscreen (sill 2,0 m)
  P(2.49, 0.08, 0.12, [0, 2.02, ZF + 0.06], C, 0.03);                       // windscreen sill
  P(2.49, 0.36, 0.1, [0, 3.12, ZF + 0.16]);                                  // header above the windscreen
  mesh(roundedBox(2.36, 0.07, 0.3, 0.03), D, [0, 2.98, ZF - 0.02], [0.12, 0, 0], cabG);   // sun visor
  P(2.49, 0.06, 2.28, [0, YR, -0.37], C, 0.03);                             // roof
  mesh(roundedBox(2.2, 0.32, 1.7, 0.14), C, [0, 3.45, -0.2], null, cabG);  // roof cap
  P(2.49, 2.25, 0.07, [0, 2.18, ZB - 0.035]);                               // rear wall
  P(2.4, 0.06, 2.2, [0, 1.25, -0.38], MAT.interior);                        // floor
  for (const s of [-1, 1]) {
    const sx = s * (X - 0.03), sill = s > 0 ? 1.9 : 1.9;
    P(0.07, sill - Y0, 2.25, [sx, (Y0 + sill) / 2, -0.375]);                // lower door + side
    P(0.07, YR - 2.86, 2.25, [sx, (2.86 + YR) / 2, -0.375]);                // rail above window
    P(0.08, 0.98, 0.1, [sx, 2.38, ZF + 0.1]);                               // A-pillar
    P(0.07, 0.98, 1.0, [sx, 2.38, 0.25]);                                   // sleeper side panel (behind the door window)
    P(0.075, 0.98, 0.07, [sx, 2.38, -0.28], D);                             // B-pillar (door frame)
    // side glass
    mesh(box(0.012, 0.94, 1.12), MAT.glass, [sx, 2.38, -0.86], null, cabG, false);
    mesh(box(0.012, 0.3, 0.55), MAT.glassDark, [s * (X + 0.002), 2.5, 0.27], null, cabG);   // small sleeper window
    // door handle, seams, wheel arch, steps, grab handle, side repeater
    mesh(box(0.03, 0.04, 0.2), MAT.chrome, [s * (X + 0.01), 1.72, -0.45], null, cabG);
    mesh(box(0.008, Y0 + 0.86 - Y0, 0.012), D, [s * (X + 0.003), 1.48, -0.27], null, cabG);
    mesh(box(0.008, 0.84, 0.012), D, [s * (X + 0.003), 1.48, ZF + 0.12], null, cabG);
    const arch = mesh(new THREE.CylinderGeometry(0.66, 0.66, 0.42, 22, 1, true, Math.PI * 0.5 + 0.15, Math.PI - 0.3), MAT.plastic, [s * 1.03, 0.535, 0], [0, 0, Math.PI / 2], cabG);
    arch.material = MAT.plastic; arch.material.side = THREE.DoubleSide;
    mesh(box(0.42, 0.06, 1.3), MAT.plastic, [s * 1.03, 1.08, 0.0], null, cabG);
    for (const [y, dz] of [[0.42, 0], [0.78, 0]]) mesh(roundedBox(0.32, 0.05, 0.42, 0.015), MAT.alu, [s * 1.1, y, 0.58 + dz], null, cabG);
    mesh(box(0.06, 0.9, 0.05), MAT.black, [s * 1.22, 0.6, 0.79], null, cabG);   // step hanger
    rod([s * 1.3, 1.5, 0.6], [s * 1.3, 2.6, 0.6], 0.02, MAT.chrome, cabG);       // grab handle
    mesh(box(0.03, 0.06, 0.12), s > 0 ? MAT.amberR : MAT.amber, [s * (X + 0.012), 1.3, ZF + 0.35], null, cabG);
    // corner deflector
    mesh(roundedBox(0.08, 1.0, 0.3, 0.03), C, [s * (X - 0.02), 2.4, ZF + 0.02], [0, s * 0.5, 0], cabG);
  }
  // windscreen (raked slightly)
  const ws = mesh(box(2.3, 0.96, 0.012), MAT.glass, [0, 2.5, ZF + 0.12], [-0.1, 0, 0], cabG, false);
  // grille: recessed dark panel + chrome bars (lower front)
  mesh(roundedBox(1.9, 0.62, 0.04, 0.02), MAT.black, [0, 1.52, ZF - 0.01], null, cabG);
  for (let i = 0; i < 5; i++) mesh(roundedBox(1.84, 0.045, 0.04, 0.015), MAT.chrome, [0, 1.28 + i * 0.12, ZF - 0.03], null, cabG);
  mesh(box(1.9, 0.05, 0.05), MAT.chrome, [0, 1.86, ZF - 0.02], null, cabG);
  // bumper + headlights + indicators + fog lamps + tow hook + plate
  mesh(roundedBox(2.5, 0.46, 0.3, 0.06), paint('#c9ced4', 0.45), [0, 0.7, ZF - 0.08], null, g);
  mesh(box(2.3, 0.08, 0.32), MAT.black, [0, 0.47, ZF - 0.07], null, g);
  for (const s of [-1, 1]) {
    mesh(roundedBox(0.5, 0.2, 0.06, 0.03), MAT.black, [s * 0.86, 0.82, ZF - 0.22], null, g);
    mesh(roundedBox(0.3, 0.14, 0.04, 0.03), MAT.lens, [s * 0.78, 0.82, ZF - 0.25], null, g);
    mesh(roundedBox(0.12, 0.13, 0.04, 0.02), s > 0 ? MAT.amberR : MAT.amber, [s * 1.04, 0.82, ZF - 0.25], null, g);
    mesh(cyl(0.06, 0.06, 0.04, 16), MAT.lens, [s * 0.92, 0.6, ZF - 0.24], [Math.PI / 2, 0, 0], g);
  }
  mesh(box(0.5, 0.12, 0.01), M({ color: '#f1f3f5', roughness: 0.5 }), [0, 0.6, ZF - 0.235], null, g);
  // interior: dashboard (body, padded top with a light edge, binnacle with 2 gauges, vents, console), steering wheel, seats, door trims
  const dashTop = M({ color: '#6f7680', roughness: 0.7 }), dashEdge = M({ color: '#a3abb5', roughness: 0.6 }), trimM = M({ color: '#8b9098', roughness: 0.75 }), trimD = M({ color: '#262a30', roughness: 0.7 });
  const binBlack = M({ color: '#16181c', roughness: 0.6 }), binChrome = M({ color: '#d9dde2', roughness: 0.2, metalness: 1 });
  INT_MATS.push(dashTop, dashEdge, trimM, trimD, binBlack, binChrome);
  const gaugeFace = M({ color: '#e9eef3', roughness: 0.5, emissive: '#3a4450', emissiveIntensity: 0.4 }), needle = M({ color: '#ff4a2e', roughness: 0.4, emissive: '#ff4a2e', emissiveIntensity: 0.6 });
  INT_MATS.push(gaugeFace, needle);
  mesh(roundedBox(2.3, 0.4, 0.45, 0.06), MAT.interior, [0, 1.82, ZF + 0.33], null, cabG);                      // dash body
  mesh(roundedBox(2.34, 0.07, 0.36, 0.03), dashTop, [0, 2.05, -1.27], null, cabG);                             // padded dash top
  mesh(roundedBox(2.3, 0.035, 0.04, 0.015), dashEdge, [0, 2.07, -1.1], null, cabG);                           // light dash edge
  for (const s of [-1, 1]) mesh(roundedBox(0.12, 1.0, 0.1, 0.03), MAT.interior, [s * 1.15, 2.42, -1.33], [0.1, 0, 0], cabG);   // A-pillar trims
  // instrument binnacle: hood + tilted panel + two round gauges (chrome ring, light face, red needle)
  const bin = new THREE.Group(); bin.position.set(-0.6, 2.09, -0.98); bin.rotation.x = -0.5; cabG.add(bin);   // top ≈ 2,16 m: below the driver's chest line seen from outside
  mesh(roundedBox(0.5, 0.15, 0.04, 0.02), binBlack, [0, 0, -0.02], null, bin);
  mesh(roundedBox(0.54, 0.03, 0.12, 0.012), binBlack, [0, 0.085, 0.03], null, bin);
  for (const [gx, a] of [[-0.12, 0.6], [0.12, -0.9]]) {
    mesh(cyl(0.058, 0.058, 0.012, 28), gaugeFace, [gx, 0, 0.012], [Math.PI / 2, 0, 0], bin);
    mesh(new THREE.TorusGeometry(0.06, 0.008, 8, 32), binChrome, [gx, 0, 0.02], null, bin);
    mesh(box(0.007, 0.048, 0.004), needle, [gx + Math.sin(-a) * 0.02, Math.cos(a) * 0.02, 0.021], [0, 0, a], bin);
  }
  for (const vx of [-0.15, 0.2, 0.75]) mesh(cyl(0.055, 0.055, 0.03, 18), trimD, [vx, 1.9, -0.94], [Math.PI / 2, 0, 0], cabG);    // round vents
  mesh(roundedBox(0.36, 0.16, 0.04, 0.02), trimD, [0.42, 1.78, -0.93], null, cabG);                          // radio
  mesh(box(0.14, 0.04, 0.005), M({ color: '#5fd3ff', emissive: '#2a9fd0', emissiveIntensity: 0.8 }), [0.42, 1.8, -0.908], null, cabG);
  // steering wheel: full rim, 3 spokes (left, right, bottom), round hub; column to the dash
  const sw = new THREE.Group(); sw.position.set(-0.6, 1.85, -0.82); sw.rotation.x = -1.05; cabG.add(sw);
  mesh(new THREE.TorusGeometry(0.22, 0.021, 12, 56), MAT.black, [0, 0, 0], null, sw);
  for (const a of [0, Math.PI, -Math.PI / 2]) mesh(roundedBox(0.16, 0.05, 0.018, 0.008), MAT.black, [Math.cos(a) * 0.13, Math.sin(a) * 0.13, -0.01], [0, 0, a], sw);
  mesh(cyl(0.068, 0.068, 0.05, 28), MAT.black, [0, 0, -0.005], [Math.PI / 2, 0, 0], sw);
  mesh(cyl(0.05, 0.05, 0.012, 28), trimD, [0, 0, 0.022], [Math.PI / 2, 0, 0], sw);
  rod([-0.6, 1.83, -0.84], [-0.6, 1.55, -1.12], 0.035, MAT.black, cabG);
  // seats (the passenger seat is tagged so eye-view shots can hide it)
  const seatsR = [];
  for (const s of [-1, 1]) {
    const parts = [mesh(roundedBox(0.5, 0.14, 0.5, 0.05), MAT.seat, [s * 0.6, 1.58, -0.25], null, cabG),
      mesh(roundedBox(0.5, 0.7, 0.13, 0.05), MAT.seat, [s * 0.6, 2.0, 0.05], [0.12, 0, 0], cabG),
      mesh(roundedBox(0.3, 0.2, 0.1, 0.04), MAT.seat, [s * 0.6, 2.47, 0.11], [0.12, 0, 0], cabG),
      mesh(box(0.3, 0.3, 0.4), MAT.black, [s * 0.6, 1.4, -0.25], null, cabG)];
    if (s > 0) seatsR.push(...parts);
    // door trim (inside): panel, window-sill trim, armrest, pull handle, pocket, speaker, window switch
    const ix = s * 1.16;
    mesh(roundedBox(0.03, 0.6, 1.06, 0.02), trimM, [ix, 1.58, -0.86], null, cabG);
    mesh(roundedBox(0.06, 0.035, 1.12, 0.015), trimD, [s * 1.15, 1.89, -0.86], null, cabG);
    mesh(roundedBox(0.08, 0.05, 0.42, 0.02), trimD, [s * 1.12, 1.66, -0.72], null, cabG);
    mesh(roundedBox(0.035, 0.05, 0.17, 0.012), MAT.chrome, [s * 1.135, 1.79, -1.13], null, cabG);
    mesh(roundedBox(0.04, 0.09, 0.55, 0.02), trimD, [s * 1.14, 1.36, -0.82], null, cabG);
    mesh(roundedBox(0.03, 1.3, 0.95, 0.03), M({ color: '#4b525c', roughness: 0.8 }), [s * 1.16, 1.95, 0.24], null, cabG);   // sleeper wall trim
    mesh(cyl(0.085, 0.085, 0.02, 24), trimD, [s * 1.145, 1.42, -1.22], [0, 0, Math.PI / 2], cabG);
    mesh(box(0.03, 0.015, 0.08), MAT.chrome, [s * 1.07, 1.72, -0.6], null, cabG);
  }
  // wipers resting at the bottom of the windscreen (outside)
  for (const wx of [-0.75, 0.25]) rod([wx, 2.06, ZF + 0.07], [wx + 0.62, 2.12, ZF + 0.06], 0.012, MAT.black, cabG);
  rod([0, 1.3, -0.55], [0, 1.75, -0.65], 0.012, MAT.chrome, cabG); mesh(new THREE.SphereGeometry(0.035, 10, 8), MAT.black, [0, 1.76, -0.66], null, cabG);
  const drv = buildPerson({ jacket: '#3f5f86', pants: '#2b2b30', glove: '#d9a07c' }); cabG.add(drv.group);
  drv.pose({ pelvis: [-0.6, 1.75, -0.12], chest: [-0.6, 2.1, -0.1], head: [-0.6, 2.36, -0.22], sh: [[-0.8, 2.2, -0.1], [-0.4, 2.2, -0.1]], hand: [[-0.82, 1.85, -0.82], [-0.38, 1.85, -0.82]],
    hip: [[-0.7, 1.72, -0.15], [-0.5, 1.72, -0.15]], foot: [[-0.72, 1.32, -0.92], [-0.48, 1.32, -0.95]], elbowPole: [[-1, -1, 0.3], [1, -1, 0.3]], kneePole: [0, 1, -0.6] });
  // --- mirrors: main (II) + wide-angle (IV) on arms both sides, kerb mirror (V) right, front mirror (VI) above the windscreen
  const mirrorHead = (w, h, p, rotY, parent) => {
    const m = new THREE.Group(); m.position.set(...p); m.rotation.y = rotY; parent.add(m);
    mesh(roundedBox(w, h, 0.08, 0.03), MAT.black, [0, 0, 0], null, m);
    mesh(box(w - 0.04, h - 0.04, 0.005), MAT.mirror, [0, 0, 0.042], null, m, false);
    return m;
  };
  for (const s of [-1, 1]) {
    rod([s * 1.2, 2.95, ZF + 0.2], [s * 1.62, 2.82, -1.2], 0.02, MAT.black, cabG);
    rod([s * 1.2, 1.95, ZF + 0.2], [s * 1.62, 1.86, -1.2], 0.02, MAT.black, cabG);
    rod([s * 1.62, 2.82, -1.2], [s * 1.62, 1.86, -1.2], 0.018, MAT.black, cabG);
    mirrorHead(0.24, 0.44, [s * 1.66, 2.5, -1.18], s * 0.18, cabG);
    mirrorHead(0.24, 0.24, [s * 1.66, 2.06, -1.18], s * 0.3, cabG);
  }
  rod([1.15, 3.28, -1.2], [1.18, 3.4, -1.38], 0.018, MAT.black, cabG);
  const mV = mirrorHead(0.26, 0.22, [1.12, 3.32, -1.42], 0, cabG); mV.rotation.set(-1.1, 0.5, 0);
  rod([0.9, 3.3, ZF + 0.12], [0.88, 3.28, -1.88], 0.018, MAT.black, cabG);
  const mVI = mirrorHead(0.3, 0.22, [0.85, 3.2, -1.9], 0, cabG); mVI.rotation.set(-1.15, Math.PI, 0);
  // --- behind the cab: fuel tank (left), battery box + air tanks (right), air intake, exhaust, fifth wheel, rear mudguards
  const tank = mesh(roundedBox(0.55, 0.6, 1.4, 0.2), MAT.alu, [-0.85, 0.72, 1.6], null, g);
  for (const z of [1.2, 2.0]) mesh(box(0.6, 0.65, 0.04), MAT.black, [-0.85, 0.72, z], null, g);
  mesh(cyl(0.06, 0.06, 0.05, 12), MAT.black, [-0.85, 1.04, 1.4], null, g);
  mesh(roundedBox(0.5, 0.45, 0.6, 0.04), MAT.black, [0.85, 0.72, 1.25], null, g);
  for (const y of [0.55, 0.85]) mesh(cyl(0.12, 0.12, 0.75, 16), MAT.steel, [0.85, y, 2.05], [Math.PI / 2, 0, 0], g);
  mesh(cyl(0.13, 0.13, 2.1, 18), MAT.black, [1.02, 2.25, 0.95], null, g);
  mesh(cyl(0.16, 0.13, 0.25, 18), MAT.black, [1.02, 3.38, 0.95], null, g);
  mesh(cyl(0.09, 0.09, 1.0, 14), MAT.steel, [0.62, 0.62, 2.55], [Math.PI / 2, 0, 0], g);
  mesh(cyl(0.2, 0.2, 0.7, 18), MAT.steel, [0.62, 0.62, 1.0], [Math.PI / 2, 0, 0], g).visible = false;
  // cab back: catwalk plate + air/electric lines
  mesh(box(0.7, 0.04, 0.5), MAT.alu, [0, 1.12, 1.1], null, g);
  // fifth wheel
  const fwG = new THREE.Group(); fwG.position.set(0, 1.18, 3.9); g.add(fwG);
  mesh(cyl(0.5, 0.5, 0.08, 28), MAT.chassis, [0, 0, 0], null, fwG);
  mesh(box(0.14, 0.09, 0.55), MAT.black, [0, 0.01, 0.3], null, fwG);
  for (const s of [-1, 1]) mesh(box(0.12, 0.18, 0.5), MAT.chassis, [s * 0.42, -0.1, 0], null, fwG);
  // rear mudguards over the tandem + mud flaps
  for (const s of [-1, 1]) {
    mesh(box(0.62, 0.04, 2.7), MAT.plastic, [s * 0.94, 1.17, 3.9], null, g);
    mesh(box(0.62, 0.55, 0.02), MAT.black, [s * 0.94, 0.75, 5.28], null, g);
    mesh(box(0.08, 0.18, 0.14), MAT.red, [s * 1.05, 1.0, 5.3], null, g);
  }
  mesh(box(2.0, 0.1, 0.12), MAT.chassis, [0, 1.0, 5.32], null, g);
  // axles
  const front = axle(0, 2.06, false, g, true);
  const r1 = axle(3.225, 1.84, true, g), r2 = axle(4.575, 1.84, true, g);
  const spin = [...front.spin, ...r1.spin, ...r2.spin];
  return { group: g, cab: cabG, spin, steer: front.piv, driver: drv, ws, seatsR };
}

// ---------------------------------------------------------------- SEMITRAILER + 40 ft container
export function buildTrailer(color = '#3f86b8') {
  const g = new THREE.Group();
  // container corrugation: bump map of trapezoid profile + paint map with grime
  const corr = canvasTex(32, 8, (c, w, h) => { for (let x = 0; x < w; x++) { const u = (x % 32) / 32, v = u < 0.2 ? u / 0.2 : u < 0.5 ? 1 : u < 0.7 ? 1 - (u - 0.5) / 0.2 : 0; const k = Math.round(60 + 160 * v); c.fillStyle = `rgb(${k},${k},${k})`; c.fillRect(x, 0, 1, h); } }, [44, 1], false);
  const rnd = prng(7);
  const paintTex = canvasTex(512, 128, (c, w, h) => {
    c.fillStyle = color; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(40,30,20,${0.04 + 0.06 * rnd()})`; const x = rnd() * w, y = h * (0.55 + 0.45 * rnd()); c.fillRect(x, y, 2 + 6 * rnd(), 2 + 30 * rnd()); }
    for (let x = 0; x < w; x += 16) { c.fillStyle = 'rgba(0,0,0,0.10)'; c.fillRect(x + 6, 0, 3, h); }
  }, [1, 1]);
  const cMat = M({ color: '#ffffff', map: paintTex, bumpMap: corr, bumpScale: 2.2, roughness: 0.62, metalness: 0.3 });
  const cMatEnd = M({ color, roughness: 0.6, metalness: 0.3, bumpMap: corr, bumpScale: 1.6 });
  const frame = M({ color: '#2a2d33', roughness: 0.6, metalness: 0.4 });
  const ZF = -0.92, ZR = 11.27, YB = 1.42, YT = 4.01, HW = 1.22, L = ZR - ZF, ZC = (ZF + ZR) / 2;
  // side walls (two, corrugated), roof, front end, floor beam
  for (const s of [-1, 1]) { const w = mesh(new THREE.PlaneGeometry(L, YT - YB - 0.2), cMat, [s * HW, (YB + YT) / 2, ZC], [0, s * Math.PI / 2, 0], g); w.material.side = THREE.DoubleSide; }
  mesh(box(2.44, 0.04, L), cMatEnd, [0, YT - 0.02, ZC], null, g);
  const fe = mesh(new THREE.PlaneGeometry(2.3, YT - YB - 0.2), cMatEnd, [0, (YB + YT) / 2, ZF], [0, Math.PI, 0], g);
  // rails, corner posts, corner castings
  for (const s of [-1, 1]) {
    mesh(box(0.1, 0.16, L), cMatEnd, [s * (HW - 0.03), YT - 0.08, ZC], null, g);
    mesh(box(0.1, 0.18, L), cMatEnd, [s * (HW - 0.03), YB + 0.09, ZC], null, g);
    for (const z of [ZF + 0.08, ZR - 0.08]) {
      mesh(box(0.15, YT - YB, 0.15), cMatEnd, [s * (HW - 0.06), (YB + YT) / 2, z], null, g);
      for (const y of [YB + 0.06, YT - 0.06]) mesh(box(0.18, 0.12, 0.18), frame, [s * (HW - 0.07), y, z], null, g);
    }
  }
  // rear doors: two leaves, 4 lock bars with cams + handles, hinges, reflective strip
  mesh(box(2.3, YT - YB - 0.3, 0.04), cMatEnd, [0, (YB + YT) / 2, ZR], null, g);
  mesh(box(0.02, YT - YB - 0.3, 0.06), frame, [0, (YB + YT) / 2, ZR + 0.02], null, g);
  for (const x of [-0.85, -0.3, 0.3, 0.85]) {
    rod([x, YB + 0.12, ZR + 0.06], [x, YT - 0.12, ZR + 0.06], 0.022, MAT.steel, g);
    mesh(box(0.05, 0.08, 0.06), MAT.steel, [x, YB + 0.15, ZR + 0.06], null, g); mesh(box(0.05, 0.08, 0.06), MAT.steel, [x, YT - 0.15, ZR + 0.06], null, g);
    rod([x, 2.3, ZR + 0.08], [x + (x > 0 ? -0.22 : 0.22) * (Math.abs(x) > 0.5 ? 1 : 1), 2.3, ZR + 0.1], 0.015, MAT.steel, g);
  }
  for (const s of [-1, 1]) for (const y of [1.75, 2.45, 3.15, 3.75]) mesh(box(0.06, 0.12, 0.06), MAT.steel, [s * 1.13, y, ZR + 0.04], null, g);
  // skeletal chassis: gooseneck + 2 main beams, outer rails, cross members, twist locks
  for (const s of [-1, 1]) {
    mesh(box(0.12, 0.22, 3.2), frame, [s * 0.5, 1.33, 0.6], null, g);
    mesh(box(0.12, 0.45, 9.0), frame, [s * 0.5, 1.2, 6.6], null, g);
    mesh(box(0.08, 0.14, L), frame, [s * 1.18, 1.36, ZC], null, g);
  }
  for (let z = ZF + 0.4; z < ZR; z += 1.6) mesh(box(2.3, 0.1, 0.1), frame, [0, 1.36, z], null, g);
  mesh(cyl(0.08, 0.08, 0.15, 12), MAT.steel, [0, 1.25, 0], null, g);        // kingpin
  // landing legs + crank
  for (const s of [-1, 1]) { mesh(box(0.12, 1.1, 0.12), MAT.black, [s * 0.8, 0.82, 2.4], null, g); mesh(box(0.1, 0.45, 0.1), MAT.steel, [s * 0.8, 0.33, 2.4], null, g); mesh(box(0.28, 0.04, 0.28), MAT.black, [s * 0.8, 0.1, 2.4], null, g); }
  rod([-0.8, 0.95, 2.4], [0.8, 0.95, 2.4], 0.02, MAT.steel, g); rod([-0.86, 0.95, 2.4], [-1.15, 0.95, 2.4], 0.015, MAT.steel, g);
  // side under-run guards
  for (const s of [-1, 1]) { for (const y of [0.55, 0.85]) mesh(box(0.05, 0.1, 3.6), MAT.steel, [s * 1.17, y, 4.9], null, g); for (const z of [3.2, 4.9, 6.6]) mesh(box(0.05, 0.5, 0.06), MAT.steel, [s * 1.15, 0.8, z], null, g); }
  // spare wheel carrier
  const spare = wheel(1); spare.rotation.z = Math.PI / 2; spare.position.set(0, 0.55, 5.4); g.add(spare);
  // tridem: suspension hangers + leaf springs, wheels, mudguards, mud flaps
  const axles = [7.62, 8.93, 10.24].map((z) => axle(z, 1.84, true, g));
  for (const s of [-1, 1]) {
    for (const z of [7.62, 8.93, 10.24]) { mesh(box(0.08, 0.1, 1.0), MAT.steel, [s * 0.5, 0.68, z], null, g); mesh(box(0.1, 0.3, 0.1), frame, [s * 0.5, 0.86, z - 0.55], null, g); }
    mesh(box(0.62, 0.04, 4.2), MAT.plastic, [s * 0.94, 1.16, 8.93], null, g);
    mesh(box(0.62, 0.5, 0.02), MAT.black, [s * 0.94, 0.75, 10.9], null, g);
  }
  // rear: underride bar (red/white), light clusters, reflectors
  const stripe = canvasTex(256, 16, (c, w, h) => { for (let x = 0; x < w; x += 32) { c.fillStyle = '#d42a24'; c.fillRect(x, 0, 16, h); c.fillStyle = '#f2f2f2'; c.fillRect(x + 16, 0, 16, h); } c.save(); }, [1, 1]);
  mesh(box(2.3, 0.16, 0.12), M({ map: stripe, roughness: 0.4 }), [0, 0.52, 11.4], null, g);
  for (const s of [-1, 1]) {
    mesh(box(0.1, 0.8, 0.1), frame, [s * 0.75, 0.92, 11.34], null, g);
    mesh(roundedBox(0.5, 0.16, 0.08, 0.03), MAT.black, [s * 0.88, 1.18, 11.36], null, g);
    mesh(roundedBox(0.2, 0.11, 0.04, 0.02), MAT.red, [s * 0.95, 1.18, 11.41], null, g);
    mesh(roundedBox(0.11, 0.11, 0.04, 0.02), s > 0 ? MAT.amberR : MAT.amber, [s * 0.74, 1.18, 11.41], null, g);
    mesh(box(0.6, 0.06, 0.01), M({ map: stripe, roughness: 0.4 }), [s * 0.7, YB + 0.05, ZR + 0.05], null, g);
  }
  mesh(box(2.3, 0.08, 0.12), frame, [0, 1.3, 11.3], null, g);
  return { group: g, spin: axles.flatMap((a) => a.spin) };
}

// ---------------------------------------------------------------- WORLD: junction, sidewalks, markings, buildings, trees, lamps, signals
export function buildWorld(J) {
  const g = new THREE.Group(), rnd = prng(11), env = [];
  const W = J.W, RC = J.RC;
  // asphalt
  const asph = canvasTex(512, 512, (c, w, h) => {
    c.fillStyle = '#4a4d52'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) { const k = 50 + Math.floor(rnd() * 55); c.fillStyle = `rgba(${k},${k},${k + 3},0.55)`; c.fillRect(rnd() * w, rnd() * h, 1.6, 1.6); }
    for (let i = 0; i < 30; i++) { c.fillStyle = 'rgba(30,30,32,0.10)'; c.beginPath(); c.ellipse(rnd() * w, rnd() * h, 20 + 60 * rnd(), 8 + 30 * rnd(), rnd() * 3, 0, 7); c.fill(); }
  }, [60, 60]);
  const asM = M({ color: '#ffffff', map: asph, roughness: 0.95, metalness: 0 });
  const road = mesh(new THREE.PlaneGeometry(500, 500), asM, [80, 0, 40], [-Math.PI / 2, 0, 0], g, false);
  // sidewalks: four raised quadrant slabs with rounded inner corners (extruded, top = tiles, side = kerb stone)
  const tiles = canvasTex(256, 256, (c, w, h) => {
    c.fillStyle = '#a7a29a'; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 32) for (let x = 0; x < w; x += 32) { const k = 150 + Math.floor(rnd() * 30); c.fillStyle = `rgb(${k},${k - 4},${k - 10})`; c.fillRect(x + 1, y + 1, 30, 30); }
  }, [0.5, 0.5]);
  const swM = M({ color: '#ffffff', map: tiles, roughness: 0.9 }), kerbM = M({ color: '#c8c6c0', roughness: 0.8 });
  env.push(swM);
  const FAR = 220;
  for (const [sx, sz] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
    const s = new THREE.Shape(), q = (x, z) => [sx * x, -sz * z];
    const far = FAR;
    s.moveTo(...q(W, far)); s.lineTo(...q(W, W + RC));
    for (let i = 1; i <= 14; i++) { const a = Math.PI + i / 14 * Math.PI / 2; s.lineTo(...q(W + RC + RC * Math.cos(a) * 1, W + RC + RC * Math.sin(a) * 1).map((v, k) => v)); }
    s.lineTo(...q(far, W)); s.lineTo(...q(far, far)); s.lineTo(...q(W, far));
    const geo = new THREE.ExtrudeGeometry(s, { depth: 0.15, bevelEnabled: false, curveSegments: 4 });
    geo.rotateX(-Math.PI / 2);
    // UVs of the top for tiles in metres
    const pos = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) * 0.5, pos.getZ(i) * 0.5);
    const m = new THREE.Mesh(geo, [swM, kerbM]); m.receiveShadow = true; g.add(m);
  }
  // markings (instanced white dashes / solid lines), stop line, zebra crossing
  const mark = M({ color: '#eceae4', roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -2 }), yel = M({ color: '#e8b923', roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -2 });
  const rects = [], yRects = [];
  const dashes = (x0, z0, x1, z1, dash = 3, gap = 6, w = 0.15) => { const L = Math.hypot(x1 - x0, z1 - z0), ux = (x1 - x0) / L, uz = (z1 - z0) / L; for (let d = 0; d < L - dash; d += dash + gap) rects.push([x0 + ux * (d + dash / 2), z0 + uz * (d + dash / 2), Math.abs(ux) > 0.5 ? dash : w, Math.abs(ux) > 0.5 ? w : dash]); };
  for (const x of [-7, -3.5, 3.5, 7]) { dashes(x, W + 2.6, x, FAR); dashes(x, -W - 0.5, x, -FAR); }
  for (const z of [-7, -3.5, 3.5, 7]) { dashes(W + 0.5, z, FAR + 80, z); dashes(-W - 0.5, z, -FAR, z); }
  for (const o of [-0.13, 0.13]) yRects.push([o, (W + 1.2 + FAR) / 2, 0.13, FAR - W - 1.2], [o, -(W + FAR) / 2, 0.13, FAR - W], [(W + FAR + 80) / 2, o, FAR + 80 - W, 0.13], [-(W + FAR) / 2, o, FAR - W, 0.13]);   // double centre line
  rects.push([W / 2, J.stopZ + 0.2, W, 0.4]);                                          // stop line (northbound)
  for (let x = -W + 0.6; x < W - 0.3; x += 1.2) rects.push([x + 0.3, W + 1.3, 0.6, 3.6]); // zebra on the south leg
  for (let z = -W + 0.6; z < W - 0.3; z += 1.2) rects.push([W + 2.0, z + 0.3, 3.6, 0.6]); // zebra on the east leg
  const inst = (list, m) => { const im = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), m, list.length); const o = new THREE.Object3D();
    list.forEach(([x, z, w, d], i) => { o.position.set(x, 0.012, z); o.rotation.set(-Math.PI / 2, 0, 0); o.scale.set(w, d, 1); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.receiveShadow = true; g.add(im); };
  inst(rects, mark); inst(yRects, yel);
  // turn arrow (right) in the right lane before the stop line
  const arr = new THREE.Shape(); [[0, 0], [0, 3.2], [0.9, 3.2], [0.9, 2.6], [1.5, 3.4], [0.9, 4.2], [0.9, 3.6], [-0.15, 3.6], [-0.4, 3.4], [-0.4, 0]].forEach(([x, y], i) => (i ? arr.lineTo(x, y) : arr.moveTo(x, y)));
  const am = mesh(new THREE.ShapeGeometry(arr), mark, [8.6, 0.012, 22], [-Math.PI / 2, 0, 0], g, false);
  // buildings (VN shophouses): window/balcony facade texture, pastel colours, along all four sidewalks
  const facade = canvasTex(256, 512, (c, w, h) => {
    c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h);
    for (let f = 0; f < 4; f++) { const y = h - (f + 1) * 120; c.fillStyle = 'rgba(30,40,55,0.85)'; c.fillRect(40, y + 22, 176, 70); c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(46, y + 26, 80, 30); c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(20, y + 92, 216, 10); c.fillStyle = 'rgba(0,0,0,0.12)'; for (let x = 24; x < 232; x += 14) c.fillRect(x, y + 74, 4, 20); }
    c.fillStyle = 'rgba(40,40,40,0.8)'; c.fillRect(20, h - 110, 216, 110);
  }, [1, 1]);
  const pal = ['#e9d8a6', '#cfe3d4', '#f1c6a8', '#d8d2e8', '#f4e2c4', '#bcd6e6', '#e6b8a2', '#f0eee6'];
  const bMats = pal.map((c) => { const m = M({ color: c, map: facade, roughness: 0.85 }); env.push(m); return m; });
  const roofM = M({ color: '#7c6f64', roughness: 0.9 }); env.push(roofM);
  const bGeo = new THREE.BoxGeometry(1, 1, 1);
  const row = (x0, z0, ux, uz, n, nx, nz) => {
    let d = 0;
    for (let i = 0; i < n; i++) {
      const w = 4 + Math.floor(rnd() * 3), h = 7 + Math.floor(rnd() * 4) * 3.2, dep = 14;
      const cx = x0 + ux * (d + w / 2) + nx * (dep / 2), cz = z0 + uz * (d + w / 2) + nz * (dep / 2);
      const b = new THREE.Mesh(bGeo, [bMats[(i * 3 + n) % pal.length], bMats[(i * 3 + n) % pal.length], roofM, roofM, bMats[(i * 5 + 1) % pal.length], bMats[(i * 5 + 1) % pal.length]]);
      b.position.set(cx, h / 2 + 0.15, cz); b.scale.set(Math.abs(ux) > 0.5 ? w : dep, h, Math.abs(ux) > 0.5 ? dep : w); b.castShadow = false; b.receiveShadow = true; g.add(b);
      d += w + (rnd() < 0.15 ? 3 : 0.0);
    }
  };
  const off = W + J.sideW;
  row(off, off + 2, 0, 1, 26, 1, 0); row(-off, off + 2, 0, 1, 26, -1, 0); row(off, -off - 2, 0, -1, 14, 1, 0); row(-off, -off - 2, 0, -1, 14, -1, 0);
  row(off + 2, off, 1, 0, 40, 0, 1); row(off + 2, -off, 1, 0, 40, 0, -1); row(-off - 2, off, -1, 0, 14, 0, 1); row(-off - 2, -off, -1, 0, 14, 0, -1);
  // trees and street lamps along the sidewalks
  const trunkM = M({ color: '#5b4636', roughness: 0.9 }), leafM = M({ color: '#4f7f3a', roughness: 0.85, flatShading: true }), leafM2 = M({ color: '#3f6d31', roughness: 0.85, flatShading: true });
  env.push(leafM, leafM2);
  const tree = (x, z, k = 1) => {
    const t = new THREE.Group(); t.position.set(x, 0.15, z); g.add(t);
    mesh(cyl(0.12 * k, 0.17 * k, 3.2 * k, 8), trunkM, [0, 1.6 * k, 0], null, t);
    mesh(new THREE.IcosahedronGeometry(1.7 * k, 1), leafM, [0, 3.8 * k, 0], null, t);
    mesh(new THREE.IcosahedronGeometry(1.2 * k, 1), leafM2, [0.8 * k, 4.6 * k, 0.3 * k], null, t);
    mesh(new THREE.IcosahedronGeometry(1.1 * k, 1), leafM, [-0.7 * k, 4.4 * k, -0.4 * k], null, t);
  };
  const lamp = (x, z, dir) => {
    const l = new THREE.Group(); l.position.set(x, 0.15, z); g.add(l);
    mesh(cyl(0.07, 0.1, 7.5, 10), MAT.steel, [0, 3.75, 0], null, l);
    rod([0, 7.4, 0], [dir[0] * 1.6, 7.7, dir[1] * 1.6], 0.05, MAT.steel, l);
    mesh(roundedBox(0.3, 0.12, 0.6, 0.04), MAT.steel, [dir[0] * 1.7, 7.65, dir[1] * 1.7], [0, Math.atan2(dir[0], dir[1]), 0], l);
  };
  for (let z = 26; z < 170; z += 14) { tree(W + 2.6, z + 4, 0.9 + 0.2 * rnd()); tree(-W - 2.6, z + 9, 0.9 + 0.2 * rnd()); lamp(W + 0.8, z, [-1, 0]); }
  for (let x = 24; x < 280; x += 14) { tree(x + 4, W + 2.6, 0.9 + 0.2 * rnd()); tree(x + 9, -W - 2.6, 0.9 + 0.2 * rnd()); lamp(x, -W - 0.8, [0, 1]); }
  for (let z = 26; z < 90; z += 16) tree(-W - 2.6, -z, 1);
  // traffic signals (near right corner of each approach), red for northbound
  const sig = (x, z, rotY, state) => {
    const s = new THREE.Group(); s.position.set(x, 0.15, z); s.rotation.y = rotY; g.add(s);
    mesh(cyl(0.08, 0.1, 3.3, 10), paint('#3a3d42', 0.5), [0, 1.65, 0], null, s);
    mesh(roundedBox(0.36, 1.0, 0.3, 0.05), MAT.black, [0, 3.6, 0], null, s);
    mesh(box(0.5, 1.15, 0.03), MAT.black, [0, 3.6, -0.16], null, s);
    const cols = ['#ff2a1a', '#ffb300', '#2bdc5a'];
    const lampM = cols.map((c, i) => M({ color: i === state ? c : '#2b2b2b', emissive: c, emissiveIntensity: i === state ? 2.2 : 0.0, roughness: 0.3 }));
    lampM.forEach((m, i) => { mesh(new THREE.SphereGeometry(0.11, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), m, [0, 3.92 - i * 0.31, 0.15], [Math.PI / 2, 0, 0], s); mesh(cyl(0.15, 0.15, 0.16, 12, true), MAT.black, [0, 3.95 - i * 0.31, 0.22], [Math.PI / 2 + 0.2, 0, 0], s).scale.set(1, 1, 0.6); });
    return s;
  };
  const sigN = sig(W + 1.0, J.stopZ - 0.6, 0, 0);       // faces south (towards the waiting truck)
  sig(-W - 1.0, -J.stopZ + 0.6, Math.PI, 0); sig(-J.stopZ + 0.6, W + 1.0, -Math.PI / 2, 2); sig(J.stopZ - 0.6, -W - 1.0, Math.PI / 2, 2);
  return { group: g, env, signalRed: [W + 1.0, 3.92 + 0.15, J.stopZ - 0.6 + 0.15] };
}

// image-based lighting for metals / glass: a soft sky dome rendered into a PMREM env map
export function makeEnv(renderer) {
  const sc = new THREE.Scene(), geo = new THREE.SphereGeometry(50, 32, 16), col = [], top = new THREE.Color('#9fc0e6'), hor = new THREE.Color('#e9eef2'), gnd = new THREE.Color('#5a5650');
  const pos = geo.attributes.position; for (let i = 0; i < pos.count; i++) { const y = pos.getY(i) / 50, c = y > 0 ? hor.clone().lerp(top, Math.pow(y, 0.6)) : hor.clone().lerp(gnd, Math.min(1, -y * 4)); col.push(c.r, c.g, c.b); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  sc.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  const sun = new THREE.Mesh(new THREE.SphereGeometry(4, 12, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(6, 5.6, 5) })); sun.position.set(-25, 35, 15); sc.add(sun);
  const pm = new THREE.PMREMGenerator(renderer); const rt = pm.fromScene(sc, 0.02); pm.dispose(); return rt.texture;
}

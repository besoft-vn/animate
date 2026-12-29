// Shared base for the 3D world of "Xe trộn bê tông": helpers, materials, truck wheels, PERSON and CAB-OVER CAB.
// Person, wheels and cab are reused (improved: construction helmet, reflective vest, cab colour) from pieces/vuot-xe-khuat-hyperframes and
// pieces/diem-mu-xe-tai-hyperframes. Metres, deterministic. Local frames: forward = −z, right = +x, up = +y. No logos.
import * as THREE from 'three';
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
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(1e-3, d - 2 * r), bevelEnabled: true, bevelThickness: r, bevelSize: r * 0.999, bevelSegments: seg, curveSegments: seg > 3 ? 8 : 3 });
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
function tyreGeo(R = 0.535, rIn = 0.29, W = 0.3, n = 96) {
  const pts = [], hw = W / 2;
  const prof = [[rIn, -hw * 0.82], [rIn + 0.03, -hw * 0.95], [R - 0.09, -hw], [R - 0.03, -hw * 0.93], [R, -hw * 0.7], [R + 0.004, 0], [R, hw * 0.7], [R - 0.03, hw * 0.93], [R - 0.09, hw], [rIn + 0.03, hw * 0.95], [rIn, hw * 0.82]];
  for (const [r, y] of prof) pts.push(new THREE.Vector2(r, y));
  const g = new THREE.LatheGeometry(pts, n); g.rotateZ(Math.PI / 2); return g;
}
const TYRE_G = tyreGeo(), RIM_DISC = (() => {
  const pts = [[0.0, 0.0], [0.17, 0.0], [0.2, 0.05], [0.285, 0.06], [0.295, 0.075], [0.295, -0.11], [0.285, -0.12]].map(([r, y]) => new THREE.Vector2(r, y));
  const g = new THREE.LatheGeometry(pts, 72); g.rotateZ(Math.PI / 2); return g;
})();
const HUB_G = cyl(0.12, 0.13, 0.12, 20), NUT_G = cyl(0.018, 0.018, 0.04, 6), HOLE_G = cyl(0.035, 0.035, 0.02, 10);
// one wheel (tyre + steel rim with hand holes + hub with 10 nuts); side = +1 if the outer face points to +x
function wheel(side = 1, dual = false) {
  const g = new THREE.Group();
  const t = new THREE.Mesh(TYRE_G, MAT.tyre); t.castShadow = t.receiveShadow = true; g.add(t);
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
  const bandM = M({ color: '#eef2c8', roughness: 0.35, emissive: '#c8d070', emissiveIntensity: 0.18 }), bands = o.vest ? [0.28, 0.62].map(() => { const b = mesh(new THREE.TorusGeometry(0.153, 0.017, 6, 26), bandM, [0, 0, 0], null, g, false); return b; }) : [];
  const zip = cap(0.009, 0.3, zipM, true); zip.visible = !o.vest;
  const yoke = o.vest ? cap(0.095, 0.2, jacketF, true) : null, seat = o.vest ? cap(0.1, 0.1, pants) : null;   // shoulder line and seat of the trousers (standing workers)
  const collar = mesh(new THREE.TorusGeometry(0.07, 0.024, 8, 20), collarM, [0, 0, 0], null, g); fadeObjs.push(collar);
  const headG = new THREE.Group(); g.add(headG); fadeObjs.push(headG);
  // face: head, cheeks, nose, chin, eyes (recessed behind the visor)
  mesh(new THREE.SphereGeometry(0.093, 20, 14), skinF, [0, 0, 0], null, headG).scale.set(0.9, 1.1, 1.0);
  mesh(new THREE.SphereGeometry(0.05, 12, 10), skinF, [0, -0.062, -0.05], null, headG).scale.set(1.15, 0.85, 1.0);    // chin / jaw
  const nose = mesh(new THREE.ConeGeometry(0.016, 0.04, 8), skinF, [0, -0.005, -0.1], [-Math.PI / 2 + 0.25, 0, 0], headG);
  for (const s of [-1, 1]) { mesh(new THREE.SphereGeometry(0.011, 8, 6), MAT.black, [s * 0.033, 0.018, o.hardhat ? -0.05 : -0.086], null, headG, false); mesh(new THREE.SphereGeometry(0.03, 16, 12), skinF, o.hardhat ? [s * 0.043, -0.028, -0.057] : [s * 0.05, -0.03, -0.068], null, headG).scale.set(1, 0.9, o.hardhat ? 0.75 : 0.7); }
  if (o.hardhat) {      // face that reads at a distance: white of the eye, iris, brows, lips, ears
    const wh = paint('#f4f1ea', 0.4), ir = paint('#2b1a12', 0.35), br = paint('#1b1310', 0.9), lp = paint('#96503f', 0.6), sk2 = paint('#bd8261', 0.6);
    for (const s of [-1, 1]) { const e = mesh(new THREE.SphereGeometry(0.0165, 14, 10), wh, [s * 0.034, 0.008, -0.083], null, headG, false); e.scale.set(1.15, 0.72, 0.6); mesh(new THREE.SphereGeometry(0.0085, 12, 8), ir, [s * 0.033, 0.007, -0.0925], null, headG, false).scale.set(1, 1, 0.5); const b = mesh(new THREE.CapsuleGeometry(0.0045, 0.026, 3, 8), br, [s * 0.036, 0.0275, -0.0905], [0, 0, Math.PI / 2 + s * 0.12], headG, false); b.scale.z = 0.8; const er = mesh(new THREE.SphereGeometry(0.021, 12, 10), sk2, [s * 0.086, 0.0, 0.004], null, headG, false); er.scale.set(0.45, 1.2, 0.8); }
    const m = mesh(new THREE.TorusGeometry(0.022, 0.0042, 6, 14, Math.PI * 0.75), lp, [0, -0.036, -0.0945], [0.12, 0, Math.PI * 1.125], headG, false); m.scale.z = 0.7; mesh(new THREE.SphereGeometry(0.0165, 12, 10), sk2, [0, -0.014, -0.104], null, headG, false).scale.set(1, 0.75, 0.8);
  }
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
  } else if (o.hardhat) {
    // construction helmet: dome with a ridge, full brim with a front peak, chin strap; short hair at the back
    const hc = M({ color: o.hardhat, roughness: 0.32, metalness: 0.02 }), stM = paint('#1c1d20', 0.7), hairM = paint('#1b1612', 0.9);
    mesh(new THREE.SphereGeometry(0.098, 24, 8, -0.3, Math.PI + 0.6, Math.PI * 0.35, Math.PI * 0.2), hairM, [0, 0.008, 0.008], null, headG).scale.set(0.95, 1.05, 1.05);
    mesh(new THREE.SphereGeometry(0.128, 22, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), hc, [0, 0.035, 0.004], null, headG).scale.set(0.92, 0.92, 1.12);
    mesh(new THREE.TorusGeometry(0.124, 0.011, 6, 28), hc, [0, 0.036, 0.0], [Math.PI / 2, 0, 0], headG).scale.set(0.95, 1.2, 1);
    mesh(roundedBox(0.17, 0.014, 0.08, 0.006), hc, [0, 0.05, -0.15], [-0.02, 0, 0], headG);
    mesh(new THREE.TorusGeometry(0.128, 0.011, 6, 18, Math.PI * 0.8), hc, [0, 0.03, 0.004], [0, Math.PI / 2, 0], headG).rotation.set(0, Math.PI / 2, Math.PI * 0.1, 'YXZ');
    for (const s of [-1, 1]) { const st = mesh(new THREE.CapsuleGeometry(0.005, 0.1, 2, 6), stM, [0, 0, 0], null, headG, false); between(st, [s * 0.088, 0.02, 0.0], [s * 0.02, -0.112, -0.05]); }
  } else {
    const hair = mesh(new THREE.SphereGeometry(0.1, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), paint('#1b1612', 0.9), [0, 0.012, 0.01], null, headG); hair.scale.set(0.95, 1.05, 1.06);
  }
  // arms: upper arm + elbow + forearm + dark cuff + glove (mitt round the grip, thumb on top)
  const slv = o.vest ? paint(o.sleeve, 0.8) : jacket;
  // workers: one smooth lofted trunk (flat vest over the trousers' waist) instead of stacked capsules. Sections [height along the spine from the pelvis, half width, half depth, z shift]
  let trunk = null, shapeVest = null; if (o.vest) { trunk = new THREE.Group(); g.add(trunk); torso.visible = hips.visible = yoke.visible = seat.visible = false; for (const b of bands) b.visible = false;
    const sec = [[-0.075, 0.194, 0.158, -0.006], [0.04, 0.180, 0.130, 0], [0.16, 0.170, 0.117, 0], [0.26, 0.172, 0.120, 0], [0.35, 0.180, 0.118, 0], [0.41, 0.180, 0.108, 0.004], [0.455, 0.160, 0.092, 0.008], [0.485, 0.118, 0.074, 0.01], [0.51, 0.066, 0.056, 0.01]];
    const at = (S, y) => { let i = 0; while (i < S.length - 2 && y > S[i + 1][0]) i++; const a = S[i], b = S[i + 1], u = Math.min(1, Math.max(0, (y - a[0]) / (b[0] - a[0]))), p = S[Math.max(0, i - 1)], q = S[Math.min(S.length - 1, i + 2)], H = b[0] - a[0], v = u * u, c = v * u; return [1, 2, 3].map((k) => { const ma = i ? (b[k] - p[k]) / (b[0] - p[0]) : (b[k] - a[k]) / H, mb = i < S.length - 2 ? (q[k] - a[k]) / (q[0] - a[0]) : (b[k] - a[k]) / H; return (2 * c - 3 * v + 1) * a[k] + (c - 2 * v + u) * H * ma + (3 * v - 2 * c) * b[k] + (c - v) * H * mb; }); };   // smooth (Hermite) through the sections: no terraces
    const loft = (S, y0, y1, ny, a0, a1, na, off, m) => { const G = new THREE.PlaneGeometry(1, 1, na, ny), p = G.attributes.position, uv = G.attributes.uv; for (let i = 0; i < p.count; i++) { const an = a0 + (a1 - a0) * uv.getX(i), y = y0 + (y1 - y0) * uv.getY(i), [w, d, z] = at(S, y), c = Math.cos(an), s = Math.sin(an), e = 0.8; p.setXYZ(i, Math.sign(c) * Math.pow(Math.abs(c), e) * (w + off), y, -Math.sign(s) * Math.pow(Math.abs(s), e) * (d + off) + z); } G.computeVertexNormals(); const N = G.attributes.normal; if (a1 - a0 > 6.2) for (let r = 0; r <= ny; r++) { const a = r * (na + 1), b = a + na, n = new THREE.Vector3(N.getX(a) + N.getX(b), N.getY(a) + N.getY(b), N.getZ(a) + N.getZ(b)).normalize(); N.setXYZ(a, n.x, n.y, n.z); N.setXYZ(b, n.x, n.y, n.z); } const q = new THREE.Mesh(G, m); q.castShadow = q.receiveShadow = true; trunk.add(q); return q; };
    const P2 = Math.PI * 2, vm = jacketF.clone(), pm = pants.clone(); vm.side = pm.side = THREE.DoubleSide; // cloth lies over the thighs: vest depth is pulled 3 cm toward the camera, so a leg just under the hem cannot bite through it
    const over = (m) => { m.onBeforeCompile = (sh) => { sh.vertexShader = sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n vec4 qOver = projectionMatrix * vec4(mvPosition.xy, mvPosition.z + 0.03 * (1.0 - smoothstep(0.03, 0.16, position.y)), 1.0); gl_Position.z = qOver.z / qOver.w * gl_Position.w;'); }; m.customProgramCacheKey = () => 'over'; return m; }; over(vm);
    loft([[-0.17, 0.05, 0.04, 0], [-0.14, 0.12, 0.085, 0], [-0.09, 0.160, 0.106, 0], [-0.03, 0.163, 0.112, 0], [0.05, 0.15, 0.105, 0]], -0.17, 0.05, 14, 0, P2, 40, 0, pm);
    const bm = bandM.clone(); bm.side = THREE.DoubleSide; over(bm); const zm = over(zipM.clone()); for (const y of [0.035, 0.185]) loft(sec, y, y + 0.045, 3, 0, P2, 48, 0.0035, bm); const onVest = []; for (const a of [Math.PI * 0.27, Math.PI * 0.73, Math.PI * 1.27, Math.PI * 1.73]) onVest.push([loft(sec, 0.245, 0.47, 16, a - 0.13, a + 0.13, 4, 0, bm), 0.0035]); loft(sec, -0.073, 0.25, 14, Math.PI / 2 - 0.022, Math.PI / 2 + 0.022, 2, 0.003, zm); onVest.push([loft(sec, 0.25, 0.47, 14, Math.PI / 2 - 0.022, Math.PI / 2 + 0.022, 2, 0, zm), 0.003]);
    // The vest is ONE surface: rings of the loft up to y = 0.2, above that the outer surface of a smooth union (trunk + two shoulder caps that run from the neck over the joint and a little way down each upper arm), sampled along rays from the chest centre and rebuilt for every pose.
    const NA = 84, NR = 12, NE = 60, Y0 = 0.2, G = new THREE.PlaneGeometry(1, 1, NA, NR + NE), vp = G.attributes.position, vest = new THREE.Mesh(G, vm); vest.castShadow = vest.receiveShadow = true; vest.frustumCulled = false; vm.shadowSide = THREE.FrontSide; trunk.add(vest);   // (rows run upward, so the sunlit side is the back face: cast from the far side, no self-shadow stripes)
     for (const [q] of onVest) { q.userData.src = q.geometry.attributes.position.array.slice(); q.frustumCulled = false; }
    let S = null; const smin = (a, b, k) => { const h = Math.max(0, k - Math.abs(a - b)) / k; return Math.min(a, b) - h * h * k * 0.25; };
    const seg3 = (x, y, z, a, b, ra, rb) => { const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], u = Math.min(1, Math.max(0, ((x - a[0]) * ux + (y - a[1]) * uy + (z - a[2]) * uz) / (ux * ux + uy * uy + uz * uz))); return Math.hypot(x - a[0] - u * ux, y - a[1] - u * uy, z - a[2] - u * uz) - ra - (rb - ra) * u; };
    const body = (x, y, z) => { const [w, d, zc] = at(sec, Math.min(0.51, y)), f = (Math.pow(Math.pow(Math.abs(x / w), 2.5) + Math.pow(Math.abs((z - zc) / d), 2.5), 0.4) - 1) * Math.min(w, d); return y > 0.5 ? Math.max(f, y - 0.51) : f; };
    const field = (x, y, z) => { const s = S[x < 0 ? 0 : 1]; return smin(body(x, y, z), Math.min(seg3(x, y, z, s.n, s.j, 0.05, 0.066), seg3(x, y, z, s.j, s.e, 0.066, 0.0645)), 0.05); };
    const ray = (dx, dy, dz, off) => { let r = 0.42; while (r > 0.02 && field(dx * r, Y0 + dy * r, dz * r) > off) r -= 0.012; let a = r, b = r + 0.012; for (let i = 0; i < 9; i++) { const m = (a + b) / 2; if (field(dx * m, Y0 + dy * m, dz * m) > off) b = m; else a = m; } return (a + b) / 2; };
    shapeVest = (joint, elbow) => { S = [0, 1].map((i) => { const j = joint[i], e = elbow[i], L = Math.hypot(e[0] - j[0], e[1] - j[1], e[2] - j[2]), sg = i ? 1 : -1; return { j, n: [sg * 0.06, 0.462, 0.008], e: [0, 1, 2].map((k) => j[k] + (e[k] - j[k]) / L * 0.045) }; });
      for (let r = 0, i = 0; r <= NR + NE; r++) for (let c = 0; c <= NA; c++, i++) { const an = P2 * c / NA, y = r <= NR ? -0.075 + (Y0 + 0.075) * r / NR : Y0, [w, d, z] = at(sec, y), co = Math.cos(an), si = Math.sin(an), x = Math.sign(co) * Math.pow(Math.abs(co), 0.8) * w, zz = -Math.sign(si) * Math.pow(Math.abs(si), 0.8) * d + z; if (r <= NR) { vp.setXYZ(i, x, y, zz); continue; } const el = Math.PI / 2 * (r - NR) / NE, h = Math.hypot(x, zz), dx = x / h * Math.cos(el), dy = Math.sin(el), dz = zz / h * Math.cos(el), R = ray(dx, dy, dz, 0); vp.setXYZ(i, dx * R, Y0 + dy * R, dz * R); }
      vp.needsUpdate = true; G.computeVertexNormals(); const N = G.attributes.normal; for (let r = 0; r <= NR + NE; r++) { const a = r * (NA + 1), b = a + NA, n = new THREE.Vector3(N.getX(a) + N.getX(b), N.getY(a) + N.getY(b), N.getZ(a) + N.getZ(b)).normalize(); N.setXYZ(a, n.x, n.y, n.z); N.setXYZ(b, n.x, n.y, n.z); }
      for (const [q, off] of onVest) { const p = q.geometry.attributes.position, a = q.userData.src; for (let i = 0; i < p.count; i++) { const x = a[3 * i], y = a[3 * i + 1] - Y0, z = a[3 * i + 2], L = Math.hypot(x, y, z), R = ray(x / L, y / L, z / L, off); p.setXYZ(i, x / L * R, Y0 + y / L * R, z / L * R); } p.needsUpdate = true; q.geometry.computeVertexNormals(); } }; }
  const uArm = [cap(0.054, 0.2, slv), cap(0.054, 0.2, slv)], fArm = [cap(0.046, 0.19, slv), cap(0.046, 0.19, slv)]; if (o.vest) for (const q of uArm) q.geometry = new THREE.CapsuleGeometry(0.054, 0.2, 8, 26);
  const elb = [0, 1].map(() => mesh(new THREE.SphereGeometry(0.056, 10, 8), slv, [0, 0, 0], null, g));
  const cuffs = [cap(0.05, 0.03, cuffM), cap(0.05, 0.03, cuffM)];
  const hands = [0, 1].map((i) => { const h = new THREE.Group(); g.add(h); mesh(roundedBox(0.085, 0.075, 0.095, 0.03), glove, [0, 0.005, 0.0], null, h); mesh(new THREE.CapsuleGeometry(0.018, 0.04, 2, 6), glove, [(i ? -1 : 1) * 0.03, 0.035, -0.03], [0.9, 0, 0], h); return h; });
  // legs: thigh, knee, shin, trouser hem, shoe (sole + upper + toe)
  const thigh = [cap(0.075, 0.3, pants), cap(0.075, 0.3, pants)], shin = [cap(0.058, 0.32, pants), cap(0.058, 0.32, pants)];
  const knee = [0, 1].map(() => mesh(new THREE.SphereGeometry(0.07, 10, 8), pants, [0, 0, 0], null, g));
  const bootM = paint('#23282d', 0.35), boots = o.boots ? [cap(0.074, 0.2, bootM), cap(0.074, 0.2, bootM)] : null;   // rubber boots for fresh concrete
  const hems = [cap(0.064, 0.02, hemM), cap(0.064, 0.02, hemM)];
  const shoes = [0, 1].map(() => { const s = new THREE.Group(); g.add(s); mesh(roundedBox(0.1, 0.025, 0.27, 0.01), sole, [0, -0.032, -0.02], null, s); mesh(roundedBox(0.092, 0.075, 0.2, 0.03), shoe, [0, 0.01, 0.01], null, s); const toe = mesh(new THREE.SphereGeometry(0.048, 10, 8), shoe, [0, -0.005, -0.1], null, s); toe.scale.set(1, 0.7, 1.1); return s; });
  const setCap = (c, a, b, len) => { between(c, a, b); const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); c.scale.y = Math.max(0.2, L / len); };
  const along = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
  const pose = (P) => {
    // P: {pelvis, chest, head, sh:[l,r], hand:[l,r], hip:[l,r], foot:[l,r], elbowPole, kneePole}
    setCap(hips, [P.pelvis[0], P.pelvis[1] - 0.02, P.pelvis[2]], [P.pelvis[0], P.pelvis[1] + 0.05, P.pelvis[2]], 0.12);
    setCap(torso, o.vest ? along(P.pelvis, P.chest, 0.34) : P.pelvis, P.chest, 0.3); if (yoke) { { const q = along(P.sh[0], P.sh[1], 0.16), r = along(P.sh[0], P.sh[1], 0.84); q[1] -= 0.045; r[1] -= 0.045; setCap(yoke, q, r, 0.2); } { const q = along(P.hip[0], P.hip[1], 0.28), r = along(P.hip[0], P.hip[1], 0.72); q[1] -= 0.02; r[1] -= 0.02; setCap(seat, q, r, 0.1); } } bands.forEach((b, i) => { const p = along(P.pelvis, P.chest, i ? 0.85 : 0.3); between(b, P.pelvis, P.chest); b.position.set(...p); b.rotateX(Math.PI / 2); b.scale.set(1.12, 0.76, 1.6); }); torso.scale.x = 1.12; torso.scale.z = 0.74;
    setCap(zip, [P.pelvis[0], P.pelvis[1] + 0.02, P.pelvis[2] - 0.112], [P.chest[0], P.chest[1] + 0.1, P.chest[2] - 0.108], 0.3);
    const nb = [P.chest[0], P.chest[1] + 0.1, P.chest[2] - 0.01];
    collar.position.set(nb[0], nb[1] + 0.035, nb[2] + 0.005); collar.rotation.set(Math.PI / 2 - 0.2, 0, 0);
    if (trunk) { trunk.position.set(...P.pelvis); trunk.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(P.chest[0] - P.pelvis[0], P.chest[1] - P.pelvis[1], P.chest[2] - P.pelvis[2]).normalize()); const qi = trunk.quaternion.clone().invert(), loc = (a) => new THREE.Vector3(a[0] - P.pelvis[0], a[1] - P.pelvis[1], a[2] - P.pelvis[2]).applyQuaternion(qi).toArray(); shapeVest(P.sh.map(loc), P.sh.map((s, i) => loc(ik(s, P.hand[i], 0.3, 0.28, P.elbowPole[i])))); }
    setCap(neck, nb, P.head, 0.08); headG.position.set(P.head[0], P.head[1], P.head[2]); headG.rotation.set(P.headPitch || 0, P.headYaw || 0, 0);
    for (let i = 0; i < 2; i++) {
      const e = ik(P.sh[i], P.hand[i], 0.3, 0.28, P.elbowPole[i]);
      setCap(uArm[i], trunk ? along(P.sh[i], e, 0.24) : P.sh[i], e, 0.2); elb[i].position.set(...e);
      const wr = along(e, P.hand[i], 0.86);
      setCap(fArm[i], e, wr, 0.19); setCap(cuffs[i], along(e, P.hand[i], 0.78), wr, 0.03);
      hands[i].position.set(...P.hand[i]);
      const k = ik(P.hip[i], P.foot[i], 0.44, 0.45, P.kneePole);
      setCap(thigh[i], P.hip[i], k, 0.3); knee[i].position.set(...k); setCap(shin[i], k, P.foot[i], 0.32);
      if (boots) setCap(boots[i], along(k, P.foot[i], 0.5), along(k, P.foot[i], 0.94), 0.2);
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
  return { group: g, hands, pose, setFade, mats: [jacket, pants] };
}

const lerp = (a, b, u) => a + (b - a) * u;
export function makeEnv(renderer) {
  const sc = new THREE.Scene(), geo = new THREE.SphereGeometry(50, 32, 16), col = [], top = new THREE.Color('#9fc0e6'), hor = new THREE.Color('#e9eef2'), gnd = new THREE.Color('#5a5650');
  const pos = geo.attributes.position; for (let i = 0; i < pos.count; i++) { const y = pos.getY(i) / 50, c = y > 0 ? hor.clone().lerp(top, Math.pow(y, 0.6)) : hor.clone().lerp(gnd, Math.min(1, -y * 4)); col.push(c.r, c.g, c.b); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  sc.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  const sun = new THREE.Mesh(new THREE.SphereGeometry(4, 12, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(6, 5.6, 5) })); sun.position.set(-25, 35, 15); sc.add(sun);
  const pm = new THREE.PMREMGenerator(renderer); const rt = pm.fromScene(sc, 0.02); pm.dispose(); return rt.texture;
}
// ---------------------------------------------------------------- CAB (cab-over, 2,49 m wide; origin on the ground under the front axle; back wall z = 0,75, front z = −1,5)
export function buildCabUnit(o = {}) {
  const g = new THREE.Group(), cabG = new THREE.Group(); g.add(cabG);
  const C = M({ color: o.color || '#e8ebee', roughness: 0.32, metalness: 0.12 }), D = MAT.cabDark, ghost = [];
  const X = 1.245, ZF = -1.5, ZB = 0.75, Y0 = 1.05, YR = 3.3;
  // --- cab shell (separate panels: you can sit inside and look out)
  const P = (w, h, d, p, m = C, r = 0.025) => { const o = mesh(roundedBox(w, h, d, r), m, p, null, cabG); return o; };
  P(2.49, 0.95, 0.09, [0, 1.52, ZF + 0.045]);                              // front panel below the windscreen (sill 2,0 m)
  P(2.49, 0.08, 0.12, [0, 2.02, ZF + 0.06], C, 0.03);                       // windscreen sill
  P(2.49, 0.36, 0.1, [0, 3.12, ZF + 0.16]);                                  // header above the windscreen
  mesh(roundedBox(2.36, 0.07, 0.3, 0.03), D, [0, 2.98, ZF - 0.02], [0.12, 0, 0], cabG);   // sun visor
  P(2.49, 0.06, 2.28, [0, YR, -0.37], C, 0.03);                             // roof
  mesh(roundedBox(2.2, 0.09, 1.8, 0.04), C, [0, 3.35, -0.3], null, cabG);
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
  return { group: g, cab: cabG, driver: drv, C };
}
export { canvasTex, mesh, rod, between, cyl, box, sideExtrude, paint, M, wheel, axle, ik, lerp };

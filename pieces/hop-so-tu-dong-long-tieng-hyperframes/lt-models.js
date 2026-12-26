// Extra props for the narrated "thử lắp từng món" film: stage wheel + brake, plain demo shafts, two desk fans with air streaks,
// two plain spur gears for the clash, a spinning drum with a hard clamp, oil-direction arrows, sparks. Gearbox frame G (x = axis).
import * as THREE from 'three';
import { mesh, cyl, box, roundedBox, M, MAT, prng, canvasTex } from './car.js';
import { extrudeG, latheG, tubeG, discG, gearShape, mergeG, ringOf, cylX, boxAt } from './at-models.js';

const TP = Math.PI * 2;
export const PROPM = [];   // materials that fade / glow per frame
const mk = (o) => { const m = new THREE.MeshStandardMaterial(o); m.userData = { o0: o.opacity ?? 1, t0: !!o.transparent, e0: m.emissive.clone(), ei0: m.emissiveIntensity }; PROPM.push(m); return m; };
const add = (p, g, m, pos) => { const o = new THREE.Mesh(g, m); if (pos) o.position.set(...pos); p.add(o); return o; };

// ---------------- driven wheel (tyre with tread blocks, 5-spoke rim, hub nut), ventilated brake disc with drilled holes, sliding caliper
// axis along x, centre at x = WX. Tyre radius 0,2 m (stage scale, minh hoạ). Caliper on top (+y); pads close by `clamp` (0..1).
export const WX = 1.0, WR = 0.2;
export function buildWheel() {
  const g = new THREE.Group(), rot = new THREE.Group(); g.add(rot);
  const rubber = mk({ color: '#1b1c1f', roughness: 0.92, metalness: 0.0 }), rim = mk({ color: '#c3c9cf', roughness: 0.25, metalness: 0.9 });
  const tread = []; for (let i = 0; i <= 24; i++) { const a = -Math.PI / 2 + i / 24 * Math.PI; tread.push([WX + 0.055 * Math.sin(a) * 1.05, 0.15 + 0.05 * Math.cos(a)]); }
  add(rot, latheG([[WX - 0.058, 0.142]].concat(tread.map(([x, r]) => [x, r])).concat([[WX + 0.058, 0.142]]), 72), rubber);
  add(rot, ringOf(boxAt(0.09, 0.012, 0.022, [WX, WR - 0.002, 0]), 36), rubber);                                  // tread blocks
  add(rot, ringOf(boxAt(0.012, 0.014, 0.05, [WX - 0.03, WR - 0.004, 0]), 36, TP / 72), rubber);
  add(rot, tubeG(WX - 0.05, WX + 0.05, 0.128, 0.142, 72), rim);                                                     // rim barrel
  add(rot, latheG([[WX + 0.02, 0.035], [WX + 0.02, 0.06], [WX + 0.03, 0.128], [WX + 0.04, 0.13], [WX + 0.03, 0.06], [WX + 0.03, 0.035]], 48), rim);
  const sp = new THREE.Shape(); sp.moveTo(-0.012, 0.05); sp.lineTo(0.012, 0.05); sp.lineTo(0.02, 0.13); sp.lineTo(-0.02, 0.13); sp.closePath();
  add(rot, ringOf(extrudeG(sp, 0.018, WX + 0.032, 2), 5), rim);                                                   // 5 spokes
  add(rot, discG(WX + 0.03, 0.012, 0.0, 0.04, 32), rim);
  add(rot, ringOf(cylX(0.006, 0.014, WX + 0.045, 0.026, 0, 8), 5), mk({ color: '#8a9096', roughness: 0.3, metalness: 0.9 }));
  // brake disc (inboard), drilled
  const discM = mk({ color: '#9da3a8', roughness: 0.45, metalness: 0.85 });
  add(rot, tubeG(WX - 0.072, WX - 0.058, 0.06, 0.122, 72), discM);
  add(rot, ringOf(cylX(0.004, 0.016, WX - 0.065, 0.1, 0, 8), 18), mk({ color: '#2a2c30', roughness: 0.6 }));
  add(rot, tubeG(WX - 0.058, WX - 0.02, 0.03, 0.06, 48), discM);                                                  // hat
  // caliper (fixed, on top): body bridging the disc + two pads that close onto it
  const cal = new THREE.Group(); g.add(cal);
  const calM = mk({ color: '#c0392b', roughness: 0.35, metalness: 0.4, emissive: '#ff3a2a', emissiveIntensity: 0 });
  add(cal, roundedBox(0.06, 0.03, 0.075, 0.008), calM, [WX - 0.065, 0.13, 0]);
  const padM = mk({ color: '#3a3330', roughness: 0.8 });
  const padA = add(cal, box(0.008, 0.04, 0.06), padM, [WX - 0.082, 0.098, 0]), padB = add(cal, box(0.008, 0.04, 0.06), padM, [WX - 0.048, 0.098, 0]);
  // wheel shaft from the output flange to the hub
  add(rot, tubeG(0.738, WX + 0.03, 0, 0.018, 24), mk({ color: '#b9c0c7', roughness: 0.3, metalness: 0.9 }));
  return { group: g, rot, calM, set(clamp) { padA.position.x = WX - 0.082 + 0.0045 * clamp; padB.position.x = WX - 0.048 - 0.0045 * clamp; } };
}

// ---------------- plain demo shafts: engine flange → wheel (scene "direct"), turbine hub → wheel (converter scenes)
export function buildRods() {
  const m = mk({ color: '#c9cfd5', roughness: 0.25, metalness: 0.9 });
  const full = new THREE.Group(); add(full, tubeG(-0.06, 0.74, 0, 0.013, 24), m);
  for (const x of [0.15, 0.4, 0.62]) add(full, boxAt(0.03, 0.004, 0.03, [x, 0.013, 0]), mk({ color: '#ff9a3c', roughness: 0.4, emissive: '#ff8a2a', emissiveIntensity: 0.4 }));   // marks: the turning reads
  const tur = new THREE.Group(); add(tur, tubeG(0.03, 0.74, 0, 0.0085, 24), m);
  for (const x of [0.2, 0.42, 0.62]) add(tur, boxAt(0.024, 0.004, 0.024, [x, 0.0085, 0]), mk({ color: '#4a86d0', roughness: 0.4, emissive: '#2c6fd0', emissiveIntensity: 0.4 }));
  return { full, tur };
}

// ---------------- desk fan: weighted base, stem, motor housing, 3 swept blades, front + rear wire guards (rings + spokes), hub badge.
// faces +x (dir = 1) or −x (dir = −1); blades in `rotor` (rotation.x)
export function buildFan(dir = 1, bodyCol = '#e8ecef') {
  const g = new THREE.Group(), body = mk({ color: bodyCol, roughness: 0.4, metalness: 0.05 }), dark = mk({ color: '#3a3f46', roughness: 0.5 }), wire = mk({ color: '#d5dade', roughness: 0.3, metalness: 0.8 });
  const H = 0.36, R = 0.16;
  add(g, latheG([[0, 0], [0, 0.13], [0.012, 0.13], [0.03, 0.1], [0.035, 0.03], [0.035, 0]].map(([y, r]) => [y, r]), 48).rotateZ(Math.PI / 2), body);   // base dome
  add(g, cyl(0.016, 0.018, H - 0.04, 16), body, [0, H / 2, 0]);
  add(g, cyl(0.012, 0.012, 0.03, 12), dark, [0, H - 0.01, 0]);
  const head = new THREE.Group(); head.position.set(0, H, 0); head.scale.x = dir; g.add(head);
  const mot = add(head, new THREE.CapsuleGeometry(0.05, 0.08, 8, 20), body, [-0.07, 0, 0]); mot.rotation.z = Math.PI / 2;
  add(head, cyl(0.02, 0.02, 0.03, 12), dark, [-0.02, 0, 0]).rotation.z = Math.PI / 2;
  // rear + front guard: both bulge OUTWARD and close on the rim ring (x = 0.028): concentric rings and radial spokes
  const rings = [], spokes = [];
  for (const [xe, dish] of [[0.024, -0.034], [0.032, 0.034]]) { const gx = (r) => xe + dish * (1 - (r / R) ** 4);
    for (const r of [0.045, 0.08, 0.115, 0.15]) { const t = new THREE.TorusGeometry(r, 0.0016, 5, 64); t.rotateY(Math.PI / 2); t.translate(gx(r), 0, 0); rings.push(t); }
    for (let k = 0; k < 24; k++) { const a = k / 24 * TP, pts = []; for (let i = 0; i <= 6; i++) { const r = 0.03 + (R - 0.03) * i / 6; pts.push(new THREE.Vector3(gx(r), r * Math.cos(a), r * Math.sin(a))); } spokes.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 6, 0.0012, 4)); }
  }
  { const t = new THREE.TorusGeometry(R + 0.004, 0.004, 8, 72); t.rotateY(Math.PI / 2); t.translate(0.028, 0, 0); rings.push(t); }
  add(head, mergeG(rings.map((x) => x.toNonIndexed ? x : x)), wire); add(head, mergeG(spokes), wire);
  add(head, cyl(0.026, 0.026, 0.006, 24), mk({ color: '#2f6fc0', roughness: 0.3, metalness: 0.4 }), [0.067, 0, 0]).rotation.z = Math.PI / 2;
  // rotor: hub + 3 swept, twisted blades
  const rotor = new THREE.Group(); rotor.position.set(0.028, 0, 0); head.add(rotor);
  add(rotor, cyl(0.022, 0.026, 0.03, 20), body).rotation.z = Math.PI / 2;
  const bladeM = mk({ color: '#9fc6e8', roughness: 0.25, metalness: 0.0, transparent: true, opacity: 0.88, side: THREE.DoubleSide });
  for (let k = 0; k < 3; k++) {
    const P = [], I = [], nu = 10, nv = 6;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const u = i / nu, v = j / nv, r = 0.025 + 0.12 * u, w = 0.03 + 0.05 * Math.sin(Math.PI * Math.min(1, u * 1.15)), sweep = 0.35 * u, th = k * TP / 3 + sweep + (v - 0.5) * w / r, pitch = -(0.5 - 0.25 * u);   /* leading edge towards the motor: turning +x blows towards +x */ P.push((v - 0.5) * w * Math.sin(pitch) * 1.4, r * Math.cos(th), r * Math.sin(th)); }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i; I.push(a, a + 1, a + nu + 1, a + 1, a + nu + 2, a + nu + 1); }
    const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); bg.setIndex(I); bg.computeVertexNormals(); add(rotor, bg, bladeM);
  }
  // switch buttons on the base
  for (let i = 0; i < 3; i++) add(g, box(0.018, 0.012, 0.018), i === 1 ? mk({ color: '#2f6fc0', roughness: 0.4, emissive: '#3a8aff', emissiveIntensity: 0 }) : dark, [0.07 + i * 0.022 - 0.022, 0.035, 0.06]);
  return { group: g, rotor, head, button: g.children[g.children.length - 2].material };
}

// air streaks between the fans: thin glowing dashes moving along +x with a swirl (positions set per frame)
export function buildStreaks(n = 46) {
  const g = new THREE.Group(), tx = canvasTex(128, 8, (c, w, h) => { const gr = c.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, 'rgba(160,220,255,0)'); gr.addColorStop(1, 'rgba(220,245,255,1)'); c.fillStyle = gr; c.fillRect(0, 0, w, h); }, [1, 1]);
  const m = new THREE.MeshBasicMaterial({ map: tx, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
  const items = []; const rnd = prng(9);
  for (let i = 0; i < n; i++) { const o = add(g, new THREE.PlaneGeometry(0.09, 0.004), m); items.push({ o, r: 0.03 + 0.1 * Math.sqrt(rnd()), a: rnd() * TP, ph: rnd() }); }
  return { group: g, mat: m, items };
}

// ---------------- two plain spur gears (no synchroniser) for the clash: module 4 mm, 24 and 36 teeth, on their own shafts
export function buildClash() {
  const g = new THREE.Group(), gm1 = mk({ color: '#c8cdd2', roughness: 0.28, metalness: 0.95, emissive: '#ff6a00', emissiveIntensity: 0 }), gm2 = mk({ color: '#b8bfc6', roughness: 0.3, metalness: 0.95, emissive: '#ff6a00', emissiveIntensity: 0 });
  const m = 0.004, z1 = 24, z2 = 36, r1 = z1 * m / 2, r2 = z2 * m / 2, a = r1 + r2;
  const A = new THREE.Group(), B = new THREE.Group(); g.add(A, B);
  const ga = extrudeG(gearShape(z1, r1, m, 0.012), 0.03, -0.015, 6); ga.rotateZ(Math.PI / 2); add(A, ga, gm1);
  const gb = extrudeG(gearShape(z2, r2, m, 0.014), 0.03, -0.015, 6); gb.rotateZ(Math.PI / 2); add(B, gb, gm2);
  const sh = mk({ color: '#9aa2aa', roughness: 0.35, metalness: 0.9 });
  const s1 = cyl(0.012, 0.012, 0.2, 16); add(A, s1, sh); const s2 = cyl(0.014, 0.014, 0.2, 16); add(B, s2, sh);
  // gears turn about y (vertical shafts) — teeth face the camera from above
  return { group: g, A, B, a, r1, r2, z1, z2, mats: [gm1, gm2] };
}
// sparks: short bright streaks thrown off a contact point (positions per frame)
export function buildSparks(n = 40) {
  const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: '#ffd27a', transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
  const items = [], rnd = prng(23);
  for (let i = 0; i < n; i++) { const o = add(g, new THREE.BoxGeometry(0.012, 0.0016, 0.0016), m); const th = rnd() * TP, ph = rnd() * 0.6 - 0.1; items.push({ o, v: [Math.cos(th) * (0.3 + 0.5 * rnd()), 0.2 + 0.7 * rnd(), Math.sin(th) * (0.3 + 0.5 * rnd())], d: rnd() * 0.25, life: 0.25 + 0.35 * rnd() }); }
  return { group: g, mat: m, items };
}

// ---------------- spinning drum (slotted) and the hard clamp (scene "grab")
export function buildGrab() {
  const g = new THREE.Group(), rot = new THREE.Group(); g.add(rot);
  const dm = mk({ color: '#b9c0c7', roughness: 0.3, metalness: 0.9 });
  add(rot, tubeG(-0.06, 0.06, 0.1, 0.112, 72), dm); add(rot, discG(-0.06, 0.008, 0.015, 0.1, 64), dm);
  add(rot, ringOf(boxAt(0.1, 0.004, 0.012, [0, 0.112, 0]), 12), mk({ color: '#ff9a3c', roughness: 0.4, emissive: '#ff8a2a', emissiveIntensity: 0.5 }));
  add(rot, tubeG(-0.2, 0.2, 0, 0.015, 24), dm);
  const clamp = new THREE.Group(); g.add(clamp);
  const cm = mk({ color: '#c0392b', roughness: 0.4, metalness: 0.3, emissive: '#ff2a1a', emissiveIntensity: 0 });
  add(clamp, roundedBox(0.09, 0.05, 0.08, 0.008), cm, [0, 0.165, 0]);
  add(clamp, box(0.07, 0.012, 0.07), mk({ color: '#3a3330', roughness: 0.85 }), [0, 0.13, 0]);
  add(clamp, cyl(0.012, 0.012, 0.05, 12), mk({ color: '#7d858d', roughness: 0.4, metalness: 0.8 }), [0, 0.215, 0]);   // short ram + cylinder body, clear of the title (S16)
  add(clamp, cyl(0.026, 0.026, 0.04, 20), mk({ color: '#4a525b', roughness: 0.5, metalness: 0.6 }), [0, 0.258, 0]);
  return { group: g, rot, clamp, cm };
}

// ---------------- oil direction arrows inside the converter: a curved arrow round the axis at radius r, at x, spanning θ0…θ1
export function arrowArc(x, r, th0, th1, col, rad = 0.0032) {
  const pts = []; for (let i = 0; i <= 24; i++) { const th = th0 + (th1 - th0) * i / 24; pts.push(new THREE.Vector3(x, r * Math.cos(th), r * Math.sin(th))); }
  const m = mk({ color: col, roughness: 0.4, emissive: col, emissiveIntensity: 0.8, transparent: true, opacity: 0 });
  const g = new THREE.Group(); add(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, rad, 8), m);
  const tip = pts[24], prev = pts[22], dirv = tip.clone().sub(prev).normalize(), cone = new THREE.ConeGeometry(rad * 2.8, rad * 7, 14);
  const o = add(g, cone, m); o.position.copy(tip); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dirv);
  return { group: g, mat: m };
}

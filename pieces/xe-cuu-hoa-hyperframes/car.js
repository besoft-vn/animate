// Generic B-segment saloon, 4.44 × 1.75 × 1.47 m, no badge. Body panels are small curved grids, so the doors are real cut-outs:
// outer skin, inner trim, edge with latch, hinges, check strap, window frame, handle inside and out. Car frame: forward −z, right +x, origin on the ground.
import * as THREE from 'three';
import { MAT, M, mesh, rod, box, cyl, roundedBox, paint, canvasTex, carWheel } from './models-base.js';
const K = window.CHC, clamp = K.clamp, lerp = K.lerp, sm = K.sm;
const tab = (T) => (v) => { let i = 0; while (i < T.length - 2 && v > T[i + 1][0]) i++; const [x0, y0] = T[i], [x1, y1] = T[i + 1], h = x1 - x0, u = clamp((v - x0) / h), a = i ? (y1 - T[i - 1][1]) / (x1 - T[i - 1][0]) : (y1 - y0) / h, b = i < T.length - 2 ? (T[i + 2][1] - y0) / (T[i + 2][0] - x0) : (y1 - y0) / h; const u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * y0 + (u3 - 2 * u2 + u) * h * a + (-2 * u3 + 3 * u2) * y1 + (u3 - u2) * h * b; };
// ---- body lines
const beltY = tab([[-2.05, 0.70], [-1.7, 0.775], [-1.0, 0.885], [0, 0.925], [1.0, 0.955], [1.6, 0.965], [2.0, 0.93]]);
const beltX = tab([[-2.05, 0.665], [-1.7, 0.765], [-1.0, 0.812], [0, 0.820], [1.0, 0.808], [1.6, 0.765], [2.0, 0.69]]);
const roofY = tab([[-0.30, 1.395], [0.1, 1.440], [0.5, 1.446], [0.95, 1.392]]), roofX = tab([[-0.30, 0.560], [0.2, 0.585], [0.95, 0.545]]);
const sideX = (y, z) => { const b = beltX(z), yb = beltY(z), u = clamp((yb - y) / (yb - 0.2)); return b + 0.056 * Math.sin(Math.PI * Math.min(1, u * 1.02) ** 0.62) ** 0.8 * (1 - 0.35 * u) + 0.010 * sm(clamp((u - 0.26) / 0.05)) * (1 - u) + 0.012 * u; };
const APIL = [[-0.86, 0.915], [-0.30, 1.375]], CPIL = [[1.12, 0.955], [0.93, 1.385]];       // window line at the A-pillar and behind the rear door [z, y]
const winTop = (z) => { const a = APIL[0][1] + (z - APIL[0][0]) / (APIL[1][0] - APIL[0][0]) * (APIL[1][1] - APIL[0][1]); const r = roofY(clamp(z, -0.3, 0.95)) - 0.030; const c = CPIL[0][1] + (z - CPIL[0][0]) / (CPIL[1][0] - CPIL[0][0]) * (CPIL[1][1] - CPIL[0][1]); const k = 40, v = [a, r, c]; return -Math.log(v.reduce((s, q) => s + Math.exp(-k * q), 0)) / k; };
const glassX = (y, z) => { const zz = clamp(z, -0.3, 0.95), u = clamp((y - beltY(z)) / (1.42 - beltY(z))); return lerp(beltX(z), roofX(zz) + 0.012, u) + 0.018 * Math.sin(Math.PI * u); };
const ARCH = 0.365, archY = (z, zc) => { const d = Math.abs(z - zc); return d < ARCH ? 0.31 + Math.sqrt(ARCH * ARCH - d * d) : 0; };
const sill = (z) => Math.max(0.225, archY(z, K.CAR.zf), archY(z, K.CAR.zr));

// grid surface fn(u, v) → [x, y, z]; `out` = direction it should face
export function grid(nu, nv, fn, m, parent, out = null, shadow = true) {
  const p = [], uv = [], id = []; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { p.push(...fn(i / nu, j / nv)); uv.push(i / nu, j / nv); }
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + 1, c = a + nv + 1, d = c + 1; id.push(a, c, b, b, c, d); }
  if (out) { const k = (Math.floor(nu / 2) * nv + Math.floor(nv / 2)) * 6, q = (n) => new THREE.Vector3(p[n * 3], p[n * 3 + 1], p[n * 3 + 2]), a = q(id[k]), n = q(id[k + 1]).sub(a).cross(q(id[k + 2]).sub(a)); if (n.dot(new THREE.Vector3(...out)) < 0) for (let i = 0; i < id.length; i += 3) [id[i], id[i + 1]] = [id[i + 1], id[i]]; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(id); g.computeVertexNormals();
  return mesh(g, m, [0, 0, 0], null, parent, shadow);
}
const tube = (pts, r, m, parent, seg = 24, closed = false) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), closed, 'centripetal'), seg, r, 7, closed), m, [0, 0, 0], null, parent);
const DS = (m) => { m.side = THREE.DoubleSide; return m; };
const FAB = canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(0,0,0,0.13)'; for (let i = 0; i < 64; i += 4) for (let j = (i / 4) % 2 ? 0 : 2; j < 64; j += 4) c.fillRect(i, j, 2, 2); }, [8, 8]);
const IN = {
  trim: DS(M({ color: '#2b2e33', roughness: 0.82 })), soft: DS(M({ color: '#b9a58a', roughness: 0.9, map: FAB })), light: DS(M({ color: '#cfc6b6', roughness: 0.92 })), dash: DS(M({ color: '#24272c', roughness: 0.78 })), carpet: DS(M({ color: '#1b1c1f', roughness: 1 })),
  seat: M({ color: '#5a5f68', roughness: 0.92, map: FAB }), seatD: M({ color: '#34373d', roughness: 0.88 }), rubber: DS(M({ color: '#121316', roughness: 0.75 })), knob: M({ color: '#3b3f46', roughness: 0.5 }),
  gloss: M({ color: '#0b0d11', roughness: 0.12, metalness: 0.3 }), spk: M({ color: '#15171a', roughness: 0.7, map: FAB }), belt: DS(M({ color: '#26282c', roughness: 0.8 })), handle: M({ color: '#d5dae0', roughness: 0.2, metalness: 0.95 }),
};

// one door. s = −1 left, +1 right. D = {hx, hz} hinge. Returns {pivot, set(angle), handle, glass}
function door(car, s, kind, D, body, o) {
  const front = kind === 'front', pivot = new THREE.Group(), g = new THREE.Group(), hx = s * Math.abs(D.hx); pivot.position.set(hx, 0, D.hz); g.position.set(-hx, 0, -D.hz); pivot.add(g); car.add(pivot);
  const z0 = front ? -0.795 : 0.262, z1 = front ? 0.250 : 1.10, X = (y, z, off = 0) => s * (sideX(y, z) - off), TH = 0.105, sil = (z) => (front ? 0.235 : Math.max(0.235, archY(z, K.CAR.zr) + 0.0));
  const zAt = (u) => lerp(z0, z1, u), out = [s, 0, 0], inn = [-s, 0, 0];
  // the rear door's back edge leans with the wheel arch; its lower edge follows the arch
  grid(front ? 14 : 18, 12, (u, v) => { const z = zAt(u), y = lerp(sil(z), beltY(z), v); return [X(y, z), y, z]; }, body, g, out);
  if (o.simple) { grid(14, 6, (u, v) => { const z = lerp(front ? z0 : z0 + 0.0, z1 - (front ? 0 : 0.0), u), y = lerp(beltY(z), Math.max(beltY(z), winTop(z)), v); return [s * glassX(y, z), y, z]; }, o.glass, g, out); return { pivot, set() {} }; }
  const ix = (y, z) => X(y, z, TH);                                                                              // inner trim surface
  const top = (z) => beltY(z) - 0.004;
  grid(12, 5, (u, v) => { const z = zAt(u), y = lerp(0.60, 0.845, v); return [ix(y, z) - s * 0.004 * Math.sin(Math.PI * v), Math.min(y, top(z) - 0.05), z]; }, IN.soft, g, inn);
  grid(12, 4, (u, v) => { const z = zAt(u), y = lerp(sil(z), Math.max(0.60, sil(z) + 0.02), v); return [ix(y, z), y, z]; }, IN.trim, g, inn);
  grid(12, 3, (u, v) => { const z = zAt(u), y = lerp(0.845, top(z), v); return [lerp(ix(0.845, z), X(top(z), z, 0.045), v ** 1.6), y, z]; }, IN.trim, g, inn);                    // shoulder of the trim up to the glass slot
  grid(12, 1, (u, v) => { const z = zAt(u), y = sil(z); return [lerp(X(y, z), ix(y, z), v), y, z]; }, body, g, [0, -1, 0]);
  for (const [z, d] of [[z0, -1], [z1, 1]]) grid(1, 10, (u, v) => { const y = lerp(sil(z), top(z), v); return [lerp(X(y, z), ix(y, z), u), y, z]; }, body, g, [0, 0, d]);
  { const pts = []; const n = 10; for (let i = 0; i <= n; i++) pts.push([z0 + 0.012, lerp(top(z0) - 0.03, sil(z0) + 0.03, i / n)]); for (let i = 1; i < n; i++) { const z = zAt(i / n); pts.push([z, sil(z) + 0.03]); } for (let i = 0; i <= n; i++) pts.push([z1 - 0.012, lerp(sil(z1) + 0.03, top(z1) - 0.03, i / n)]); tube(pts.map(([z, y]) => [ix(y, z) + s * 0.012, y, z]), 0.009, IN.rubber, g, 60); }
  // window frame + glass
  const wy = (z) => Math.max(beltY(z) + 0.004, winTop(z)), w0 = front ? -0.795 : 0.29, w1 = front ? 0.222 : 1.085, fr = [];
  for (let i = 0; i <= 18; i++) { const z = lerp(w0, w1, i / 18), y = wy(z); fr.push([s * (glassX(y, z) - 0.010), y, z]); }
  tube(fr, 0.0155, front ? body : body, g, 40); tube(fr.map((p) => [p[0] - s * 0.014, p[1] - 0.012, p[2]]), 0.012, IN.rubber, g, 40);
  const pz = front ? w1 : w0, pil = [0, 0.35, 0.7, 1].map((v) => { const y = lerp(beltY(pz) - 0.01, wy(pz), v); return [s * (glassX(y, pz) - 0.012), y, pz]; }); const blk = grid(1, 6, (u, v) => { const z = pz + (front ? -1 : 1) * lerp(-0.02, 0.055, u), y = lerp(beltY(z) - 0.004, wy(z), v); return [s * (glassX(y, z) - 0.002), y, z]; }, IN.gloss, g, out); tube(pil, 0.017, IN.rubber, g, 10);
  if (!front) { const e = [0, 0.5, 1].map((v) => { const y = lerp(beltY(w1), wy(w1 - 0.1 * v), v), z = lerp(w1, 0.96, v); return [s * (glassX(y, z) - 0.012), y, z]; }); tube(e, 0.015, body, g, 10); }
  // belt line: bright strip outside, rubber wiper inside
  tube([0, 0.33, 0.66, 1].map((u) => { const z = zAt(u), y = beltY(z) + 0.004; return [X(y, z, -0.002), y, z]; }), 0.0075, MAT.chrome, g, 16); tube([0, 0.33, 0.66, 1].map((u) => { const z = zAt(u), y = top(z) + 0.004; return [X(y, z, 0.040), y, z]; }), 0.008, IN.rubber, g, 16);
  const glass = grid(14, 6, (u, v) => { const z = lerp(w0 + 0.01, w1 - 0.01, u), y = lerp(beltY(z) - 0.01, wy(z) - 0.004, v); return [s * (glassX(y, z) - 0.014), y, z]; }, MAT.glass, g, out, false); glass.renderOrder = 3;
  grid(12, 1, (u, v) => { const z = zAt(u), y = top(z) - 0.002; return [X(y, z, lerp(0.002, 0.048, v)), y, z]; }, IN.rubber, g, [0, 1, 0]);                 // window slot
  const glassDown = grid(10, 1, (u, v) => { const z = lerp(w0 + 0.16, w1 - 0.02, u), y = beltY(z) - 0.012 + 0.020 * v; return [s * (glassX(y, z) - 0.014), y, z]; }, MAT.glass, g, out, false); glassDown.renderOrder = 3;
  // armrest with pull cup, window switches; speaker, pocket, reading strip
  const zc = front ? -0.16 : 0.66, ax = ix(0.66, zc);
  mesh(roundedBox(0.085, 0.06, front ? 0.44 : 0.40, 0.022), IN.trim, [ax - s * 0.036, 0.655, zc], null, g); mesh(roundedBox(0.045, 0.012, 0.13, 0.005), IN.gloss, [ax - s * 0.040, 0.688, zc - 0.10], null, g);
  for (const k of front ? [0, 1, 2, 3] : [0]) mesh(roundedBox(0.014, 0.012, 0.022, 0.004), IN.knob, [ax - s * (0.029 + 0.021 * (k % 2)), 0.696, zc - 0.125 + 0.045 * (k >> 1)], [-0.2, 0, 0], g);
  tube([[ax - s * 0.018, 0.69, zc + 0.05], [ax - s * 0.052, 0.735, zc + 0.02], [ax - s * 0.056, 0.765, zc - 0.05], [ax - s * 0.012, 0.785, zc - 0.13]], 0.013, IN.knob, g, 18);                                 // pull handle
  const sz = front ? -0.56 : 0.44, sx = ix(0.42, sz); mesh(cyl(0.078, 0.082, 0.014, 28), IN.spk, [sx - s * 0.006, 0.42, sz], [0, 0, Math.PI / 2], g); mesh(new THREE.TorusGeometry(0.081, 0.006, 6, 30), IN.knob, [sx - s * 0.010, 0.42, sz], [0, Math.PI / 2, 0], g);
  if (front) mesh(roundedBox(0.045, 0.13, 0.50, 0.018), IN.trim, [ix(0.36, -0.12) - s * 0.022, 0.34, -0.13], null, g);
  // inside handle: dark recess + chrome lever; its grip point is D.handle (door frame)
  const Hz = D.hz + D.handle[2], Hx = hx - s * D.handle[0], Hy = D.handle[1], rx = ix(Hy, Hz);
  mesh(roundedBox(0.012, 0.115, 0.165, 0.005), IN.gloss, [rx - s * 0.008, Hy, Hz + 0.004], null, g);
  const lever = new THREE.Group(); lever.position.set(rx - s * 0.012, Hy, Hz - 0.045); g.add(lever); const L0 = new THREE.Vector3(Hx - lever.position.x, 0, 0.045);
  const hb = mesh(new THREE.CapsuleGeometry(0.0075, 0.075, 5, 12), s < 0 ? IN.handle.clone() : IN.handle, [L0.x, 0, L0.z], null, lever); hb.name = 'handle'; hb.userData.door = kind + s;
  for (const y of [-0.036, 0.036]) tube([[0, y, -0.004], [L0.x * 0.55, y, 0.002], [L0.x * 0.92, y, L0.z * 0.6], [L0.x, y, L0.z]], 0.0075, IN.handle, lever, 12); mesh(cyl(0.010, 0.010, 0.085, 10), IN.knob, [0, 0, -0.004], null, lever);
  // edges: hinges + check strap at the front, latch at the back
  const he = 0.012; for (const y of [0.42, 0.74]) { mesh(roundedBox(0.055, 0.05, 0.02, 0.005), MAT.steel, [s * (Math.abs(ix(y, z0)) + 0.034), y, z0 - 0.004], null, g); mesh(cyl(0.011, 0.011, 0.066, 10), MAT.steel, [s * (Math.abs(X(y, z0)) - 0.034), y, D.hz + 0.004], null, g); }
  mesh(roundedBox(0.026, 0.085, 0.012, 0.005), MAT.steel, [X(0.66, z1, 0.052), 0.66, z1 + 0.004], null, g); mesh(box(0.012, 0.045, 0.004), MAT.black, [X(0.66, z1, 0.054), 0.66, z1 + 0.0115], null, g, false);
  const strap = mesh(box(1, 0.020, 0.006), MAT.steel, [0, 0.58, 0], null, car); strap.visible = false;             // flat bar between body pillar and door edge
  // outer handle
  const oz = front ? z1 - 0.13 : z1 - 0.20, oy = 0.80; const oh = tube([[X(oy, oz - 0.095, -0.002), oy, oz - 0.095], [X(oy, oz - 0.07, -0.026), oy, oz - 0.07], [X(oy, oz, -0.032), oy, oz], [X(oy, oz + 0.07, -0.026), oy, oz + 0.07], [X(oy, oz + 0.09, -0.002), oy, oz + 0.09]], 0.0105, body, g, 24); oh.scale.y = 1; mesh(new THREE.SphereGeometry(1, 16, 10), IN.rubber, [X(oy - 0.004, oz, 0.004), oy - 0.004, oz], null, g, false).scale.set(0.010, 0.026, 0.066);
  // crash: the leaf bends outwards (K.dent). Vertices are moved in the door frame and put back when bend = 0
  let bent = 0, BL = null; const bendTo = (B) => { if (B === bent) return; bent = B;
    if (!BL) { BL = []; g.updateMatrixWorld(true); const gi = g.matrixWorld.clone().invert(), v = new THREE.Vector3(); g.traverse((m) => { if (!m.isMesh) return; const T = gi.clone().multiply(m.matrixWorld), I = T.clone().invert(), p = m.geometry.attributes.position, L = []; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(T); if (v.z - D.hz > 0.4) L.push([i, p.getX(i), p.getY(i), p.getZ(i), v.y, v.z - D.hz]); } if (!L.length) return; m.geometry = m.geometry.clone(); const e = I.elements; BL.push({ m, L, d: [e[0], e[1], e[2]], n0: m.geometry.attributes.normal.clone() }); }); }
    for (const { m, L, d, n0 } of BL) { const p = m.geometry.attributes.position; for (const [i, x, y, z, Y, Z] of L) { const q = s * K.dent(Y, Z, B); p.setXYZ(i, x + d[0] * q, y + d[1] * q, z + d[2] * q); } p.needsUpdate = true; if (B > 0 && m.material === body && m.geometry.index) m.geometry.computeVertexNormals(); else m.geometry.attributes.normal.copy(n0); m.geometry.attributes.normal.needsUpdate = true; } };
  let mirror = null;
  if (front) mirror = wingMirror(g, s, body);
  return { pivot, handle: hb, lever, glass, glassDown, strap, mirror, trimX: ix,
    set(th, pull = 0, bend = 0) { bendTo(bend); pivot.rotation.y = s * th; lever.rotation.y = -s * pull * 0.45;                             // opening the left door swings its rear edge towards −x
      strap.visible = th > 0.01; if (strap.visible) { const a = [s * (Math.abs(D.hx) - 0.065), 0.58, D.hz - 0.03], loc = [0.060, 0.58, 0.02], c = Math.cos(th), q = Math.sin(th), b = [hx - s * (loc[0] * c - loc[2] * q), 0.58, D.hz + loc[0] * q + loc[2] * c]; const e = [b[0] + (b[0] - a[0]) * 0.4, 0.58, b[2] + (b[2] - a[2]) * 0.4], dx = e[0] - a[0], dz = e[2] - a[2]; strap.position.set((a[0] + e[0]) / 2, 0.58, (a[2] + e[2]) / 2); strap.scale.x = Math.hypot(dx, dz); strap.rotation.y = -Math.atan2(dz, dx); } } };
}
// wing mirror: housing + the glass quad (local frame of the door group = car frame). The left glass is a real mirror, drawn by index.html
function wingMirror(g, s, body) {
  const F = K.MF, m = new THREE.Matrix4().makeBasis(new THREE.Vector3(-F.r[0], -F.r[1], -F.r[2]), new THREE.Vector3(...F.u), new THREE.Vector3(...F.n)), hold = new THREE.Group(); g.add(hold); if (s > 0) hold.scale.x = -1;
  const h = new THREE.Group(); h.position.set(...F.c); h.quaternion.setFromRotationMatrix(m); hold.add(h);
  const sh = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2), body); sh.geometry = (() => { const q = new THREE.SphereGeometry(1, 30, 14, 0, Math.PI * 2, 0, Math.PI / 2); q.rotateX(-Math.PI / 2); const p = q.attributes.position; for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const r = Math.hypot(x, y) || 1e-6, a = Math.atan2(y, x), e = 0.55, k = 1 / Math.pow(Math.abs(Math.cos(a)) ** (2 / e) + Math.abs(Math.sin(a)) ** (2 / e), e / 2); p.setXYZ(i, x * k * 0.112, y * k * 0.078, z * 0.085); } q.computeVertexNormals(); return q; })(); sh.castShadow = true; sh.position.z = -0.008; h.add(sh);
  mesh(roundedBox(0.222, 0.154, 0.018, 0.008, 3), IN.rubber, [0, 0, -0.004], null, h);
  const gl = mesh(new THREE.PlaneGeometry(K.MIR.w, K.MIR.h), MAT.mirror, [0, 0, 0.0062], null, h, false); gl.name = 'mirror' + s;
  tube([[-0.900, 0.945, -0.625], [-0.855, 0.925, -0.640], [-0.800, 0.925, -0.650]], 0.022, IN.rubber, hold, 10); mesh(roundedBox(0.03, 0.10, 0.15, 0.01), IN.rubber, [-0.800, 0.935, -0.665], null, hold);
  mesh(roundedBox(0.06, 0.012, 0.02, 0.005), MAT.amber, [-0.005, -0.02, -0.079], null, h, false);
  return gl;
}

function seat(g, x, y, z, back, rear) {
  const S = new THREE.Group(); S.position.set(x, y, z); g.add(S); const w = rear ? 0.60 : 0.50;
  mesh(roundedBox(w - 0.14, 0.13, 0.50, 0.05, 3), IN.seat, [0, -0.115, -0.13], [0.10, 0, 0], S); for (const s of [-1, 1]) mesh(roundedBox(0.10, 0.17, 0.50, 0.045, 3), IN.seatD, [s * (w / 2 - 0.04), -0.100, -0.13], [0.10, 0, 0], S);
  const B = new THREE.Group(); B.position.set(0, -0.06, 0.13); B.rotation.x = back; S.add(B);
  mesh(roundedBox(w - 0.14, 0.56, 0.12, 0.05, 3), IN.seat, [0, 0.31, 0.035], null, B); for (const s of [-1, 1]) mesh(roundedBox(0.10, 0.56, 0.17, 0.045, 3), IN.seatD, [s * (w / 2 - 0.045), 0.30, 0.02], null, B); for (const yy of [0.18, 0.36]) mesh(box(w - 0.16, 0.006, 0.006), IN.seatD, [0, yy, -0.026], null, B, false);
  for (const s of [-1, 1]) mesh(cyl(0.006, 0.006, 0.12, 8), MAT.chrome, [s * 0.05, 0.63, 0.05], null, B); mesh(roundedBox(0.26, 0.17, 0.09, 0.04, 3), IN.seat, [0, 0.725, 0.045], null, B); mesh(roundedBox(w - 0.04, 0.54, 0.02, 0.01), IN.seatD, [0, 0.31, 0.105], null, B); return S;
}

export function buildCar(o = {}) {
  const root = new THREE.Group(), g = new THREE.Group(); root.add(g);
  const body = DS(new THREE.MeshPhysicalMaterial({ color: o.color || '#c9ced6', roughness: 0.34, metalness: o.metal ?? 0.45, clearcoat: 0.8, clearcoatRoughness: 0.12 })), glassD = DS(M({ color: '#121a22', roughness: 0.06, metalness: 0.5 }));
  const simple = !!o.simple, GL = simple ? glassD : MAT.glass, dark = DS(M({ color: '#17191d', roughness: 0.75 }));
  // ---- lower body: front and rear plan curves, side panels
  const ZF = -1.98, ZB = 1.95, sp = (v, e) => Math.sign(v) * Math.abs(v) ** e;
  const fas = (f, y, off = 0) => { const w = sideX(Math.min(y, beltY(ZF) - 0.001), ZF) - 0.004 * 0, d = 0.235 + 0.022 * Math.sin(Math.PI * clamp((y - 0.2) / 0.42)) - 0.05 * clamp((y - 0.60) / 0.12) ** 2, cx = sp(Math.sin(f), 0.80), cz = Math.abs(Math.cos(f)) ** 0.80, nx = Math.sin(f), nz = -Math.cos(f); return [cx * w + nx * off, y, ZF - cz * d + nz * off]; };
  const bas = (f, y, off = 0) => { const w = sideX(Math.min(y, beltY(ZB) - 0.001), ZB), d = 0.255 + 0.03 * Math.sin(Math.PI * clamp((y - 0.22) / 0.40)) - 0.055 * clamp((y - 0.62) / 0.32) ** 1.5, cx = sp(Math.sin(f), 0.75), cz = Math.abs(Math.cos(f)) ** 0.75; return [cx * w + Math.sin(f) * off, y, ZB + cz * d + Math.cos(f) * off]; };
  const FT = 0.712, RT = 0.932, hp = Math.PI / 2;
  grid(36, 12, (u, v) => fas(lerp(-hp, hp, u), lerp(0.205, FT, v)), body, g, [0, 0, -1]); grid(36, 14, (u, v) => bas(lerp(-hp, hp, u), lerp(0.235, RT, v)), body, g, [0, 0, 1]);
  const patch = (F, f0, f1, y0, y1, off, m, nu = 14, nv = 3, sh = false) => grid(nu, nv, (u, v) => F(lerp(f0, f1, u), typeof y0 === 'function' ? lerp(y0(u), y1(u), v) : lerp(y0, y1, v), off), m, g, [0, 0, F === fas ? -1 : 1], sh);
  // bonnet, cowl, boot lid
  grid(24, 16, (u, v) => { const s = lerp(-1, 1, u), f = s * hp, a = fas(f, FT), ze = -0.985 - 0.10 * (1 - s * s), z = lerp(a[2], ze, v), side = Math.abs(a[0]) / sideX(FT, ZF), x = Math.sign(s) * side * beltX(Math.max(z, ZF)), yb = beltY(Math.max(z, ZF)); return [x, lerp(FT, yb + 0.050 * (1 - side ** 2.6) + 0.010 * Math.exp(-(((side - 0.62) / 0.07) ** 2)), sm(clamp(v * 5)) * (side > 0.999 ? 1 : 1)), z]; }, body, g, [0, 1, 0]);
  grid(20, 3, (u, v) => { const s = lerp(-1, 1, u), z0 = -0.985 - 0.10 * (1 - s * s), z1 = -0.850 - 0.155 * (1 - s * s), z = lerp(z0, z1, v); return [s * beltX(z) * 0.995, beltY(z0) + 0.040 * (1 - Math.abs(s) ** 2.6) + 0.004 - 0.008 * v, z]; }, dark, g, [0, 1, 0]);
  grid(22, 10, (u, v) => { const s = lerp(-1, 1, u), a = bas(s * hp, RT), z0 = 1.60 + 0.10 * (1 - s * s), z = lerp(z0, a[2], v), xx = z > ZB ? a[0] + (a[0] === 0 ? 0 : 0) : 0, w = beltX(Math.min(z, ZB)); const x = lerp(s * beltX(z0), a[0], sm(v)); return [x, lerp(beltY(z0) + 0.020 * (1 - s ** 4), RT, sm(clamp((v - 0.35) / 0.65))) + 0.028 * (1 - s * s) * Math.sin(Math.PI * Math.min(1, v * 1.15)) , z]; }, body, g, [0, 1, 0]);
  const sideP = (s, z0, z1, lo, hi, nz) => { const br = [z0]; for (const zc of [K.CAR.zf, K.CAR.zr]) for (const q of [zc - ARCH, zc + ARCH]) if (q > z0 + 0.01 && q < z1 - 0.01) br.push(q); br.push(z1); for (let i = 0; i < br.length - 1; i++) sideP1(s, br[i] + 1e-4, br[i + 1] - 1e-4, lo, hi, i === 1 || br.length < 4 ? 20 : 8); };
  const sideP1 = (s, z0, z1, lo, hi, nz = 16, ny = 10, m = body) => grid(nz, ny, (u, v) => { const z = lerp(z0, z1, u), y = lerp(lo(z), hi(z), v); return [s * sideX(y, z), y, z]; }, m, g, [s, 0, 0]);
  for (const s of [-1, 1]) {
    sideP(s, ZF, -0.803, sill, (z) => lerp(FT, beltY(z), sm(clamp((z - ZF) / 0.12))), 28); sideP(s, 1.108, ZB, sill, (z) => lerp(beltY(z), RT, sm(clamp((z - 1.8) / 0.15))), 28);
    grid(16, 3, (u, v) => { const z = lerp(-0.985, 1.0, u), y = lerp(0.19, 0.235, v); return [s * (sideX(0.235, z) - 0.006 - 0.02 * (1 - v)), y, z]; }, body, g, [s, 0, 0]);
    // fender top between bonnet end and windscreen; roof rails with A- and C-pillars; quarter panel behind the rear door
    const rail = []; rail.push([s * 0.795, 0.895, -0.90], [s * 0.775, 0.935, -0.83]); for (let i = 1; i < 5; i++) { const u = i / 5; rail.push([s * lerp(0.775, 0.562, u ** 0.95), lerp(0.93, 1.385, u), lerp(-0.84, -0.32, u)]); } for (let i = 0; i <= 8; i++) { const z = lerp(-0.26, 0.95, i / 8); rail.push([s * (roofX(z) + 0.004), roofY(z) - 0.008, z]); }
    tube(rail, 0.026, body, g, 50);
    const q0 = (v) => { const y = lerp(0.955, 1.385, v); return [s * glassX(y, lerp(1.14, 0.93, v)), y, lerp(1.14, 0.945, v)]; }, q1 = (v) => [s * lerp(0.735, 0.545, v), lerp(0.965, 1.392, v), lerp(1.625, 0.955, v)];
    grid(8, 8, (u, v) => { const a = q0(v), b = q1(v); return [lerp(a[0], b[0], u) + s * 0.014 * Math.sin(Math.PI * u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)]; }, body, g, [s, 0, 0]);
    grid(8, 2, (u, v) => { const z = lerp(1.10, 1.63, u); return [s * lerp(beltX(z), glassX(beltY(z) + 0.02, z) - 0.012 - 0.03 * u, v), beltY(z) + 0.012 * v, z]; }, body, g, [0, 1, 0]);
    for (const zc of [K.CAR.zf, K.CAR.zr]) { const pts = []; for (let i = 0; i <= 22; i++) { const a = Math.PI * i / 22, y = 0.31 + ARCH * Math.sin(a), z = zc + ARCH * Math.cos(a); pts.push([s * (sideX(y, z) - 0.004), y, z]); } tube(pts, 0.011, body, g, 44); }
    // wheel wells, sill cover, jambs, B-pillar, seat belt
    for (const zc of [K.CAR.zf, K.CAR.zr]) { const w = new THREE.CylinderGeometry(ARCH - 0.004, ARCH - 0.004, 0.30, 26, 1, true, 0, Math.PI); mesh(w, dark, [s * 0.70, 0.31, zc], [0, 0, hp], g).rotation.set(0, 0, hp); mesh(cyl(ARCH, ARCH, 0.01, 26), dark, [s * 0.55, 0.32, zc], [0, 0, hp], g); }
  }
  // roof, windscreens (cut: parts lifted off for the cut-away view)
  const cut = []; const keep = (m) => { cut.push(m); return m; };
  keep(grid(20, 14, (u, v) => { const s = lerp(-1, 1, u), z = lerp(-0.265 - 0.075 * (1 - s * s), 0.93 + 0.05 * (1 - s * s), v), zz = clamp(z, -0.3, 0.95); return [s * roofX(zz), roofY(zz) + 0.026 * (1 - s ** 4), z]; }, body, g, [0, 1, 0]));
  const wsF = (s, v, d = 0) => [s * lerp(0.765, 0.552, v), lerp(0.905, 1.400 + 0.022 * (1 - s ** 4), v) - d * 0.6, lerp(-0.845 - 0.165 * (1 - s * s), -0.270 - 0.075 * (1 - s * s), v) - 0.022 * Math.sin(Math.PI * v) + d * 0.8];
  const ws = keep(grid(18, 8, (u, v) => wsF(lerp(-1, 1, u), v), GL, g, [0, 1, -1], false)), wr = (s, v) => [s * lerp(0.725, 0.540, v), lerp(0.965, 1.394 + 0.020 * (1 - s ** 4), v), lerp(1.615 + 0.11 * (1 - s * s), 0.945 + 0.05 * (1 - s * s), v) + 0.02 * Math.sin(Math.PI * v)];
  const rg = grid(18, 8, (u, v) => wr(lerp(-1, 1, u), v), simple ? glassD : GL, g, [0, 1, 1], false); ws.renderOrder = rg.renderOrder = 4;
  for (const [F, a] of [[wsF, 0], [wr, 1]]) (a ? (m) => m : keep)(tube([[-1, 1], [-0.5, 1], [0, 1], [0.5, 1], [1, 1]].map(([s, v]) => F(s, v)), 0.009, IN.rubber, g, 20));
  // ---- front: grille, lower intake, lamps, fog lamps, blank plate, wipers. Rear: lamps, plate, bumper insert
  const lampG = M({ color: '#eef3f8', roughness: 0.04, metalness: 0.1, transparent: true, opacity: 0.28, depthWrite: false }), lampB = M({ color: '#4a5058', roughness: 0.3, metalness: 0.7 }), headM = M({ color: '#ffffff', roughness: 0.08, metalness: 0.2, emissive: '#fff4d6', emissiveIntensity: o.lights ? 2.0 : 0.25 }), tail = M({ color: '#8e1013', roughness: 0.18, emissive: '#ff1a10', emissiveIntensity: 0.22 }), amb = M({ color: '#d98a3a', roughness: 0.3 });
  patch(fas, -0.62, 0.62, 0.475, 0.575, 0.003, IN.gloss, 20); for (let i = 0; i < 4; i++) patch(fas, -0.60, 0.60, 0.487 + i * 0.022, 0.494 + i * 0.022, 0.010, IN.knob, 20, 1); patch(fas, -0.62, 0.62, 0.578, 0.592, 0.009, MAT.chrome, 20, 1); patch(fas, -0.78, 0.78, 0.262, 0.362, 0.003, IN.gloss, 22); for (let i = 0; i < 3; i++) patch(fas, -0.76, 0.76, 0.277 + i * 0.03, 0.283 + i * 0.03, 0.010, IN.knob, 22, 1);
  patch(fas, -hp * 0.98, hp * 0.98, 0.205, 0.232, 0.010, dark, 30, 1);
  for (const s of [-1, 1]) {
    const y0 = (u) => lerp(0.605, 0.622, u), y1 = (u) => lerp(0.660, 0.694, u); patch(fas, s * 0.70, s * 1.47, y0, y1, 0.004, lampB, 16, 4); patch(fas, s * 0.69, s * 1.49, (u) => y0(u) - 0.004, (u) => y1(u) + 0.004, 0.016, lampG, 16, 4).renderOrder = 2;
    for (const f of [0.86, 1.06]) { const p = fas(s * f, 0.648, 0.002); mesh(new THREE.SphereGeometry(0.026, 18, 12), headM, [p[0], p[1], p[2] + 0.004], null, g, false); } patch(fas, s * 1.22, s * 1.42, 0.636, 0.676, 0.009, amb, 8, 1); patch(fas, s * 0.76, s * 1.18, 0.611, 0.617, 0.010, headM, 10, 1);
    { const p = fas(s * 0.98, 0.335, 0.0); mesh(cyl(0.042, 0.042, 0.02, 20), IN.gloss, [p[0], p[1], p[2]], [hp, 0, -s * 0.5], g, false); mesh(new THREE.SphereGeometry(0.026, 14, 8), MAT.lens, [p[0] + s * 0.004, p[1], p[2] - 0.006], null, g, false); }
    patch(bas, s * 0.72, s * 1.50, (u) => lerp(0.735, 0.765, u), (u) => lerp(0.855, 0.885, u), 0.007, tail, 16, 4); patch(bas, s * 0.76, s * 1.10, 0.752, 0.776, 0.011, MAT.lens, 8, 1); patch(bas, s * 1.12, s * 1.40, 0.776, 0.800, 0.011, amb, 8, 1);
    rod([s * 0.56, 0.945, -0.99], [s * -0.02, 0.952, -1.035], 0.0075, MAT.black, g, 6); rod([s * 0.34, 0.945, -1.02], [s * 0.34, 0.935, -0.97], 0.009, MAT.black, g, 6); patch(bas, s * 0.9, s * 1.35, 0.42, 0.445, 0.006, tail, 8, 1);
  }
  const plate = M({ color: '#eef0f2', roughness: 0.5 }); patch(fas, -0.24, 0.24, 0.385, 0.465, 0.014, plate, 6, 1); patch(bas, -0.26, 0.26, 0.60, 0.70, 0.012, plate, 6, 1); patch(bas, -hp * 0.9, hp * 0.9, 0.235, 0.335, 0.005, dark, 26, 1); patch(bas, -0.40, 0.40, 0.725, 0.742, 0.012, MAT.chrome, 10, 1); mesh(cyl(0.026, 0.026, 0.10, 14), MAT.chrome, [0.46, 0.25, 2.17], [hp, 0, 0], g);
  mesh(box(1.42, 0.05, 3.9), dark, [0, 0.20, 0], null, g);
  // ---- doors
  const D = K.DOOR, D2 = K.DOOR2, doors = { fl: door(g, -1, 'front', D, body, { simple, glass: glassD }), rl: door(g, -1, 'rear', D2, body, { simple, glass: glassD }), fr: door(g, 1, 'front', D, body, { simple, glass: glassD }), rr: door(g, 1, 'rear', D2, body, { simple, glass: glassD }) };
  if (simple) for (const s of [-1, 1]) { wingMirror(g, s, body); const oy = 0.80; for (const oz of [0.12, 0.86]) tube([[s * (sideX(oy, oz) + 0.002), oy, oz - 0.09], [s * (sideX(oy, oz) + 0.03), oy, oz - 0.06], [s * (sideX(oy, oz) + 0.03), oy, oz + 0.06], [s * (sideX(oy, oz) + 0.002), oy, oz + 0.09]], 0.0105, body, g, 14); for (const [z0, z1] of [[0.205, 0.30]]) grid(1, 6, (u, v) => { const z = lerp(z0, z1, u), y = lerp(beltY(z), winTop(z), v); return [s * (glassX(y, z) + 0.004), y, z]; }, IN.gloss, g, [s, 0, 0]); tube([[-0.80], [0], [1.0]].map(([z]) => [s * (sideX(beltY(z), z) + 0.004), beltY(z) + 0.004, z]), 0.0075, MAT.chrome, g, 16); for (const z of [-0.799, 0.256, 1.104]) tube([0, 0.5, 1].map((v) => { const y = lerp(Math.max(0.24, archY(z, 1.3) + 0.01), beltY(z), v); return [s * (sideX(y, z) - 0.001), y, z]; }), 0.0035, IN.rubber, g, 10); }
  let sw = null, frontSeat = null, rimR = 0;
  if (!simple) {
    // ---- body openings: pillars, sills, seals
    for (const s of [-1, 1]) {
      mesh(box(0.10, 0.075, 1.92), IN.trim, [s * 0.775, 0.262, 0.10], null, g); mesh(box(0.07, 0.012, 1.80), MAT.alu, [s * 0.79, 0.303, 0.10], null, g);
      grid(2, 8, (u, v) => { const z = lerp(0.215, 0.300, u), y = lerp(0.29, 1.40, v); return [s * ((y < beltY(z) ? sideX(y, z) : glassX(y, z)) - 0.118 + (y > beltY(z) ? 0.055 : 0)), y, z]; }, IN.light, g, [-s, 0, 0]); grid(1, 8, (u, v) => { const y = lerp(0.29, 1.40, v); return [s * ((y < 0.92 ? sideX(y, 0.25) : glassX(y, 0.25)) - lerp(0.115, 0.03, u) + (y > 0.92 ? 0.05 : 0) * (1 - u)), y, 0.300]; }, body, g, [0, 0, 1]); grid(1, 8, (u, v) => { const y = lerp(0.29, 1.40, v); return [s * ((y < 0.92 ? sideX(y, 0.25) : glassX(y, 0.25)) - lerp(0.115, 0.02, u) + (y > 0.92 ? 0.05 : 0) * (1 - u)), y, 0.262]; }, body, g, [0, 0, -1]);
      grid(1, 6, (u, v) => { const y = lerp(0.24, 0.88, v); return [s * lerp(sideX(y, -0.81) - 0.01, 0.785, u), y, -0.812]; }, body, g, [0, 0, 1]); grid(3, 5, (u, v) => { const z = lerp(-0.812, -0.98, u), y = lerp(0.28, 0.86, v); return [s * 0.665, y, z]; }, IN.trim, g, [-s, 0, 0]);
      { const p = [[-0.80, 0.86], [-0.80, 0.56], [-0.79, 0.32], [-0.5, 0.305], [0.0, 0.305], [0.205, 0.33], [0.215, 0.62], [0.205, 0.95], [0.19, 1.33], [-0.1, 1.392], [-0.30, 1.355], [-0.55, 1.15]]; tube(p.map(([z, y]) => [s * ((y < beltY(z) ? sideX(y, z) - 0.118 : glassX(y, z) - 0.045)), y, z]), 0.010, IN.rubber, g, 80, true); }
      rod([s * 0.700, 1.16, 0.255], [s * 0.735, 0.36, 0.255], 0.002, IN.belt, g); mesh(box(0.004, 0.80, 0.046), IN.belt, [s * 0.690, 0.76, 0.258], [0, 0, s * 0.045], g); mesh(roundedBox(0.018, 0.045, 0.036, 0.008), IN.trim, [s * 0.668, 1.17, 0.262], null, g); mesh(roundedBox(0.02, 0.05, 0.022, 0.006), MAT.steel, [s * 0.745, 0.66, 0.232], null, g);
    }
    for (const s of [-1, 1]) mesh(box(0.34, 0.66, 0.012), IN.trim, [s * 0.63, 0.55, -0.892], null, g);      // kick panels close the view into the front wings
    // ---- floor, bulkhead, dash
    mesh(box(1.42, 0.03, 2.4), IN.carpet, [0, 0.262, 0.18], null, g); mesh(box(1.40, 0.62, 0.03), IN.carpet, [0, 0.56, -0.99], null, g); mesh(roundedBox(0.22, 0.16, 1.5, 0.05), IN.carpet, [0, 0.33, 0.1], null, g);
    grid(20, 12, (u, v) => { const s = lerp(-1, 1, u); const P = [[-0.92, 0.900], [-0.78, 0.915], [-0.66, 0.918], [-0.585, 0.898], [-0.560, 0.850], [-0.565, 0.780], [-0.585, 0.730], [-0.64, 0.660], [-0.70, 0.600]]; const t = v * (P.length - 1), i = Math.min(P.length - 2, Math.floor(t)), f = t - i; const z = lerp(P[i][0], P[i + 1][0], f), y = lerp(P[i][1], P[i + 1][1], f); const edge = 0.02 * Math.abs(s) ** 6; return [s * lerp(0.735, 0.70, clamp(v)), y - edge, z + 0.030 * Math.exp(-(((s * 0.72 + 0.37) / 0.2) ** 2)) * sm(clamp(v * 3 - 0.8))]; }, IN.dash, g, [0, 1, 1]);
    grid(14, 2, (u, v) => { const x = lerp(-0.70, 0.70, u); return [x, lerp(0.755, 0.795, v), -0.560 + 0.030 * Math.exp(-(((x + 0.37) / 0.2) ** 2)) + 0.004]; }, IN.soft, g, [0, 0, 1]);
    // binnacle with two dials, centre screen, vents, controls, console, gear lever, handbrake, pedals
    mesh(roundedBox(0.30, 0.022, 0.10, 0.010, 3), IN.trim, [-0.37, 0.985, -0.655], [0.06, 0, 0], g); mesh(roundedBox(0.29, 0.11, 0.03, 0.012), IN.gloss, [-0.37, 0.928, -0.645], [-0.25, 0, 0], g);
    const dial = (kmh) => canvasTex(128, 128, (c, w) => { c.fillStyle = '#07090c'; c.fillRect(0, 0, w, w); c.strokeStyle = '#cfd8e2'; c.lineWidth = 3; c.beginPath(); c.arc(64, 64, 56, 0, 7); c.stroke(); for (let i = 0; i <= 10; i++) { const a = Math.PI * (0.75 + 1.5 * i / 10); c.lineWidth = i % 2 ? 2 : 4; c.beginPath(); c.moveTo(64 + 44 * Math.cos(a), 64 + 44 * Math.sin(a)); c.lineTo(64 + 54 * Math.cos(a), 64 + 54 * Math.sin(a)); c.stroke(); } const a = Math.PI * (0.75 + 1.5 * kmh); c.strokeStyle = '#ff5a3c'; c.lineWidth = 5; c.beginPath(); c.moveTo(64, 64); c.lineTo(64 + 46 * Math.cos(a), 64 + 46 * Math.sin(a)); c.stroke(); c.fillStyle = '#c9d2dc'; c.beginPath(); c.arc(64, 64, 7, 0, 7); c.fill(); });
    for (const s of [-1, 1]) { const tx = dial(0); mesh(new THREE.CircleGeometry(0.044, 28), M({ color: '#ffffff', map: tx, emissive: '#ffffff', emissiveMap: tx, emissiveIntensity: 0.25, roughness: 0.4 }), [-0.37 + s * 0.082, 0.930, -0.621], [-0.25, 0, 0], g, false); }
    mesh(roundedBox(0.25, 0.145, 0.016, 0.008), IN.gloss, [0.0, 0.955, -0.590], [-0.18, 0, 0], g); mesh(new THREE.PlaneGeometry(0.225, 0.120), M({ color: '#16222e', emissive: '#2c4a63', emissiveIntensity: 0.35, roughness: 0.25 }), [0.0, 0.9565, -0.5805], [-0.18, 0, 0], g, false);
    for (const x of [-0.655, -0.085, 0.085, 0.655]) { mesh(roundedBox(0.115, 0.055, 0.02, 0.012), IN.gloss, [x, 0.848, -0.556], [-0.1, 0, 0], g); for (let i = 0; i < 3; i++) mesh(box(0.10, 0.004, 0.012), IN.knob, [x, 0.834 + i * 0.014, -0.544], null, g, false); }
    for (const x of [-0.07, 0, 0.07]) mesh(cyl(0.021, 0.024, 0.026, 20), MAT.alu, [x, 0.725, -0.572], [hp - 0.35, 0, 0], g);
    mesh(roundedBox(0.19, 0.26, 0.70, 0.04), IN.trim, [0, 0.40, -0.18], null, g); mesh(cyl(0.012, 0.014, 0.13, 10), MAT.chrome, [0, 0.60, -0.36], [-0.12, 0, 0], g); mesh(new THREE.SphereGeometry(0.027, 16, 12), IN.gloss, [0, 0.675, -0.368], null, g); mesh(new THREE.ConeGeometry(0.05, 0.06, 16), IN.rubber, [0, 0.555, -0.352], null, g); rod([0.05, 0.545, -0.02], [0.05, 0.605, -0.20], 0.014, IN.rubber, g); mesh(cyl(0.036, 0.036, 0.02, 18), IN.gloss, [-0.03, 0.532, -0.17], null, g);
    for (const [x, w] of [[-0.45, 0.07], [-0.36, 0.07], [-0.24, 0.05]]) mesh(roundedBox(w, 0.055, 0.014, 0.005), IN.rubber, [x, 0.42, -0.90], [-0.5, 0, 0], g);
    // steering wheel: rim, 3 spokes, hub, stalks
    const W = K.WHEEL; sw = new THREE.Group(); sw.position.set(...W.c); sw.rotation.x = -(Math.PI / 2 + W.tilt) ; g.add(sw);
    mesh(new THREE.TorusGeometry(W.r, 0.0150, 14, 64), M({ color: '#2a2d33', roughness: 0.55 }), [0, 0, 0], null, sw).name = 'rim'; rimR = W.r; mesh(new THREE.SphereGeometry(1, 24, 14), IN.trim, [0, -0.005, -0.012], null, sw).scale.set(0.068, 0.062, 0.026); for (const a of [0.05, Math.PI - 0.05, -hp]) { const q = mesh(roundedBox(0.125, 0.034, 0.013, 0.006), M({ color: '#b4bac2', roughness: 0.35, metalness: 0.6 }), [Math.cos(a) * 0.115, Math.sin(a) * 0.115, -0.006], [0, 0, a], sw); } mesh(cyl(0.035, 0.045, 0.16, 16), IN.trim, [0, 0, -0.10], [hp, 0, 0], sw); for (const s of [-1, 1]) rod([s * 0.04, 0.01, -0.05], [s * 0.17, 0.03, -0.045], 0.007, IN.gloss, sw);
    // seats, parcel shelf, headliner, visors, inside mirror
    frontSeat = seat(g, -0.37, 0.52, 0.03, 0.22, false); seat(g, 0.37, 0.52, 0.03, 0.22, false); seat(g, -0.38, 0.54, 0.86, 0.30, true); seat(g, 0.38, 0.54, 0.86, 0.30, true); mesh(roundedBox(0.24, 0.12, 0.44, 0.04), IN.seat, [0, 0.425, 0.73], null, g); mesh(roundedBox(0.24, 0.54, 0.12, 0.04), IN.seat, [0, 0.79, 1.11], [0.30, 0, 0], g); mesh(box(1.42, 0.02, 0.44), IN.trim, [0, 0.955, 1.44], null, g);
    keep(grid(16, 10, (u, v) => { const s = lerp(-1, 1, u), z = lerp(-0.25, 0.92, v); return [s * (roofX(z) - 0.012), roofY(z) - 0.022 + 0.018 * (1 - s ** 4), z]; }, IN.light, g, [0, -1, 0]));
    for (const x of [-0.33, 0.33]) keep(mesh(roundedBox(0.36, 0.012, 0.13, 0.005), IN.light, [x, 1.372, -0.235], [0.30, 0, 0], g)); keep(mesh(roundedBox(0.21, 0.062, 0.022, 0.01), IN.rubber, [0, 1.322, -0.335], [0.12, -0.18, 0], g)); keep(rod([0, 1.33, -0.345], [0, 1.395, -0.335], 0.006, IN.rubber, g));
    const lamp = new THREE.PointLight('#fff1de', 0.55, 2.4, 1.6); lamp.position.set(0.12, 1.30, 0.05); g.add(lamp); const lamp2 = new THREE.PointLight('#fff1de', 0.35, 1.8, 1.6); lamp2.position.set(0.10, 1.25, 0.75); g.add(lamp2);
  }
  // ---- wheels
  const wheels = []; for (const z of [K.CAR.zf, K.CAR.zr]) for (const s of [-1, 1]) { const w = carWheel(s); w.w.scale.setScalar(K.CAR.R / 0.30); w.w.position.set(s * 0.765, K.CAR.R, z); g.add(w.w); wheels.push(w); }
  for (const w of wheels) { w.sm = []; w.spokes.traverse((m) => { if (m.isMesh) { m.material = m.material.clone(); m.material.transparent = true; w.sm.push(m.material); } }); w.b0 = w.blur.material.opacity; }
  function update(r) { root.position.set(r.x, r.y || 0, r.z); root.rotation.y = r.a || 0; g.rotation.x = r.pitch || 0; g.position.y = r.pitch ? 0.02 * Math.min(1, -r.pitch * 25) * -1 : 0; const ang = -(r.dist || 0) / K.CAR.R, k0 = K.sm(((r.v || 0) / K.CAR.R / 30 * 57.3 - 16) / 12); for (const w of wheels) { w.w.position.y = (K.CAR.R - g.position.y + w.w.position.z * Math.sin(g.rotation.x)) / Math.cos(g.rotation.x); w.w.rotation.x = ang; w.spokes.visible = k0 < 0.99; for (const m of w.sm) { m.opacity = 1 - k0; m.depthWrite = k0 < 0.5; } w.blur.visible = k0 > 0.01; w.blur.material.opacity = w.b0 * k0; } tail.emissiveIntensity = 0.22 + 2.8 * (+r.brake || 0); headM.emissiveIntensity = (o.lights ? 2.0 : 0.25) + 2.0 * (r.lamp || 0); }
  return { group: root, g, doors, update, wheels, sw, body, wheelRim: sw, rimR, setFrontSeat: (on) => { if (frontSeat) frontSeat.visible = on; }, setCut: (on) => { for (const m of cut) m.visible = !on; } };
}

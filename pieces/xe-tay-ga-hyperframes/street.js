// A generic Vietnamese city street: asphalt, parking strip, lane marks, kerb, pavement, tube-house shopfronts, trees, poles and wires,
// parked motorbikes. World frame of tg-time.js (right kerb at x = 0, traffic on this side towards −z). Names on signs are plain words, not brands.
import * as THREE from 'three';
import { M, paint, canvasTex, prng, roundedBox, box, cyl, rod, mesh, MAT } from './models-base.js';
const K = window.TG, R0 = K.ROAD;
// merge static meshes that share a material (one draw call each)
export function bake(group) {
  group.updateMatrixWorld(true); const by = new Map(), inv = group.matrixWorld.clone().invert(), del = [];
  group.traverse((o) => { if (!o.isMesh || Array.isArray(o.material)) return; const k = o.material.uuid + o.castShadow; if (!by.has(k)) by.set(k, { m: o.material, cs: o.castShadow, L: [] }); by.get(k).L.push(o); del.push(o); });
  for (const { m, cs, L } of by.values()) {
    const P = [], N = [], U = [], I = []; let off = 0; const v = new THREE.Vector3(), nm = new THREE.Matrix3();
    for (const o of L) { const g = o.geometry, M4 = inv.clone().multiply(o.matrixWorld); nm.getNormalMatrix(M4); const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(M4); P.push(v.x, v.y, v.z); v.fromBufferAttribute(n, i).applyMatrix3(nm).normalize(); N.push(v.x, v.y, v.z); U.push(u ? u.getX(i) : 0, u ? u.getY(i) : 0); } const fl = M4.determinant() < 0, ix = g.index ? g.index.array : [...Array(p.count).keys()]; for (let i = 0; i < ix.length; i += 3) I.push(ix[i] + off, ix[i + (fl ? 2 : 1)] + off, ix[i + (fl ? 1 : 2)] + off); off += p.count; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); const q = new THREE.Mesh(g, m); q.castShadow = cs; q.receiveShadow = true; group.add(q);
  }
  for (const o of del) o.parent.remove(o); return group;
}
const plane = (w, l, m, x, y, z, g, rep) => { const q = new THREE.PlaneGeometry(w, l); q.rotateX(-Math.PI / 2); if (rep) { const u = q.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * w / rep, u.getY(i) * l / rep); } return mesh(q, m, [x, y, z], null, g, false); };
const Z0 = -84, Z1 = 84, LEN = Z1 - Z0, ZM = (Z0 + Z1) / 2;

function sign(txt, bg, fg, sub) { return canvasTex(512, 128, (c, w, h) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.strokeStyle = fg; c.globalAlpha = 0.5; c.lineWidth = 5; c.strokeRect(9, 9, w - 18, h - 18); c.globalAlpha = 1; c.fillStyle = fg; c.textAlign = 'center'; c.font = '800 64px Inter, sans-serif'; c.fillText(txt, w / 2, sub ? 72 : 86); if (sub) { c.font = '600 27px Inter, sans-serif'; c.fillText(sub, w / 2, 108); } }); }
const SHOPS = [['TẠP HOÁ', '#b3261e', '#fff3d6', 'bánh kẹo · nước uống'], ['CÀ PHÊ', '#3f2a1d', '#f3dfc1', 'sinh tố · nước ép'], ['HIỆU SÁCH', '#1f5f8b', '#ffffff', 'văn phòng phẩm'], ['PHỞ · BÚN', '#c4561b', '#fff6dd', 'mở cửa từ sáng'], ['TIỆM MAY', '#6b2d5c', '#ffe9f3', 'áo dài · sửa đồ'], ['NHÀ THUỐC', '#1d7a4d', '#ffffff', ''], ['SỬA KHOÁ', '#d9a514', '#2a1d00', 'đánh chìa'], ['HOA TƯƠI', '#a33a6a', '#ffffff', ''], ['CƠM TẤM', '#8e2f1b', '#ffe8b8', 'cơm trưa']];

function shopRow(side, g, rnd) {        // side +1: right pavement (x > 0); −1: across the road. Facades face the road
  const xf = side > 0 ? 3.3 : R0.opp - 3.2, W = 4.4, walls = ['#e7d5a8', '#d9e0cd', '#e9c7a6', '#e6e2d8', '#cfdde6', '#f0e3c0', '#d8c3b4'].map((c) => paint(c, 0.92)), trim = paint('#f4f1ea', 0.85), roof = paint('#8a4b38', 0.9), rail = paint('#33383d', 0.6), shut = M({ color: '#9aa3aa', roughness: 0.55, metalness: 0.4 }), inside = paint('#2c2721', 0.95), glass = M({ color: '#26343f', roughness: 0.12, metalness: 0.45 }), door = paint('#6b4a30', 0.7), plant = paint('#3f7a3a', 0.9), pot = paint('#a9573a', 0.9);
  const awn = ['#c5362b', '#2b6ea8', '#2f8152', '#d08a1e'].map((c) => { const t = canvasTex(64, 8, (q, w, h) => { for (let i = 0; i < w; i += 16) { q.fillStyle = c; q.fillRect(i, 0, 8, h); q.fillStyle = '#f5efe2'; q.fillRect(i + 8, 0, 8, h); } }, [1, 1]); return M({ color: '#ffffff', map: t, roughness: 0.9, side: THREE.DoubleSide }); });
  let n = side > 0 ? 0 : 4;
  for (let z = Z0 + 4; z < Z1; z += W + 0.02, n++) {
    const b = new THREE.Group(); b.position.set(xf, 0.12, z); b.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2; g.add(b);      // local: +z points to the road, x along the street
    const wall = walls[Math.floor(rnd() * walls.length)], floors = 2 + Math.floor(rnd() * 3), H = 3.4 + floors * 3.1;
    mesh(box(W, H - 3.1, 7), wall, [0, 3.1 + (H - 3.1) / 2, -3.5], null, b); for (const s of [-1, 1]) mesh(box(0.22, 3.1, 7), wall, [s * (W / 2 - 0.11), 1.55, -3.5], null, b); mesh(box(W, 3.1, 0.1), inside, [0, 1.55, -2.4], null, b); mesh(box(W, 0.25, 0.35), trim, [0, H, 0.05], null, b);
    const S = SHOPS[n % SHOPS.length]; const sm = M({ color: '#ffffff', map: sign('', S[1], S[2], '')   /* plain boards: film titles lie over them */, roughness: 0.6 }); mesh(roundedBox(W - 0.3, 0.92, 0.12, 0.03), rail, [0, 3.28, 0.12], null, b); const sp = mesh(new THREE.PlaneGeometry(W - 0.4, 0.84), sm, [0, 3.28, 0.185], null, b, false);
    const kind = Math.floor(rnd() * 4);
    if (kind === 0) { mesh(box(W - 0.44, 2.75, 0.06), shut, [0, 1.40, -0.12], null, b); for (let i = 0; i < 12; i++) mesh(box(W - 0.44, 0.02, 0.03), rail, [0, 0.2 + i * 0.22, -0.08], null, b, false); }
    else { mesh(box(1.5, 2.3, 0.05), glass, [-1.15, 1.25, -0.6], null, b); mesh(box(0.9, 2.1, 0.06), door, [1.35, 1.05, -0.6], null, b); for (let i = 0; i < 3; i++) { mesh(box(1.9, 0.04, 0.4), trim, [0.0, 0.5 + i * 0.55, -1.6], null, b); for (let k = 0; k < 7; k++) mesh(box(0.16, 0.16 + 0.18 * rnd(), 0.2), [walls[k % 7], awn[k % 4], pot, plant][Math.floor(rnd() * 4)], [-0.8 + k * 0.27, 0.62 + i * 0.55, -1.55], null, b, false); }
      if (kind === 2) { for (const x of [-1.1, 0.4]) { mesh(cyl(0.32, 0.32, 0.03, 18), M({ color: '#c94335', roughness: 0.5 }), [x, 0.62, 0.55], null, b); mesh(cyl(0.03, 0.05, 0.6, 8), rail, [x, 0.31, 0.55], null, b); for (const q of [-0.5, 0.5]) mesh(cyl(0.15, 0.13, 0.36, 12), M({ color: '#2f66a5', roughness: 0.5 }), [x + q, 0.18, 0.6], null, b); } } }
    { const a = mesh(new THREE.PlaneGeometry(W - 0.25, 1.35), awn[n % 4], [0, 2.62, 0.62], [-Math.PI / 2 + 0.38, 0, 0], b); void a; for (const s of [-1, 1]) rod([s * (W / 2 - 0.25), 2.85, 0.02], [s * (W / 2 - 0.25), 2.37, 1.2], 0.016, rail, b); }
    for (let f = 0; f < floors; f++) { const y = 4.15 + f * 3.1; if (y + 2.2 > H) break; mesh(box(W - 0.5, 0.12, 0.85), trim, [0, y - 0.12, 0.42], null, b); for (let i = 0; i <= 4; i++) mesh(box(0.030, 0.85, 0.030), rail, [-(W - 0.6) / 2 + i * (W - 0.6) / 4, y + 0.38, 0.80], null, b, false); mesh(box(W - 0.5, 0.05, 0.05), rail, [0, y + 0.82, 0.80], null, b); mesh(box(1.2, 2.0, 0.05), glass, [-0.75, y + 1.0, 0.02], null, b, false); mesh(box(1.0, 1.35, 0.05), glass, [1.05, y + 1.25, 0.02], null, b, false); for (const x of [-1.4, -0.1]) mesh(box(0.08, 2.1, 0.09), door, [x, y + 1.0, 0.03], null, b, false); if (rnd() < 0.7) for (let k = 0; k < 3; k++) { const x = -1.5 + k * 1.3 * rnd() + 0.4; mesh(cyl(0.12, 0.09, 0.2, 10), pot, [x, y + 0.05, 0.62], null, b); mesh(new THREE.SphereGeometry(0.22, 10, 8), plant, [x, y + 0.32, 0.62], null, b); } if (rnd() < 0.5) { mesh(roundedBox(0.8, 0.5, 0.3, 0.03), trim, [1.3, y - 0.5, 0.2], null, b); mesh(cyl(0.18, 0.18, 0.02, 18), rail, [1.2, y - 0.5, 0.36], [Math.PI / 2, 0, 0], b); } }
    if (rnd() < 0.5) mesh(box(W + 0.1, 0.18, 7.2), roof, [0, H + 0.15, -3.5], null, b);
  }
}
function tree(x, z, h, g, rnd, leaf, bark) {
  const L = new THREE.Group(); L.position.set(x, 0.12, z); g.add(L); const top = h * 0.55; mesh(cyl(0.10, 0.17, top, 10), bark, [0, top / 2, 0], [0, 0, 0.03], L); mesh(box(0.9, 0.05, 0.9), paint('#6b5138', 1), [0, 0.03, 0], null, L);
  for (let i = 0; i < 4; i++) { const a = i * 1.7 + rnd(), r = 0.9 + rnd() * 0.5; rod([0, top - 0.25, 0], [Math.cos(a) * r, top + 0.9 + rnd() * 0.5, Math.sin(a) * r], 0.045, bark, L); }
  for (let i = 0; i < 15; i++) { const a = rnd() * 6.28, r = Math.sqrt(rnd()) * 1.5, s = 0.55 + rnd() * 0.45, q = new THREE.SphereGeometry(s, 16, 12), p = q.attributes.position; for (let k = 0; k < p.count; k++) { const n = 1 + 0.20 * Math.sin(p.getX(k) * 13 + i) * Math.sin(p.getY(k) * 11 + 2 * i) * Math.cos(p.getZ(k) * 12); p.setXYZ(k, p.getX(k) * n, p.getY(k) * n * 0.8, p.getZ(k) * n); } q.computeVertexNormals(); mesh(q, leaf[i % 3], [Math.cos(a) * r, top + 0.8 + rnd() * 1.5, Math.sin(a) * r], null, L); }
}
export function buildStreet(mk) {        // mk = {bike(opts) → parked motorbike group}
  const g = new THREE.Group(), far = new THREE.Group(), rnd = prng(2026);   // far: houses and trees across the road, hidden when the camera flies there
  const asph = canvasTex(512, 512, (c, w, h) => { const r = prng(5); c.fillStyle = '#6b6e72'; c.fillRect(0, 0, w, h); for (let i = 0; i < 15000; i++) { const v = 80 + r() * 60; c.fillStyle = `rgba(${v},${v},${v + 3},0.55)`; c.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2); } });
  const tile = canvasTex(256, 256, (c, w, h) => { const r = prng(8); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const v = 0.92 + r() * 0.08; c.fillStyle = (i + j) % 2 ? `rgb(${190 * v},${150 * v},${128 * v})` : `rgb(${196 * v},${184 * v},${165 * v})`; c.fillRect(i * 64, j * 64, 64, 64); c.strokeStyle = 'rgba(70,60,50,0.55)'; c.lineWidth = 2; c.strokeRect(i * 64, j * 64, 64, 64); } });
  const aM = M({ color: '#ffffff', map: asph, roughness: 0.95 }), tM = M({ color: '#ffffff', map: tile, roughness: 0.9 }), kM = paint('#b9b6ae', 0.9), wM = M({ color: '#f0f0ec', roughness: 0.75, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), yM = M({ color: '#e9b72e', roughness: 0.75, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  plane(-R0.opp, LEN, aM, R0.opp / 2, 0, ZM, g, 5); mesh(box(6, 0.12, LEN), tM, [3.18, 0.06, ZM], null, g, false).geometry = (() => { const q = new THREE.PlaneGeometry(6, LEN); q.rotateX(-Math.PI / 2); const u = q.attributes.uv; for (let i = 0; i < 4; i++) u.setXY(i, u.getX(i) * 6 / 3.2, u.getY(i) * LEN / 3.2); q.translate(0, 0.06, 0); return q; })();
  plane(6, LEN, tM, R0.opp - 3.2, 0.12, ZM, g, 3.2);
  for (let z = Z0; z < Z1; z += 1) for (const [x, s] of [[0.09, 1], [R0.opp - 0.09, -1]]) mesh(roundedBox(0.18, 0.18, 0.985, 0.02, 1), kM, [x, 0.045, z + 0.5], null, g, true);
  // marks: parking strip edge (thin solid white), lane line (dashed white), double yellow centre, far lane line
  plane(0.12, LEN, wM, R0.park, 0.004, ZM, g); for (let z = Z0; z < Z1; z += 6) { plane(0.13, 2.4, wM, R0.lane1, 0.004, z, g); plane(0.13, 2.4, wM, R0.lane2 - 3.3, 0.004, z + 2, g); } for (const d of [-0.11, 0.11]) plane(0.11, LEN, yM, R0.lane2 + d, 0.004, ZM, g);
  for (let z = -9.6; z < 40; z += 6.4) plane(2.1, 0.10, wM, -1.18, 0.004, z + 6.4 - 3.2 + 0.0, g);
  shopRow(1, g, rnd); shopRow(-1, far, rnd);
  // the street ends at T-junctions: plain facades close the view
  { const wl = ['#dccfae', '#cfd8d0', '#e2c9b0', '#d6dbe0', '#e8dfc6'].map((c) => paint(c, 0.95)), gl = paint('#4a5a66', 0.4), W2 = 5.2; for (const e of [-1, 1]) for (let i = -5; i < 5; i++) { const x = -7.6 + i * W2, h = 8 + ((i * 7 + 40) % 5) * 1.9, z = e < 0 ? Z0 - 11 : Z1 + 11; mesh(box(W2 - 0.05, h, 5), wl[(i + 10) % 5], [x, h / 2, z], null, g, false); for (let f = 0; f * 3.1 + 2.4 < h; f++) for (const k of [-1.2, 1.2]) mesh(box(1.3, 1.6, 0.1), gl, [x + k, 1.9 + f * 3.1, z - e * 2.52], null, g, false); } plane(60, 14, aM, -7.6, -0.01, Z0 - 4, g, 5); plane(60, 14, aM, -7.6, -0.01, Z1 + 4, g, 5); }
  const leaf = ['#3e7d34', '#4f9140', '#356b2f'].map((c) => paint(c, 0.95)), bark = paint('#6d5a45', 0.95), pole = paint('#b8b4aa', 0.9), wire = paint('#1c1d20', 0.8);
  for (let z = -46; z < 66; z += 12.8) { tree(0.85, z, 5.6, g, rnd, leaf, bark); tree(R0.opp - 0.9, z + 5, 5.8, far, rnd, leaf, bark); }
  const pz = []; for (let z = -58; z < 70; z += 25.6) { pz.push(z); mesh(cyl(0.11, 0.17, 8.6, 12), pole, [0.55, 4.4, z], null, g); mesh(box(1.5, 0.10, 0.10), pole, [0.55, 8.0, z], null, g); mesh(roundedBox(0.42, 0.6, 0.26, 0.03), paint('#8f969c', 0.6), [0.55, 3.0, z + 0.2], null, g); rod([0.5, 8.2, z], [-2.4, 8.9, z], 0.045, pole, g); mesh(roundedBox(0.7, 0.10, 0.24, 0.04), paint('#d9dcde', 0.5), [-2.6, 8.88, z], null, g); }
  for (let i = 0; i < pz.length - 1; i++) for (const [x, y, d] of [[-0.1, 8.06, 0.5], [0.25, 8.06, 0.6], [0.9, 8.06, 0.55], [1.2, 8.06, 0.7], [0.55, 6.6, 0.75], [0.62, 6.5, 0.9], [0.5, 6.4, 0.6]]) { const pts = []; for (let k = 0; k <= 10; k++) { const u = k / 10; pts.push(new THREE.Vector3(x, y - 4 * d * u * (1 - u), pz[i] + (pz[i + 1] - pz[i]) * u)); } mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 10, 0.013, 4), wire, [0, 0, 0], null, g, false); }
  bake(g); bake(far); g.add(far);
  for (const [z, x, a, c] of [[-7.4, 1.75, -1.25, '#8a2f2c'], [-8.3, 1.8, -1.2, '#2f4c74'], [6.9, 1.8, -1.2, '#d7dadd'], [7.75, 1.85, -1.3, '#23262b'], [13.6, 1.8, -1.2, '#2d5a46']]) { const b = mk.bike({ body: c }); const h = new THREE.Group(); h.position.set(x, 0.12, z); h.rotation.y = a; h.add(b); g.add(h); }
  return { group: g, far };
}

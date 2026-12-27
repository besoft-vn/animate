// Generic narrow-body twin-jet (≈ 39 m, no livery, no logo) + runway, sky, clouds, balloon. Aircraft frame: x rearward from the nose tip,
// y up (0 = ground with the gear on it), z to the left wing.
import * as THREE from 'three';
import { prng, canvasTex, sweep } from './engine.js';
const G = window.GEO, TAU = Math.PI * 2, K = window.PL;
const std = (o) => new THREE.MeshStandardMaterial(o);
const add = (g, geo, m, p, r) => { const o = new THREE.Mesh(geo, m); if (p) o.position.set(...p); if (r) o.rotation.set(...r); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
function grid(rows, closedU = true, uvf = null) {            // rows: array of loops of [x,y,z]
  const pos = [], idx = [], uv = [], n = rows[0].length; rows.forEach((l, i) => l.forEach((p, j) => { pos.push(...p); const q = uvf ? uvf(p, i, j, n) : [i / (rows.length - 1), j / (n - 1)]; uv.push(...q); }));
  for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < n - 1; j++) { const a = i * n + j, b = a + 1, c = a + n, d = c + 1; idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  if (closedU) { const N = g.attributes.normal; for (let i = 0; i < rows.length; i++) { const a = i * n, b = a + n - 1, v = new THREE.Vector3(N.getX(a) + N.getX(b), N.getY(a) + N.getY(b), N.getZ(a) + N.getZ(b)).normalize(); N.setXYZ(a, v.x, v.y, v.z); N.setXYZ(b, v.x, v.y, v.z); } }
  return g;
}
const TOP = G.curve([[0, 2.93], [0.12, 3.1], [0.4, 3.33], [0.9, 3.62], [1.6, 3.98], [2.1, 4.4], [2.7, 4.85], [3.5, 5.2], [4.6, 5.44], [6.2, 5.53], [27, 5.53], [32, 5.50], [36, 5.32], [38.2, 5.08]]);
const BOT = G.curve([[0, 2.87], [0.12, 2.68], [0.4, 2.44], [0.9, 2.18], [1.6, 1.96], [2.7, 1.74], [4.2, 1.61], [6.2, 1.56], [24.5, 1.56], [27, 1.78], [30, 2.42], [34, 3.5], [38.2, 4.72]]);
const HW = G.curve([[0, 0.02], [0.12, 0.27], [0.4, 0.5], [0.9, 0.82], [1.6, 1.15], [2.7, 1.55], [4.2, 1.84], [6.2, 1.97], [25.5, 1.97], [28, 1.86], [31, 1.52], [35, 0.82], [38.2, 0.2]]);
const LEN = 38.2;
export const ENG = { x: 13.85, y: 1.62, z: 5.3 };

function fuselageTex() {
  const W = 4096, H = 1024, X = (x) => x / LEN * W, A = (d) => ((d + 360) % 360) / 360 * H;
  return canvasTex(W, H, (g) => {
    g.fillStyle = '#f3f5f7'; g.fillRect(0, 0, W, H); g.fillStyle = '#c3c9d0'; g.fillRect(0, A(128), W, A(232) - A(128));
    g.strokeStyle = 'rgba(120,132,145,.38)'; g.lineWidth = 1.6; for (let x = 4.6; x < 34; x += 2.54) { g.beginPath(); g.moveTo(X(x), 0); g.lineTo(X(x), H); g.stroke(); }
    for (const a of [48, 104, 312, 256]) { g.beginPath(); g.moveTo(X(4.2), A(a)); g.lineTo(X(33), A(a)); g.stroke(); }
    const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
    for (const s of [1, -1]) {
      const c = A(s * 78);
      for (let i = 0; i < 52; i++) { const x = 6.3 + i * 0.508; if (i === 24 || i === 25) continue; g.fillStyle = '#dfe4e8'; rr(X(x) - 15, c - 19, 30, 38, 13); g.fill(); g.fillStyle = '#1d2833'; rr(X(x) - 11, c - 15, 22, 30, 10); g.fill(); }
      g.strokeStyle = '#7d8893'; g.lineWidth = 3.4; for (const [x, w, h] of [[5.05, 0.86, 1.83], [33.0, 0.76, 1.65]]) { const y = A(s * 78); rr(X(x) - w * 53, y - h * 42 + s * 14, w * 107, h * 84, 16); g.stroke(); g.fillStyle = '#1d2833'; g.beginPath(); g.arc(X(x), y - s * 14, 7, 0, 7); g.fill(); }
      for (const x of [18.9, 19.9]) { rr(X(x) - 27, c - 46, 54, 82, 12); g.stroke(); }
      // flight-deck windows: windshield, sliding window, rear window (x, angle from the top)
      const poly = (P, col) => { g.fillStyle = col; g.beginPath(); P.forEach(([x, a], i) => (i ? g.lineTo(X(x), A(s * a) + (0)) : g.moveTo(X(x), A(s * a)))); g.closePath(); g.fill(); };
      for (const [P] of [[[[1.70, 3], [2.36, 3], [2.62, 40], [2.02, 52]]], [[[2.08, 54], [2.68, 42], [3.05, 52], [2.86, 72], [2.28, 73]]], [[[3.10, 54], [3.44, 59], [3.36, 73], [2.93, 73]]]]) { g.strokeStyle = '#59636d'; g.lineWidth = 6; poly(P, '#10171f'); g.stroke(); }
    }
  });
}
// aerofoil loop (closed, 2n+1 points): x 0…1, y/c for thickness t with a little camber
const NF = 14; const FOIL = (() => { const o = []; const T = (x) => 5 * (0.2969 * Math.sqrt(x) - 0.126 * x - 0.3516 * x * x + 0.2843 * x ** 3 - 0.1036 * x ** 4), C = (x) => 0.018 * 4 * x * (1 - x) + 0.004; for (let i = 0; i <= NF; i++) { const x = 0.5 + 0.5 * Math.cos(Math.PI * i / NF); o.push([x, T(x), C(x)]); } for (let i = 1; i <= NF; i++) { const x = 0.5 - 0.5 * Math.cos(Math.PI * i / NF); o.push([x, -T(x), C(x)]); } return o; })();
// surface through sections {p:[x,y,z] leading edge, c chord, t thickness ratio, n: unit "up" direction of the section}
function surf(S, cam = 1) { return grid(S.map((s) => FOIL.map(([x, t, c]) => { const h = (t * s.t + c * cam) * s.c, n = s.n || [0, 1, 0]; return [s.p[0] + x * s.c, s.p[1] + n[1] * h - (s.tw || 0) * x * s.c, s.p[2] + n[2] * h]; }))); }

export function buildAircraft(engine) {
  const g = new THREE.Group(), M = {
    skin: std({ color: '#ffffff', map: fuselageTex(), roughness: 0.34, metalness: 0.08 }), white: std({ color: '#f0f3f5', roughness: 0.35, metalness: 0.08, side: THREE.DoubleSide }), wing: std({ color: '#c2c9d0', roughness: 0.42, metalness: 0.3, side: THREE.DoubleSide }),
    le: std({ color: '#dde2e7', roughness: 0.18, metalness: 1, side: THREE.DoubleSide }), grey: std({ color: '#98a1ab', roughness: 0.5, metalness: 0.35, side: THREE.DoubleSide }), strut: std({ color: '#d3d8dd', roughness: 0.3, metalness: 0.7 }), tyre: std({ color: '#1a1c1f', roughness: 0.85, metalness: 0 }), hub: std({ color: '#aab2ba', roughness: 0.35, metalness: 0.8 }), dark: std({ color: '#23282e', roughness: 0.7 }) };
  // ---- fuselage
  { const rows = [], N = 72, xs = []; for (let i = 0; i <= 16; i++) xs.push(6.2 * (i / 16) ** 1.7); for (let x = 7.5; x < 26; x += 2) xs.push(x); for (let i = 0; i <= 14; i++) xs.push(26 + 12.2 * i / 14);
    for (const x of xs) { const t = TOP(x), b = BOT(x), c = (t + b) / 2, h = (t - b) / 2, w = HW(x), l = []; for (let j = 0; j <= N; j++) { const a = TAU * j / N; l.push([x, c + h * Math.cos(a), w * Math.sin(a)]); } rows.push(l); }
    add(g, grid(rows, true, (p, i, j, n) => [p[0] / LEN, 1 - j / (n - 1)]), M.skin);
    const e = xs[xs.length - 1]; add(g, new THREE.SphereGeometry(0.19, 16, 10), M.grey, [e, (TOP(e) + BOT(e)) / 2, 0]);
    // wing-body fairing
    const f = []; for (let i = 0; i <= 16; i++) { const u = i / 16, x = 12.4 + 10.6 * u, k = Math.sin(Math.PI * u) ** 0.55, l = []; for (let j = 0; j <= 40; j++) { const a = TAU * j / 40; l.push([x, 2.28 + (0.72 * k + 0.02) * Math.cos(a) - 0.12 * k, (2.12 * k + 0.02) * Math.sin(a)]); } f.push(l); } add(g, grid(f), M.white); }
  // ---- wings with winglets, slats (bright leading edge), flap (small take-off setting), track fairings
  const LE = (z) => 14.2 + (z - 1.9) * 0.51, Y = (z) => 2.42 + (z - 1.9) * 0.097, CH = G.curve([[1.0, 7.5], [1.9, 7.0], [5.7, 4.55], [16.6, 1.55]]), TH = G.curve([[1, 0.145], [5.7, 0.118], [16.6, 0.10]]);
  const flap = new THREE.Group();
  for (const s of [1, -1]) {
    const S = [1.0, 1.9, 3.8, 5.7, 8.5, 11.5, 14.5, 16.4].map((z) => ({ p: [LE(z), Y(z), s * z], c: CH(z), t: TH(z) }));
    const w = [[16.75, 0.03, 0.10], [17.05, 0.18, 0.35], [17.25, 0.55, 0.75], [17.38, 1.3, 0.95], [17.5, 2.3, 1]].map(([z, up, k]) => { const an = k * 1.35; return { p: [LE(16.4) + 0.51 * (z - 16.4) + up * 0.72, Y(16.4) + (z - 16.4) * 0.097 + up, s * z], c: 1.6 - 0.30 * up - 0.1, t: 0.09, n: [0, Math.cos(an), -s * Math.sin(an)] }; });
    add(g, surf([...S, ...w]), M.wing);
    const nose = (z0, z1) => { const R = []; for (const z of [z0, (z0 + z1) / 2, z1]) { const l = []; for (let j = 5; j <= 23; j++) { const q = FOIL[j]; if (q[0] > 0.13) continue; l.push([LE(z) + q[0] * CH(z) - 0.012, Y(z) + (q[1] * TH(z) + q[2]) * CH(z) + (j <= NF ? 0.008 : -0.008), s * z]); } R.push(l); } return grid(R, false); };
    add(g, nose(2.3, 4.6), M.le); add(g, nose(6.1, 16.2), M.le);
    for (const [z0, z1] of [[2.1, 5.5], [5.9, 11.6]]) { const F = [z0, z1].map((z) => ({ p: [LE(z) + CH(z) * 0.93, Y(z) - 0.09, s * z], c: 0.24 * CH(z) + 0.35, t: 0.13, tw: 0.22 })); add(flap, surf(F, 0), M.grey); }
    for (const z of [3.6, 7.0, 10.2]) { const c = new THREE.SphereGeometry(1, 16, 12); c.scale(1.25, 0.17, 0.14); add(g, c, M.wing, [LE(z) + CH(z) * 0.96, Y(z) - 0.30, s * z], [0, 0, 0.07 * -1]); }
    // horizontal tail
    add(g, surf([{ p: [32.9, 4.62, s * 0.4], c: 4.0, t: 0.1 }, { p: [36.6, 5.35, s * 7.1], c: 1.45, t: 0.09 }], 0), M.wing);
    // navigation light
    add(g, new THREE.SphereGeometry(0.06, 10, 8), std({ color: s > 0 ? '#ff3b30' : '#2fd06a', emissive: s > 0 ? '#ff2a20' : '#1fe070', emissiveIntensity: 1.5 }), [LE(16.4) + 0.12, Y(16.4) + 0.05, s * 16.75]);
  }
  g.add(flap);
  // ---- fin (sections stacked in y; thickness along z)
  { const F = [[29.6, 5.35, 7.0, 0.09], [31.0, 6.4, 5.6, 0.1], [32.0, 7.7, 4.9, 0.1], [35.0, 12.0, 2.15, 0.1], [35.35, 12.3, 1.7, 0.07]]; add(g, grid(F.map(([x, y, c, t]) => FOIL.map(([u, h]) => [x + u * c, y, h * t * c]))), M.white);
    add(g, grid([[26.6, 5.46, 0.05], [28.6, 5.62, 0.16], [30.6, 6.15, 0.30], [31.6, 7.0, 0.2]].map(([x, y, w]) => [[x, y, 0], [x + 1, 5.3, w], [x + 3.5, 5.3, w], [x + 3.5, 5.3, -w], [x + 1, 5.3, -w], [x, y, 0]]), false), M.white);
    add(g, grid([[33.05, 6.6, 0.32], [36.55, 11.7, 0.13]].map(([x, y, w]) => [[x + 0.55 * 3.4 * (y < 8 ? 1 : 0.38), y, w * 0.62], [x + 0.56 * 3.4 * (y < 8 ? 1 : 0.38) + 0.02, y, w * 0.62]]), false), M.dark); }
  // ---- engines: the detailed one on the left wing, light copies of its outside parts on the right
  engine.root.position.set(ENG.x, ENG.y, ENG.z); g.add(engine.root);
  const right = new THREE.Group(), rfan = new THREE.Group(); right.position.set(ENG.x, ENG.y, -ENG.z); g.add(right); right.add(rfan);
  for (const id of ['nac', 'cowl', 'ogv', 'noz']) for (const q of engine.parts[id].groups) if (q.userData.tag === '.full' || q.userData.tag === '') { const c = q.clone(true); c.visible = true; right.add(c); }
  // ---- pylons
  for (const s of [1, -1]) { const R = [[-0.05, 0.985, 0.93, 0.03], [0.6, 1.09, 0.8, 0.16], [1.6, 1.12, 0.62, 0.2], [2.6, 1.16, 0.60, 0.2], [3.4, 0.98, 0.62, 0.17], [4.6, 0.84, 0.72, 0.04]].map(([x, t, b, w]) => [[x, t, 0], [x, t - 0.05, w], [x, (t + b) / 2, w * 1.1], [x, b, w * 0.7], [x, b, -w * 0.7], [x, (t + b) / 2, -w * 1.1], [x, t - 0.05, -w], [x, t, 0]]); add(g, grid(R, false), M.white, [ENG.x, ENG.y, s * ENG.z]); }
  // ---- landing gear: wheel groups rotate about z
  const gear = new THREE.Group(); g.add(gear); const wheels = [];
  function wheel(R, W, p) { const w = new THREE.Group(); w.position.set(...p); const t = [], n = 18; for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 + Math.PI * i / n; t.push([W / 2 * Math.sin(a) * (1 - 0.12 * Math.cos(a) ** 6), R - R * 0.30 * (1 - Math.abs(Math.cos(a)) ** 0.55)]); }
    const tg = new THREE.LatheGeometry([new THREE.Vector2(R * 0.55, -W * 0.36), ...t.map(([x, r]) => new THREE.Vector2(r, x)), new THREE.Vector2(R * 0.55, W * 0.36)], 44); tg.rotateX(Math.PI / 2); add(w, tg, M.tyre);
    const hg = new THREE.LatheGeometry([[0.0, 0.30], [0.2, 0.32], [0.26, 0.18], [0.45, 0.14], [0.56, 0.38], [0.56, -0.38], [0.45, -0.14], [0.26, -0.18], [0.2, -0.32], [0, -0.30]].map(([r, x]) => new THREE.Vector2(r * R, x * W)), 36); hg.rotateX(Math.PI / 2); add(w, hg, M.hub);
    const bolts = new THREE.Group(); for (let k = 0; k < 9; k++) for (const s of [1, -1]) { const a = k / 9 * TAU, c = new THREE.CylinderGeometry(R * 0.055, R * 0.055, 0.012, 8); c.rotateX(Math.PI / 2); add(bolts, c, M.dark, [Math.cos(a) * R * 0.36, Math.sin(a) * R * 0.36, s * W * 0.162]); } w.add(bolts); w.userData = { R, bolts };
    // one painted line across tyre and hub on each face (only at walking-to-city speed: 0.15 turn per frame); smeared over half a frame like a camera shutter
    const mk = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { bl: { value: 0 } }, vertexShader: 'varying vec2 q; void main() { q = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: 'uniform float bl; varying vec2 q; void main() { float a = atan(q.y, q.x), w = 0.09, h = w + 0.5 * bl, e = 0.03 + 0.25 * bl, m = 1.0 - smoothstep(h - e, h + e, abs(a)); float al = m * w / h * 1.35 * (1.0 - smoothstep(0.9, 1.3, bl));   /* gone above ≈ 0.4 turn per frame, where a single mark would seem to run backwards */ if (al < 0.01) discard; gl_FragColor = vec4(1.0, 0.86, 0.30, min(al, 1.0)); }' });
    for (const s of [1, -1]) { const o = new THREE.Mesh(new THREE.RingGeometry(R * 0.60, R * 0.86, 60), mk); o.position.z = s * (W / 2 + 0.004); o.renderOrder = 3; w.add(o); const h = new THREE.Mesh(new THREE.RingGeometry(R * 0.34, R * 0.50, 40), mk); h.position.z = s * W * 0.385; h.renderOrder = 3; w.add(h); }
    w.userData.mark = mk; gear.add(w); wheels.push(w); }
  const rod = (a, b, r, m = M.strut) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), o = add(gear, new THREE.CylinderGeometry(r, r, d.length(), 14), m); o.position.copy(A).add(B).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return o; };
  const chrome = std({ color: '#e9eef2', metalness: 0.95, roughness: 0.12 });
  for (const s of [1, -1]) { const z = s * 2.86, x = K.GEAR.xm; wheel(K.GEAR.Rm, 0.40, [x, K.GEAR.Rm, z - 0.43]); wheel(K.GEAR.Rm, 0.40, [x, K.GEAR.Rm, z + 0.43]);
    // leg: outer cylinder with collars, chromed sliding tube, axle and its sleeve, torque links behind, folding side brace inboard, trunnion, brake hose
    const R = K.GEAR.Rm, ring = (y, r, h, m = M.strut) => add(gear, new THREE.CylinderGeometry(r, r, h, 28), m, [x, y, z]);
    rod([x, R, z - 0.40], [x, R, z + 0.40], 0.062); ring(R, 0.115, 0.23); rod([x, R, z - 0.17], [x, R, z + 0.17], 0.10);
    rod([x, R, z], [x, 1.60, z], 0.078, chrome); rod([x, 1.42, z], [x, 2.55, z], 0.128); ring(1.42, 0.150, 0.07, M.dark); ring(1.52, 0.146, 0.05); ring(1.98, 0.146, 0.07); ring(2.30, 0.150, 0.06);
    rod([x - 0.42, 2.50, z], [x + 0.42, 2.50, z], 0.085);
    for (const q of [1, -1]) { rod([x + 0.10, 1.50, z + q * 0.10], [x + 0.40, 1.13, z + q * 0.035], 0.026); rod([x + 0.40, 1.13, z + q * 0.035], [x + 0.08, 0.74, z + q * 0.10], 0.026); }
    rod([x + 0.40, 1.13, z - 0.075], [x + 0.40, 1.13, z + 0.075], 0.036, M.dark); rod([x + 0.10, 1.50, z - 0.13], [x + 0.10, 1.50, z + 0.13], 0.034); rod([x + 0.08, 0.74, z - 0.13], [x + 0.08, 0.74, z + 0.13], 0.034);
    rod([x, 1.92, z], [x - 0.03, 2.22, z - s * 0.62], 0.048); rod([x - 0.03, 2.22, z - s * 0.62], [x - 0.05, 2.50, z - s * 1.25], 0.042); rod([x - 0.10, 2.22, z - s * 0.62], [x + 0.04, 2.22, z - s * 0.62], 0.06, M.dark);
    { const c = new THREE.CatmullRomCurve3([[0.13, 2.35, 0.07], [0.15, 1.9, 0.08], [0.16, 1.55, 0.09], [0.27, 1.25, 0.12], [0.20, 0.95, 0.12], [0.08, 0.68, 0.13]].map(([a, b, d]) => new THREE.Vector3(x + a, b, z + s * d))); add(gear, new THREE.TubeGeometry(c, 40, 0.013, 8), M.dark); }
    // thin door in front of the leg (seen in flight direction), edge-on to the wind, hung on two short links; it never hides the leg from the side
    { const sh = new THREE.Shape(); sh.moveTo(-1.02, 2.50); sh.lineTo(-0.30, 2.50); sh.lineTo(-0.30, 1.50); sh.quadraticCurveTo(-0.31, 1.40, -0.42, 1.40); sh.lineTo(-0.70, 1.46); sh.quadraticCurveTo(-0.86, 1.50, -0.92, 1.68); sh.closePath();
      const dg = new THREE.ExtrudeGeometry(sh, { depth: 0.018, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.006, bevelSegments: 2 }); add(gear, dg, M.white, [x, 0, z + s * 0.16]);
      for (const y of [1.62, 2.22]) { rod([x - 0.10, y, z + s * 0.03], [x - 0.42, y, z + s * 0.155], 0.020); add(gear, new THREE.BoxGeometry(0.14, 0.05, 0.03), M.strut, [x - 0.42, y, z + s * 0.150]); } } }
  { const x = K.GEAR.xn, R = K.GEAR.Rn; wheel(R, 0.22, [x, R, -0.21]); wheel(R, 0.22, [x, R, 0.21]); rod([x, R, -0.2], [x, R, 0.2], 0.05); rod([x, R, 0], [x - 0.05, 1.8, 0], 0.07); rod([x - 0.03, 1.0, 0], [x + 0.9, 1.85, 0], 0.04);
    for (const s of [1, -1]) add(gear, new THREE.BoxGeometry(1.5, 0.55, 0.03), M.white, [x + 0.15, 1.42, s * 0.42]); 
    add(gear, new THREE.SphereGeometry(0.09, 12, 8), std({ color: '#ffffff', emissive: '#fff6da', emissiveIntensity: 3 }), [x - 0.13, 1.25, 0]); }
  return { g, wheels, gear, flap, right, M };
}

// ---------------- airport / sky
export function buildWorld() {
  const w = new THREE.Group(), ground = new THREE.Group(), air = new THREE.Group(); w.add(ground, air);
  const PER = 400;                          // everything on the ground repeats every 400 m
  const asph = canvasTex(64, 1024, (g, W, H) => { g.fillStyle = '#4a4e53'; g.fillRect(0, 0, W, H); const r = prng(3); for (let i = 0; i < 900; i++) { const v = 58 + r() * 34 | 0; g.fillStyle = `rgba(${v},${v + 3},${v + 6},.35)`; g.fillRect(0, r() * H, W, 1 + r() * 5); } g.fillStyle = 'rgba(25,26,28,.38)'; for (const c of [0.40, 0.44, 0.56, 0.60]) for (let k = 0; k < 9; k++) g.fillRect(0, (c + (r() - 0.5) * 0.035) * H, W, 2 + r() * 7); }, [1, 1]);
  const flat = (W, D, m, y, x = 0, z = 0) => { const p = new THREE.PlaneGeometry(W, D); p.rotateX(-Math.PI / 2); const o = new THREE.Mesh(p, m); o.position.set(x, y, z); o.receiveShadow = true; ground.add(o); return o; };
  const grass = canvasTex(512, 512, (g, W, H) => { g.fillStyle = '#6d8a4e'; g.fillRect(0, 0, W, H); const r = prng(9); for (let i = 0; i < 2600; i++) { const q = r(); g.fillStyle = q < 0.5 ? 'rgba(96,125,66,.35)' : 'rgba(136,156,92,.3)'; g.fillRect(r() * W, r() * H, 30 + r() * 90, 2 + r() * 5); } }, [40, 24]);
  const L = 3200; flat(L * 2, 2400, std({ map: grass, roughness: 1 }), -0.06, 0, 0);
  flat(L, 45, std({ map: asph, roughness: 0.92 }), 0); const shoulder = std({ color: '#63686c', roughness: 0.95 }); flat(L, 60, shoulder, -0.03); flat(L, 23, shoulder, -0.028, 0, -110);
  const paint = std({ color: '#eceff1', roughness: 0.8 }), quads = [], q = (x, z, a, b) => { const p = new THREE.PlaneGeometry(a, b); p.rotateX(-Math.PI / 2); p.translate(x, 0.012, z); quads.push(p); };
  for (let k = -L / 2; k < L / 2; k += 50) q(k + 15, 0, 30, 0.9); q(0, 20.4, L, 0.9); q(0, -20.4, L, 0.9);
  for (const p of quads) ground.add(new THREE.Mesh(p, paint));
  // edge lights (real ones are 60 m apart; here 50 m so that the pattern repeats), trees, low airport buildings
  const im = (geo, m, list) => { const o = new THREE.InstancedMesh(geo, m, list.length), M4 = new THREE.Matrix4(); list.forEach((v, i) => o.setMatrixAt(i, M4.compose(new THREE.Vector3(v[0], v[1], v[2]), new THREE.Quaternion(), new THREE.Vector3(v[3], v[4] ?? v[3], v[5] ?? v[3])))); o.castShadow = false; o.receiveShadow = false; o.frustumCulled = false; ground.add(o); return o; };
  const li = []; for (let k = -L / 2; k < L / 2; k += 50) for (const s of [1, -1]) li.push([k, 0.18, s * 24.2, 1]); im(new THREE.CylinderGeometry(0.09, 0.13, 0.36, 10), std({ color: '#fff3cf', emissive: '#ffe9a8', emissiveIntensity: 0.7 }), li);
  const r = prng(21), T1 = [], T2 = [], TR = []; for (let c = -4; c < 4; c++) { const rr = prng(77); for (let i = 0; i < 150; i++) { const s = rr() < 0.5 ? 1 : -1, x = c * PER + rr() * PER, z = s * (300 + rr() * 260), h = 7 + rr() * 8; (rr() < 0.5 ? T1 : T2).push([x, h * 0.62, z, h * 0.42, h * 0.5, h * 0.42]); TR.push([x, h * 0.15, z, 0.3, h * 0.32, 0.3]); } }
  const blob = new THREE.IcosahedronGeometry(1, 1); im(blob, std({ color: '#4f7038', roughness: 1, flatShading: true }), T1); im(blob, std({ color: '#5f8142', roughness: 1, flatShading: true }), T2); im(new THREE.CylinderGeometry(1, 1, 1, 6), std({ color: '#5b4a3a', roughness: 1 }), TR);
  const B = [], Bg = []; for (let c = -4; c < 4; c++) for (const [x, W, h] of [[60, 110, 13], [215, 70, 18], [330, 60, 10]]) { B.push([c * PER + x, h / 2, -236, W, h, 34]); Bg.push([c * PER + x, h * 0.55, -218.8, W * 0.94, h * 0.42, 0.4]); }
  im(new THREE.BoxGeometry(1, 1, 1), std({ color: '#c9cfd4', roughness: 0.8 }), B); im(new THREE.BoxGeometry(1, 1, 1), std({ color: '#54728c', roughness: 0.2, metalness: 0.5 }), Bg);
  { const hl = [], R = prng(4); for (let i = 0; i <= 60; i++) hl.push(0); const mk = (z, H, col, sd) => { const rr = prng(sd), N = 120, pos = [], idx = []; const A = Array.from({ length: 6 }, () => [rr() * 6.28, rr()]); for (let i = 0; i <= N; i++) { const x = -4000 + 8000 * i / N; let h = 0; A.forEach(([p, a], k) => (h += (0.4 + a) * Math.sin(x / 4000 * Math.PI * (k + 1) * 2 + p) / (k + 1.5))); pos.push(x, -5, z, x, H * (0.6 + 0.35 * h), z); if (i < N) { const q = 2 * i; idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); const o = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide, fog: false })); return o; };
    const far = new THREE.Group(); far.add(mk(-2300, 210, '#a9bccb', 1), mk(-1700, 120, '#93aa9f', 2), mk(2300, 210, '#a9bccb', 3), mk(1700, 120, '#93aa9f', 4)); w.add(far); ground.userData.far = far; }
  // high-altitude ground (patchwork of fields in haze) and clouds
  const field = canvasTex(1024, 1024, (g, W, H) => { const rr = prng(12); g.fillStyle = '#7f9a63'; g.fillRect(0, 0, W, H); const C = ['#7c9a5a', '#93a868', '#a8a56c', '#6b8a52', '#8b9f74', '#b2ab7c', '#5f7f4c']; for (let y = 0; y < H; y += 64) for (let x = 0; x < W;) { const d = 40 + rr() * 110; g.fillStyle = C[rr() * C.length | 0]; g.fillRect(x, y, d - 2, 62); x += d; } g.strokeStyle = '#6f8fa6'; g.lineWidth = 13; g.beginPath(); for (let i = 0; i <= 40; i++) { const x = i / 40 * W, y = H * 0.5 + 90 * Math.sin(i / 40 * TAU) + 40 * Math.sin(i / 40 * TAU * 2); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }, [12, 12]);
  field.anisotropy = 16;
  const low = new THREE.Mesh(new THREE.PlaneGeometry(36000, 36000).rotateX(-Math.PI / 2), std({ map: field, roughness: 1 })); air.add(low);
  const puff = canvasTex(256, 256, (g) => { const rr = prng(31); for (let i = 0; i < 60; i++) { const a = rr() * TAU, d = rr() ** 0.7 * 62, x = 128 + Math.cos(a) * d * 1.35, y = 140 + Math.sin(a) * d * 0.55 - (1 - d / 62) * 14, R = 22 + rr() * 30, k = g.createRadialGradient(x, y, 0, x, y, R); const c = y < 128 ? 255 : 236; k.addColorStop(0, `rgba(${c},${c + (c < 255 ? 6 : 0)},255,.20)`); k.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = k; g.fillRect(0, 0, 256, 256); } });
  const clouds = []; { const rr = prng(51); for (let i = 0; i < 46; i++) { const m = new THREE.SpriteMaterial({ map: puff, transparent: true, opacity: 0.92, depthWrite: false, fog: false }), s = new THREE.Sprite(m), k = 240 + rr() * 460; s.scale.set(k, k * 0.62, 1); s.userData = { x: rr() * 6000, y: -520 + rr() * 380 + (rr() < 0.15 ? 360 : 0), z: (rr() < 0.55 ? 1 : -1) * (850 + rr() * 2600) }; s.material.rotation = 0; air.add(s); clouds.push(s); } }
  // a loose row of nearer clouds that the climbing aircraft passes on the last shot (x: world, y: below its path, z: beyond it), so that its speed can be seen
  const row = new THREE.Group(); air.add(row); { const rr = prng(77); for (let i = 0; i < 18; i++) { const x = -960 - 72 * i - rr() * 60, k = 120 + rr() * 100, s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puff, transparent: true, opacity: 0.95, depthWrite: false, fog: false, toneMapped: false })); s.scale.set(k, k * 0.62, 1); s.position.set(x, 1501 + (-x - 945) * 0.2031 - 74 - rr() * 70, -430 - rr() * 190); row.add(s); } }
  return { w, ground, air, PER, low, clouds, row };
}

// ---------------- toy balloon (scene 2): rubber skin with a neck, mouth to the right (+x); radius is set with setR
export function buildBalloon() {
  const g = new THREE.Group(), skin = new THREE.MeshPhysicalMaterial({ color: '#e8412f', roughness: 0.22, metalness: 0, clearcoat: 0.7, clearcoatRoughness: 0.15, transparent: true, opacity: 0.94, side: THREE.DoubleSide });
  let body = new THREE.Mesh(new THREE.BufferGeometry(), skin); body.castShadow = true; g.add(body); const N = 40;
  const prof = (R) => { const L = 1.18 * R, o = []; const nk = 0.026; for (let i = 0; i <= N; i++) { const a = Math.PI * i / N, x = -Math.cos(a) * L; let r = Math.sin(a) * R * (1 - 0.10 * Math.cos(a) * 1); if (x > L * 0.62) { const u = (x - L * 0.62) / (L * 0.38); r = Math.max(r, nk + (r - nk) * (1 - u)); } o.push([x, Math.max(0.0005, r)]); } o[N] = [L, nk]; o.push([L + 0.05, nk * 0.92], [L + 0.075, nk * 1.05], [L + 0.082, nk * 1.32], [L + 0.090, nk * 1.3]); return o; };
  const setR = (R) => { body.geometry.dispose(); body.geometry = sweep(prof(R), 0, TAU, 48); return 1.18 * R + 0.09; };
  // clothes-peg that holds the mouth shut until the release
  const peg = new THREE.Group(), wood = std({ color: '#cf9f62', roughness: 0.7 }), pegs = []; for (const s of [1, -1]) { const h = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.012, 0.15), wood); b.castShadow = true; b.position.set(0, s * 0.009, 0.045); h.add(b); peg.add(h); pegs.push(h); } const sp = new THREE.Mesh(new THREE.TorusGeometry(0.012, 0.0035, 8, 18), std({ color: '#c0c6cc', metalness: 1, roughness: 0.3 })); sp.rotation.y = Math.PI / 2; sp.position.z = 0.03; peg.add(sp); 
  return { g, skin, setR, peg, pegs };
}

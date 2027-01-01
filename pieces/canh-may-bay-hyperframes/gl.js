// WebGL world (Three.js r170, SwiftShader-friendly): poses everything from the shared clock (pl-time.js) for a given t.
import * as THREE from 'three';
import { buildEngine, sweep, prng, canvasTex, CUT_A } from './engine.js';
import { buildAircraft, buildWorld, buildBalloon } from './aircraft.js';
const K = window.PL, G = window.GEO, T = K.T, S = K.S, clamp = K.clamp, lerp = K.lerp, seg = K.seg, sm = K.sm, TAU = Math.PI * 2;
const R = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: true, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(1080, 1920, false); R.toneMapping = THREE.ACESFilmicToneMapping; R.outputColorSpace = THREE.SRGBColorSpace;
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.shadowMap.autoUpdate = false;
const scene = new THREE.Scene();
// environments for reflections: bright sky outside, softbox studio inside
function envFrom(stops, boxes) {
  const sc = new THREE.Scene(), geo = new THREE.SphereGeometry(50, 32, 16), col = [], pos = geo.attributes.position, C = stops.map(([y, c]) => [y, new THREE.Color(c)]);
  for (let i = 0; i < pos.count; i++) { const y = pos.getY(i) / 50; let k = 0; while (k < C.length - 2 && y > C[k + 1][0]) k++; const u = clamp((y - C[k][0]) / (C[k + 1][0] - C[k][0])), c = C[k][1].clone().lerp(C[k + 1][1], u); col.push(c.r, c.g, c.b); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); sc.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  for (const [p, s, v] of boxes) { const m = new THREE.Mesh(new THREE.BoxGeometry(...s), new THREE.MeshBasicMaterial({ color: new THREE.Color(v, v, v * 0.98) })); m.position.set(...p); m.lookAt(0, 0, 0); sc.add(m); }
  const pm = new THREE.PMREMGenerator(R), rt = pm.fromScene(sc, 0.02); pm.dispose(); return rt.texture;
}
const envSky = envFrom([[-1, '#6b6a5e'], [-0.05, '#a9aca4'], [0.02, '#eef3f7'], [0.4, '#b4cfec'], [1, '#6f9dd4']], [[[-25, 35, 20], [6, 6, 1], 8]]);
const envStu = envFrom([[-1, '#3a4454'], [0, '#6d7b8f'], [0.5, '#8a9ab0'], [1, '#a9b8cc']], [[[-12, 30, 26], [30, 16, 1], 5], [[-34, 8, 14], [8, 30, 1], 4], [[34, 12, 10], [8, 30, 1], 3], [[0, -10, 40], [40, 6, 1], 2.2]]);
const skyMesh = (top, hor, low) => { const g = new THREE.SphereGeometry(20000, 32, 24), col = [], a = new THREE.Color(top), b = new THREE.Color(hor), c = new THREE.Color(low), pos = g.attributes.position; for (let i = 0; i < pos.count; i++) { const y = pos.getY(i) / 20000, q = y > 0 ? b.clone().lerp(a, Math.pow(y, 0.55)) : b.clone().lerp(c, Math.min(1, -y * 3)); col.push(q.r, q.g, q.b); } g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false, toneMapped: false })); m.renderOrder = -10; m.frustumCulled = false; scene.add(m); return m; };
const sky = skyMesh('#4f86c6', '#cfe0ee', '#b9c9d2'), stu = skyMesh('#223149', '#1a2536', '#0a0f17'), room = skyMesh('#9db7cf', '#d9e4ec', '#8fa3b5');
const hemi = new THREE.HemisphereLight('#dfe9f5', '#6a665c', 1); scene.add(hemi);
const sun = new THREE.DirectionalLight('#fff3e2', 2.6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02; scene.add(sun, sun.target);
const fill = new THREE.PointLight('#fff2e0', 0, 6, 1.4), fire = new THREE.PointLight('#ff8a30', 0, 2.2, 1.5); scene.add(fill, fire);

const engine = buildEngine(), plane = buildAircraft(engine), world = buildWorld(), bal = buildBalloon();
scene.add(plane.g, world.w, bal.g, bal.peg);
// table top under the balloon: planks give a fixed reference, so its motion is seen
const table = new THREE.Mesh(new THREE.PlaneGeometry(18, 7.2, 72, 30).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: canvasTex(1024, 512, (g, w, h) => { const r = prng(6); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const v = 0.9 + 0.16 * r(); g.fillStyle = `rgb(${196 * v | 0},${160 * v | 0},${118 * v | 0})`; const x = (i + (j % 2) * 0.5) * 256; for (const X of [x, x - 1024]) { g.fillRect(X, j * 128, 255, 126); g.strokeStyle = 'rgba(110,78,48,.25)'; for (let k = 0; k < 9; k++) { g.beginPath(); const y = j * 128 + 8 + k * 13; g.moveTo(X, y); g.bezierCurveTo(X + 80, y + r() * 8 - 4, X + 170, y + r() * 8 - 4, X + 255, y); g.stroke(); } } } g.fillStyle = 'rgba(70,48,30,.6)'; for (let j = 0; j <= 4; j++) g.fillRect(0, j * 128 - 2, w, 3); }, [12, 4.8]), roughness: 0.55 }));
table.position.set(0, -0.62, 0.1); table.receiveShadow = true; { const tp = new THREE.Mesh(new THREE.PlaneGeometry(0.035, 1.1).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#f4f1e6', roughness: 0.8 })); tp.position.set(0.12, 0.002, 0.25); tp.receiveShadow = true; table.add(tp); }   /* tape = start line */ scene.add(table);
const E = engine.root;
// fan of the right engine: copies of the left engine's fan group that follow it exactly (same spool speed, same direction)
const RF = []; { const rf = plane.right.children[0]; for (const q of engine.parts.fan.groups) { const c = q.clone(true), a = [], b = []; q.traverse((o) => a.push(o)); c.traverse((o) => b.push(o)); rf.add(c); a.forEach((o, i) => RF.push([o, b[i]])); } }
// lid: the piece of nacelle that is lifted off when the engine is opened (scene 3)
const lid = new THREE.Group(); E.add(lid); const lidM = [];
{ const o = [], q = [], N = 40; for (let i = 0; i <= N; i++) { const x = G.LIP + (G.NACEND - G.LIP) * i / N; o.push([x, G.nacOut(x)]); q.push([x, G.nacIn(x) + 0.002]); }
  const mW = new THREE.MeshStandardMaterial({ color: '#e6eaee', roughness: 0.38, metalness: 0.05, side: THREE.DoubleSide }), mI = new THREE.MeshStandardMaterial({ color: '#8f99a4', roughness: 0.7, side: THREE.DoubleSide }); lidM.push(mW, mI);
  lid.add(new THREE.Mesh(sweep(o, CUT_A[0], CUT_A[1], 110), mW), new THREE.Mesh(sweep(q, CUT_A[0], CUT_A[1], 110), mI)); }

// ---------------- air: camera-facing streaks between two points of the same streamline; colour by temperature
const NC = 2200, NB = 2600, NP = NC + NB, pr = prng(17), PT = Array.from({ length: NP }, (_, i) => ({ core: i < NC, u: pr(), f: pr(), a: pr() * TAU, s: 0.6 + 0.8 * pr() }));
const flowG = new THREE.InstancedBufferGeometry(); flowG.setAttribute('position', new THREE.Float32BufferAttribute([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, 1, 0], 3)); flowG.setIndex([0, 1, 2, 0, 2, 3]);
const aA = new THREE.InstancedBufferAttribute(new Float32Array(NP * 3), 3), aB = new THREE.InstancedBufferAttribute(new Float32Array(NP * 3), 3), aC = new THREE.InstancedBufferAttribute(new Float32Array(NP * 4), 4), aW = new THREE.InstancedBufferAttribute(new Float32Array(NP), 1);
for (const a of [aA, aB, aC, aW]) a.setUsage(THREE.DynamicDrawUsage); flowG.setAttribute('pa', aA); flowG.setAttribute('pb', aB); flowG.setAttribute('col', aC); flowG.setAttribute('wid', aW); flowG.instanceCount = NP;
// flames: purely additive in the studio; in the flight they also cover what is behind them, so many layers stay orange instead of adding up to yellow
const KO = { value: 0 }, FB = { blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor };
// under the dark blue title band (top 640 px) yellow would mix to lime: warm colours are pulled to orange there (flight only)
const WB = { value: 0 }, wbG = `uniform float wb; vec3 warm(vec3 c) { float y = 1920.0 - gl_FragCoord.y, a = wb * (1.0 - smoothstep(440.0, 760.0, y)); return c.r > 0.9 ? vec3(c.r, min(c.g, mix(c.g, 0.42, a)), min(c.b, mix(c.b, 0.12, a))) : c; }
`;
const PF = { value: 0 };   // 0 … 1: how far a solid part has faded in in front of the streaks (scenes 7, 8), see poseVeil
const NR = { value: 0 };   // 1 outside the nozzle: streaks close to the lens fade out
const flowM = new THREE.ShaderMaterial({ transparent: true, uniforms: { wb: WB, nr: NR }, side: THREE.DoubleSide, depthWrite: false, toneMapped: false,
  vertexShader: `attribute vec3 pa, pb; attribute vec4 col; attribute float wid; uniform float nr; varying vec4 vC; varying vec2 vQ; varying float vR;
    void main() { vec4 A = modelViewMatrix * vec4(pa, 1.0), B = modelViewMatrix * vec4(pb, 1.0); vec3 d = B.xyz - A.xyz; float L = length(d); vec3 mid = 0.5 * (A.xyz + B.xyz);
      vec3 dir = L > 1e-6 ? d / L : vec3(1.0, 0.0, 0.0); vec3 side = cross(dir, normalize(mid)); float sl = length(side); side = sl > 1e-4 ? side / sl : vec3(0.0, 1.0, 0.0);
      float w = max(wid * (1.0 - 0.45 * nr), 0.0011 * -mid.z); vec3 up = normalize(cross(side, normalize(mid))); float along = L * 0.5 * sl + w;
      vec3 p = mid + up * (position.x * 2.0 - 1.0) * along + side * position.y * w; vC = col; vR = along / w; vQ = vec2((position.x * 2.0 - 1.0) * vR, position.y);
      float near = smoothstep(mix(0.08, 0.30, nr), mix(0.35, 1.3, nr), -mid.z); vC.a *= near; gl_Position = projectionMatrix * vec4(p, 1.0); if (col.a < 0.004) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`,
  fragmentShader: wbG + `varying vec4 vC; varying vec2 vQ; varying float vR; void main() { float dx = max(abs(vQ.x) - (vR - 1.0), 0.0), r = length(vec2(dx, vQ.y)); float a = vC.a * (1.0 - smoothstep(0.35, 1.0, r)); if (a < 0.01) discard; gl_FragColor = vec4(warm(vC.rgb), a); }` });
const flow = new THREE.Mesh(flowG, flowM); flow.frustumCulled = false; flow.renderOrder = 5; E.add(flow);
// While a turbine fades in it already writes depth, so streaks and flames behind it would vanish in its first frame. They are therefore drawn in two shares:
// one before the part (the part then covers it little by little) and one after it (depth-tested); together they give exactly the normal strength where no part is.
const share2 = (m, first, add) => { const c = m.clone(); for (const k in m.uniforms) c.uniforms[k] = m.uniforms[k]; c.uniforms.pf = PF; c.fragmentShader = m.fragmentShader.replace('void main', 'uniform float pf; void main').replace(/}\s*$/, add ? ` gl_FragColor *= ${first ? '1.0 - pf' : 'pf'}; }` : ` gl_FragColor.a *= ${first ? '(1.0 - pf) / max(1.0 - pf * gl_FragColor.a, 1e-3)' : 'pf'}; }`); return c; };
const flowA = share2(flowM, true), flowB = share2(flowM, false), flow0 = new THREE.Mesh(flowG, flowA); flow0.frustumCulled = false; flow0.renderOrder = -2; flow0.visible = false; E.add(flow0);
const TC = [[0, [0.42, 0.74, 1.0]], [110, [0.62, 0.86, 1.0]], [350, [1.0, 0.93, 0.62]], [560, [1.0, 0.78, 0.36]], [1500, [1.0, 0.55, 0.16]], [3000, [1, 0.5, 0.1]]];
const tcol = (c) => { let i = 0; while (i < TC.length - 2 && c > TC[i + 1][0]) i++; const u = clamp((c - TC[i][0]) / (TC[i + 1][0] - TC[i][0])); return TC[i][1].map((v, k) => lerp(v, TC[i + 1][1][k], u)); };
const frac = (x) => x - Math.floor(x);
const swBy = (x) => 0.5 * clamp((x - 0.17) / 0.49), swCo = (x) => 0.42 * clamp((x - 0.17) / 0.4) + 0.3 * clamp((x - 0.95) / 0.5);
let jetK = 0;
function poseAir(t) {
  const ext = K.scene(t) === 10 ? sm(seg(t, 96.35, 96.95)) : 0; NR.value = ext;
  const q = K.air(t), tau = K.tau(t), take = K.inTake(t), st = K.STUDIO(K.scene(t)), fr = K.flow(t); flow.visible = q.core > 0 || q.by > 0; if (!flow.visible) return;
  const sc = K.scene(t), boost = sc === 3 ? 0.62 + 0.38 * sm(seg(t, T.in3, T.in3 + 0.3)) : 1, real = take ? sm(seg(t, 96.0, 98.4)) : 0, [xa, xb] = K.dom(t), dA = [G.TRC.tau(xa), G.TRB.tau(xa)], dL = [G.TRC.tau(xb) - dA[0], G.TRB.tau(xb) - dA[1]];
  // both streams get the true share of the flow: core particles per bypass particle = 1 : 5,1 (scenes 3, 9 and the take's outside part)
  const share = sc === 9 || sc === 3 || sc === 13 ? NB / dL[1] / 5.1 * dL[0] / NC : 1;
  for (let i = 0; i < NP; i++) {
    const p = PT[i], tr = p.core ? G.TRC : G.TRB, ci = p.core ? 0 : 1, tt = dA[ci] + frac(p.u + tau / dL[ci]) * dL[ci], x = tr.x(tt), lim = p.core ? q.rc : q.rb, dl = Math.max(0.018, fr * 0.055 * (1 - 0.45 * ext)), x0 = tr.x(Math.max(0, tt - dl));
    const rad = p.core ? G.rCore : G.rBy, sw = p.core ? swCo : swBy, a1 = p.a - sw(x), a0 = p.a - sw(x0), r1 = rad(x, p.f), r0 = rad(x0, p.f);
    aA.setXYZ(i, x0, r0 * Math.cos(a0), r0 * Math.sin(a0)); aB.setXYZ(i, x, r1 * Math.cos(a1), r1 * Math.sin(a1));
    let al = (p.core ? q.core : q.by) * clamp((lim - x) / 0.12) * clamp((x + 2.6) / 0.5) * clamp((8.6 - x) / 3.5);
    if (ext > 0 && i % 2) al *= 1 - ext;                                         // out of the nozzle: every second streak, and thinner (below)
    if (st) al *= clamp((x + 1.9) / 0.5); if (take && x > (p.core ? 3.0 : 2.2)) al *= 1 - jetK; if (take && x < -0.95) al *= 1 - real;
    if (take && (i * 7) % 15 < 11 && x < 0.3) al *= sm(seg(t, 79.9, 81.0));         // few, clearly separate streaks while the air rushes in
    if (sc === 3) al *= boost;
    al *= clamp((tt - dA[ci]) / 0.15) * clamp((dA[ci] + dL[ci] - tt) / 0.3); if (p.core && i / NC > share) al = 0; const c = p.core ? tcol(G.tempC(x)) : TC[0][1]; aC.setXYZW(i, c[0], c[1], c[2], al * 0.92); aW.setX(i, (x > 0.9 && x < 1.5 && p.core ? 0.0034 : 0.0052) * p.s * (st && x > 3.1 ? 1.4 : 1));
  }
  for (const a of [aA, aB, aC, aW]) a.needsUpdate = true;
}
// ---------------- flames: 20 jets behind the fuel nozzles (additive sprites moving rearward)
const NF = 20 * 34, fr0 = prng(8), FL = Array.from({ length: NF }, (_, i) => ({ k: i % 20, u: fr0(), dr: fr0() - 0.5, da: fr0() - 0.5, s: 0.7 + 0.6 * fr0() }));
const soft = canvasTex(64, 64, (g) => { const k = g.createRadialGradient(32, 32, 0, 32, 32, 32); k.addColorStop(0, 'rgba(255,255,255,1)'); k.addColorStop(0.35, 'rgba(255,255,255,.55)'); k.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = k; g.fillRect(0, 0, 64, 64); });
const flG = new THREE.InstancedBufferGeometry(); flG.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); flG.setIndex([0, 1, 2, 0, 2, 3]);
const fP = new THREE.InstancedBufferAttribute(new Float32Array(NF * 4), 4), fC = new THREE.InstancedBufferAttribute(new Float32Array(NF * 4), 4); flG.setAttribute('ps', fP); flG.setAttribute('col', fC); flG.instanceCount = NF;
const flM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, ...FB, toneMapped: false, uniforms: { map: { value: soft }, wb: WB, ko: KO }, vertexShader: 'attribute vec4 ps, col; varying vec4 vC; varying vec2 vU; void main() { vec4 c = modelViewMatrix * vec4(ps.xyz, 1.0); vC = col; vC.a *= smoothstep(0.012, 0.11, -c.z); vU = position.xy * 0.5 + 0.5; c.xy += position.xy * ps.w; gl_Position = projectionMatrix * c; }', fragmentShader: wbG + 'uniform float ko; uniform sampler2D map; varying vec4 vC; varying vec2 vU; void main() { float a = vC.a * texture2D(map, vU).a; gl_FragColor = vec4(warm(vC.rgb) * a, a * ko); }' });
const flames = new THREE.Mesh(flG, flM); flames.frustumCulled = false; flames.renderOrder = 6; E.add(flames);
const flA = share2(flM, true, true), flB = share2(flM, false, true), flames0 = new THREE.Mesh(flG, flA); flames0.frustumCulled = false; flames0.renderOrder = -1; flames0.visible = false; E.add(flames0);
function poseVeil(L) { let a = 1; for (const k in L) if (L[k].dw) a = Math.min(a, L[k].a); const on = a > 0.012 && a < 0.985; PF.value = a; flow0.visible = on && flow.visible; flames0.visible = on && flames.visible; flow.material = on ? flowB : flowM; flames.material = on ? flB : flM; }
// flame tongues for the flight: long additive ribbons around the camera, moving rearward to the first vanes
const NT = 520, tr0 = prng(44), TP = Array.from({ length: NT }, () => ({ u: tr0(), a: tr0() * TAU, f: tr0(), s: 0.6 + 0.8 * tr0(), c: tr0() }));
const tG = new THREE.InstancedBufferGeometry(); tG.setAttribute('position', flowG.attributes.position); tG.setIndex([0, 1, 2, 0, 2, 3]); const tA = [3, 3, 4, 1].map((n) => new THREE.InstancedBufferAttribute(new Float32Array(NT * n), n)); ['pa', 'pb', 'col', 'wid'].forEach((k, i) => tG.setAttribute(k, tA[i])); tG.instanceCount = NT;
const tM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, ...FB, uniforms: { wb: WB, ko: KO }, vertexShader: flowM.vertexShader.replace('smoothstep(mix(0.08, 0.30, nr), mix(0.35, 1.3, nr), -mid.z)', 'smoothstep(0.012, 0.075, -mid.z)'), fragmentShader: flowM.fragmentShader.replace('smoothstep(0.35, 1.0, r)', 'smoothstep(0.0, 1.0, r)').replace('vec4(warm(vC.rgb), a)', 'vec4(warm(vC.rgb) * a, a * ko)').replace('void main', 'uniform float ko; void main') });
const tongues = new THREE.Mesh(tG, tM); tongues.frustumCulled = false; tongues.renderOrder = 7; E.add(tongues);
function poseTongues(t) {
  const k = K.scene(t) === 10 ? sm(seg(t, 85.4, 86.8)) * (1 - sm(seg(t, 90.7, 91.6))) : 0; tongues.visible = k > 0.01; if (k <= 0.01) return;
  TP.forEach((p, i) => { const u = frac(p.u + t * 0.75 * (0.8 + 0.3 * p.s)), x = 1.545 + 0.25 * u, l = (0.03 + 0.05 * p.s) * (0.5 + 0.5 * u), x0 = x - l, R = (q) => G.rIn(q) + 0.012 + (G.rOut(q) - G.rIn(q) + 0.03) * p.f, w = 0.05 * Math.sin(9 * t * p.s + 40 * p.u), a = p.a + w * u, r1 = R(x) + 0.006 * Math.sin(14 * t * p.s + i), r0 = R(x0);
    tA[0].setXYZ(i, x0, r0 * Math.cos(p.a), r0 * Math.sin(p.a)); tA[1].setXYZ(i, x, r1 * Math.cos(a), r1 * Math.sin(a)); tA[2].setXYZW(i, 1, 0.36 + 0.24 * p.c, 0.05 + 0.16 * p.c * p.c, k * 0.52 * Math.sin(Math.PI * Math.min(1, u * 0.95 + 0.01)) ** 0.55); tA[3].setX(i, 0.0055 + 0.006 * p.s); });
  for (const a of tA) a.needsUpdate = true;
}
function poseFire(t) {
  const q = K.air(t); flames.visible = q.f > 0.01 && (!K.inTake(t) || (t > 81 && t < 95.2)) || q.spray > 0.01; fire.intensity = 0; if (!flames.visible) return;
  const w = 1.15 * t, sc = K.scene(t), st = K.STUDIO(sc), tk = K.inTake(t), camX = tk ? K.takeCam(t).loc[0] : 0, near = tk ? sm(seg(camX, 1.3, 1.5)) : 0, fA = tk ? (0.17 + 0.13 * near) * (1 - 0.8 * sm(seg(t, 90.7, 91.6))) : sc === 5 ? 0.34 : 0.26, inCut = (k) => { const a = (k + 0.5) * TAU / 20; return a > CUT_A[0] && a < CUT_A[1] + 0.05; };
  FL.forEach((p, i) => { if (!tk && i >= 320) { fC.setW(i, 0); fP.setW(i, 0); return; } const u = frac(p.u + w * (0.8 + 0.3 * p.s)), x = 1.566 + (tk ? 0.205 : 0.178) * u, rm = (G.rIn(x) + G.rOut(x)) / 2 - 0.004, h = (G.rOut(x) - G.rIn(x)), a = (p.k + 0.5) * TAU / 20 + p.da * (0.05 + 0.20 * u), r = rm + p.dr * h * (0.18 + 0.42 * u), g = Math.sin(Math.PI * Math.min(1, u * 1.04)) ** 0.6;
    if (q.spray > 0.01 && (q.f < 0.01 || i % (q.f < 0.5 ? 2 : 8) === 0)) { const u2 = 0.42 * u, x2 = 1.553 + 0.075 * u2 / 0.42, r2 = rm + p.dr * h * 0.6 * u, a2 = (p.k + 0.5) * TAU / 20 + p.da * 0.22 * u; fP.setXYZW(i, x2, r2 * Math.cos(a2), r2 * Math.sin(a2), 0.004 + 0.007 * u); fC.setXYZW(i, 0.75, 0.9, 1.0, inCut(p.k) ? 0 : 1.0 * q.spray * (1 - u) ** 0.5); return; }   // fuel: a fine pale mist from every nozzle before it burns
    fP.setXYZW(i, x, r * Math.cos(a), r * Math.sin(a), (0.011 + 0.026 * Math.sqrt(u)) * p.s * (1 - 0.35 * near)); const b = clamp(1 - u * 5), hot = tk ? near * (p.s > 1 ? 1 : 0) : 0; fC.setXYZW(i, lerp(1, 0.45, b), lerp(0.62 - 0.34 * u, 0.6, b) + 0.08 * hot, lerp(0.18 - 0.12 * u, 1, b) + 0.18 * hot, fA * g * (st && inCut(p.k) ? 0 : 1) * q.f); });
  fP.needsUpdate = fC.needsUpdate = true;
}
// ---------------- outside: the same soft jet behind both engines (streaks + faint cone), fading and narrowing rearward; speeds for display only
const JL = 17, NS2 = 420, sr = prng(31), SP = Array.from({ length: NS2 }, (_, i) => ({ u: sr(), a: sr() * TAU, f: Math.sqrt(sr()), core: i % 4 === 0, s: 0.6 + 0.8 * sr() }));
const taper = (d) => 1 - 0.55 * (d / JL), xJ = (c) => (c ? 3.0 : 2.3);
const coneM = (col, a) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, uniforms: { c: { value: new THREE.Vector3(...col) }, k: { value: 0 }, a: { value: a } }, vertexShader: 'varying vec3 n, p; varying float u; void main() { u = uv.y; n = normalize(normalMatrix * normal); vec4 q = modelViewMatrix * vec4(position, 1.0); p = q.xyz; gl_Position = projectionMatrix * q; }', fragmentShader: 'uniform vec3 c; uniform float k, a; varying vec3 n, p; varying float u; void main() { float f = abs(dot(normalize(n), normalize(-p))); float al = a * k * pow(f, 1.6) * pow(1.0 - u, 1.5) * smoothstep(0.0, 0.05, u); if (al < 0.003) discard; gl_FragColor = vec4(c, al); }' });
const coneG = (x0, r) => { const N = 24, M2 = 40, pos = [], nor = [], uv = [], idx = []; for (let i = 0; i <= N; i++) for (let j = 0; j <= M2; j++) { const d = JL * i / N, a = j / M2 * TAU, q = r * taper(d); pos.push(x0 + d, q * Math.cos(a), q * Math.sin(a)); nor.push(0, Math.cos(a), Math.sin(a)); uv.push(0, i / N); if (i < N && j < M2) { const k = i * (M2 + 1) + j; idx.push(k, k + 1, k + M2 + 1, k + 1, k + M2 + 2, k + M2 + 1); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); return g; };
const sG = new THREE.InstancedBufferGeometry(); sG.setAttribute('position', flowG.attributes.position); sG.setIndex([0, 1, 2, 0, 2, 3]); const sA = [3, 3, 4, 1].map((n) => new THREE.InstancedBufferAttribute(new Float32Array(NS2 * n), n)); ['pa', 'pb', 'col', 'wid'].forEach((k, i) => sG.setAttribute(k, sA[i])); sG.instanceCount = NS2;
const jetB = coneM([0.72, 0.90, 1.0], 0.36), jetC = coneM([1.0, 0.88, 0.68], 0.42), cgB = coneG(2.27, 0.74), cgC = coneG(3.12, 0.36), jets = [E, plane.right].map((par) => { const g = new THREE.Group(); for (const [ge, m, o] of [[cgB, jetB, 3], [cgC, jetC, 4], [sG, flowM, 5]]) { const q = new THREE.Mesh(ge, m); q.frustumCulled = false; q.renderOrder = o; g.add(q); } par.add(g); return g; });
function poseJets(t) {
  const sc = K.scene(t), k = sc === 15 ? 1 : sc === 10 ? sm(seg(t, 96.7, 97.15)) : sc === 1 ? (K.run(t) === K.RUN[2] ? 1 : 0.8) : sc === 13 ? lerp(0.45, 1, sm(seg(t, T.big13, T.big13 + 0.7))) : 0; for (const g of jets) g.visible = k > 0.01; jetB.uniforms.k.value = jetC.uniforms.k.value = k; if (k <= 0.01) return k;
  const far = sc === 15 ? 2.6 : lerp(1, 1.5, sm(seg(t, 99, 101)));                                     // a little wider when seen from afar, so that they stay visible
  const bk = sc === 10 ? 1 - sm(seg(t, 98.1, 98.9)) : 0;                                               // looking back along the jet: clearer, thin, reaching far behind
  SP.forEach((p, i) => { const L = JL - 1, d = frac(p.u + t * 13 / L) * L, d0 = Math.max(0, d - 1.5), x0 = xJ(p.core), r = (p.core ? 0.05 + 0.29 * p.f : 0.42 + 0.30 * p.f), c = p.core ? [1, 0.84, 0.55] : [0.60, 0.85, 1.0];
    sA[0].setXYZ(i, x0 + d0, r * taper(d0) * Math.cos(p.a), r * taper(d0) * Math.sin(p.a)); sA[1].setXYZ(i, x0 + d, r * taper(d) * Math.cos(p.a), r * taper(d) * Math.sin(p.a)); sA[2].setXYZW(i, ...c, k * (sc === 15 ? 0.85 : 0.55 + 0.45 * bk) * (1 - d / L) ** (1.4 - 0.9 * bk) * (i % 2 ? 1 - bk : 1) * clamp(d / 0.8)); sA[3].setX(i, 0.0065 * p.s * far * (1 + 0.25 * bk)); });
  for (const a of sA) a.needsUpdate = true; return k;
}
// ---------------- balloon air jet
const NJ = 420, jr = prng(23), JP = Array.from({ length: NJ }, () => ({ u: jr(), a: jr() * TAU, r: Math.sqrt(jr()), s: 0.6 + 0.8 * jr() }));
const jG = new THREE.InstancedBufferGeometry(); jG.setAttribute('position', flowG.attributes.position); jG.setIndex([0, 1, 2, 0, 2, 3]); const jA = [3, 3, 4, 1].map((n) => new THREE.InstancedBufferAttribute(new Float32Array(NJ * n), n)); ['pa', 'pb', 'col', 'wid'].forEach((k, i) => jG.setAttribute(k, jA[i])); jG.instanceCount = NJ;
const jM = flowM.clone(); jM.blending = THREE.NormalBlending; const jet = new THREE.Mesh(jG, jM); jet.frustumCulled = false; jet.renderOrder = 5; scene.add(jet);
const base = K.plane(20).piv;
function poseBalloon(t) {
  const on = K.scene(t) === 2; bal.g.visible = jet.visible = on; bal.peg.visible = on; if (!on) return;
  const b = K.balloon(t), neck = bal.setR(b.R); bal.g.position.set(b.x, b.y, 0); bal.g.rotation.z = b.rot;
  const nx = b.x + neck * Math.cos(b.rot), ny = b.y + neck * Math.sin(b.rot), uo = Math.max(0, t - T.release + 0.25), op = clamp(uo / 0.18);
  bal.pegs.forEach((h, i) => { const s = i ? -1 : 1; h.rotation.x = -s * 0.32 * op; h.children[0].position.y = s * (0.0085 + 0.012 * op); }); { const f = Math.max(0, t - T.release); const n0 = 0.12 + 1.18 * 0.27 + 0.052; bal.peg.position.set(n0 + 0.10 * f, -0.02 - 1.6 * f * f, 0.0 + 0.25 * f); bal.peg.rotation.set(1.2 * f, 0, -2.0 * f); }
  JP.forEach((p, i) => { const age = p.u, born = b.u - age * 0.62, k = clamp(born / 0.1), d = age * 1.05, sp = 0.024 + d * 0.17, q = (e) => { const D = Math.max(0, d - e), s2 = 0.024 + D * 0.17; return [nx + D, ny + s2 * p.r * Math.cos(p.a), s2 * p.r * Math.sin(p.a)]; }, c = frac(p.u + t * 1.6), dd = c * 1.05, s1 = 0.022 + dd * 0.17, d0 = Math.max(0, dd - 0.05), s0 = 0.022 + d0 * 0.17;
    const al = b.on * clamp((b.u - c * 0.62) / 0.1) * (1 - c) * 1.2; jA[0].setXYZ(i, nx + d0, ny + s0 * p.r * Math.cos(p.a), s0 * p.r * Math.sin(p.a)); jA[1].setXYZ(i, nx + dd, ny + s1 * p.r * Math.cos(p.a), s1 * p.r * Math.sin(p.a)); jA[2].setXYZW(i, 0.24, 0.58, 0.95, Math.min(0.75, al)); jA[3].setX(i, 0.0042 * p.s); });
  for (const a of jA) a.needsUpdate = true;
}

// ---------------- scene 9: six parcels of air, soft blue balls; the one that goes into the core turns orange and is seen through the closed cowl
const pcG = new THREE.SphereGeometry(1, 28, 18), pcM = (x) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: !x, toneMapped: false, uniforms: { c: { value: new THREE.Vector3() }, a: { value: 0 } }, vertexShader: 'varying vec3 n, p; void main() { n = normalize(normalMatrix * normal); vec4 q = modelViewMatrix * vec4(position, 1.0); p = q.xyz; gl_Position = projectionMatrix * q; }', fragmentShader: 'uniform vec3 c; uniform float a; varying vec3 n, p; void main() { float f = abs(dot(normalize(n), normalize(-p))); vec3 k = mix(c * 0.55, mix(c, vec3(1.0), 0.45), pow(f, 1.5)); gl_FragColor = vec4(k, a * smoothstep(0.0, 0.35, f)); }' });
const PC = Array.from({ length: 6 }, (_, i) => { const m = new THREE.Mesh(pcG, pcM(i === 5)); m.renderOrder = 8; m.frustumCulled = false; E.add(m); return m; });
function poseParcels(t) { const q = K.parcels(t); PC.forEach((m, i) => { m.visible = !!q; if (!q) return; const p = q[i]; m.position.set(...p.p); m.scale.setScalar(p.core && p.x > 0.3 ? lerp(0.105, 0.075, clamp((p.x - 0.3) / 0.6)) : 0.105); m.material.uniforms.c.value.set(...(p.core && p.x > 0.4 ? tcol(G.tempC(p.x)) : [0.36, 0.72, 1.0])); m.material.uniforms.a.value = 0.95 * p.a; }); }
// ---------------- the drive runs along the shaft as a bright band: turbine → compressor (scene 7), rear turbine → fan (scene 8)
const puM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false, uniforms: { c: { value: new THREE.Vector3() }, a: { value: 0 } }, vertexShader: 'varying vec3 n, p; varying float u; void main() { u = position.x; n = normalize(normalMatrix * normal); vec4 q = modelViewMatrix * vec4(position, 1.0); p = q.xyz; gl_Position = projectionMatrix * q; }', fragmentShader: 'uniform vec3 c; uniform float a; varying vec3 n, p; varying float u; void main() { gl_FragColor = vec4(c, a * exp(-9.0 * u * u) * pow(abs(dot(normalize(n), normalize(-p))), 1.2)); }' });
const pu = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 2, 48, 8, true).rotateZ(Math.PI / 2), puM); pu.renderOrder = 9; pu.frustumCulled = false; E.add(pu);
function posePulse(t) {
  const s = K.scene(t), D7 = [T.shaft7, T.comp7 + 0.35], D8 = [T.shaft8, T.end8 + 0.1], [a, b] = s === 8 ? D8 : D7; pu.visible = (s === 7 || s === 8) && t > a && t < b; if (!pu.visible) return;
  const u = seg(t, a, b), x = s === 8 ? lerp(2.15, 0.35, sm(u)) : lerp(1.83, 1.25, sm(u)), r = s === 8 ? 0.068 : 0.172; pu.position.set(x, 0, 0); pu.scale.set(s === 8 ? 0.34 : 0.2, r, r); puM.uniforms.c.value.set(...(s === 8 ? [0.5, 0.85, 1.0] : [1.0, 0.75, 0.4])); puM.uniforms.a.value = (s === 8 ? 0.6 : 0.42) * Math.sin(Math.PI * u) ** 0.6;
}
// ---------------- cooling air inside the hollow turbine blades: root → tip, out of the open tip, then swept away with the gas (rearward)
const HL = engine.rows.hollow, NK = 13, NQ = NK * 3 * 9, cr = prng(77), CP = Array.from({ length: NQ }, (_, i) => ({ k: Math.floor(i / 27), c: i % 3, u: (Math.floor(i / 3) % 9 + 0.7 * cr()) / 9, d: cr() - 0.5 }));
const kG = new THREE.InstancedBufferGeometry(); kG.setAttribute('position', flowG.attributes.position); kG.setIndex([0, 1, 2, 0, 2, 3]); const kA = [3, 3, 4, 1].map((n) => new THREE.InstancedBufferAttribute(new Float32Array(NQ * n), n)); ['pa', 'pb', 'col', 'wid'].forEach((k, i) => kG.setAttribute(k, kA[i])); kG.instanceCount = NQ;
const kM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, uniforms: { wb: WB, nr: { value: 0 } }, vertexShader: flowM.vertexShader.replace('smoothstep(mix(0.08, 0.30, nr), mix(0.35, 1.3, nr), -mid.z)', 'smoothstep(0.012, 0.05, -mid.z)').replace('0.0011 * -mid.z', '0.0004 * -mid.z'), fragmentShader: flowM.fragmentShader });
const cool = new THREE.Mesh(kG, kM); cool.frustumCulled = false; cool.renderOrder = 8; E.add(cool);
function poseCool(t) {
  const on = K.scene(t) === 10 && t > 88 && t < 97; engine.setHollow(on); const a = on ? sm(seg(t, T.cool10 - 0.2, T.cool10 + 0.3)) * (1 - sm(seg(t, 95.2, 95.8))) : 0; cool.visible = a > 0.01; if (!cool.visible) return;
  const dp = TAU / HL.n, th = K.th2(t), k0 = Math.round(th / dp) - (NK - 1) / 2, P0 = (p, f) => { const [r0, r1] = HL.ch[p.c]; const g = Math.min(1, f / 0.72), o = Math.max(0, f - 0.72) / 0.28; return [lerp(r0[0], r1[0], g) + 0.030 * o * o + 0.0015 * p.d, lerp(r0[1], r1[1], g) + 0.013 * o * (1 - 0.35 * o), lerp(r0[2], r1[2], g) + 0.02 * o * o * p.d]; };
  CP.forEach((p, i) => { const f = frac(p.u + 0.55 * t), A = P0(p, Math.max(0, f - 0.055)), B = P0(p, f), an = (k0 + p.k) * dp - th; kA[0].setXYZ(i, A[0], A[1] * Math.cos(A[2] + an), A[1] * Math.sin(A[2] + an)); kA[1].setXYZ(i, B[0], B[1] * Math.cos(B[2] + an), B[1] * Math.sin(B[2] + an)); kA[2].setXYZW(i, 0.55, 0.88, 1.0, a * clamp(f / 0.1) * clamp((1 - f) / 0.2)); kA[3].setX(i, 0.00075); });
  for (const q of kA) q.needsUpdate = true;
}

// ---------------- pose + render
const cam = new THREE.PerspectiveCamera(), v = new THREE.Vector3();
function GLR(t) {
  const s = K.scene(t), C = K.cams(t).main, P = K.plane(t), take = K.inTake(t), st = K.STUDIO(s), out = s === 1 || take, b2 = s === 2;
  // aircraft pose
  plane.g.visible = !b2; const org = K.a2w(P, [0, 0, 0]); plane.g.position.set(...org); plane.g.rotation.z = -P.pitch;
  for (const c of plane.g.children) if (c !== E) c.visible = out; plane.gear.visible = s === 1; plane.flap.visible = s === 1;
  world.w.visible = out; world.ground.visible = s === 1; world.air.visible = take; world.row.visible = s === 15; world.ground.userData.far.visible = s === 1;
  if (s === 1) { world.ground.position.x = Math.round((org[0] + 13) / world.PER) * world.PER; world.ground.userData.far.position.x = org[0]; plane.wheels.forEach((w, i) => { const nose = i >= 4, a = nose ? K.noseAng(t) : K.wheelAng(t); w.rotation.z = a; w.userData.bolts.visible = false; w.userData.mark.uniforms.bl.value = Math.min(6, (nose ? K.noseAng(t + 1 / 60) - K.noseAng(t - 1 / 60) : K.wheelAng(t + 1 / 60) - K.wheelAng(t - 1 / 60)) * 0.5); }); }
  if (take) { world.low.position.set(Math.round(org[0] / 3000) * 3000, 0, 0); for (const c of world.clouds) { const u = c.userData; c.position.set(org[0] - 3000 + (((u.x - org[0]) % 6000) + 6000) % 6000, 1500 + u.y, u.z); } }
  // engine parts
  const L = K.looks(t); engine.setCut(L.def); for (const k in L.tag) for (const g of engine.parts[k].groups) if (g.userData.tag) g.userData.on = g.userData.tag === L.tag[k];
  for (const k in engine.parts) { engine.setLook(k, L.L[k] || { vis: false }); const o = L.off[k] || 0; for (const g of engine.parts[k].groups) g.position.x = o; }
  engine.setSpin(K.th1(t), K.th2(t), K.rps(t), K.streak(t));
  { const l = L.L.lid; lid.visible = l && l.vis !== false && st; if (lid.visible) { const k = L.off.lidR || 0, m = (CUT_A[0] + CUT_A[1]) / 2; lid.position.set(0, Math.cos(m) * k, Math.sin(m) * k); for (const q of lidM) { q.transparent = l.a < 0.99; q.opacity = l.a; q.depthWrite = l.a > 0.5; } } }
  if (out) { plane.right.children[0].rotation.x = engine.rot.LP.rotation.x; for (const [a, b] of RF) { b.visible = a.visible; b.rotation.copy(a.rotation); b.position.copy(a.position); } }
  jetK = poseJets(t); poseAir(t); poseFire(t); poseTongues(t); poseBalloon(t); poseParcels(t); posePulse(t); poseCool(t); poseVeil(L.L);
  // look of the place
  table.visible = b2; sky.visible = out; stu.visible = st; room.visible = b2; for (const q of [sky, stu, room]) q.position.set(...C.pos);
  const inside = s === 10 ? sm(seg(t, 80.4, 81.6)) * (1 - sm(seg(t, 96.9, 97.6))) : 0;
  scene.environment = st ? envStu : envSky; scene.environmentIntensity = st ? 1.0 : lerp(b2 ? 0.8 : 0.9, 0.5, inside); hemi.intensity = st ? 1.0 : lerp(0.75, 0.35, inside); R.toneMappingExposure = st ? 1.12 : 1.0;
  scene.fog = out ? (s === 1 ? new THREE.Fog('#c9d8e3', 250, 2600) : new THREE.Fog('#c3d5e4', 3000, 16000)) : null;
  // sun
  const eng = K.e2w(P, [1.1, 0, 0]), sx = s === 1 ? org[0] + 16 : eng[0], tg = [sx, s === 1 ? 2 : eng[1], s === 1 ? 0 : eng[2]], ext = s === 1 || (take && t > 96.1) ? 26 : b2 ? 1.6 : 2.6, dir = st ? [-0.45, 0.8, 0.75] : b2 ? [-0.3, 1, 0.7] : [-0.45, 0.85, 0.55];
  if (b2) { tg[0] = -0.3; tg[1] = 0; tg[2] = 0; }
  sun.intensity = st ? 2.6 : 2.7; Object.assign(sun.shadow.camera, { left: -ext, right: ext, top: ext, bottom: -ext, near: 1, far: 140 }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.normalBias = ext > 10 ? 0.03 : 0.003; sun.target.position.set(...tg); sun.position.set(tg[0] + dir[0] * 60, tg[1] + dir[1] * 60, tg[2] + dir[2] * 60); sun.target.updateMatrixWorld(); R.shadowMap.needsUpdate = true;
  // camera
  cam.fov = C.fov; cam.aspect = 1080 / 1920; cam.near = C.near; cam.far = 24000;
  cam.position.set(...C.pos); cam.up.set(...C.up); cam.lookAt(...C.tgt); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  fill.position.set(...C.pos); fill.intensity = inside * (1 - 0.93 * sm(seg(t, 95.45, 96.0))) * (0.5 - 0.38 * (take ? sm(seg(t, 85.6, 87.1)) * (1 - sm(seg(t, 90.6, 91.4))) : 0)); fill.distance = 3;      // eased out before the bright casing lip passes close to the camera (it flared and went dark in one frame)
  if (flames.visible) { const m = st ? 0.9 : 0; const p = K.e2w(P, [1.66, 0.31 * Math.cos(m), 0.31 * Math.sin(m)]); fire.position.set(...p); fire.intensity = K.air(t).f * (st ? 0.22 : 0.10) * (1 + 0.08 * Math.sin(t * 23) + 0.06 * Math.sin(t * 37)); }
  WB.value = K.inTake(t) ? 1 : 0; KO.value = K.inTake(t) ? 0.85 : 0;
  R.render(scene, cam);
}
window.GLR = GLR; GLR(window.__clock ? window.__clock.t : 0); window.__glready = true;

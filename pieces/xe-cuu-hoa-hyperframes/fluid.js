// Water, fire, smoke, foam, hose. Everything is a formula of time: nothing is stored between frames, nothing ever moves against its own flow.
import * as THREE from 'three';
const K = window.CH, { V, clamp, lerp, sm, TAU } = K;
export const hash = (i, k = 0) => { let t = (i * 374761393 + k * 668265263) | 0; t = Math.imul(t ^ (t >>> 13), 1274126177); t ^= t >>> 16; return (t >>> 0) / 4294967296; };
const NOISE = `float h3(vec3 p){ p = fract(p*vec3(.1031,.11369,.13787)); p += dot(p, p.yzx+19.19); return fract((p.x+p.y)*p.z); }
float vn(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }`;
const TAIL = '\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n';
// water inside a tube: uv.x = metres along the flow, uv.y = angle. The pattern runs with the phase `ph`; only the part behind the front is drawn
export function flowMat(o = {}) {
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: o.dw ?? true, side: o.side ?? THREE.FrontSide, uniforms: { ph: { value: 0 }, fr: { value: 1e4 }, op: { value: o.op ?? 0.92 }, k: { value: o.k ?? 5 }, a: { value: new THREE.Color(o.a || '#0e5fa8') }, b: { value: new THREE.Color(o.b || '#bfe9ff') }, gl: { value: 0 }, mixA: { value: 0 }, mixS: { value: 1e4 } },
    vertexShader: 'varying vec2 u; varying vec3 n; varying vec3 e; void main(){ u = uv; n = normalize(normalMatrix*normal); vec4 q = modelViewMatrix*vec4(position,1.); e = normalize(-q.xyz); gl_Position = projectionMatrix*q; }',
    fragmentShader: `uniform float ph, fr, op, k, gl, mixA, mixS; uniform vec3 a, b; varying vec2 u; varying vec3 n; varying vec3 e; ${NOISE}
      void main(){ if (u.x > fr) discard; float an = u.y*6.28318; vec3 q = vec3((u.x-ph)*k, cos(an)*2.3, sin(an)*2.3); float s = vn(q)*.62 + vn(q*vec3(2.1,2.,2.))*.38; float f = pow(1.-abs(dot(normalize(n), e)), 2.);
      vec3 c = mix(a, b, smoothstep(.42,.86,s)*.85 + f*.35); c += gl*vec3(.10,.22,.30); float edge = smoothstep(fr-.10, fr, u.x); c = mix(c, vec3(.93,.98,1.), edge*.75); if (mixA > 0.) { float m = mixA*smoothstep(mixS, mixS+.25, u.x)*smoothstep(.45,.62, vn(q*vec3(.8,1.3,1.3)+7.)); c = mix(c, vec3(1.,.50,.08), m*.85); }
      c *= .55 + .55*clamp(n.y*.5+.6,0.,1.); gl_FragColor = vec4(c, op);${TAIL}}` });
}
// surface swept along a K.path: radius r(s) or [w,h](s); angles a0…a1 measured from the direction `open` turned away from the tangent
export function sweep(pa, rad, a0 = 0, a1 = TAU, n = 18, open = [-0.75, 0.35, 0.55], flip = false, s0 = 0) {
  const P = [], N = [], U = [], I = [], m = pa.p.length;
  let last = null;
  for (let j = 0; j < m; j++) { const c = pa.p[j], t = V.nrm(V.sub(pa.p[Math.min(m - 1, j + 1)], pa.p[Math.max(0, j - 1)])); let x = V.sub(open, V.mul(t, V.dot(open, t))); if (V.len(x) < 0.12 && last) x = V.sub(last, V.mul(t, V.dot(last, t))); x = V.nrm(x); last = x; const y = V.cross(t, x), s = pa.len * j / (m - 1), r = rad(s), rx = r.length ? r[0] : r, ry = r.length ? r[1] : r; for (let i = 0; i <= n; i++) { const a = lerp(a0, a1, i / n), co = Math.cos(a), si = Math.sin(a); for (let k = 0; k < 3; k++) { P.push(c[k] + x[k] * co * rx + y[k] * si * ry); N.push((x[k] * co / rx + y[k] * si / ry) * (flip ? -1 : 1) * Math.min(rx, ry)); } U.push(s0 + s, a / TAU); } }
  for (let j = 0; j < m - 1; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + 1, c = a + n + 1, d = c + 1; if (flip) I.push(a, c, b, b, c, d); else I.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.userData = { pa, n, open }; return g;
}
// ---------------------------------------------------------------- soft sprites: position, stretch along the speed, width, colour
export class Sprites {
  constructor(n, kind = 'drop', o = {}) {
    this.n = n; const g = this.g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    const A = (k) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(n * k), k); a.setUsage(THREE.DynamicDrawUsage); return a; }; this.p = A(3); this.v = A(3); this.c = A(4); this.w = A(2); g.setAttribute('ip', this.p); g.setAttribute('iv', this.v); g.setAttribute('ic', this.c); g.setAttribute('iw', this.w);
    const frag = { drop: 'float d = dot(u,u); if (d > 1.) discard; float a = (1.-d); a *= a; gl_FragColor = vec4(col.rgb, col.a*a);',
      smoke: 'float d = length(u); float q = vn(vec3(u*1.9+sd*17., sd*9. + tm*.25)) ; float a = smoothstep(1., .15, d + (q-.5)*.75); gl_FragColor = vec4(col.rgb*(.75+.5*q), col.a*a);',
      // a tongue of flame: wide at the foot, the noise only ever climbs
      flame: `float y = u.y*.5+.5; vec3 q = vec3(u.x*1.15+sd*31., y*1.35 - tm*(1.35+.4*sd), sd*11. + tm*.35); float f = vn(q)*.58 + vn(q*2.15)*.29 + vn(q*4.3)*.13; float sway = (vn(vec3(sd*13., y*1.2 - tm*1.1, 3.))-.5)*.9*y; float w = mix(.72, .08, pow(y,.80))*(.72+.5*vn(vec3(sd*7., y*2.6 - tm*1.5, 9.))); float body = 1. - smoothstep(w*.35, w+.22, abs(u.x - sway)); float h = body*(1.12 - y*.95) + (f-.52)*1.15*(.35+y); float i = smoothstep(.16,.80,h); if (i < .01) discard; float ed = smoothstep(1.,.55,abs(u.x))*smoothstep(1.,.72,y)*smoothstep(0.,.07,y); vec3 c = mix(vec3(.42,.03,.005), vec3(.86,.15,.01), smoothstep(.05,.42,i)); c = mix(c, vec3(1.,.40,.03), smoothstep(.36,.74,i)); c = mix(c, vec3(1.,.70,.20), smoothstep(.74,1.05,i)); gl_FragColor = vec4(c*(.95+.35*i), col.a*smoothstep(0.,.34,i)*(.86-.25*y)*ed);` }[kind];
    this.m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { tm: { value: 0 } }, blending: THREE.NormalBlending,
      vertexShader: `attribute vec3 ip; attribute vec3 iv; attribute vec4 ic; attribute vec2 iw; varying vec2 u; varying vec4 col; varying float sd; void main(){ u = position.xy; col = ic; sd = iw.y; vec4 c = modelViewMatrix*vec4(ip,1.); ${kind === 'flame' ? 'vec3 up = normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz); vec2 ax = normalize(up.xy); vec2 pe = vec2(ax.y,-ax.x); c.xy += pe*u.x*iw.x + ax*(u.y*.5+.5)*iv.y; c.z += .0;' : 'vec3 e = (modelViewMatrix*vec4(ip+iv*.5,1.)).xyz - (modelViewMatrix*vec4(ip-iv*.5,1.)).xyz; float l = length(e.xy); vec2 ax = l > 1e-5 ? e.xy/l : vec2(0.,1.); vec2 pe = vec2(ax.y,-ax.x); c.xy += pe*u.x*iw.x + ax*u.y*(iw.x + l*.5);'} gl_Position = projectionMatrix*c; }`,
      fragmentShader: `uniform float tm; varying vec2 u; varying vec4 col; varying float sd; ${NOISE} void main(){ if (col.a < .004) discard; ${frag}${TAIL}}` });
    this.mesh = new THREE.Mesh(g, this.m); this.mesh.frustumCulled = false; this.mesh.castShadow = false; if (o.order) this.mesh.renderOrder = o.order; this.k = 0;
  }
  begin(t = 0) { this.k = 0; this.m.uniforms.tm.value = t; }
  add(p, v, w, c, a, sd = 0) { if (this.k >= this.n || a < 0.004) return; const i = this.k++; this.p.setXYZ(i, p[0], p[1], p[2]); this.v.setXYZ(i, v[0], v[1], v[2]); this.w.setXY(i, w, sd); this.c.setXYZW(i, c[0], c[1], c[2], a); }
  end() { this.g.instanceCount = this.k; this.mesh.visible = this.k > 0; for (const a of [this.p, this.v, this.c, this.w]) a.needsUpdate = true; }
}
const WHITE = [0.86, 0.94, 1.0], BLUE = [0.50, 0.74, 0.93], FOAMC = [0.97, 0.97, 0.94];
// ---------------------------------------------------------------- a stream: solid core that frays, then drops. fog 0…1 opens it into a cone
// tr = K.traj; t0 = moment the first water left the nozzle; kind 'water' | 'foam'; tEnd = flight time to the target
export class Stream {
  constructor(parent, o = {}) { this.o = o; this.sp = new Sprites(o.n || 1500, 'drop', { order: 6 }); parent.add(this.sp.mesh); this.coreM = flowMat({ a: o.foam ? '#d9dcd6' : '#8fc4ea', b: '#ffffff', k: 0.6, op: 0.88 }); this.core = new THREE.Mesh(new THREE.BufferGeometry(), this.coreM); this.core.frustumCulled = false; this.core.renderOrder = 5; parent.add(this.core); }
  set(tr, t, t0, tEnd, fog = 0, r0 = 0.011, hit = null, k = 1) {
    const on = t > t0 && k > 0.01; this.core.visible = on && fog < 0.97; this.sp.begin(); if (!on) { this.sp.end(); return; }
    const age = t - t0, foam = this.o.foam, end = Math.min(tEnd, age);
    // core: first part of the flight, grows a little thicker and more ragged
    const cEnd = Math.min(end, tEnd * 0.80); if (this.core.visible && cEnd > 0.01) { const n = 26, pts = Array.from({ length: n + 1 }, (_, i) => tr.at(cEnd * i / n)), pa = { p: pts, len: V.len(tr.v) * cEnd }; this.core.geometry.dispose(); this.core.geometry = sweep(pa, (s) => { const u = s / (V.len(tr.v) * tEnd); return (r0 * (foam ? 1.5 : 1) + 0.085 * u * u + 0.02 * u) * (1 - 0.75 * sm((u - 0.50) / 0.30)) + 0.001; }, 0, TAU, 9); this.coreM.uniforms.ph.value = V.len(tr.v) * t; this.coreM.uniforms.op.value = 0.9 * (1 - sm(fog * 2.2)) * k; }
    const N = this.o.n || 1500, per = tEnd, rate = N * 0.82 / per, i0 = Math.floor((t - end) * rate), i1 = Math.floor(t * rate), ax = V.nrm(tr.v), sx = V.nrm(V.cross(ax, [0, 1, 0])), sy = V.cross(sx, ax);
    for (let i = i0; i < i1; i++) { const b = i / rate, s = t - b; if (s < 0 || s > end || b < t0) continue; const u = s / tEnd, h1 = hash(i, 1), h2 = hash(i, 2), h3 = hash(i, 3), a = h1 * TAU, q = Math.sqrt(h2);
      const open = fog * 0.72, sp = (0.010 + 0.012 * u + open * (0.94 + 0.06 * h3)) * q * (fog > 0.02 ? lerp(1, 0.55 + 0.45 / Math.max(q, 0.2) * 0.9, 0.6) : 1), sl = V.len(tr.v), fade = lerp(1, 0.42, fog);      // fog drops are braked by the air and travel less far
      const gs = s - (1 - fade) * s * s / (2 * tEnd) * 1.0, B = tr.at(gs), side = sl * gs * Math.tan(sp), p = [0, 1, 2].map((j) => B[j] + sx[j] * Math.cos(a) * side + sy[j] * Math.sin(a) * side), vv = tr.vel(gs), v = [0, 1, 2].map((j) => (vv[j] * (1 - (1 - fade) * u) + (sx[j] * Math.cos(a) + sy[j] * Math.sin(a)) * sl * Math.tan(sp)) / 30 * lerp(1.15, 0.42, fog));
      if (p[1] < 0.01) continue; const wd = (foam ? 0.030 + 0.045 * h3 : 0.008 + 0.014 * h3) * (0.45 + 1.5 * u) * lerp(1, 1.15, fog), f = foam ? FOAMC : h3 > 0.45 ? WHITE : BLUE; this.sp.add(p, v, wd, f, k * (foam ? 0.85 : lerp(0.62, 0.42, fog)) * (u < 0.05 && fog < 0.5 ? u * 20 : 1) * (u > 0.9 ? (1 - u) * 10 * 0.8 + 0.2 : 1)); }
    // fine mist inside the cone
    if (fog > 0.05) for (let i = 0; i < 260; i++) { const T = tEnd * 1.15, x0 = t / T + i / 260, c = Math.floor(x0), u = x0 - c, h = (q) => hash(i + c * 367, q), a = h(1) * TAU, q = Math.sqrt(h(2)) * 0.95, gs = u * tEnd * 0.62, B = tr.at(gs), side = V.len(tr.v) * gs * Math.tan(fog * 0.70 * q), p = [0, 1, 2].map((j) => B[j] + sx[j] * Math.cos(a) * side + sy[j] * Math.sin(a) * side); if (p[1] > 0.15) this.sp.add(p, [0, 0.001, 0], 0.10 + 0.75 * u, [0.90, 0.95, 1.0], 0.16 * fog * k * sm(u / 0.12) * sm((1 - u) / 0.4)); }
    // splash where it lands: drops thrown up and outwards, falling back
    if (hit && age > tEnd) { const c = tr.at(tEnd), m = 130; for (let i = 0; i < m; i++) { const T = 0.34 + 0.3 * hash(i, 5), n = Math.floor(t / T + hash(i, 6)), x = (t / T + hash(i, 6) - n) * T, a = hash(i + n * 131, 7) * TAU, w = (0.5 + 1.9 * hash(i + n * 131, 8)) * hit, vy = (1.0 + 2.2 * hash(i + n * 131, 9)) * hit, p = [c[0] + Math.cos(a) * w * x, c[1] + vy * x - 4.9 * x * x, c[2] + Math.sin(a) * w * x]; if (p[1] > 0.0) this.sp.add(p, [Math.cos(a) * w / 30, (vy - 9.8 * x) / 30, Math.sin(a) * w / 30], 0.014 + 0.018 * hash(i, 4), foam ? FOAMC : WHITE, 0.6 * k * sm((T - x) / 0.12)); } }
    this.sp.end();
  }
}
// ---------------------------------------------------------------- fire: list of feet {p, w, h, k}; smoke above
export class Fire {
  constructor(parent, n = 60, ns = 50) { this.sm = new Sprites(ns, 'smoke', { order: 2 }); this.fl = new Sprites(n, 'flame', { order: 3 }); parent.add(this.sm.mesh, this.fl.mesh); this.light = null; }
  set(list, t, cam, o = {}) {
    const d = (p) => V.len(V.sub(p, cam)), L = list.filter((q) => q.k > 0.01).sort((a, b) => d(b.p) - d(a.p));
    this.fl.begin(t); for (const q of L) this.fl.add(q.p, [0, q.h * (0.55 + 0.45 * q.k), 0], q.w * (0.6 + 0.4 * q.k), [1, 1, 1], sm(q.k * 1.6) * 0.92, q.s); this.fl.end();
    this.sm.begin(t); const S = o.smoke || []; const A = []; for (const q of S) for (let i = 0; i < q.n; i++) { const T = 4.2, x0 = t / T + i / q.n + hash(i, 21 + q.s), c = Math.floor(x0), x = x0 - c, r = hash(i + c * 57, 22 + q.s), a = r * TAU; A.push({ p: [q.p[0] + Math.cos(a) * q.r * 0.6 + 0.9 * x * x, q.p[1] + x * q.h, q.p[2] + Math.sin(a) * q.r * 0.6 + 1.3 * x * x], w: q.r * (0.5 + 1.5 * x), a: q.a * sm(x / 0.16) * sm((1 - x) / 0.55), s: r }); }
    A.sort((a, b) => d(b.p) - d(a.p)); const g = o.grey || 0.10; for (const q of A) this.sm.add(q.p, [0, 0.001, 0], q.w, [g, g, g * 1.06], q.a, q.s); this.sm.end();
  }
}
// ---------------------------------------------------------------- hose: lies flat, then the water front swells it. Cross-section keeps its girth
export function hoseGeo(pa, r, fr, s0 = 0, n = 16, held = []) {      // held: places where a hand closes round it, there it is bunched up
  const fill = (s) => { let k = sm((fr - s0 - s) / 0.55 + 0.15); for (const h of held) k = Math.max(k, 0.94 * sm(1.5 - Math.abs(s - h) / 0.14)); return k; };
  const flatW = r * Math.PI / 2 * 0.98, flatH = 0.007, seam = 0;
  void seam; const g = sweep(pa, (s) => { const k = fill(s); return [lerp(flatW, r, k), lerp(flatH, r, k)]; }, 0, TAU, n, [1, 0, 0.0]);
  // a flat hose rests on the ground: lower its middle line there
  const p = g.attributes.position, m = pa.p.length; for (let j = 0; j < m; j++) { const s = pa.len * j / (m - 1), k = fill(s), c = pa.p[j][1], low = 1 - clamp((c - 0.05) / 0.10), d = -(1 - k) * (c - flatH - 0.002) * low; for (let i = 0; i <= n; i++) p.setY(j * (n + 1) + i, p.getY(j * (n + 1) + i) + d); } return g;
}
// ---------------------------------------------------------------- box of water with a live surface h(x, z); near faces show the water body
export class WaterBox {
  constructor(parent, b, o = {}) { this.b = b; this.nx = o.nx || 4; this.nz = o.nz || 30; const { nx, nz } = this, c = (nx + 1) * (nz + 1), per = 2 * (nx + nz); this.g = new THREE.BufferGeometry(); this.pos = new Float32Array((c + per * 2 * 1) * 3); this.g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3)); const I = []; for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i; I.push(a, a + nx + 1, a + 1, a + 1, a + nx + 1, a + nx + 2); } const top = I.length; this.rim = []; for (let i = 0; i < nx; i++) this.rim.push([i, 0]); for (let j = 0; j < nz; j++) this.rim.push([nx, j]); for (let i = nx; i > 0; i--) this.rim.push([i, nz]); for (let j = nz; j > 0; j--) this.rim.push([0, j]); for (let k = 0; k < per; k++) { const q = (k + 1) % per, a = c + k * 2, e = c + q * 2; I.push(a, e, a + 1, e, e + 1, a + 1); }
    this.g.setIndex(I); this.g.addGroup(0, top, 0); this.g.addGroup(top, I.length - top, 1);
    this.mt = new THREE.MeshStandardMaterial({ color: o.top || '#7cc4ee', roughness: 0.12, metalness: 0.0, transparent: true, opacity: o.topA ?? 0.80, depthWrite: false, side: THREE.DoubleSide }); this.mb = new THREE.MeshStandardMaterial({ color: o.col || '#1b74bd', roughness: 0.25, transparent: true, opacity: o.op ?? 0.66, depthWrite: false, emissive: o.em || '#0b3f70', emissiveIntensity: 0.35 });
    this.mesh = new THREE.Mesh(this.g, [this.mt, this.mb]); this.mesh.frustumCulled = false; this.mesh.renderOrder = o.order ?? 1; parent.add(this.mesh); this.cc = c; }
  set(h, y0 = this.b.y0) { const { b, nx, nz, pos, cc } = this, X = (i) => lerp(b.x0, b.x1, i / nx), Z = (j) => lerp(b.z0, b.z1, j / nz); let q = 0; for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { pos[q++] = X(i); pos[q++] = Math.max(y0 + 0.002, h(X(i), Z(j))); pos[q++] = Z(j); } this.rim.forEach(([i, j], k) => { const o = (j * (nx + 1) + i) * 3, a = (cc + k * 2) * 3; pos[a] = pos[a + 3] = pos[o]; pos[a + 1] = pos[o + 1]; pos[a + 4] = y0; pos[a + 2] = pos[a + 5] = pos[o + 2]; }); this.g.attributes.position.needsUpdate = true; this.g.computeVertexNormals(); }
}

// Water, fire, smoke, foam, hose. Everything is a formula of time: nothing is stored between frames, nothing ever moves against its own flow.
import * as THREE from 'three';
const K = window.CH, { V, clamp, lerp, sm, TAU } = K;
export const hash = (i, k = 0) => { let t = (i * 374761393 + k * 668265263) | 0; t = Math.imul(t ^ (t >>> 13), 1274126177); t ^= t >>> 16; return (t >>> 0) / 4294967296; };
const NOISE = `float h3(vec3 p){ p = fract(p*vec3(.1031,.11369,.13787)); p += dot(p, p.yzx+19.19); return fract((p.x+p.y)*p.z); }
float vn(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }`;
const TAIL = '\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n';
// water inside a tube: uv.x = metres along the flow, uv.y = angle. The pattern runs with the phase `ph`; only the part behind the front is drawn
export function flowMat(o = {}) {
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: o.dw ?? true, side: o.side ?? THREE.FrontSide, uniforms: { ph: { value: 0 }, fr: { value: 1e4 }, op: { value: o.op ?? 0.92 }, k: { value: o.k ?? 5 }, a: { value: new THREE.Color(o.a || '#0e5fa8') }, b: { value: new THREE.Color(o.b || '#bfe9ff') }, gl: { value: 0 }, fe: { value: o.fe ?? 0 }, mixA: { value: 0 }, mixS: { value: 1e4 }, jn: { value: -1 }, ph2: { value: 0 } },
    vertexShader: 'varying vec2 u; varying vec3 n; varying vec3 e; void main(){ u = uv; n = normalize(normalMatrix*normal); vec4 q = modelViewMatrix*vec4(position,1.); e = normalize(-q.xyz); gl_Position = projectionMatrix*q; }',
    fragmentShader: `uniform float ph, fr, op, k, gl, mixA, mixS, fe, jn, ph2; uniform vec3 a, b; varying vec2 u; varying vec3 n; varying vec3 e; ${NOISE}
      void main(){ if (u.x > fr) discard; float an = u.y*6.28318; vec3 q = vec3((u.x-ph)*k, cos(an)*2.3, sin(an)*2.3); float s = vn(q)*.62 + vn(q*vec3(2.1,2.,2.))*.38; if (jn > 0.) { vec3 q2 = vec3((u.x-ph2)*k, q.yz); s = mix(vn(q2)*.62 + vn(q2*vec3(2.1,2.,2.))*.38, s, smoothstep(jn-.12, jn+.04, u.x)); } float f = pow(1.-abs(dot(normalize(n), e)), 2.);
      vec3 c = mix(a, b, smoothstep(.42,.86,s)*.85 + f*.35); c += gl*vec3(.10,.22,.30); float edge = smoothstep(fr-.10, fr, u.x); c = mix(c, vec3(.93,.98,1.), edge*.75); if (mixA > 0.) { float m = mixA*smoothstep(mixS, mixS+.25, u.x)*smoothstep(.60,.68, vn(vec3((u.x-ph)*1.5, cos(an)*3.4, sin(an)*3.4)+7.)); c = mix(c, vec3(1.,.50,.08), m*.85); }
      c *= .55 + .55*clamp(n.y*.5+.6,0.,1.); gl_FragColor = vec4(c, op*(fe > 0. ? smoothstep(0., fe, u.x)*(.72 + 1.0*pow(f, .6)) : 1.));${TAIL}}` });
}
// water drawn into an eye, seen from the front: a disc whose streaks turn clockwise (angle falls) while they run inwards; thinner over the nut (radius rn)
export function eyeMat(rn) {
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { tu: { value: 0 }, inn: { value: 0 }, op: { value: 0 }, rn: { value: rn }, a: { value: new THREE.Color('#0e5fa8') }, b: { value: new THREE.Color('#bfe9ff') } },
    vertexShader: 'varying vec2 p; void main(){ p = position.xy; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `uniform float tu, inn, op, rn; uniform vec3 a, b; varying vec2 p; ${NOISE}
      void main(){ float r = length(p), an = atan(p.y, p.x) + 6.28318*tu - 26.*r; vec3 q = vec3((r+inn)*22., cos(an)*1.9, sin(an)*1.9); float s = vn(q)*.62 + vn(q*vec3(2.1,2.,2.))*.38; vec3 c = mix(a, b, smoothstep(.42,.86,s)*.95 + .06);
      gl_FragColor = vec4(c, op*mix(.20, 1., smoothstep(rn*.45, rn*1.30, r)));${TAIL}}` });
}
// surface swept along a K.path: radius r(s) or [w,h](s); angles a0…a1 measured from the direction `open` turned away from the tangent
export function sweep(pa, rad, a0 = 0, a1 = TAU, n = 18, open0 = [-0.75, 0.35, 0.55], flip = false, s0 = 0) {      // open0: a direction, or a function of the arc length
  const P = [], N = [], U = [], I = [], m = pa.p.length;
  let last = null;
  for (let j = 0; j < m; j++) { const c = pa.p[j], t = V.nrm(V.sub(pa.p[Math.min(m - 1, j + 1)], pa.p[Math.max(0, j - 1)])), open = typeof open0 === 'function' ? open0(pa.len * j / (m - 1)) : open0; let x = V.sub(open, V.mul(t, V.dot(open, t))); if (V.len(x) < 0.12 && last) x = V.sub(last, V.mul(t, V.dot(last, t))); x = V.nrm(x); last = x; const y = V.cross(t, x), s = pa.len * j / (m - 1), r = rad(s), rx = r.length ? r[0] : r, ry = r.length ? r[1] : r; for (let i = 0; i <= n; i++) { const a = lerp(a0, a1, i / n), co = Math.cos(a), si = Math.sin(a); for (let k = 0; k < 3; k++) { P.push(c[k] + x[k] * co * rx + y[k] * si * ry); N.push((x[k] * co / rx + y[k] * si / ry) * (flip ? -1 : 1) * Math.min(rx, ry)); } U.push(s0 + s, a / TAU); } }
  for (let j = 0; j < m - 1; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + 1, c = a + n + 1, d = c + 1; if (flip) I.push(a, c, b, b, c, d); else I.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.userData = { pa, n, open: open0 }; return g;
}
// ---------------------------------------------------------------- soft sprites: position, stretch along the speed, width, colour
export class Sprites {
  constructor(n, kind = 'drop', o = {}) {
    this.n = n; const g = this.g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    const A = (k) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(n * k), k); a.setUsage(THREE.DynamicDrawUsage); return a; }; this.p = A(3); this.v = A(3); this.c = A(4); this.w = A(2); g.setAttribute('ip', this.p); g.setAttribute('iv', this.v); g.setAttribute('ic', this.c); g.setAttribute('iw', this.w);
    const frag = { drop: 'float d = dot(u,u); if (d > 1.) discard; float a = (1.-d); a *= a; gl_FragColor = vec4(col.rgb, col.a*a);',
      smoke: 'float d = length(u); float q = vn(vec3(u*1.9+sd*17., sd*9. + tm*.25)) ; float a = smoothstep(1., .15, d + (q-.5)*.75); gl_FragColor = vec4(col.rgb*(.75+.5*q), col.a*a);',
      // a lick of flame: domain-warped, soft tip, holes only in the upper half; the noise only ever climbs
      flame: `float y = u.y*.5+.5; float x = u.x + (vn(vec3(sd*13., y*1.9 - tm*1.7, tm*.3))-.5)*1.25*y + (vn(vec3(sd*29., y*5. - tm*3.1, 1.))-.5)*.40*y; float w = .60*pow(1.-y,.62)*(.60+.40*smoothstep(0.,.22,y)) + .05; float d = abs(x)/w; vec3 q = vec3(x*1.7+sd*31., y*2.7 - tm*2.3, sd*11. + tm*.45); float f = vn(q)*.56 + vn(q*2.1)*.29 + vn(q*4.2)*.15; float h = (1.-d)*.62 + (f-.5)*(.45+1.7*y) + .30 - .50*y; float i = smoothstep(-.04,.62,h)*smoothstep(1.,.62,abs(u.x))*smoothstep(1.,.66,y)*smoothstep(0.,.20,y); if (i < .01) discard; float heat = h + .42*(1.-y)*(1.-d); vec3 c = mix(vec3(.50,.035,.002), vec3(.88,.13,.004), smoothstep(.0,.42,heat)); c = mix(c, vec3(1.,.30,.015), smoothstep(.30,.80,heat)); c = mix(c, vec3(1.,.58,.12), smoothstep(.78,1.20,heat)); gl_FragColor = vec4(c, col.a*i);` }[kind];
    this.m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { tm: { value: 0 } }, blending: kind === 'flame' ? THREE.CustomBlending : THREE.NormalBlending, blendSrc: kind === 'flame' ? THREE.OneFactor : THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor,      // flames add up where they overlap: no outlines of single licks

      vertexShader: `attribute vec3 ip; attribute vec3 iv; attribute vec4 ic; attribute vec2 iw; varying vec2 u; varying vec4 col; varying float sd; void main(){ u = position.xy; col = ic; sd = iw.y; vec4 c = modelViewMatrix*vec4(ip,1.); ${kind === 'flame' ? 'vec3 up = normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz); vec2 ax = normalize(up.xy); vec2 pe = vec2(ax.y,-ax.x); c.xy += pe*u.x*iw.x + ax*(u.y*.5+.5)*iv.y; c.z += .0;' : 'vec3 e = (modelViewMatrix*vec4(ip+iv*.5,1.)).xyz - (modelViewMatrix*vec4(ip-iv*.5,1.)).xyz; float l = length(e.xy); vec2 ax = l > 1e-5 ? e.xy/l : vec2(0.,1.); vec2 pe = vec2(ax.y,-ax.x); c.xy += pe*u.x*iw.x + ax*u.y*(iw.x + l*.5);'} gl_Position = projectionMatrix*c; }`,
      fragmentShader: `uniform float tm; varying vec2 u; varying vec4 col; varying float sd; ${NOISE} void main(){ if (col.a < .004) discard; ${frag}${TAIL} ${kind === 'flame' ? 'gl_FragColor.rgb *= gl_FragColor.a * .72; gl_FragColor.a *= .66;' : ''} }` });
    this.mesh = new THREE.Mesh(g, this.m); this.mesh.frustumCulled = false; this.mesh.castShadow = false; if (o.order) this.mesh.renderOrder = o.order; this.k = 0;
  }
  begin(t = 0) { this.k = 0; this.m.uniforms.tm.value = t; }
  add(p, v, w, c, a, sd = 0) { if (this.k >= this.n || a < 0.004) return; const i = this.k++; this.p.setXYZ(i, p[0], p[1], p[2]); this.v.setXYZ(i, v[0], v[1], v[2]); this.w.setXY(i, w, sd); this.c.setXYZW(i, c[0], c[1], c[2], a); }
  end() { this.g.instanceCount = this.k; this.mesh.visible = this.k > 0; for (const a of [this.p, this.v, this.c, this.w]) a.needsUpdate = true; }
}
const WHITE = [0.86, 0.94, 1.0], BLUE = [0.50, 0.74, 0.93], FOAMC = [0.97, 0.97, 0.94];
// ---------------------------------------------------------------- a jet: clear solid core near the nozzle, roughens, tears into ropes and drops with distance; a veil of spray round it
// uv.x = metres from the nozzle, tl = whole length; the noise field travels with the phase, so the surface, the tears and the streaks only ever run away from the nozzle
function jetMat(o) {
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.FrontSide, uniforms: { ph: { value: 0 }, tl: { value: 10 }, op: { value: 1 }, amp: { value: o.amp }, veil: { value: o.veil || 0 }, a: { value: new THREE.Color(o.a) }, b: { value: new THREE.Color(o.b) }, fk: { value: o.fk } },
    vertexShader: `uniform float ph, tl, amp, fk; varying vec2 u; varying vec3 n; varying vec3 e; ${NOISE} void main(){ u = uv; float an = uv.y*6.28318, s = uv.x/tl; vec3 q = vec3((uv.x-ph)*fk, cos(an)*1.6, sin(an)*1.6); float r = (vn(q)-.5)*1.5 + (vn(q*2.3+5.)-.5)*.7; vec3 p = position + normal*r*amp*(.12 + s); n = normalize(normalMatrix*normal); vec4 c = modelViewMatrix*vec4(p,1.); e = normalize(-c.xyz); gl_Position = projectionMatrix*c; }`,
    fragmentShader: `uniform float ph, tl, op, veil, fk; uniform vec3 a, b; varying vec2 u; varying vec3 n; varying vec3 e; ${NOISE}
      void main(){ float s = u.x/tl, an = u.y*6.28318; vec3 r = vec3(cos(an), sin(an), 0.); vec3 q = vec3((u.x-ph)*fk, r.x*2.2, r.y*2.2); float g = vn(q)*.55 + vn(q*vec3(1.9,2.3,2.3)+3.)*.30 + vn(q*vec3(3.7,4.4,4.4)+9.)*.15; float fc = abs(dot(normalize(n), e));
      float tear = mix(-.25, .66, smoothstep(.10, .95, s)) + veil*.16; float al = smoothstep(tear, tear+.20, g) * smoothstep(0., mix(.18,.85,max(s,veil)), fc); float st = smoothstep(.44,.66,g); vec3 c = mix(a, b, clamp(st*.85 + .55*s + .35*pow(1.-fc,2.), 0., 1.)); c *= .80 + .28*clamp(n.y*.5+.5,0.,1.); gl_FragColor = vec4(c, op*al*mix(mix(.80,.95,st), .34, veil)*(1.-smoothstep(.90,1.,s)*.6));${TAIL}}` });
}
// cone of fog: nested thin walls of streaks that run outwards
function coneMat() {
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ph: { value: 0 }, op: { value: 0 } },
    vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `uniform float ph, op; varying vec2 u; ${NOISE} void main(){ float an = u.y*6.28318; vec3 q = vec3(u.x*3.2-ph, cos(an)*9., sin(an)*9.); float f = vn(q)*.6 + vn(q*vec3(2.,2.4,2.4))*.4; float al = smoothstep(.22,.80,f)*smoothstep(0.,.05,u.x)*(1.-smoothstep(.45,1.,u.x)); gl_FragColor = vec4(vec3(.90,.95,1.), op*al*mix(1.25,.55,u.x));${TAIL}}` });
}
export const FOGR = { half: 0.64, reach: 3.3, T: 0.85 };      // half angle (rad), how far the drops get, flight time
// tr = K.traj; t0 = moment the first water left the nozzle; tEnd = flight time to the target; fogAt(time) 0…1 opens the jet: a drop keeps the opening it was born with
const FOAMS = [[1, 1, 0.98], [0.93, 0.93, 0.90], [0.74, 0.76, 0.75], [0.60, 0.63, 0.64]];
export class Stream {
  constructor(parent, o = {}) { this.o = o; this.sp = new Sprites(o.n || 1500, 'drop', { order: 6 }); parent.add(this.sp.mesh); const f = o.foam;
    this.cM = jetMat({ a: f ? '#7d8583' : '#4f93c6', b: f ? '#fffdf6' : '#f2fbff', amp: f ? 0.085 : 0.045, fk: f ? 1.5 : 1.1 }); this.vM = jetMat({ a: f ? '#c2c5bd' : '#a9d2ec', b: '#ffffff', amp: f ? 0.14 : 0.09, fk: f ? 1.3 : 0.9, veil: 1 });
    [this.core, this.veil] = [this.cM, this.vM].map((m, i) => { const q = new THREE.Mesh(new THREE.BufferGeometry(), m); q.frustumCulled = false; q.renderOrder = 5 - i * 0.5; parent.add(q); return q; });
    if (o.fog) { this.kM = coneMat(); this.cone = new THREE.Mesh(new THREE.BufferGeometry(), this.kM); this.cone.frustumCulled = false; this.cone.renderOrder = 5; parent.add(this.cone); const Q = [], U = [], I = [], na = 40, nr = 16; for (let w = 0; w < 5; w++) for (let j = 0; j <= nr; j++) for (let i = 0; i <= na; i++) { Q.push(0, 0, 0); U.push(j / nr, i / na + w * 0.37); if (j < nr && i < na) { const a = w * (nr + 1) * (na + 1) + j * (na + 1) + i; I.push(a, a + 1, a + na + 1, a + 1, a + na + 2, a + na + 1); } } const g = this.cone.geometry; g.setAttribute('position', new THREE.Float32BufferAttribute(Q, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); } }
  set(tr, t, t0, tEnd, fogAt = null, r0 = 0.011, hit = null, k = 1, big = null) {      // big: long thick jet of the roof gun, seen from far: { core, veil, drop, side }
    const on = t > t0 && k > 0.01, foam = this.o.foam, fog = fogAt ? fogAt(t) : 0; this.core.visible = this.veil.visible = on && fog < 0.5; if (this.cone) this.cone.visible = on && fog > 0.02; this.sp.begin(); if (!on) { this.sp.end(); return; }
    const age = t - t0, sl = V.len(tr.v), end = Math.min(tEnd, age), ax = V.nrm(tr.v), sx = V.nrm(V.cross(ax, [0, 1, 0])), sy = V.cross(sx, ax), LT = sl * tEnd, gk = clamp(LT / 15, 0.45, 1);
    if (this.core.visible && end > 0.01) { const n = 44, pts = Array.from({ length: n + 1 }, (_, i) => tr.at(end * i / n)), pa = { p: pts, len: sl * end }, tip = (s) => sm((sl * end - s) / 0.5 + 0.02); [[this.core, this.cM, 1, (foam ? 0.085 : 0.030) * gk], [this.veil, this.vM, 1.9, (foam ? 0.15 : 0.13) * gk]].forEach(([m, M, w, gr]) => { m.geometry.dispose(); M.uniforms.amp.value = big ? [0.30, 0.55][w > 1 ? 1 : 0] : foam ? [0.085, 0.14][w > 1 ? 1 : 0] : [0.045, 0.09][w > 1 ? 1 : 0]; if (big) { gr = w > 1 ? big.veil : big.core; M.uniforms.a.value.set(w > 1 ? '#dcebf4' : '#b9dbef'); } m.geometry = sweep(pa, (s) => (r0 * (foam ? 1.35 : 1) * w + gr * (s / LT) ** 1.15) * (age < tEnd ? tip(s) : 1) + 0.0006, 0, TAU, 14); M.uniforms.ph.value = sl * 0.45 * t; M.uniforms.tl.value = LT * (big ? (w > 1 ? 1.25 : 1.7) : 1); M.uniforms.op.value = (1 - sm(fog * 2.6)) * k; }); }
    const fx0 = fogAt && fogAt(t) > 0.005, per = fx0 ? Math.max(tEnd, FOGR.T) : tEnd, N = fx0 || big ? this.o.n : Math.min(this.o.n || 1500, 1800), rate = N * 0.92 / per, i0 = Math.floor((t - Math.min(per, age)) * rate), i1 = Math.floor(t * rate);
    for (let i = i0; i < i1; i++) { const b = i / rate, s = t - b; if (s < 0 || b < t0) continue; const h1 = hash(i, 1), h2 = hash(i, 2), h3 = hash(i, 3), a = h1 * TAU, ca = Math.cos(a), sa = Math.sin(a), f = fx0 ? fogAt(b) : 0;
      if (f > 0.01) { if (s > FOGR.T) continue; const q = s / FOGR.T, K2 = 2.3, g = (1 - Math.exp(-K2 * q)) / (1 - Math.exp(-K2)), R = lerp(9, FOGR.reach, Math.pow(f, 0.3)) * (0.72 + 0.36 * h3), th = FOGR.half * f * Math.pow(h2, 0.42), d = [0, 1, 2].map((j) => ax[j] * Math.cos(th) + (sx[j] * ca + sy[j] * sa) * Math.sin(th)), sp = R * K2 * Math.exp(-K2 * q) / (1 - Math.exp(-K2)) / FOGR.T, p = V.add(tr.p, V.mul(d, R * g)); p[1] -= 1.9 * s * s; if (p[1] < 0.01) continue;
        this.sp.add(p, V.mul(d, Math.min(0.13, sp / 30 * 0.55)), 0.0045 + 0.0065 * h3 * (0.5 + q), h3 > 0.4 ? WHITE : BLUE, 0.80 * k * sm(q / 0.04) * sm((1 - q) / 0.35)); continue; }
      if (fx0 && f <= 0.01 && s > tEnd) continue; if (s > end) continue;
      // drops torn off the core: more of them, and further out, the longer the flight
      const u = s / tEnd; if (h2 > 0.18 + 1.1 * u) continue; const B = tr.at(s), side = (r0 + (big ? big.side : (foam ? 0.10 : 0.13) * gk) * u) * Math.pow(hash(i, 4), 0.6) * (foam ? 1.25 + 1.1 * u * (hash(i, 6) > 0.7) : 1.25), p = [0, 1, 2].map((j) => B[j] + (sx[j] * ca + sy[j] * sa) * side), v = V.mul(tr.vel(s), (big ? 0.75 : foam ? 0.35 : 0.55) / 30); if (big) p[1] -= big.sag * u * u * hash(i, 4) * hash(i, 9); if (p[1] < 0.01) continue;
      this.sp.add(p, v, big ? big.drop * (0.25 + 1.0 * h3 * h3) * (0.35 + u) : foam ? 0.007 + 0.034 * h3 * h3 * (0.4 + u) : 0.0035 + 0.0085 * h3 * (0.5 + u), foam ? FOAMS[Math.floor(hash(i, 5) * 4)] : h3 > 0.45 ? WHITE : BLUE, k * (foam ? 0.85 : 0.72) * sm(u / 0.10) * (1 - sm(fog * 3))); }
    if (this.cone && this.cone.visible) { const P = this.cone.geometry.attributes.position, na = 40, nr = 16; let c = 0; for (let w = 0; w < 5; w++) { const th = FOGR.half * fog * [0.30, 0.52, 0.72, 0.88, 1.0][w]; for (let j = 0; j <= nr; j++) { const x = j / nr, R = FOGR.reach * x; for (let i = 0; i <= na; i++) { const a = i / na * TAU, l = R * Math.cos(th), q = R * Math.sin(th), co = Math.cos(a) * q, si = Math.sin(a) * q; P.setXYZ(c++, tr.p[0] + ax[0] * l + sx[0] * co + sy[0] * si, Math.max(0.012, tr.p[1] + ax[1] * l + sx[1] * co + sy[1] * si - 0.62 * x * x), tr.p[2] + ax[2] * l + sx[2] * co + sy[2] * si); } } } P.needsUpdate = true; this.kM.uniforms.ph.value = t * 9; this.kM.uniforms.op.value = 0.30 * sm(fog * 1.2) * k; }
    // splash where it lands: drops thrown up and outwards, falling back
    if (hit && age > tEnd) { const c = tr.end ? tr.end(tEnd) : tr.at(tEnd), m = foam ? 70 : 220, B3 = big ? big.hit : 1; for (let i = 0; i < m; i++) { const T = 0.30 + 0.3 * hash(i, 5), x0 = t / T + hash(i, 6), n = Math.floor(x0), x = (x0 - n) * T, a = hash(i + n * 131, 7) * TAU, w = (0.4 + 2.1 * hash(i + n * 131, 8)) * hit, vy = (0.8 + 2.6 * hash(i + n * 131, 9)) * hit, p = [c[0] + Math.cos(a) * w * x, c[1] + vy * x - 4.9 * x * x, c[2] + Math.sin(a) * w * x]; if (p[1] > 0.0) this.sp.add(p, [Math.cos(a) * w / 40, (vy - 9.8 * x) / 40, Math.sin(a) * w / 40], ((foam ? 0.016 : 0.007) + 0.012 * hash(i, 4)) * B3, foam ? FOAMC : WHITE, 0.75 * k * sm((T - x) / 0.12)); } }
    this.sp.end();
  }
}
// ---------------------------------------------------------------- fire: list of feet {p, w, h, k}; smoke above
export class Fire {
  constructor(parent, n = 60, ns = 50) { this.sm = new Sprites(ns, 'smoke', { order: 2 }); this.fl = new Sprites(n, 'flame', { order: 3 }); parent.add(this.sm.mesh, this.fl.mesh); this.light = null; }
  set(list, t, cam, o = {}) {
    const d = (p) => V.len(V.sub(p, cam)), L = list.filter((q) => q.k > 0.01).sort((a, b) => d(b.p) - d(a.p));
    this.fl.begin(t); for (const q of L) { const fk = (q.s || 0) * 97, fl = 0.80 + 0.20 * Math.sin(t * 5.1 + fk) * Math.sin(t * 3.3 + fk * 1.7) + 0.10 * Math.sin(t * 11 + fk * 2.3); this.fl.add(q.p, [0, q.h * fl * (0.55 + 0.45 * q.k), 0], q.w * (0.6 + 0.4 * q.k), [1, 1, 1], sm(q.k * 1.6) * 0.92, q.s); } this.fl.end();
    this.sm.begin(t); const S = o.smoke || []; const A = []; for (const q of S) for (let i = 0; i < q.n; i++) { const T = 4.2, x0 = t / T + i / q.n + hash(i, 21 + q.s), c = Math.floor(x0), x = x0 - c, r = hash(i + c * 57, 22 + q.s), a = r * TAU; A.push({ p: [q.p[0] + Math.cos(a) * q.r * 0.6 + 0.9 * x * x, q.p[1] + x * q.h, q.p[2] + Math.sin(a) * q.r * 0.6 + 1.3 * x * x], w: q.r * (0.5 + 1.5 * x), a: q.a * sm(x / 0.16) * sm((1 - x) / 0.55), s: r, g: q.g }); }
    A.sort((a, b) => d(b.p) - d(a.p)); const g = o.grey || 0.10; for (const q of A) this.sm.add(q.p, [0, 0.001, 0], q.w, q.g ? [q.g, q.g, q.g] : [g, g, g * 1.06], q.a, q.s); this.sm.end();
  }
}
// ---------------------------------------------------------------- hose: lies flat, then the water front swells it. Cross-section keeps its girth
export function hoseGeo(pa, r, fr, s0 = 0, n = 16, held = []) {      // held: places where a hand closes round it, there it is bunched up
  const fill = (s) => { let k = sm((fr - s0 - s) / 0.42 + 0.15); for (const h of held) k = Math.max(k, 0.94 * sm(1.5 - Math.abs(s - h) / 0.14)); return k; };
  const flatW = r * 0.56 /* real: 1.57 r; drawn narrower, so that the filled part is plainly the thicker one from every side */, flatH = 0.007, seam = 0;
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

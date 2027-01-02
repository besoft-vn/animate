// Soft streaks (water jets, air): billboards between two points.
import * as THREE from 'three';
const mat = () => new THREE.ShaderMaterial({ transparent: true, side: THREE.DoubleSide, forceSinglePass: true, depthWrite: false, toneMapped: false,
  vertexShader: `attribute vec3 pa, pb; attribute vec4 col; attribute float wid; varying vec4 vC; varying vec2 vQ;
    void main() { vec4 A = modelViewMatrix * vec4(pa, 1.0), B = modelViewMatrix * vec4(pb, 1.0); vec3 d = B.xyz - A.xyz; float L = length(d); vec3 mid = 0.5 * (A.xyz + B.xyz);
      vec3 dir = L > 1e-6 ? d / L : vec3(1.0, 0.0, 0.0); vec3 side = cross(dir, normalize(mid)); float sl = length(side); side = sl > 1e-4 ? side / sl : vec3(0.0, 1.0, 0.0);
      float w = max(wid, 0.0009 * -mid.z); vec3 up = normalize(cross(side, normalize(mid))); float along = L * 0.5 * sl;
      vec3 p = mid + up * (position.x * 2.0 - 1.0) * along + side * position.y * w; vC = col; vQ = position.xy;
      gl_Position = projectionMatrix * vec4(p, 1.0); if (col.a < 0.004 || mid.z > -0.05) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`,
  fragmentShader: `varying vec4 vC; varying vec2 vQ; void main() { float a = vC.a * (1.0 - smoothstep(0.35, 1.0, abs(vQ.y))); if (a < 0.01) discard; gl_FragColor = vec4(vC.rgb, a); }` });
export class Ribbons { constructor(parent, n, order = 5) { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); this.A = [3, 3, 4, 1].map((k) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(n * k), k); a.setUsage(THREE.DynamicDrawUsage); return a; }); ['pa', 'pb', 'col', 'wid'].forEach((k, i) => g.setAttribute(k, this.A[i])); g.instanceCount = 0; this.n = n; this.g = g; this.m = new THREE.Mesh(g, mat()); this.m.frustumCulled = false; this.m.renderOrder = order; parent.add(this.m); this.i = 0; }
  begin() { this.i = 0; } add(a, b, c, al, w) { if (this.i >= this.n || al < 0.004) return; const i = this.i++; this.A[0].setXYZ(i, ...a); this.A[1].setXYZ(i, ...b); this.A[2].setXYZW(i, c[0], c[1], c[2], al); this.A[3].setX(i, w); } end() { this.g.instanceCount = this.i; this.m.visible = this.i > 0; for (const a of this.A) a.needsUpdate = true; } }

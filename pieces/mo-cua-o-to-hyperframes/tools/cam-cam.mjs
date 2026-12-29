import fs from 'node:fs'; import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../vx-time.js', import.meta.url),'utf8'));
const K=globalThis.VX; const [a,b,st]=process.argv.slice(2).map(Number);
const f=(p)=>p[2]<0.3?'  behind  ':`${p[0].toFixed(0).padStart(5)},${p[1].toFixed(0).padStart(5)}`;
for(let t=a;t<=b+1e-6;t+=st){const c=K.cams(t).main,s=K.state(t);const P=(v,h)=>K.project(c,[v.x,(v.y||0)+h,v.z]);
console.log(t.toFixed(2),'bike',f(P(s.bike,1)),'car',f(P(s.car,0.8)),'truck',f(P(s.truck,1.5)),'camY',(c.pos[1]-(s.bike.y||0)).toFixed(1), 'fov',c.fov.toFixed(0));}

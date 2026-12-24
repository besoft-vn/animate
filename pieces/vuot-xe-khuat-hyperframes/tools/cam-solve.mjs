// usage: node solve.mjs '<json spec>'  spec: {t, fov, guess:{pos,tgt}, pts:[[obj,h,sx,sy]], w:regularization}
import fs from 'node:fs'; import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../vx-time.js', import.meta.url),'utf8'));
const K=globalThis.VX; const sp=JSON.parse(process.argv[2]);
const tk=K.TAKES.find(k=>sp.t>=k.t0&&sp.t<k.t1)||K.TAKES[K.TAKES.length-1];
const F=K.smoothFrame(sp.t,tk), st=K.state(sp.t);
const W=sp.pts.map(([o,h,x,y])=>{if(Array.isArray(o)) return [o,x,y]; const v=st[o];const dz=sp.dz||0;return [[v.x,(v.y||0)+h,v.z],x,y];});
const cost=(x)=>{const c={pos:K.toWorld(F,x.slice(0,3)),tgt:K.toWorld(F,x.slice(3,6)),up:[0,1,0],fov:sp.fov,vp:[0,0,1080,1920]};let e=0;
 for(const [p,sx,sy] of W){const q=K.project(c,p); if(q[2]<0.5) e+=1e7; else e+=(q[0]-sx)**2+(q[1]-sy)**2;}
 const g=[...sp.guess.pos,...sp.guess.tgt]; for(let i=0;i<3;i++) e+=(sp.w??200)*(x[i]-g[i])**2; return e;};
let x=[...sp.guess.pos,...sp.guess.tgt], best=cost(x);
for(let step=4;step>0.005;step*=0.7){let imp=true;while(imp){imp=false;for(let i=0;i<6;i++)for(const s of[-1,1]){const y=x.slice();y[i]+=s*step;const c=cost(y);if(c<best){best=c;x=y;imp=true;}}}}
const c={pos:K.toWorld(F,x.slice(0,3)),tgt:K.toWorld(F,x.slice(3,6)),up:[0,1,0],fov:sp.fov,vp:[0,0,1080,1920]};
console.log(JSON.stringify(x.map(v=>+v.toFixed(2))), W.map(([p])=>K.project(c,p).slice(0,2).map(v=>v.toFixed(0)).join(',')).join(' | '));

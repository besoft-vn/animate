import fs from 'node:fs'; import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../vx-time.js', import.meta.url),'utf8'));
const K=globalThis.VX;
const inBox=(p,v,hx,hz,h,m=0.3)=>{const dx=p[0]-v.x,dz=p[2]-v.z,c=Math.cos(v.a),s=Math.sin(v.a);const lx=dx*c-dz*s,lz=dx*s+dz*c;return Math.abs(lx)<hx+m&&Math.abs(lz)<hz+m&&p[1]<(v.y||0)+h+m;};
for(let t=0;t<79;t+=0.05){const C=K.cams(t),p=C.main.pos,st=K.state(t);const issues=[];
 if(inBox(p,st.truck,0.98,2.95,3.0))issues.push('truck');
 if(inBox(p,st.car,0.87,2.2,1.5))issues.push('car');
 if(!C.eye&&inBox(p,st.bike,0.4,1.0,1.75,0.15))issues.push('bike');
 const gy=st.road==='B'?Math.max(K.yB(-p[2]),0):0; if(p[1]<gy+0.35&&!(st.road==='B'&&Math.abs(p[0]-1500)>9))issues.push('ground '+(p[1]-gy).toFixed(2));
 if(st.road==='A'){const r=Math.hypot(p[0]-K.RA.C[0],p[2]-K.RA.C[1]);if(r<K.RA.HILL_R0+1&&p[1]<17)issues.push('hill r'+r.toFixed(1));}
 if(issues.length)console.log(t.toFixed(2),issues.join(','));}

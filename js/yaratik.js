// ---------- Yontma araçları ----------
const KC=new Map(),C_=h=>{let c=KC.get(h);if(!c)KC.set(h,c=new THREE.Color(h));return c};
const add3=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],nrm=a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]},crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dt3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
// loft: halkalardan geçen yüzey. halka=[x,y,z,genişlik,yükseklik]; f(t,n,p) renk verir
let KES=true; // keskin: yüzeyler yontulmuş düzlemlerden oluşur; o.y verilirse yumuşak kalır
function loft(b,rs,o){const K=rs.length-1,kes=KES&&!o.y,sg=kes?Math.min(o.seg||8,o.seg>9?8:o.seg>6?7:o.seg||7):(o.seg||9),n=kes?Math.max(K,Math.min(o.n||K*2,Math.max(K*2,o.nk||0))):(o.n||K*3),S0=o.s||[1,0,0],ex=2/(o.e||2),c0=o.c&&C_(o.c),W=o.ow??b.ow,yum=kes?.42:1;
 const at=t=>{const q=clamp(t,0,1)*K,i=Math.min(K-1,Math.floor(q)),u=q-i,a=rs[Math.max(0,i-1)],p=rs[i],c=rs[i+1],d=rs[Math.min(K,i+2)],r=[];for(let j=0;j<5;j++){const v=.5*((2*p[j])+(c[j]-a[j])*u+(2*a[j]-5*p[j]+4*c[j]-d[j])*u*u+(3*p[j]-a[j]-3*c[j]+d[j])*u*u*u),l=p[j]+(c[j]-p[j])*u,z=l+(v-l)*yum;r.push(j>2?Math.max(z,.001):z)}return r};
 const fr=t=>{const a=at(t-.015),c=at(t+.015),T=nrm([c[0]-a[0],c[1]-a[1],c[2]-a[2]]);let S=add3(S0,T,-dt3(S0,T));if(Math.hypot(...S)<.05)S=add3([0,0,1],T,-T[2]);S=nrm(S);return[T,S,crs(T,S)]};
 const pw=v=>Math.sign(v)*Math.pow(Math.abs(v),ex);
 const pt=(t,an)=>{const r=at(t),[T,S,N]=fr(t),c=pw(Math.cos(an)),s=pw(Math.sin(an)),p=add3(add3(r,S,c*r[3]),N,s*r[4]);return{p:[p[0],p[1],p[2]],T,S,N,r}};
 const u0=o.u0??.6,u1=o.u1??.6,RG=[],ring=(t,k,e)=>{const r=at(t),[T,S,N]=fr(t),mx=Math.max(r[3],r[4]),row=[];for(let i=0;i<=sg;i++){const a=i/sg*6.28318+(o.rot??(kes?Math.PI/sg:0)),ca=Math.cos(a),sa=Math.sin(a),c=pw(ca),s=pw(sa);let p=add3(add3(r,S,c*r[3]*k),N,s*r[4]*k);p=add3(p,T,e*mx);let m=nrm(add3(add3([0,0,0],S,ca/Math.max(r[3],.02)),N,sa/Math.max(r[4],.02)));if(e)m=nrm(add3(m,T,Math.sign(e)*(1.8-k)));row.push([p,m,a])}RG.push([row,t])};
 ring(0,.02,-u0);ring(0,.7,-u0*.7);for(let j=0;j<=n;j++)ring(j/n,1,0);ring(1,.7,u1*.7);ring(1,.02,u1);
 const put=(p,m,s,c)=>{_v.set(p[0],p[1],p[2]).applyMatrix4(b.m);_n.set(m[0],m[1],m[2]).transformDirection(b.m);b.p.push(_v.x,_v.y,_v.z);b.n.push(_n.x,_n.y,_n.z);b.sn.push(s[0],s[1],s[2]);b.c.push(c.r,c.g,c.b);b.w.push(W);b.k++};
 if(!kes){const k0=b.k,w=sg+1;for(const[row,t]of RG)for(const[p,m,a]of row)put(p,m,m,o.f?o.f(t,m,p,a):c0);for(let j=0;j<RG.length-1;j++)for(let i=0;i<sg;i++){const a=k0+j*w+i;b.i.push(a,a+1,a+w,a+1,a+w+1,a+w)}}
 else for(let j=0;j<RG.length-1;j++){const[A,ta]=RG[j],[B,tb]=RG[j+1],t=(ta+tb)/2;for(let i=0;i<sg;i++){const q=[A[i],A[i+1],B[i+1],B[i]],d1=add3(q[2][0],q[0][0],-1),d2=add3(q[3][0],q[1][0],-1);const ms=nrm([0,1,2].map(z=>q[0][1][z]+q[1][1][z]+q[2][1][z]+q[3][1][z]));let nn=crs(d1,d2);if(Math.hypot(...nn)<1e-9)nn=ms;nn=nrm(nn);const cp=[0,1,2].map(z=>(q[0][0][z]+q[1][0][z]+q[2][0][z]+q[3][0][z])/4),cl=o.f?o.f(t,ms,cp,(A[i][2]+A[i+1][2])/2):c0,k=b.k;for(const v of q)put(v[0],nn,v[1],cl);b.i.push(k,k+1,k+3,k+1,k+2,k+3)}}
 return pt}
// bıçak: boynuz, kürk tutamı, tüy, pençe, alev dili. en: genişlik yönü
function bicak(b,p,d,L,w,o={}){if(w*(o.th??.35)<.0085&&!o.y)o={...o,y:1};d=nrm(d);const bd=o.bend||[0,0,0],th=o.th??.35,s=o.s||(Math.abs(d[0])>.8?[0,0,1]:[1,0,0]),c=C_(o.c),c2=C_(o.c2||o.c),rs=[];const pr=o.pr||[1,.92,.62,.05];pr.forEach((q,i)=>{const t=i/(pr.length-1);rs.push([p[0]+d[0]*L*t+bd[0]*L*t*t,p[1]+d[1]*L*t+bd[1]*L*t*t,p[2]+d[2]*L*t+bd[2]*L*t*t,w*q,w*q*th])});
 loft(b,rs,{seg:4,rot:0,n:o.n||4,nk:o.n,s,u0:.2,u1:.1,f:t=>t>(o.kes??.6)?c2:c,ow:o.ow,e:o.e,y:o.y})}
// yüzeye çizilen düz şekil (göz, maske, dövme)
function cizim(b,O,U,V,N,pts,col,off){const c=C_(col),k=b.k,ek=(u,v)=>{const p=add3(add3(add3(O,U,u),V,v),N,off);_v.set(...p).applyMatrix4(b.m);b.p.push(_v.x,_v.y,_v.z);b.n.push(N[0],N[1],N[2]);b.sn.push(N[0],N[1],N[2]);b.c.push(c.r,c.g,c.b);b.w.push(0);b.k++};let a=0;pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length];a+=p[0]*q[1]-q[0]*p[1]});const f=dt3(crs(U,V),N)*a>0;const m=pts.reduce((s,p)=>[s[0]+p[0]/pts.length,s[1]+p[1]/pts.length],[0,0]);ek(...m);pts.forEach(p=>ek(...p));for(let i=0;i<pts.length;i++){const x=k+1+i,y=k+1+(i+1)%pts.length;f?b.i.push(k,x,y):b.i.push(k,y,x)}}
const elips=(x,y,rx,ry,n=12)=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*6.283)*rx,y+Math.sin(i/n*6.283)*ry]);

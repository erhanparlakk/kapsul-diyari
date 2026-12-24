// ---------- Canlı motoru: yumuşak birleşen hacimlerden tek parça, kemikli yaratık yüzeyi ----------
const lr3=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t],SAAT={value:0};
const isle=(h,fn)=>{const o={};new THREE.Color(h).getHSL(o);const r=fn(o.h*360,o.s,o.l);return hsl(r[0],r[1],r[2])};
// hacimlerin uzaklığı: s.t=0 elipsoit, 1 koni gövde. s.h koni üstündeki yer
function uzk(s,x,y,z){if(s.t){let X=x-s.a[0],Y=y-s.a[1],Z=z-s.a[2];X/=s.w;const q=s.d;let h=(X*q[0]+Y*q[1]+Z*q[2])/s.L2;h=h<0?0:h>1?1:h;s.h=h;X-=q[0]*h;Y-=q[1]*h;Z-=q[2]*h;return(Math.sqrt(X*X+Y*Y+Z*Z)-(s.ra+(s.rb-s.ra)*h))*(s.w<1?s.w:1)}
 let X=x-s.c[0],Y=y-s.c[1],Z=z-s.c[2];if(s.rz){const a=X*s.cz+Y*s.sz;Y=-X*s.sz+Y*s.cz;X=a}if(s.rx){const a=Y*s.cx+Z*s.sx;Z=-Y*s.sx+Z*s.cx;Y=a}const r=s.r,a=X/r[0],b=Y/r[1],c=Z/r[2],k0=Math.sqrt(a*a+b*b+c*c);if(k0<1e-4)return-Math.min(...r);const A=a/r[0],B=b/r[1],C=c/r[2];return k0*(k0-1)/Math.sqrt(A*A+B*B+C*C)}
const smn=(a,b,k)=>{const h=k-Math.abs(a-b);return h>0?Math.min(a,b)-h*h/(4*k):Math.min(a,b)};
const alan=(S,x,y,z)=>{let f=9;for(let i=0;i<S.length;i++)f=smn(f,uzk(S[i],x,y,z),S[i].y);return f};
// yüzey ağı (surface nets), sonra gerçek yüzeye oturtma
function yuzeyAg(S,hh){const lo=[9e9,9e9,9e9],hi=[-9e9,-9e9,-9e9];for(const s of S){const m=s.y+hh*2,b=s.bb=s.t?[0,1,2].map(i=>[Math.min(s.a[i]-s.ra*(i?1:s.w),s.b[i]-s.rb*(i?1:s.w))-m,Math.max(s.a[i]+s.ra*(i?1:s.w),s.b[i]+s.rb*(i?1:s.w))+m]):(()=>{const R=s.rx||s.rz?Math.max(...s.r):0;return[0,1,2].map(i=>[s.c[i]-(R||s.r[i])-m,s.c[i]+(R||s.r[i])+m])})();for(let i=0;i<3;i++){lo[i]=Math.min(lo[i],b[i][0]);hi[i]=Math.max(hi[i],b[i][1])}}
 const N=[0,1,2].map(i=>Math.ceil((hi[i]-lo[i])/hh)+2),nx=N[0],nxy=N[0]*N[1],F=new Float32Array(nxy*N[2]).fill(9);
 for(const s of S){const g=[0,1,2].map(i=>[Math.max(0,Math.floor((s.bb[i][0]-lo[i])/hh)),Math.min(N[i]-1,Math.ceil((s.bb[i][1]-lo[i])/hh))]);for(let k=g[2][0];k<=g[2][1];k++)for(let j=g[1][0];j<=g[1][1];j++){let q=k*nxy+j*nx+g[0][0];for(let i=g[0][0];i<=g[0][1];i++,q++)F[q]=smn(F[q],uzk(s,lo[0]+i*hh,lo[1]+j*hh,lo[2]+k*hh),s.y)}}
 const V=new Int32Array(F.length).fill(-1),p=[],ix=[],E=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]],of=[0,1,nx,nx+1,nxy,nxy+1,nxy+nx,nxy+nx+1],v=new Float32Array(8);
 for(let k=0;k<N[2]-1;k++)for(let j=0;j<N[1]-1;j++)for(let i=0;i<nx-1;i++){const q=k*nxy+j*nx+i;let m=0;for(let e=0;e<8;e++){v[e]=F[q+of[e]];if(v[e]<0)m|=1<<e}if(!m||m===255)continue;let x=0,y=0,z=0,n=0;for(const[a,b]of E){if((v[a]<0)===(v[b]<0))continue;const t=v[a]/(v[a]-v[b]);x+=(a&1)+((b&1)-(a&1))*t;y+=(a>>1&1)+((b>>1&1)-(a>>1&1))*t;z+=(a>>2)+((b>>2)-(a>>2))*t;n++}V[q]=p.length/3;p.push(lo[0]+(i+x/n)*hh,lo[1]+(j+y/n)*hh,lo[2]+(k+z/n)*hh)}
 const dq=(a,b,c,d,t)=>{if(a<0||b<0||c<0||d<0)return;t?ix.push(a,c,b,a,d,c):ix.push(a,b,c,a,c,d)};
 for(let k=1;k<N[2]-1;k++)for(let j=1;j<N[1]-1;j++)for(let i=1;i<nx-1;i++){const q=k*nxy+j*nx+i,a=F[q]<0;if(a!==F[q+1]<0)dq(V[q],V[q-nx],V[q-nx-nxy],V[q-nxy],!a);if(a!==F[q+nx]<0)dq(V[q],V[q-nxy],V[q-nxy-1],V[q-1],!a);if(a!==F[q+nxy]<0)dq(V[q],V[q-1],V[q-1-nx],V[q-nx],!a)}
 return{p,ix}}
class Can{
 constructor(){this.dolu=new Set();this.K=[];this.S=[];this.B=new Bld();this.E=[];this.T=[];this.Fl=[];this.Y=[];this.A={sirt:[],omuz:[],bilek:[],kulak:[],ayak:[]};this.gr=0}
 kem(ad,pa,p,o={}){this.K.push({ad,pa,p:[...p],...o});return this.K.length-1}
 e(k,c,r,o={}){this.S.push({t:0,k,c,r:Array.isArray(r)?r:[r,r,r],y:o.y??.09,z:o.z||0,rx:o.rx||0,rz:o.rz||0,cx:Math.cos(o.rx||0),sx:Math.sin(o.rx||0),cz:Math.cos(o.rz||0),sz:Math.sin(o.rz||0),bl:o.bl,gr:this.gr,ks:o.ks});return this}
 u(k,a,ra,b,rb,o={}){const w=o.w||1,d=[(b[0]-a[0])/w,b[1]-a[1],b[2]-a[2]];this.S.push({t:1,k,k2:o.k2,a,b,ra,rb,w,d,L2:d[0]*d[0]+d[1]*d[1]+d[2]*d[2]+1e-9,y:o.y??.08,z:o.z||0,z2:o.z2,bl:o.bl,gr:this.gr,ks:o.ks});return this}
 // ek parça: kat 1 katı, 2 ışıklı, 3 kumaş/yumuşak. fl=[kök, ölçü]: dalgalanma
 ek(k,kat,f,fl){const n0=this.B.k;f(this.B);if(fl){_v.set(...fl[0]).applyMatrix4(this.B.m);fl=[[_v.x,_v.y,_v.z],fl[1]/this.B.m.getMaxScaleOnAxis()]}for(let i=n0;i<this.B.k;i++){this.E.push(k);this.T.push(kat);if(fl){const p=this.B.p;this.Fl.push(Math.min(1.4,Math.hypot(p[i*3]-fl[0][0],p[i*3+1]-fl[0][1],p[i*3+2]-fl[0][2])*fl[1]))}else this.Fl.push(0)}return this}
 bic(k,kat,p,d,L,w,o={}){return this.ek(k,kat,b=>bicak(b,p,d,L,w,{y:1,n:5,...o}),o.fl?[p,o.fl/L]:null)}
 boru(k,kat,pts,ra,rb,o={}){const n=pts.length-1,c1=C_(o.c),c2=C_(o.c2||o.c);return this.ek(k,kat,b=>loft(b,pts.map((p,i)=>{const t=i/n,r=(o.pr?o.pr(t):1)*lerp(ra,rb,t);return[...p,r,r*(o.th||1)]}),{y:1,seg:o.seg||8,n:o.n||n*3,u0:o.u0??.5,u1:o.u1??.5,s:o.s,f:t=>(o.st?Math.floor(t*o.st)%2:t>(o.kes??.7))?c2:c1}),o.fl?[pts[0],o.fl]:null)}
 sek(k,kat,g,c,p,s,r=[0,0,0],c2){s=Array.isArray(s)?s:[s,s,s];if(g===G.sph&&Math.max(...s)*this.B.m.getMaxScaleOnAxis()<.062)g=G.lo;return this.ek(k,kat,b=>b.add(g,c,p[0],p[1],p[2],s[0],s[1],s[2],r[0],r[1],r[2],c2))}
 k_(ad){const i=this.K.findIndex(k=>k.ad===ad);return i<0?null:i}
 // geometriyi topla
 kur(hh){const P=this.P,pos=[],nor=[],zon=[],col=[],si=[],sw=[],ek=[],ix=[],mc=C_(P.main);
  for(const gr of new Set(this.S.map(s=>s.gr))){const S=this.S.filter(s=>s.gr===gr),m=yuzeyAg(S,gr?hh*.75:hh),n=m.p.length/3,k0=pos.length/3;
   for(let i=0;i<n;i++){let x=m.p[i*3],y=m.p[i*3+1],z=m.p[i*3+2];const Y=S.filter(s=>uzk(s,x,y,z)<s.y+hh*1.8),e=hh*.4;let g=[0,1,0];
    for(let r=0;r<3;r++){const a=alan(Y,x+e,y-e,z-e),b=alan(Y,x-e,y-e,z+e),c=alan(Y,x-e,y+e,z-e),d=alan(Y,x+e,y+e,z+e);g=[a-b-c+d,-a-b+c+d,-a+b-c+d];const l=Math.hypot(...g)||1;g=[g[0]/l,g[1]/l,g[2]/l];if(r<2){const f=clamp(alan(Y,x,y,z),-hh,hh);x-=g[0]*f;y-=g[1]*f;z-=g[2]*f}}
    const D=[9,9,9,9,9],W=new Map();let dm=9,bl=0,bw=0;const ds=Y.map(s=>[s,uzk(s,x,y,z),s.h]);for(const q of ds)dm=Math.min(dm,q[1]);
    for(const[s,d,h]of ds){if(s.z2){const L=Math.sqrt(s.L2),u=(h-s.z2[1])*L;D[s.z]=Math.min(D[s.z],d+Math.max(0,u));D[s.z2[0]]=Math.min(D[s.z2[0]],d+Math.max(0,-u))}else D[s.z]=Math.min(D[s.z],d);const w=Math.exp(-(d-dm)*(s.ks||15));if(w>.02){if(s.k2!=null){const t=h*h*(3-2*h);W.set(s.k,(W.get(s.k)||0)+w*(1-t));W.set(s.k2,(W.get(s.k2)||0)+w*t)}else W.set(s.k,(W.get(s.k)||0)+w)}const w2=w*w;bw+=w2;bl+=w2*(s.bl?(g[0]*s.bl[0]+g[1]*s.bl[1]+g[2]*s.bl[2]-(s.bl[3]??.4)):-.7)}
    const f=j=>{let o=9;for(let q=0;q<5;q++)if(q!==j)o=Math.min(o,D[q]);return clamp(o-D[j],-.4,.4)};const w=[...W].sort((a,b)=>b[1]-a[1]).slice(0,4),t=w.reduce((a,b)=>a+b[1],0);while(w.length<4)w.push([0,0]);
    pos.push(x,y,z);nor.push(...g);zon.push(f(1),f(2),Math.max(f(4),bl/bw*.2),f(3));if(gr&&g[1]>.55){col.push(.62,.12,.17);ek.push(1,.0,0)}else{col.push(mc.r,mc.g,mc.b);ek.push(0,1,0)}for(const q of w){si.push(q[0]);sw.push(q[1]/t)}}
   for(const i of m.ix)ix.push(i+k0)}
  const B=this.B,k0=pos.length/3;for(let i=0;i<B.k;i++){si.push(this.E[i],0,0,0);sw.push(1,0,0,0);zon.push(-1,-1,-1,-1);ek.push(this.T[i],this.T[i]===2?0:.8,this.Fl[i])}for(const v of B.p)pos.push(v);for(const v of B.n)nor.push(v);for(const v of B.c)col.push(v);for(const i of B.i)ix.push(i+k0);
  const G0=new THREE.BufferGeometry(),A=(n,a,k)=>G0.setAttribute(n,new THREE.Float32BufferAttribute(a,k));A('position',pos,3);A('normal',nor,3);A('color',col,3);A('zon',zon,4);A('ek',ek,3);A('skinWeight',sw,4);G0.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(si,4));G0.setIndex(ix);G0.computeBoundingBox();G0.computeBoundingSphere();G0.boundingSphere.radius*=1.5;return G0}
 // yüzeye oturan çizim yaması (göz, ağız)
 yama(tur,O,N,sx,sy,n=8,uz=1){N=nrm(N);let V=nrm(add3([0,1,0],N,-N[1])),U=crs(V,N);this.Y.push({tur,O,N,U,V,sx,sy,n,uz})}
 yuzGeo(kb){const dr=[],p=[],no=[],uv=[],ty=[],ix=[],S=this.S,o=this.K[kb].p;for(const y of this.Y){const k0=p.length/3,n=y.n;for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const u=i/n*2-1,v=j/n*2-1;let q=add3(add3(add3(y.O,y.U,u*y.sx),y.V,v*y.sy),y.N,y.uz),t=0,en=9,ei=y.uz;for(let r=0;r<26&&t<y.uz*2;r++){const d=alan(S,q[0]-y.N[0]*t,q[1]-y.N[1]*t,q[2]-y.N[2]*t);if(d<en){en=d;ei=t}if(d<.002)break;t+=Math.max(d*.9,.003)}q=add3(q,y.N,-ei+.006);const e=.02,g=nrm([alan(S,q[0]+e,q[1],q[2])-alan(S,q[0]-e,q[1],q[2]),alan(S,q[0],q[1]+e,q[2])-alan(S,q[0],q[1]-e,q[2]),alan(S,q[0],q[1],q[2]+e)-alan(S,q[0],q[1],q[2]-e)]);p.push(q[0]-o[0],q[1]-o[1],q[2]-o[2]);dr.push(en>.02?1e9:ei);no.push(...g);uv.push(u*1.55,v*1.55);ty.push(y.tur)}
   for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=k0+j*(n+1)+i,F=(...v)=>{const d=v.map(x=>dr[x]);if(Math.max(...d)-Math.min(...d)<y.sx/n*4.2&&d[0]<1e8)ix.push(...v)};F(a,a+1,a+n+2);F(a,a+n+2,a+n+1)}}
  const G0=new THREE.BufferGeometry(),A=(m,a,k)=>G0.setAttribute(m,new THREE.Float32BufferAttribute(a,k));A('position',p,3);A('normal',no,3);A('uv2v',uv,2);A('tur',ty,1);G0.setIndex(ix);return G0}}
// ---------- deri ----------
const DES=['duz','cizgi','benek','pul','catlak','yildiz','devre','girdap','lekeli','kabuk','petek','dalga','sirt','tugla'];
const GRD=new THREE.DataTexture(new Uint8Array([120,128,150,196,238,255,255,255]),8,1,THREE.LuminanceFormat);GRD.minFilter=GRD.magFilter=THREE.LinearFilter;GRD.needsUpdate=true;
const GNS=`float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
vec2 vor(vec2 p){vec2 b=floor(p),f=fract(p);float a=9.,c=9.;for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){vec2 g=vec2(i,j),o=vec2(h2(b+g),h2(b+g+7.3))*.8+.1;float d=length(g+o-f);if(d<a){c=a;a=d;}else if(d<c)c=d;}return vec2(a,c-a);}`;
const EKV=`attribute vec4 zon;attribute vec3 ek;uniform float uSaat;`,FLV=`{float a=ek.z;if(a>0.){transformed.x+=sin(uSaat*5.+position.y*9.+position.z*5.)*.055*a;transformed.y+=sin(uSaat*7.+position.x*11.+position.z*7.)*.05*a;transformed.z+=cos(uSaat*4.3+position.y*8.)*.05*a;}}`;
function deriMat(t){const m=new THREE.MeshToonMaterial({gradientMap:GRD,skinning:true}),P=t.P,u=m.userData.u={cM:{value:C_(P.main)},cD:{value:C_(P.dark)},cB:{value:C_(P.belly)},cA:{value:C_(P.acc)},cZ:{value:C_(P.acc2)},uDs:{value:t.des},uFr:{value:t.fr},uSaat:SAAT,uDis:{value:0},uIsi:{value:t.isi},uAlf:{value:t.alf?1:0},uH:{value:t.H}};
 m.customProgramCacheKey=()=>'canli';m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader=EKV+'attribute vec3 color;varying vec3 vC,vR,vRN;varying vec4 vZ;varying float vKt;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vC=color;vR=position;vRN=normal;vZ=zon;vKt=ek.x;'+FLV);
  s.fragmentShader=`uniform vec3 cM,cD,cB,cA,cZ;uniform float uFr,uSaat,uDis,uIsi,uAlf,uH;uniform int uDs;varying vec3 vC,vR,vRN;varying vec4 vZ;varying float vKt;
${GNS}float kn(float d){float w=fwidth(d)*.8+1e-5;return smoothstep(-w,w,d);}
vec3 desen(vec3 c){vec3 p=vR*uFr;vec3 an=abs(vRN);vec2 q=an.x>an.y&&an.x>an.z?p.zy:an.y>an.z?p.xz:p.xy;float up=vRN.y;vec3 k=mix(c,cD,.72);
 if(uDs==1){float w=ns(p.zy*2.)*.8;float d=sin(p.z*7.+w*3.+abs(p.x)*2.)-.52-max(0.,-up)*.5;return mix(c,k,kn(d*.2));}
 if(uDs==2){vec2 v=vor(q*2.6);return mix(c,mix(c,cA,.75),kn(.27-v.x)*step(-.35,up));}
 if(uDs==3){vec2 g=q*vec2(5.,5.);g.x+=mod(floor(g.y),2.)*.5;vec2 f=fract(g)-.5;float d=length(f*vec2(1.,.9)-vec2(0.,.32));return mix(c,mix(c,cD,.42),kn(d-.62)*.85);}
 if(uDs==4){vec2 v=vor(q*2.1);float e=kn(.045-v.y);return mix(mix(c,cD,step(.72,ns(floor(q*2.1)+3.))*.0+smoothstep(.0,.9,v.x)*.16),uIsi>.5?cA*1.25:k,e);}
 if(uDs==5){vec2 v=vor(q*3.4);float r=h2(floor(q*3.4));vec3 z=mix(c,cD,smoothstep(.1,-.8,up)*.35);return mix(z,cZ,kn(.085*(.5+.5*sin(uSaat*2.+vR.z*9.))+.03-v.x));}
 if(uDs==6){vec2 g=q*2.4;vec2 f=abs(fract(g)-.5);float r=h2(floor(g));float d=r>.5?abs(f.x-.02):abs(f.y-.02);float o=length(fract(g)-.5);return mix(c,cA*1.1,max(kn(.035-d)*step(.3,r),kn(.12-o)*step(.62,r)));}
 if(uDs==7){vec3 z=p*1.6;float a=sin(z.y*4.+sin(z.x*3.+z.z*2.)*1.6);return mix(c,mix(c,cA,.55),kn(a-.62));}
 if(uDs==8)return mix(c,k,kn(ns(q*1.9+4.)-.6));
 if(uDs==9){float a=ns(vec2(q.x*9.,q.y*1.3))+ns(vec2(q.x*20.,q.y*3.))*.4;return mix(c,k,kn(a-.92)*.8);}
 if(uDs==10){vec2 g=q*3.;vec2 s=vec2(1.,1.732);vec2 a=mod(g,s)-s*.5,b=mod(g-s*.5,s)-s*.5;vec2 h=dot(a,a)<dot(b,b)?a:b;h=abs(h);float d=max(h.x,dot(h,s*.5));return mix(c,mix(c,cD,.55),kn(d-.43));}
 if(uDs==11){float a=sin(p.y*7.+sin(p.x*3.5+p.z*3.)*1.5);return mix(c,mix(c,cA,.6),kn(a-.72));}
 if(uDs==12)return mix(c,k,kn(up*.5+.18*sin(p.z*4.+abs(p.x)*5.)-.27));
 if(uDs==13){vec2 g=q*vec2(3.,5.);g.x+=mod(floor(g.y),2.)*.5;vec2 f=abs(fract(g)-.5);return mix(c,cB,kn(max(f.x*.6+.16,f.y)-.435));}
 return c;}
`+s.fragmentShader.replace('#include <color_fragment>',`if(uDis>0.){float n=ns(vR.xy*9.+vR.z*4.)*.6+ns(vR.zy*23.)*.4;if(n<uDis*1.1)discard;}
 vec3 c;if(vKt>.5)c=vC;else{c=desen(cM);c=mix(c,cB,kn(vZ.z));c=mix(c,cD,kn(vZ.x));c=mix(c,cA,kn(vZ.y));c=mix(c,cZ,kn(vZ.w));if(uAlf>.5){float a=sin(vR.y*12.+sin(vR.z*7.+abs(vR.x)*9.)*1.4);c=mix(c,vec3(1.,.8,.25),kn(a-.86));}}
 if(vKt<1.5)c*=mix(.8,1.04,smoothstep(-.9,.6,vRN.y));diffuseColor.rgb=c;`).replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );',`{float f=1.-max(0.,dot(normalize(vNormal),normalize(vViewPosition)));if(vKt>1.5&&vKt<2.5)outgoingLight=mix(outgoingLight,c*1.12,.8)+c*.12*sin(uSaat*6.+vR.y*8.);else{outgoingLight+=smoothstep(.62,.9,f)*(c*.5+.08)*.55;if(uDs==4&&uIsi>.5&&vKt<.5)outgoingLight+=max(vec3(0.),c-cM)*.5;}if(uDis>0.)outgoingLight+=cA*smoothstep(0.,1.,uDis)*.8;}
 gl_FragColor=vec4(outgoingLight,diffuseColor.a);`)};return m}
const DIS=new THREE.MeshBasicMaterial({side:THREE.BackSide,skinning:true});DIS.onBeforeCompile=s=>{s.uniforms.uSaat=SAAT;s.vertexShader=EKV+'attribute vec3 color;varying vec3 vC;\n'+s.vertexShader.replace('#include <begin_vertex>','vC=color;vec3 transformed=position+normal*.0135*ek.y;'+FLV).replace('#include <project_vertex>','#include <project_vertex>\n if(ek.y<.01)gl_Position=vec4(2.,2.,2.,1.);else gl_Position=projectionMatrix*(mvPosition+vec4(0.,0.,-.02,0.));');s.fragmentShader='varying vec3 vC;\n'+s.fragmentShader.replace('#include <color_fragment>','diffuseColor.rgb=vC*.24+vec3(.03,.02,.05);')};
// ---------- yüz: ifadesi kodla değişen göz ve ağız ----------
const YF=`uniform vec3 cIr,cKp,cKs;uniform float uKiz,uAci,uKap,uAgz,uBay,uSt,uAs,uKirp;uniform vec2 uBak;varying vec2 vUv2;varying float vT;
float sg(vec2 p,vec2 a,vec2 b){vec2 u=p-a,v=b-a;return length(u-v*clamp(dot(u,v)/dot(v,v),0.,1.));}
vec4 ust(vec4 a,vec3 c,float d){float w=fwidth(d)*.8+1e-5,k=smoothstep(-w,w,d);return vec4(mix(a.rgb,c,k),max(a.a,k));}
vec4 goz(vec2 p){vec3 kr=vec3(.07,.05,.1);vec4 o=vec4(kr,0.);float g=1.-uAci;
 if(uBay>.5){float d=min(sg(p,vec2(-.6,.6),vec2(.6,-.6)),sg(p,vec2(-.6,-.6),vec2(.6,.6)));return ust(o,uSt>1.5?cIr:kr,.14-d);}
 if(uAci>.55&&uSt<1.5){float d=min(sg(p,vec2(-.72,.62),vec2(.62,.02)),sg(p,vec2(-.72,-.52),vec2(.62,.02)));o=ust(o,cKp,.34-d);return ust(o,kr,.15-d);}
 float lid=1.35-uKiz*(.62+.52*p.x)-uAci*.7-uAs*(.12+.2*p.x),alt=-1.35+uAci*.75+uKiz*.28;lid=mix(lid,-.35,uKap);alt=mix(alt,-.45,uKap);
 vec2 q=uSt<.5?p*vec2(1.12,.93):uSt<1.5?vec2(p.x*.95,p.y*1.18+p.x*.12):vec2(p.x*.92,(p.y+p.x*.3)*1.5);float r=length(q),ic=min(lid-p.y,p.y-alt);
 if(uSt>1.5){vec3 c=mix(vec3(1.),cIr,smoothstep(.1,.75,r));o=ust(o,kr,min(1.12-r,ic+.16));return ust(o,c,min(.86-r,ic));}
 o=ust(o,cKp,min(1.1-r,.6));o=ust(o,kr,min(.985+.13*smoothstep(-.1,.8,p.y+p.x*.3)-r,ic+.15));o=ust(o,vec3(.99,.99,1.),min(.93-r,ic));
 vec2 b=p-uBak*.2-vec2(.06,-.02);float s=uSt<.5?.74:.62,ri=length(b*(uSt<.5?vec2(1.2,.95):vec2(1.1,.95)));vec3 ir=mix(cIr*.42,cIr*1.18,smoothstep(.35,-.75,b.y));float m=min(min(s-ri,ic),.9-r);
 o=ust(o,kr,min(m+.07,min(ic,.93-r)));o=ust(o,ir,m);float pr=uSt<.5?.44-length(b*vec2(1.25,.92)):.42-length(b*vec2(2.3-uKiz*.6,.85));o=ust(o,kr,min(pr,m));
 o=ust(o,cIr*1.5+.15,min(min(.26-length((b+vec2(0.,.42))*vec2(.75,1.9)),m),ic));o=ust(o,vec3(1.),min(.2-length((b-vec2(-.2,.34))*vec2(1.,.85)),ic));o=ust(o,vec3(1.),min(.1-length(b-vec2(.24,-.22)),ic));
 if(uKap>.8){o=vec4(kr,0.);o=ust(o,cKp,1.1-r);float d=abs(p.y+.12+.3*(1.-p.x*p.x));o=ust(o,kr,min(.11-d,.95-abs(p.x)));}
 float ks=uKiz*g;if(ks>.12){float y=lid+.2;float d=.17*(1.05-abs(p.x)*.35)*min(1.,ks*1.5)-abs(p.y-y);o=ust(o,cKs,min(d,1.2-abs(p.x)));}
 if(uKirp>.5){for(int i=0;i<2;i++){float f=float(i);o=ust(o,kr,.085-sg(p,vec2(-.72-f*.13,.62-f*.32),vec2(-1.28-f*.06,1.0-f*.42)));}}
 return o;}
vec4 agiz(vec2 p){vec3 kr=vec3(.1,.05,.09);vec4 o=vec4(kr,0.);float x=p.x,w=1.05,e=clamp(1.-x*x/(w*w),0.,1.),a=uAgz;float yk=mix(mix(.34,-.3,uKiz),-.22,uAci)*x*x+.12;yk+=uAci*.1*sin(x*11.);
 if(uBay>.5)return ust(o,kr,min(.1-abs(p.y+.2*x*x),.5-abs(x)));
 float dis=max(uKiz*.42,uAci*.4);float A=max(a*1.25,dis);if(A<.14){float d=.085-abs(p.y-yk);return ust(o,kr,min(d,.82-abs(x)));}
 float al=yk-A*sqrt(e)*1.05;float ic=min(min(yk-p.y,p.y-al),(w-abs(x))*.7);o=ust(o,kr,ic+.11);o=ust(o,vec3(.55,.1,.17),ic);o=ust(o,vec3(.95,.47,.5),min(ic,.42-length((p-vec2(0.,al+.1))*vec2(.9,1.3))));
 if(a<.3&&dis>.2){o=ust(o,vec3(1.,.98,.94),ic);float g=min(abs(fract(x*2.6+.5)-.5)/2.6,abs(p.y-(yk+al)*.5));o=ust(o,kr,min(.028-g,ic));}
 else{float d=9.;d=yk-p.y-.0;float t=abs(abs(x)-.55);o=ust(o,vec3(1.,.98,.94),min(ic,min(.36-t*2.2-(yk-p.y),1.)));o=ust(o,vec3(1.,.98,.94),min(ic,.09-(yk-p.y)));}
 return o;}`;
function yuzMat(t){const m=new THREE.MeshLambertMaterial({transparent:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Y=t.yz,u=m.userData.u={cIr:{value:C_(Y.ir)},cKp:{value:C_(Y.kp||t.P.main)},cKs:{value:C_(Y.ks||t.P.dark)},uKiz:{value:0},uAci:{value:0},uKap:{value:0},uAgz:{value:0},uBay:{value:0},uSt:{value:Y.st},uAs:{value:Y.as||0},uKirp:{value:Y.kr?1:0},uBak:{value:new THREE.Vector2()},uDis:{value:0}};
 m.customProgramCacheKey=()=>'yuz';m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader='attribute vec2 uv2v;attribute float tur;varying vec2 vUv2;varying float vT;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vUv2=uv2v;vT=tur;');s.fragmentShader='uniform float uDis;\n'+YF+s.fragmentShader.replace('#include <map_fragment>','{vec4 z=vT<.5?goz(vUv2*vec2(-1.,1.)):vT<1.5?goz(vUv2):agiz(vUv2);if(z.a<.02||uDis>.35)discard;diffuseColor=z;}').replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );','gl_FragColor=vec4(mix(outgoingLight,diffuseColor.rgb,uSt>1.5?.95:.55),diffuseColor.a);')};return m}

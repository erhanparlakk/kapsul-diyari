// ---------- Çizim yaratıklar: kemikli 2B ağ, 3B dünyada kameraya döner ----------
// RESIM (resimveri.js): doku, ağ, kemik ağırlıkları. Çizimler sola bakar; "ileri" = -x.
const RSOY={54:'su',279:'ha'}; // çizimli soylar: soy no -> çizim öneki
const resimOf=(l,s)=>RSOY[l]?RESIM[RSOY[l]+s]:null;
const RHAZIR=Promise.all(Object.values(RESIM).map(r=>new Promise(ok=>{const im=new Image();im.onload=()=>{r.tx.needsUpdate=true;ok()};im.onerror=ok;r.tx=new THREE.Texture(im);r.tx.anisotropy=4;im.src=r.img})));
const coz=(s,T)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new T(u.buffer)};
const NK=16;
function resimKur(r){if(r.geo)return r;const v=coz(r.v,Uint16Array),z=coz(r.z,Int8Array),ix=coz(r.i,Uint8Array),w=coz(r.w,Uint8Array),n=v.length/2,[x0,x1,y0,y1]=r.bb,q=r.h/(y1-y0),cx=(r.k[0][2]+r.k[0][4])/2;
 r.X=u=>(u-cx)*q;r.Y=t=>(y1-t)*q;const p=new Float32Array(n*3),uv=new Float32Array(n*2),fl=new Float32Array(n),esnek=r.k.map(k=>/^(alev|orb)/.test(k[0])?1:/^kuy/.test(k[0])?(r.alev?.9:.25):0);
 for(let i=0;i<n;i++){const a=v[i*2]/512,b=v[i*2+1]/512;p.set([r.X(a),r.Y(b),z[i]/200*r.h],i*3);uv.set([a,1-b],i*2);for(let j=0;j<4;j++)fl[i]+=esnek[ix[i*4+j]]*w[i*4+j]/255}
 const g=r.geo=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setAttribute('fl',new THREE.BufferAttribute(fl,1));g.setAttribute('si',new THREE.BufferAttribute(new Float32Array(ix),4));g.setAttribute('sw',new THREE.BufferAttribute(new Float32Array(w).map(x=>x/255),4));g.setIndex(new THREE.BufferAttribute(coz(r.t,Uint16Array),1));
 r.en=(x1-x0)*q;r.sol=r.X(x0);r.sag=r.X(x1);r.kem=r.k.map(k=>({ad:k[0],pa:k[1],x:r.X(k[2]),y:r.Y(k[3]),ucx:r.X(k[4]),ucy:r.Y(k[5])}));return r}
const RVS=`attribute vec4 si,sw;attribute float fl;uniform vec4 Bm[${NK}];uniform vec2 Bt[${NK}];uniform vec3 uR,uU,uF;uniform float uMir,uYaw,uT,uYer,uYy;varying vec2 vU;varying float vD;varying float vY;
void main(){vU=uv;vY=position.y;vec2 p=vec2(0.);for(int i=0;i<4;i++){int k=int(si[i]+.5);vec4 m=Bm[k];p+=sw[i]*(vec2(m.x*position.x+m.z*position.y,m.y*position.x+m.w*position.y)+Bt[k]);}
 p.x+=(sin(position.y*7.-uT*6.+position.x*3.)*.035+sin(position.y*15.-uT*11.)*.012)*fl;p.y+=sin(position.x*8.-uT*5.)*.03*fl;
 float s=length(modelMatrix[0].xyz);vec3 o=modelMatrix[3].xyz,w;float z=position.z;
 if(uYer>.5){w=vec3(o.x,uYy,o.z)+uR*p.x*uMir*s+vec3(-.32,0.,-.55)*(max(p.y,0.)*s+max(o.y-uYy,0.));}
 else w=o+(uR*(p.x*uMir+z*uYaw)+uU*p.y+uF*z*(.35+.65*abs(uMir)))*s;
 vec4 mv=viewMatrix*vec4(w,1.);vD=-mv.z;gl_Position=projectionMatrix*mv;}`;
const RFS=`uniform sampler2D map;uniform vec3 uE,uHal,uTint,uFog;uniform float uA,uTk,uBl,uDis,uT,uYer,uHk,uMir,uHue,uSu,uF0,uF1,uGoz,uKara;uniform vec4 uG[2];varying vec2 vU;varying float vD,vY;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
vec3 hue(vec3 c,float a){vec3 k=vec3(.57735);float s=sin(a),o=cos(a);return c*o+cross(k,c)*s+k*dot(k,c)*(1.-o);}
void main(){vec2 u=vU;float gz=0.;for(int i=0;i<2;i++){vec2 e=vec2(uG[i].x,1.-uG[i].y),d=(u-e)/(uG[i].zw*1.25+1e-5);float r=dot(d,d);if(r<1.){u.y=e.y+(u.y-e.y)*(1.+min(uBl,1.)*2.1*(1.-r));gz=max(gz,1.-r);}}
 vec4 t=texture2D(map,u);float n=ns(vU*13.+uT*.3)*.65+ns(vU*31.)*.35;
 if(uYer>.5){float a=texture2D(map,vU,2.).a*.34*uA*(1.-uDis);if(a<.02)discard;gl_FragColor=vec4(.05,.04,.12,a);return;}
 float bl=texture2D(map,vU,4.).a;
 if(uDis>0.&&n<uDis*1.15)discard;
 vec3 c=t.rgb;if(uHue!=0.)c=hue(c,uHue);
 float L=texture2D(map,vU+vec2(.022*uMir,.03),3.).a,D=texture2D(map,vU-vec2(.022*uMir,.034),3.).a;
 c*=1.-.3*(1.-D)*t.a;c+=vec3(.95,1.,1.)*(1.-L)*.3*t.a; // kenar ışığı ve alt gölge
 if(uSu>0.){float k=ns(vU*vec2(9.,7.)+vec2(uT*.35,uT*.5)),k2=ns(vU*vec2(8.,9.)-vec2(uT*.4,-uT*.25));c+=vec3(.5,.85,1.)*smoothstep(.12,0.,abs(k-k2))*.13*uSu;}
 c+=gz*uGoz*uHal*t.rgb;
 c=mix(c,uTint,uTk);c+=uE;if(uDis>0.)c=mix(uHal*1.5,c,smoothstep(0.,.13,n-uDis*1.15));
 float ha=bl*uHk*(1.-t.a);float a=t.a+ha*(1.-t.a);if(uKara>0.){a=max(t.a,bl*.8);c=mix(uTint,vec3(1.),pow(1.-min(1.,abs(t.a-.5)*2.),2.)*.6);}
 else c=mix(uHal,c,t.a/max(a,.001));
 a*=uA;if(a<.03)discard;c=mix(c,uFog,smoothstep(uF0,uF1,vD));gl_FragColor=vec4(c,a);}`;
const RHAL={su:['#5fd0ff',.0],ha:['#8a5cff',.6]};
function resimMat(r,on,yer,v){const e=new THREE.Color(0,0,0),H=RHAL[on],g=[0,1].map(i=>r.goz[i]?new THREE.Vector4(...r.goz[i]):new THREE.Vector4(-9,-9,1,1)),
 m=new THREE.ShaderMaterial({vertexShader:RVS,fragmentShader:RFS,transparent:true,side:THREE.DoubleSide,depthWrite:!yer,polygonOffset:!!yer,polygonOffsetFactor:-2,polygonOffsetUnits:-4,uniforms:{map:{value:r.tx},Bm:{value:Array.from({length:NK},()=>new THREE.Vector4(1,0,0,1))},Bt:{value:Array.from({length:NK},()=>new THREE.Vector2())},uR:{value:new V3(1,0,0)},uU:{value:new V3(0,1,0)},uF:{value:new V3(0,0,1)},uMir:{value:1},uYaw:{value:0},uT:{value:0},uYer:{value:yer?1:0},uYy:{value:0},uE:{value:e},uHal:{value:new THREE.Color(v&1?'#ffe27a':v&2?'#ffb93c':H[0])},uTint:{value:new THREE.Color('#fff')},uFog:{value:new THREE.Color('#fff')},uA:{value:1},uTk:{value:0},uBl:{value:0},uDis:{value:0},uHk:{value:v?.7:H[1]},uHue:{value:v&1?(on==='su'?2.3:-1.5):0},uSu:{value:on==='su'?1:0},uF0:{value:900},uF1:{value:1000},uGoz:{value:0},uKara:{value:0},uG:{value:g}}});m.emissive=e;return m}
function resimYaratik(l,s,v=0){const r=resimKur(resimOf(l,s)),on=RSOY[l],g=new THREE.Group(),I=new THREE.Group();g.add(I);g.in=I;g.out=[];g.P=[];g.wings=[];const m=resimMat(r,on,0,v),b=new THREE.Mesh(r.geo,m),y=resimMat(r,on,1,v);y.uniforms.Bm=m.uniforms.Bm;y.uniforms.Bt=m.uniforms.Bt;y.uniforms.uDis=m.uniforms.uDis;y.uniforms.uMir=m.uniforms.uMir;const go=new THREE.Mesh(r.geo,y);b.frustumCulled=go.frustumCulled=false;go.renderOrder=-1;I.add(go,b);g.body=b;g.golge=go;
 g.re=r;g.on=on;g.sc=v&2?1.3:1;g.low=on==='ha'?r.h*.62:0;g.H=r.h*.85;g.front=Math.min(-r.sol,r.en*.6);g.bb=[0,r.h,r.en/2,-r.en/2,r.en/2];g.L=LN[l];g.bd='resim';g.scale.setScalar(g.sc);g.ph=R()*6;g.act=null;g.mv=0;g.yay=r.kem.map(()=>({a:0,v:0}));g.kr=1+R()*3;g.don=null;g.yon=1;g.dis=0;g.O={lean:0,x:0,y:0,sx:1,sy:1};
 b.onBeforeRender=(re,sc,c)=>resimBak(g,sc,c);go.onBeforeRender=(re,sc,c)=>{resimBak(g,sc,c);y.uniforms.uA.value=c===bcam||c===cam?m.uniforms.uA.value:0};return g}
// kameraya dön; yüz yönü ekrandaki sağ/sola göre çizimi çevirir
const _cr=new V3(),_cu=new V3(),_cf=new V3();
function resimBak(g,sc,c){const e=c.matrixWorld.elements,u=g.body.material.uniforms;_cr.set(e[0],0,e[2]).normalize();_cu.set(e[4],e[5],e[6]);_cf.set(e[8],e[9],e[10]);const U=u.uU.value.set(0,1,0).lerp(_cu,.45).normalize();u.uR.value.copy(_cr);u.uF.value.crossVectors(_cr,U).normalize();
 const d=Math.sin(g.rotation.y)*_cr.x+Math.cos(g.rotation.y)*_cr.z;if(Math.abs(d)>.12)g.yon=d>0?-1:1;const z=c.position,ani=!g.kp||g.kp.distanceTo(z)>1.6||g.kc!==c;if(!g.kp)g.kp=new V3();g.kp.copy(z);g.kc=c;if(ani||g.don==null)g.don=g.yon; // kesmede anında
 u.uMir.value=g.don*Math.cos(g.O.spin||0);u.uYaw.value=(Math.sin(g.ph+(g.tt||0)*.6)*.14)+(1-Math.abs(d))*.12;const f=sc.fog;if(f&&f.near!=null){u.uFog.value.copy(f.color);u.uF0.value=f.near;u.uF1.value=f.far}
 const y=g.golge.material.uniforms;y.uR.value.copy(_cr);y.uYy.value=g.wx!==undefined?.115:g.position.y+.07;u.uT.value=y.uT.value=(g.tt||0)+g.ph}
// ---------- hareket ----------
// art görüntü: pozu dondurup solan kopya bırakır
const IZLER=[];
function izBirak(g,renk,om=.32,o={}){if(!g.parent)return;const s=g.body.material,m=s.clone();for(const k in s.uniforms){const v=s.uniforms[k].value;m.uniforms[k]={value:Array.isArray(v)?v.map(x=>x.clone()):v&&v.clone&&!v.isTexture?v.clone():v}}m.depthWrite=false;const U=m.uniforms;U.uTint.value=new THREE.Color(renk);U.uTk.value=o.tk??.75;U.uKara.value=o.kara||0;U.uA.value=0;const q=new THREE.Mesh(g.re.geo,m);q.frustumCulled=false;g.updateMatrixWorld();const S=(o.b||1)*g.scale.x;q.position.copy(g.position);if(o.k)q.position.add(o.k);q.scale.setScalar(S);q.renderOrder=o.ro??-.5;
 q.onBeforeRender=(re,sc,c)=>{const e=c.matrixWorld.elements;U.uR.value.set(e[0],0,e[2]).normalize();U.uF.value.crossVectors(U.uR.value,U.uU.value).normalize()};
 g.parent.add(q);IZLER.push({q,U,t:0,om,a:o.a??.55,yap:o.yap});return q}
function izUpd(dt){for(let i=IZLER.length-1;i>=0;i--){const z=IZLER[i];z.t+=dt;const p=z.t/z.om;if(p>=1||!z.q.parent){z.q.parent&&z.q.parent.remove(z.q);z.q.material.dispose();IZLER.splice(i,1);continue}z.U.uA.value=z.a*(z.yap?1:1-p*p);z.U.uT.value+=dt;if(z.yap)z.yap(z,p,dt)}}
const izSil=()=>{for(const z of IZLER){z.q.parent&&z.q.parent.remove(z.q);z.q.material.dispose()}IZLER.length=0};
// duruş tarifleri: O'ya eklenir. lean/x: ileri, y: yukarı, bas/boy: baş ve boyun, A/B: arka ve ön kol, kuy: kuyruk
const cik=t=>{t=clamp(t,0,1);return 1-Math.pow(1-t,4)},tas=t=>{t=clamp(t,0,1);const c=2.2;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)};
const RPOZ={
 kur(O,p,a){const e=cik(p*1.6),tr=Math.sin(a.t*46)*.012*e;O.x-=.2*e;O.lean-=.16*e;O.sx+=.13*e;O.sy-=.15*e;O.bas+=.22*e;O.kuy+=.42*e;O.A+=.35*e;O.B+=.5*e;O.x+=tr;O.goz+=e},
 isir(O,p){const u=cik(p/.3)*(1-faz(p,.34,.43)),f=tas((p-.34)/.1)*(1-faz(p,.62,1));O.x+=-u*.26+f*.5;O.lean+=-u*.26+f*.3;O.bas+=-u*.45+f*.35;O.boy+=-u*.2+f*.25;O.cene+=u*.55-f*.3;O.sx+=f*.16-u*.08;O.sy+=u*.08-f*.1;O.kuy+=u*.4-f*.5;O.goz+=f},
 kafa(O,p){RPOZ.isir(O,p)},
 yumruk(O,p){RPOZ.pencele(O,p)},gaga(O,p){RPOZ.isir(O,p)},
 pencele(O,p){const u=cik(p/.22)*(1-faz(p,.27,.36)),f=tas((p-.27)/.1)*(1-faz(p,.44,.54)),u2=faz(p,.44,.55)*(1-faz(p,.56,.64)),f2=tas((p-.56)/.1)*(1-faz(p,.78,1));O.lean+=-u*.3+f*.34-u2*.2+f2*.38;O.x+=-u*.2+(f+f2)*.34;O.y+=u*.12;O.B+=u*2.0-f*1.15;O.eB+=u*.7-f*.5;O.A+=-u*.5+f*.3-u2*2.1+f2*.95;O.eA+=-u2*.8+f2*.5;O.bas+=-u*.15+(f+f2)*.2;O.sx+=(f+f2)*.17-(u+u2)*.06;O.sy+=(u+u2)*.08-(f+f2)*.09;O.kuy-=(f+f2)*.5;O.goz+=f+f2},
 kuyrukla(O,p){const u=cik(p/.2)*(1-faz(p,.2,.3)),s=faz(p,.2,.56),h=bump((p-.14)/.55);O.spin=s*6.283;O.lean+=-u*.25+h*.18;O.x+=-u*.18+h*.32;O.y+=h*.34;O.sx+=u*.12;O.sy-=u*.14-h*.06;O.kuy+=u*.6-h*1.0;O.B+=h*.7;O.A-=h*.5;O.bas+=u*.2-h*.2;O.goz+=h},
 tepe(O,p){const u=cik(p/.16)*(1-faz(p,.16,.24)),h=bump((p-.12)/.44),v=faz(p,.5,.56)*(1-faz(p,.62,.95));O.y+=h*1.1;O.sx+=u*.16+v*.24-h*.08;O.sy+=-u*.2-v*.26+h*.14;O.lean+=-h*.28+v*.2;O.x+=v*.25;O.A-=h*1.2;O.B+=h*1.3;O.kuy+=h*.5-v*.3;O.bas-=h*.25;O.cene+=h*.4;O.goz+=h+v},
 nefes(O,p,a){const u=cik(p/.36)*(1-faz(p,.38,.45)),f=tas((p-.38)/.09)*(1-faz(p,.8,1)),tr=f*Math.sin(a.t*70)*.014;O.x+=-u*.22+f*.2+tr;O.y+=u*.1;O.lean+=-u*.3+f*.2;O.boy+=-u*.22+f*.25;O.bas+=-u*.42+f*.22+tr*2;O.cene+=u*.1+f*.45;O.sx+=u*.05+f*.09;O.sy+=u*.09-f*.06;O.A+=-u*.5-f*.5;O.B+=u*.9+f*.3;O.kuy+=u*.55-f*.25;O.goz+=u+f},
 buyu(O,p,a){const e=cik(p/.3)*(1-faz(p,.75,1));O.y+=e*.3;O.lean-=e*.1;O.A-=1.25*e;O.B+=1.3*e;O.eA-=.4*e;O.eB+=.4*e;O.bas-=.2*e;O.kuy+=.35*e+Math.sin(a.t*13)*.08*e;O.sy+=.07*e;O.sx-=.04*e;O.cene+=.4*e;O.goz+=e*1.4},
 sars(O,p,a){const w=a.w||1,e=Math.exp(-p*3.2)*(1-p),c=clamp(p*9,0,1)*e;O.x-=c*.42*w;O.lean-=c*.55*w;O.y+=c*.1*w;O.bas-=c*.6*w;O.boy-=c*.3*w;O.A-=c*1.1*w;O.B+=c*1.1*w;O.kuy-=c*.9*w;O.sx+=(-.2*c+Math.sin(p*22)*.07*e)*w;O.sy+=(.14*c-Math.sin(p*22)*.07*e)*w;O.cene+=c*.5;O.kis+=c*1.6},
 kac(O,p){const e=bump(p);O.x-=e*.75;O.y+=e*.55;O.lean-=e*.35;O.sx-=e*.1;O.sy+=e*.08;O.kuy-=e*.6;O.dis+=e*.25},
 bayil(O,p,a){const s=bump(p/.3)*Math.sin(p*70)*.05,e=faz(p,.28,.66),v=p>.66?Math.exp(-(p-.66)*14)*Math.sin((p-.66)*40)*.12:0,ha=a.ha;O.x+=s;O.lean+=-bump(p/.4)*.24-(ha?.2:.1)*e;O.sy-=e*(ha?.3:.36)+v;O.sx+=e*(ha?.16:.2)+v;O.bas+=e*(ha?.4:.3);O.boy+=e*.3;O.A+=e*.35;O.B-=e*.1;O.kuy-=e*.6;O.kis+=faz(p,.1,.3)*2;O.goz-=e;O.bay=e},
 sevin(O,p){const q=Math.abs(Math.sin(p*9.42)),e=bump(p);O.y+=q*.36*e;O.sx+=(.5-q)*.16*e;O.sy+=(q-.5)*.2*e;O.A-=1.1*e*(.6+q*.4);O.B+=1.2*e*(.6+q*.4);O.bas-=.2*e;O.kuy+=Math.sin(p*30)*.35*e;O.cene+=.4*e;O.lean+=Math.sin(p*18.8)*.08*e}};
const RYAY={kuy:[70,7.5],alev:[55,6],orb:[40,7],yel:[90,7],yuz:[90,7],boy:[150,17],bas:[170,17],cen:[260,24],kol:[190,17],elA:[150,13],elB:[150,13],aya:[200,20],gov:[260,26]};
function animR(g,t,dt,spd=0){g.tt=t;const u=g.body.material.uniforms,K=g.re.kem,ph=g.ph,ha=g.on==='ha',sv=g.sv?1:0;dt=Math.min(dt,.05);g.mv=lerp(g.mv,spd>0?1:0,1-Math.exp(-dt*9));const m=g.mv,h=g.re.h;
 if(g.don!=null){const k=1-Math.exp(-dt*13);g.don+=(g.yon-g.don)*k;if(Math.abs(g.yon-g.don)<.02)g.don=g.yon}
 const w=sv?2.5:1.8,n=Math.sin(t*w+ph),n2=Math.sin(t*w*.5+ph),O=g.O={lean:n2*.025,x:0,y:0,sx:1-n*.014,sy:1+n*.02,bas:Math.sin(t*w+ph-.7)*.045,boy:Math.sin(t*w+ph-.35)*.035,cene:.04+n*.05,A:Math.sin(t*w+ph-.9)*.09,B:-Math.sin(t*w+ph-.6)*.08,eA:Math.sin(t*w+ph-1.5)*.1,eB:-Math.sin(t*w+ph-1.3)*.1,kuy:0,spin:0,goz:0,kis:0,dis:g.dis||0,bay:0};
 if(ha){O.y+=.3+Math.sin(t*1.7+ph)*.075;O.lean+=m*.2;O.kuy-=m*.35}else if(m>.01){const q=t*(6+spd*.9)+ph;O.y+=Math.abs(Math.sin(q))*.1*m;O.lean+=(Math.sin(q*2)*.05+.1)*m;O.sy+=Math.sin(q*2)*.05*m;O.sx-=Math.sin(q*2)*.04*m;O.A+=Math.sin(q)*.4*m;O.B-=Math.sin(q)*.45*m}
 if(sv){O.lean+=.05;O.bas+=.03}
 const a=g.act;if(a){a.t+=dt;a.ha=ha;const p=clamp(a.t/a.d,0,1);(RPOZ[a.n]||RPOZ.sevin)(O,p,a);if(p>=1&&a.n!=='bayil')g.act=null}
 if(ha&&O.bay)O.y-=.26*O.bay;
 g.kr-=dt;if(g.kr<0)g.kr=1.6+R()*3.4;const kr=g.kr<.16?bump(g.kr/.16):0;u.uBl.value=clamp(Math.max(kr,O.kis),0,1.5);u.uGoz.value=Math.max(0,(ha?.35+n*.15:0)+O.goz*.9);u.uDis.value=clamp(O.dis,0,1);
 // ivmeye göre savrulma: hızlanınca kuyruk, alev ve yüzgeçler geride kalır
 const px=g.position.x,pz=g.position.z,ix=Math.sin(g.rotation.y),iz=Math.cos(g.rotation.y),hx=g.sx0===undefined?0:clamp(((px-g.sx0)*ix+(pz-g.sz0)*iz)/Math.max(dt,.004),-14,14)+(O.x-(g.ox||0))*h/Math.max(dt,.004)*.5;g.sx0=px;g.sz0=pz;g.ox=O.x;const vy=clamp((O.y-(g.oy??O.y))*h/Math.max(dt,.004),-8,8);g.oy=O.y;g.sav=lerp(g.sav||0,clamp(hx,-16,16),1-Math.exp(-dt*12));
 const Bm=u.Bm.value,Bt=u.Bt.value,M=g.M||(g.M=K.map(()=>[1,0,0,1,0,0])),al=O.sx,be=O.sy,ks=K.map(k=>k.ad.slice(0,3));
 const c0=Math.cos(O.lean),s0=Math.sin(O.lean),pv=ha?h*.45:0,kok=[c0*al,s0*al,-s0*be,c0*be,0,0];kok[4]=-O.x*h-(kok[2]*pv);kok[5]=O.y*h+pv-(kok[3]*pv);let kn=0,an=0;
 for(let i=0;i<K.length;i++){const k=K[i],q=ks[i],y=g.yay[i];let T=0;
  if(q==='kuy'){T=Math.sin(t*(ha?2.4:2.1)+ph-kn*.85)*(.1+kn*.045)+O.kuy*(.55+kn*.18)-g.sav*.028-vy*.05;kn++}
  else if(q==='ale'){T=Math.sin(t*3.1+ph-an*1.1)*(.1+an*.07)-g.sav*.045-vy*.03;an++}
  else if(q==='bas')T=O.bas-O.lean*.45-(k.pa>0?0:O.boy*-.5);else if(q==='boy')T=O.boy-O.lean*.2;else if(q==='cen')T=O.cene;
  else if(k.ad==='kolA')T=O.A;else if(k.ad==='kolB')T=O.B;else if(k.ad==='elA')T=O.eA;else if(k.ad==='elB')T=O.eB;
  else if(q==='aya')T=(k.ad==='ayakA'?1:-1)*Math.sin(t*(6+spd*.9)+ph)*.4*m;
  else if(q==='yel'||q==='yuz'||q==='boy')T=Math.sin(t*2.6+ph-1)*.06-g.sav*.02+O.goz*.1;
  else if(q==='orb')T=Math.sin(t*2.3+i)*.12-g.sav*.05;
  const[ky,sn]=RYAY[q]||RYAY[k.ad]||RYAY.kol;let kd=dt;while(kd>0){const d=Math.min(kd,.012);y.v+=((T-y.a)*ky-y.v*sn)*d;y.a+=y.v*d;kd-=d}y.a=clamp(y.a,-2.4,2.4);
  const P=k.pa>=0?M[k.pa]:kok,c=Math.cos(y.a),s=Math.sin(y.a);let tx=k.x,ty=k.y;const o=M[i];
  if(q==='orb'){const f=t*1.25+i*1.7,g1=O.goz;tx+=Math.sin(f)*.07*h-g.sav*.012;ty+=Math.cos(f*1.3)*.06*h+g1*.06*h}
  // yerel: T(p) * R * T(-p)
  const lx=tx-(c*k.x-s*k.y),ly=ty-(s*k.x+c*k.y);o[0]=P[0]*c+P[2]*s;o[1]=P[1]*c+P[3]*s;o[2]=-P[0]*s+P[2]*c;o[3]=-P[1]*s+P[3]*c;o[4]=P[0]*lx+P[2]*ly+P[4];o[5]=P[1]*lx+P[3]*ly+P[5];Bm[i].set(o[0],o[1],o[2],o[3]);Bt[i].set(o[4],o[5])}
 // hızlı hareketlerde art görüntü
 if(g.wx!==undefined&&(g.sav>5||a&&(a.n==='kuyrukla'||a.n==='pencele'||a.n==='isir')&&a.t/a.d>.2&&a.t/a.d<.6)){g.izt=(g.izt||0)-dt;if(g.izt<=0){g.izt=.035;izBirak(g,ha?'#7a4dff':'#58c8ff',.26,{a:.4})}}}

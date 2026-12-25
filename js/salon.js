// ---------- Arenaların içi: dört savaşçı, dört kapı, sonunda şampiyon ----------
// Yenilen savaşçılar kayda yazılır: çıkıp iyileşince kalınan kapıdan devam edilir. Rozeti alınmış arenaların kapıları açıktır.
const slK=c=>c.i<S.b?4:Math.min(4,S.sal[c.i]||0);
const slKat=(c,k)=>({lv:Math.max(3,Math.round(lerp(c.wild+1,c.lv-1,k/3))),n:clamp(trSize(c.i)-3+k,1,5),tier:.06+c.i/50*.42+k*.02,smart:Math.min(.95,.5+k*.06+c.i*.005),cift:k===2&&c.i%3===1});
const slSav=(c,k)=>{const Q=slKat(c,k),r=rngOf(c.i*131+k*17+5);r();const look=rndHuman(r),L=LIDER.filter(a=>a!==c.lider),ad=L[(c.i*7+k*11+3)%L.length],team=teamFor(c.t,Q.n,Q.lv,Q.tier,r),th=T[c.t];look.shirt=th.c;look.vurgu='#ffd34d';if(k===3)look.scarf='#ffd34d';return{...Q,look,ad,team}};
const SLN=['Birinci','İkinci','Üçüncü','Dördüncü'],SLG=[
 ['Hoş geldin. Şampiyona giden yol dört kapı. Birincisinin önünde ben duruyorum.','Ayakkabını sildin mi? Güzel. Şimdi dövüşebiliriz.','Buradan içerisi ciddi. Ben değilim ama içerisi ciddi.'],
 ['İlk kapıyı açan çok olur. İkincisinin eşiği daha aşınmamış, bak.','Öndeki arkadaş seni yordu mu? Umarım yormuştur.','Sesini duydum, hazırlandım. Biraz da korktum. Geçti.'],
 ['Üç, benim uğurlu sayım. Senin için aynısını söyleyemem.','Buraya kadar geldiysen iyisin. Buradan ötesi için iyi yetmiyor.','Kapıyı ben boyadım. Çizilsin istemem, o yüzden seni durduracağım.'],
 ['Arkamda şampiyon var. Beni geçmeden onu göremezsin, boşuna boynunu uzatma.','Son kapı en ağır olanıdır. Menteşesi değil, bekçisi yüzünden.','Şampiyonla her sabah çalışırım. Her sabah kaybederim. Bugün hıncımı alacağım.']],
 SLY=['Kapı senin. Selam söyle içeridekilere.','Dürüst dövüştün. Geç bakalım.','Tamam, tamam. Kolu çeviriyorum, sen soluklan.','Şampiyon seni duydu. Ayağa kalktı bile. Ağır ağır git.'];
// türe göre süs: x,z yerine bir köşe eşyası
const SLS={
 toprak(b,x,z,r){for(let i=0;i<4;i++)b.add(G.oct,pick(['#a8743f','#8a5a30','#c4935a'],r),x+(r()-.5)*.8,.25+i*.12,z+(r()-.5)*.9,.35+r()*.3,.4+r()*.4,.35+r()*.3,r(),r()*3)},
 bocek(b,x,z,r){for(let i=0;i<6;i++)b.add(G.drum,i%2?'#f0b429':'#d98f1c',x+(i%2-.5)*.62,.22+Math.floor(i/2)*.4,z+(r()-.5)*.15,.36,.38,.36);b.add(G.sph,'#7fae3c',x,1.55,z,.26,.34,.26)},
 su(b,x,z){b.add(G.drum,'#dfe9ec',x,.2,z,.85,.4,.85);b.add(G.drum,'#3fa9e0',x,.38,z,.7,.08,.7);b.add(G.cone,'#9fe0fa',x,.85,z,.16,.9,.16);b.add(G.tor,'#d8f4ff',x,.45,z,.4,.4,.2,1.57)},
 ucus(b,x,z){b.add(G.cyl,'#f3efe2',x,1.2,z,.06,2.4,.06);for(let i=0;i<3;i++)b.add(G.box,i%2?'#fff':'#9ec7f0',x+.45,2.15-i*.22,z,.9-i*.2,.18,.04,0,0,.12);b.add(G.drum,'#8fa8c4',x,.08,z,.4,.16,.4);b.add(G.sph,'#ffd34d',x,2.45,z,.1)},
 ates(b,x,z){b.add(G.cyl,'#3a2a2a',x,.5,z,.1,1,.1);b.add(G.tap,'#5a3a32',x,1.05,z,.5,.4,.5);b.add(G.cone,'#ff6a1f',x,1.55,z,.34,.9,.34);b.add(G.cone,'#ffd34d',x,1.45,z+.12,.2,.6,.2)},
 kaya(b,x,z,r){for(let i=0;i<4;i++)b.add(G.cone,pick(['#8b8780','#a39d92','#6f6b66'],r),x+(i%2-.5)*.6,.6+(i%3)*.2,z+(r()-.5)*.9,.34,1.2+(i%3)*.45,.34)},
 elektrik(b,x,z){b.add(G.cyl,'#4a5068',x,.8,z,.16,1.6,.16);for(let i=0;i<4;i++)b.add(G.tor,'#e0a030',x,.5+i*.3,z,.32,.32,.4,1.57);b.add(G.sph,'#ffe14d',x,1.95,z,.32)},
 zehir(b,x,z){b.add(G.drum,'#4a4358',x,.5,z,.55,1,.55);b.add(G.drum,'#b46be0',x,1,z,.46,.08,.46);b.add(G.sph,'#d69af5',x-.15,1.08,z+.1,.16);b.add(G.sph,'#d69af5',x+.2,1.06,z-.1,.11);b.add(G.tor,'#ffd34d',x,.55,z,.56,.56,.25,1.57)},
 dovus(b,x,z){b.add(G.cyl,'#3a3f4a',x,1.5,z-.45,.06,3,.06);b.add(G.box,'#3a3f4a',x,2.95,z-.2,.08,.08,.6);b.add(G.cyl,'#a8303a',x,1.45,z,.32,1.3,.32);b.add(G.cyl,'#f3efe2',x,1.5,z,.33,.16,.33);b.add(G.cyl,'#777',x,2.5,z,.02,.9,.02)},
 buz(b,x,z,r){for(let i=0;i<5;i++)b.add(G.oct,i%2?'#bff0ff':'#7fd0f0',x+(r()-.5)*.8,.6+r()*.3,z+(r()-.5)*.8,.2+r()*.12,.7+r()*.7,.2+r()*.12,(r()-.5)*.5,0,(r()-.5)*.5)},
 psisik(b,x,z){b.add(G.drum,'#5a3a78',x,.15,z,.5,.3,.5);b.add(G.sph,'#f58ac8',x,1.35,z,.36);b.add(G.tor,'#ffd34d',x,1.35,z,.6,.6,.2,1.2,.3);b.add(G.tor,'#c9a0ff',x,1.35,z,.72,.72,.16,.5,.9)},
 hayalet(b,x,z,r){for(let i=0;i<4;i++){const X=x+(r()-.5)*.8,Z=z+(r()-.5)*.8,h=.3+r()*.6;b.add(G.cyl,'#e9e4da',X,h/2,Z,.1,h,.1);b.add(G.cone,'#8f7bff',X,h+.15,Z,.07,.26,.07)}b.add(G.oct,'#4a3f78',x,1.6,z,.22,.4,.22)}};
const SLEN=9.4,SLB=6.8,SLD=3+SLB*4+8;
function odaArena(E,c){const b=E.b,th=T[c.t],r=rngOf(c.i*61+13),w=E.w=SLEN,d=E.d=SLD,H=3.8,on=d/2,ac1=renk(th.c,'#ffffff',.55),koyu=renk(th.c,'#1b1a2a',.72),dv=renk('#e6dfd6',th.c,.2);let K0=slK(c);E.uz=1.12;E.kp=[];E.sv=[];
 const adY=()=>E.ad=K0<4?`${c.n} arenası, ${K0}/4 savaşçı`:`${c.n} arenası`;adY();
 MB.oda(b,w,d,{h:H,z1:renk('#cbbfae',th.c,.16),z2:renk('#bcae9c',th.c,.2),du:dv,du2:renk(dv,'#5a4a6a',.12),al:renk(th.c,'#2a2438',.45),kn:renk(th.c,'#ffd34d',.35)});
 // şampiyona uzanan halı ve duvar boyu renkli şerit
 b.add(G.box,koyu,0,.014,-.6,2.1,.02,d-1.6);b.two(s=>{b.add(G.box,'#ffd34d',s*1.08,.016,-.6,.07,.022,d-1.6);b.add(G.box,th.c,s*(w/2-.09),.12,0,.16,.2,d)});
 for(let k=0;k<=4;k++){const z=on-3-SLB*k-(k<4?SLB/2:4);b.two(s=>{for(const q of[-1.7,1.5]){SLS[c.t](b,s*(w/2-.95),z+q,r);E.cl.push([s*(w/2-.95),z+q,.55])}b.add(G.box,th.c,s*(w/2-.03),2.35,z,.05,1.7,1);b.add(G.box,'#ffd34d',s*(w/2-.04),3.2,z,.07,.09,1.2)});if(k===4)break;b.add(G.drum,ac1,0,.022,z,2.75,.03,2.75);b.add(G.drum,renk(th.c,'#2a2438',.25),0,.03,z,2.5,.03,2.5);b.add(G.box,ac1,0,.045,z,5,.02,.1);b.add(G.drum,ac1,0,.045,z,.7,.02,.7)}
 // dört savaşçı ve kapıları
 for(let k=0;k<4;k++){const zo=on-3-SLB*k-SLB/2,zk=zo-SLB/2,Q=slSav(c,k),acik=k<K0,ust=new THREE.Group();E.g.add(ust);
  b.two(s=>{b.add(G.box,renk(th.c,'#2a2438',.35),s*(w/4+.6),.16,zk,w/2-1.2,.32,.42);E.kt.push([s*(w/4+.6),zk,w/4-.6,.2])});
  const u=new Bld();u.two(s=>{u.add(G.box,dv,s*(w/4+.6),H/2,zk,w/2-1.2,H,.32);u.add(G.box,renk(th.c,'#2a2438',.35),s*(w/4+.6),1.06,zk,w/2-1.2,.1,.38);u.add(G.cyl,'#f6f0e6',s*1.42,1.5,zk+.12,.2,3,.2);u.add(G.drum,'#ffd34d',s*1.42,3,zk+.12,.28,.16,.28);u.add(G.drum,th.c,s*1.42,.12,zk+.12,.3,.24,.3)});u.add(G.box,dv,0,3.35,zk,2.5,.9,.32);u.add(G.box,'#ffd34d',0,2.94,zk+.02,2.5,.09,.38);const um=u.mesh();kontur(um);ust.add(um);
  const kan=[-1,1].map(s=>{const q=new Bld();q.add(G.box,renk(th.c,'#2a2438',.3),s*.6,1.46,0,1.18,2.9,.14);q.add(G.box,th.c,s*.6,1.46,.05,.94,2.6,.1);for(const y of[.6,2.3])q.add(G.box,'#ffd34d',s*.6,y,.08,1.14,.1,.1);q.add(G.hem,'#ffd34d',s*.02,1.46,.1,.32,.2,.32,1.57,0,0);q.add(G.sph,'#e9c46a',s*.24,1.1,.14,.08);const m=q.mesh();m.position.set(acik?s*1.2:0,0,zk);ust.add(m);return{m,s}});
  const isk=['#e8503a','#5fe08a'].map(cl=>{const q=new Bld();q.add(G.sph,cl,0,3.4,zk+.2,.17);const m=q.mesh();ust.add(m);return m});
  const l=label(k<3?`${k+1}. kapı`:'Şampiyon kapısı','#fff',k<3?renk(th.c,'#1b1a2a',.45):'#a8303a',.36);l.position.set(0,3.95,zk+.3);ust.add(l);
  const yan=k%2?1:-1,sx=acik?yan*2.05:0,sz=zo-1.35,kis=evKis(E,Q.look,sx,sz,0,{gec:1}),cl=[sx,sz,.36],sn=Q.team[Q.team.length-1];E.cl.push(cl);const hv=Math.min(1.75,1.15+k*.18);evYar(E,sn.l,sn.s,vr(sn),-yan*2.55,sz+.1,yan*.45,hv);E.cl.push([-yan*2.55,sz+.1,.6]);
  const mm=evIs(E,mark(Q.cift?'2':k===3?'★':'×',k===3?'#ffd34d':'#ff8a70'),sx,sz),kb=[0,zk,1.2,.16],Kp={k,zk,acik,t:acik?1:0,ust,kis};if(!acik)E.kt.push(kb);E.kp.push(Kp);
  Kp.ac=()=>{Kp.acik=1;const i=E.kt.indexOf(kb);if(i>=0)E.kt.splice(i,1);Kp.yur=yan*2.05};
  E.upd.push((dt,t)=>{Kp.t=clamp(Kp.t+(Kp.acik?dt*.8:0),0,1);const e=Kp.t*Kp.t*(3-2*Kp.t);for(const q of kan)q.m.position.x=q.s*1.2*e;isk[0].visible=!Kp.acik;isk[1].visible=!!Kp.acik;ust.visible=E.z>zk-.25;mm.visible=!Kp.acik&&k===K0;
   if(Kp.yur!=null){const f=Kp.yur-kis.x;if(Math.abs(f)<.05)Kp.yur=null;else{kis.x+=Math.sign(f)*Math.min(Math.abs(f),dt*1.7);kis.g.position.x=cl[0]=mm.position.x=kis.x;kis.g.rotation.y=kis.r=turn(kis.r,Math.sign(f)*1.57,1-Math.exp(-dt*12));adimla(kis.g,t*8,3,t)}}
   if(Kp.acik&&Kp.t<1&&R()<dt*40)EVF.emit({x:(R()-.5)*2.4,y:R()*2.8,z:zk+.3,vy:.4,c:pick(['#ffd34d',th.c,'#fff']),s:.07,l:.8})});
  E.ac.push({x:sx,z:sz+.6,r:2,on:()=>k===K0,n:'Meydan oku',f:()=>busy(()=>slDov(E,c,k,Q,Kp,()=>{K0=slK(c);adY()}))},{x:yan*2.05,z:sz+.3,r:1.5,on:()=>k<K0,n:'Konuş',f:()=>busy(()=>slSoh(E,c,k,Q,kis))},{x:0,z:zk+.7,r:1.2,on:()=>!Kp.acik,n:'Kapıya bak',f:()=>{snd(140,.12,'square',.06,90);toast(`Kapı kilitli. Önce ${Q.ad} yenilmeli.`)}})}
 // çeşme: dört savaşçıyı geçen, şampiyondan önce bir kez tazelenir
 const zs=-on,cx=-2.9,cz=zs+6.3;b.add(G.drum,'#dfe9ec',cx,.25,cz,.72,.5,.72);b.add(G.drum,'#6fd8ec',cx,.48,cz,.56,.08,.56);b.add(G.sph,'#ff8fb0',cx,.95,cz,.15,.28,.15);E.cl.push([cx,cz,.75]);E.upd.push(dt=>{if(!E.ic&&K0>3&&R()<dt*9)EVF.emit({x:cx+(R()-.5)*.8,y:.6,z:cz+(R()-.5)*.8,vy:.9,c:'#c8f8ff',s:.06,l:.9})});
 E.ac.push({x:cx,z:cz,r:1.55,on:()=>!E.ic,n:'Çeşmeden iç',f:()=>busy(async()=>{E.ic=1;S.team.forEach(c=>c.hp=c.st[0]);save();hud();[523,659,784].forEach((f,i)=>setTimeout(()=>snd(f,.3,'sine',.1),i*140));EVF.burst(new V3(cx,1,cz),40,{c:['#c8f8ff','#fff','#ffc4dc'],s:.1},3,2);toast('Takımın tazelendi. Şampiyon seni bekliyor.')})});
 // şampiyonun kürsüsü
 b.add(G.drum,'#ffd34d',0,.05,zs+2.7,3.1,.1,2.4);b.add(G.drum,koyu,0,.09,zs+2.7,2.9,.1,2.2);b.add(G.drum,ac1,0,.13,zs+2.7,1.3,.06,1);b.add(G.box,renk(th.c,'#2a2438',.4),0,2.2,zs+.08,3.4,3.1,.1);b.add(G.box,'#ffd34d',0,3.76,zs+.1,3.6,.1,.16);b.add(G.oct,ac1,0,2.45,zs+.2,.7,.95,.12);b.add(G.oct,th.c,0,2.45,zs+.28,.5,.7,.1);
 b.two(s=>{b.add(G.cyl,'#f6f0e6',s*2.15,1.8,zs+.5,.24,3.6,.24);b.add(G.drum,'#ffd34d',s*2.15,3.55,zs+.5,.36,.2,.36);b.add(G.drum,'#ffd34d',s*2.15,.15,zs+.5,.38,.3,.38);E.cl.push([s*2.15,zs+.5,.4])});
 const lr=rngOf(c.i*97+31);lr();const ll=rndHuman(lr);Object.assign(ll,{ust:'palto',shirt:renk(th.c,'#1b1a2a',.35),ic:th.c,vurgu:'#ffd34d',scarf:'#ffd34d'});const lz=zs+2.5,lk=evKis(E,ll,0,lz,0),kad=teamFor(c.t,trSize(c.i),c.lv,.12+c.i/50*.52,rngOf(c.i*7+3)),yl=kad[kad.length-1];lk.g.position.y=.14;evYar(E,yl.l,yl.s,vr(yl),2.35,lz+.5,-.4,2.1);E.cl.push([2.35,lz+.5,.85]);const lm=evIs(E,mark('★','#ffd34d'),0,lz,2.95);E.upd.push(()=>lm.visible=c.i>=S.b);
 {const l=label(`Şampiyon ${c.lider}`,'#fff','#a8303a',.42);l.position.set(0,3.95,zs+.4);E.g.add(l)}
 E.ac.push({x:0,z:lz+.9,r:2.1,on:()=>K0>3,n:()=>c.i<S.b?'Rövanş iste':'Şampiyona meydan oku',f:()=>busy(async()=>{lk.bak=1;try{await arena(c)}finally{lk.bak=0;adY()}})});
 // ışık oyuncuyla yürür
 E.upd.push(()=>{EVI.position.z=8+E.z;EVI.target.position.z=E.z;EVI.target.updateMatrixWorld()});
 if(K0<4)setTimeout(()=>{if(EV===E)toast(K0?`${K0} kapı açık. Sıradaki: ${SLN[K0].toLocaleLowerCase('tr')} savaşçı.`:'Dört savaşçıyı sırayla yen. Her biri bir kapı açar, sonunda şampiyon bekliyor.',4200)},700)}
async function slDov(E,c,k,Q,Kp,yaz){const kis=Kp.kis;kis.bak=1;try{
  if(c.i>S.b){await alt(Q.ad,`Hevesini sevdim ama yolun sırası var. Önce ${CITY[S.b].n} arenasının şampiyonunu yen, sonra bu kapılar sana da açılır.`);return}
  if(await alt(Q.ad,`${SLG[k][c.i%3]} (${Q.n} yaratık, yaklaşık ${Q.lv}. seviye${Q.cift?', ikili dövüş':''})`,['Dövüşelim','Biraz bekle']))return}finally{kis.bak=0}
 if(!alive()){toast('Ayakta yaratığın yok. Şifa evine uğra, kapılar açık kalır.');return}
 const cift=Q.cift&&Q.n>1&&S.team.filter(x=>x.hp>0).length>1,x=await fight({kind:'egitmen',team:slSav(c,k).team,n:cift?2:1,name:`${SLN[k]} savaşçı ${Q.ad}`,type:c.t,soft:1,noRun:1,smart:Q.smart,hava:'acik',gold:60+c.i*22+k*(12+c.i*3)});
 if(x!=='kazan'){await dlg('Bu kapı şimdilik kapalı',`<p>${Q.ad} seni durdurdu.${k?` Açtığın ${k} kapı açık kalıyor, kaldığın yerden devam edersin.`:''}</p>`,['Şifa evine git']);S.heal=c.i;goHeal();return}
 S.sal[c.i]=k+1;S.st.sal=(S.st.sal||0)+1;save();await alt(Q.ad,SLY[k]);
 // kapı açılırken kamera kapıya döner
 E.odak=Kp.zk+2.6;Kp.ac();yaz();noise(.9,.16,260);snd(98,.9,'sawtooth',.05,70);await sleep(.9);[392,523,659,784].forEach((f,i)=>setTimeout(()=>snd(f,.28,'triangle',.11),i*110));EVF.burst(new V3(0,1.6,Kp.zk+.3),36,{c:['#ffd34d','#fff',T[c.t].c],s:.1,g:3},4,3);await sleep(.8);E.odak=null;
 if(k%2)odulVer({[c.i<15?'can1':c.i<30?'can2':'can3']:1});toast(k<3?`${k+1}. kapı açıldı! Sırada ${SLN[k+1].toLocaleLowerCase('tr')} savaşçı var.`:'Son kapı açıldı! Çeşmeden iç, sonra şampiyonun karşısına çık.',4200)}
async function slSoh(E,c,k,Q,kis){kis.bak=1;const id='sl'+(c.i*4+k),din=Date.now()-(S.tr[id]||0)<24e4;try{if(await alt(Q.ad,din?'Yaratıklarım soluklansın, birazdan yine dövüşürüz.':c.i<S.b?'Rozeti aldın, hâlâ geliyorsun. Bunu saygı sayıyorum. Bir antrenman dövüşü?':'Kapı açık, yolun açık. İstersen bir antrenman dövüşü yaparız.',din?undefined:['Dövüşelim','Sonra'])||din)return}finally{kis.bak=0}
 if(!alive()){toast('Ayakta yaratığın yok.');return}const x=await fight({kind:'egitmen',team:teamFor(c.t,Q.n,Q.lv,Q.tier,R),name:Q.ad,type:c.t,soft:1,noRun:1,smart:Q.smart,hava:'acik',gold:30+c.i*10});if(x==='kazan')S.tr[id]=Date.now();else{S.heal=c.i;goHeal()}save()}

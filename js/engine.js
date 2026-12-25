// ---------- Savaş motoru (görüntüden bağımsız) ----------
// taraf: {team:[], act:[idx,idx], n:1|2}; B.ev(olay) ile görüntüye haber verir
class Battle{
 constructor(p,e,n,o={}){this.S=[{team:p,act:[]},{team:e,act:[]}];this.n=n;this.o=o;this.turn=0;this.V=new Map();this.hook=o.hook||(async()=>{});this.kalkti=new Set();this.cevler=new Map();this.cevK=[0,0];this.hava0=this.hava=o.hava||'acik';this.havaT=0;this.zor=o.zor||1;this.esik=o.esik||[];this.sv=o.svSin||0;this.akil=o.akil||0;this.degN=0;this.degT=-9;this.gor=new Set();this.asil=new Map();this.esK=new Map();
  for(const s of this.S){s.team.forEach((c,i)=>{if(c.hp>0&&s.act.length<n)s.act.push(i)});s.act.forEach(i=>this.enter(s.team[i]))}}
 enter(c){this.V.set(c,{b:{fs:0,fd:0,ps:0,pd:0,hz:0,is:0,kc:0},d:null,dt:0,sr:0,cd:{},kalkan:c.gt==='g_psisik'?1:0,kritik:0,muhur:0,diken:0,dv:0,tohum:null,lanet:0,yeni:1,zirh:0,cev:this.cevler.get(c)||null})}
 // meydan kuralı: seviyesi sınırı aşan yaratığımız o seviyedeki gücüyle dövüşür
 olc(c,i){if(!this.sv||c.lv<=this.sv||!this.bizim(c))return 1;let e=this.esK.get(c);if(!e)this.esK.set(c,e=c.st.map((_,q)=>zrOran(c,q,this.sv)));return e[i]}
 tur(c){const v=this.V.get(c);return v&&v.cev||LN[c.l].t}
 bizim(c){return this.S[0].team.includes(c)}
 oz(c){return LN[c.l].oz}
 v(c){return this.V.get(c)}
 at(s,k){const i=this.S[s].act[k];return i==null?null:this.S[s].team[i]}
 live(s){return this.S[s].act.map((i,k)=>({c:i==null?null:this.S[s].team[i],k,s})).filter(x=>x.c&&x.c.hp>0)}
 bench(s){return this.S[s].team.map((c,i)=>i).filter(i=>this.S[s].team[i].hp>0&&!this.S[s].act.includes(i))}
 mul(n){return n>=0?(2+n)/2:2/(2-n)}
 stat(c,k){const i={fs:1,fd:2,ps:3,pd:4,hz:5}[k],v=this.v(c);let x=c.st[i]*this.olc(c,i)*this.mul(v.b[k])*huyK(c,i)*talK(c,i)*(window.TILS&&TILS[k]&&this.bizim(c)?TILS[k]:1);if(k==='pd'&&this.hava==='kum'&&['toprak','kaya'].includes(this.tur(c))||k==='fd'&&this.hava==='kar'&&this.tur(c)==='buz')x*=1.25;if(k==='fs'&&v.d==='yanik')x*=.75;if(k==='hz'){if(v.d==='felc')x*=.5;if(v.yeni&&this.oz(c)==='atik')x*=1.5}const q=IT[c.tk];if(q&&q.m&&q.m[k])x*=q.m[k];if(k==='hz'&&c.gt==='g_elektrik')x*=1.5;return x}
 est(a,d,id){const k=SK[id];if(!k.p)return 0;const f=k.k==='f',m=k.multi?(k.multi[0]+k.multi[1])/2:1,e=(k.t==='yok'?1:eff(k.t,this.tur(d)))*(this.oz(a)==='koz'&&k.t===LN[a.l].t&&a.hp<a.st[0]/3?1.3:1)*(this.oz(a)==='avci'&&k.t!=='yok'&&eff(k.t,this.tur(d))>1?1.15:1)*(f&&this.oz(d)==='kalin'||!f&&this.oz(d)==='dingin'?.87:1)*(a.gt==='g_dovus'?1.2:1)*(d.gt==='g_toprak'?.82:1);
  const b=(a.sb[id]||0)*this.olc(a,1)*(k.multi?1.1/m:Math.sqrt(k.p/16));
  return (k.p+b)*this.stat(a,f?'fs':'ps')/this.stat(d,f?'fd':'pd')*.56/this.olc(d,0)/(1+(this.sv&&this.bizim(a)?Math.min(a.lv,this.sv):a.lv)*.024)*e*this.stab(a,k.t)*havaK(this.hava,k.t)*(this.bizim(a)?1:this.zor)*m*(k.uyku&&this.v(d).d==='uyku'?k.uyku:1)}
 // kendi türüyle vuruş; cevher türü üstüne biner
 stab(a,t){const v=this.v(a),o=LN[a.l].t===t,k=v&&v.cev===t;return o&&k?1.45:o||k?1.2:1}
 can(c,id){const v=this.v(c);return !(v.cd[id]>0)&&!(v.muhur>0&&SK[id].k==='d')}
 ai(s,k,smart=.8){const c=this.at(s,k),foes=this.live(1-s);let best=null,bs=-1;
  for(const id of c.sk){if(!this.can(c,id))continue;const K=SK[id];
   for(const f of foes){let x;if(K.p){const e=this.est(c,f.c,id);x=Math.min(e,f.c.hp)/f.c.st[0]*K.a+(e>=f.c.hp?.5:0)}
    else{x=0;const v=this.v(c),w=this.v(f.c);for(const[g,,q]of K.fx){if(g.endsWith('+'))x+=v.b[g.slice(0,2)]<2&&this.turn<6?.13*q:0;else if(g.endsWith('-'))x+=w.b[g.slice(0,2)]>-2?.1*q:0;
     else if(DUR[g])x+=w.d?0:.3;else if(g==='sifa')x+=c.hp/c.st[0]<.45?.5:0;else if(g==='tohum')x+=w.tohum?0:.24;else if(g==='lanet')x+=w.lanet?0:.24;else if(g==='kalkan')x+=v.d||w.d?.12:.04;else if(g==='arin')x+=v.d?.25:0;else if(g==='hava')x+=this.hava===q||this.turn>8?0:.2;else if(g==='muhur')x+=w.muhur?0:.08;else x+=v[g]?0:.14}}
    x*=smart+R()*(1.15-smart)*1.4;if(x>bs){bs=x;best={t:'sk',id,tg:f.k}}}}
  return best||{t:'sk',id:'tos',tg:foes[0]?.k||0}}
 async ev(o){await this.hook(o)}
 async hurt(c,x,why){x=Math.max(1,Math.round(x));const fs=this.fazSin(c);if(fs&&c.hp-x<fs)x=Math.max(0,c.hp-fs);c.hp=Math.max(0,c.hp-x);await this.ev({e:'hasar',c,x,why});if(c.hp<=0)await this.oldu(c);else await this.fazBak(c)}
 async oldu(c){if(c.gt==='g_hayalet'&&!this.kalkti.has(c)){this.kalkti.add(c);await this.ev({e:'yazi',m:`${spName(c)}, Ruh feneriyle yeniden ayağa kalktı!`});await this.heal(c,c.st[0]*.3);return}await this.ev({e:'bayildi',c})}
 async heal(c,x){x=Math.min(c.st[0]-c.hp,Math.round(x));if(x>0){c.hp+=x;await this.ev({e:'sifa',c,x})}}
 async fx(c,d,[f,ch,q],own){if(R()>ch)return;const v=this.v(c);
  if(f.endsWith('+')||f.endsWith('-')){const up=f.endsWith('+'),t=up?c:d;if(!up&&(!d||d.hp<=0))return;const w=this.v(t),s=f.slice(0,2),old=w.b[s];w.b[s]=clamp(old+(up?q:-q),-4,4);await this.ev({e:'kademe',c:t,s,up,same:w.b[s]===old});return}
  if(DUR[f]){if(d.hp<=0)return;const w=this.v(d);if(!w.d&&this.oz(d)==='temiz'&&R()<.5){await this.ev({e:'yazi',m:`${spName(d)} temiz kanı sayesinde etkilenmedi.`});return}if(w.d){if(own)await this.ev({e:'yazi',m:`${spName(d)} zaten etkilenmiş.`});return}
   const im={ates:'yanik',zehir:'zehir',elektrik:'felc',buz:'donma'}[this.tur(d)];if(im===f){if(own)await this.ev({e:'yazi',m:`${spName(d)} buna bağışık.`});return}
   w.d=f;w.dt=f==='uyku'?ri(1,3):f==='donma'?ri(1,2):0;await this.ev({e:'durum',c:d,d:f});return}
  const w=d&&this.v(d);
  if(f==='sersem'){if(d.hp>0&&!w.sr){w.sr=3;await this.ev({e:'durum',c:d,d:'sersem'})}}
  else if(f==='sifa')await this.heal(c,c.st[0]*q);
  else if(f==='kalkan'){v.kalkan=1;await this.ev({e:'guc',c,m:`${spName(c)} kalkan aldı.`})}
  else if(f==='arin'){v.d=null;v.sr=0;v.tohum=null;v.lanet=0;for(const s in v.b)v.b[s]=Math.max(0,v.b[s]);await this.ev({e:'guc',c,m:`${spName(c)} kötü etkilerden arındı.`})}
  else if(f==='kritik'){v.kritik=1;await this.ev({e:'guc',c,m:`${spName(c)} zayıf noktayı arıyor.`})}
  else if(f==='hava'){if(this.hava===q)await this.ev({e:'yazi',m:'Hava zaten böyle.'});else{this.hava=q;this.havaT=5;await this.ev({e:'hava',m:`Hava değişti: ${HAVA[q].n.toLocaleLowerCase('tr')}!`})}}
  else if(f==='diken'){v.diken=4;v.dv=q;await this.ev({e:'guc',c,m:`${spName(c)} dikenlerle kaplandı.`})}
  else if(f==='muhur'){w.muhur=q+1;await this.ev({e:'kotu',c:d,m:`${spName(d)} mühürlendi, durum saldırısı kullanamaz.`})}
  else if(f==='tohum'){if(!w.tohum){w.tohum=c;w.tq=q;await this.ev({e:'kotu',c:d,m:`${spName(d)} üzerine sömürgen tohum yerleşti.`})}}
  else if(f==='lanet'){if(!w.lanet){w.lanet=q;await this.ev({e:'kotu',c:d,m:`${spName(d)} lanetlendi.`})}}}
 async use(s,k,ac){const c=this.at(s,k);if(!c||c.hp<=0)return;const v=this.v(c),K=SK[ac.id];
  if(v.d==='uyku'||v.d==='donma'){if(v.dt>0){v.dt--;await this.ev({e:'yazi',c,m:`${spName(c)} ${v.d==='uyku'?'uyuyor':'buz içinde'}, hamle yapamadı.`});return}v.d=null;await this.ev({e:'uyan',c,m:`${spName(c)} kendine geldi.`})}
  if(v.d==='felc'&&R()<.25){await this.ev({e:'yazi',c,m:`${spName(c)} felçten kıpırdayamadı.`});return}
  if(v.sr>0){v.sr--;if(R()<.33){await this.ev({e:'yazi',c,m:`${spName(c)} sersemledi ve kendine vurdu.`});await this.hurt(c,c.st[1]/c.st[2]*(8+c.lv*.5));return}}
  if(K.cd)v.cd[ac.id]=K.cd+1;
  let tg=null;if(K.p||K.fx.some(f=>!f[0].endsWith('+')&&!KENDI.includes(f[0]))){tg=this.at(1-s,ac.tg);if(!tg||tg.hp<=0)tg=this.live(1-s)[0]?.c;if(!tg)return}
  if(this.bizim(c))this.gor.add(ac.id);await this.ev({e:'saldiri',c,d:tg,id:ac.id});
  if(tg){const w=this.v(tg);if(w.kalkan){await this.ev({e:'kalkan',c:tg,m:`${spName(tg)} kalkanıyla korundu.`});return}
   if(tg.gt==='g_ucus'&&K.p&&R()<.15){await this.ev({e:'iska',c:tg,m:`${spName(tg)} rüzgâr gibi sıyrıldı!`});return}
   if(R()>K.a*this.mul(v.b.is)/this.mul(w.b.kc)*(this.hava==='sis'&&K.p&&!HTUR.sis.includes(this.tur(c))?.92:1)){await this.ev({e:'iska',c:tg,m:'Iskaladı!'});return}}
  if(K.p){const n=K.multi?ri(...K.multi):c.gt==='g_bocek'&&R()<.25?2:1,e=K.t==='yok'?1:eff(K.t,this.tur(tg)),w=this.v(tg);let tot=0;const one=this.est(c,tg,ac.id)/(K.multi?(K.multi[0]+K.multi[1])/2:1);
   for(let i=0;i<n&&tg.hp>0;i++){const cr=v.kritik||R()<(this.oz(c)==='keskin'?.16:.06)+(IT[c.tk]?.kr||0)+((c.ds||0)>=70?.05:0);v.kritik=0;let x=Math.min(tg.hp,Math.max(1,Math.round(one*(i&&!K.multi?.5:1)*(.88+R()*.2)*(cr?1.6:1))));if(x>=tg.hp&&tg.hp===tg.st[0]&&x>1&&this.oz(tg)==='inat'){x=tg.hp-1;await this.ev({e:'yazi',m:`${spName(tg)} inatla ayakta kaldı!`})}if(x>=tg.hp&&x>1&&(tg.ds||0)>=90&&this.bizim(tg)&&!this.dayandi){this.dayandi=1;if(R()<.35){x=tg.hp-1;await this.ev({e:'yazi',m:`${spName(tg)} seni üzmemek için ayakta kaldı!`})}}const fs=this.fazSin(tg);if(fs&&tg.hp-x<=fs){x=tg.hp-fs;i=n}if(w.zirh>0){x=Math.max(1,Math.ceil(x*.35));w.zirh-=e>1?2:1;if(w.zirh<=0){w.zirh=0;tot+=x;tg.hp-=x;await this.ev({e:'hasar',c:tg,x,eff:e,cr,by:c,t:K.t,last:i>=n-1});await this.ev({e:'kirildi',c:tg,m:`${spName(tg)} cevher zırhı paramparça oldu!`});w.b.fd=Math.max(-4,w.b.fd-1);w.b.pd=Math.max(-4,w.b.pd-1);continue}}tot+=x;tg.hp-=x;await this.ev({e:'hasar',c:tg,x,eff:e,cr,by:c,t:K.t,last:i>=n-1});}
   if(n>1)await this.ev({e:'yazi',m:`${n} kez vurdu.`});
   if(tg.hp>0&&this.esik.length&&!this.bizim(tg)&&tg.hp/tg.st[0]<this.esik[0]){this.esik.shift();w.zirh=4;w.d=null;await this.ev({e:'zirh',c:tg,m:`${spName(tg)} cevher zırhı kuşandı!`})}
   await this.fazBak(tg);
   if(K.drain)await this.heal(c,tot*K.drain);if(K.recoil)await this.hurt(c,tot*K.recoil,'geri tepti');if(this.oz(tg)==='dikenli'&&K.k==='f'&&c.hp>0)await this.hurt(c,tot*.12,'dikenli tene çarptı');if(w.diken&&K.k==='f'&&c.hp>0)await this.hurt(c,tot*w.dv,'dikenlere çarptı');
   if(tg.gt==='g_kaya'&&K.k==='f'&&c.hp>0)await this.hurt(c,tot*.2,'taş zırha çarptı');
   if(K.t==='ates'&&w.d==='donma'){w.d=null}
   if(this.oz(c)==='bulas'&&tg.hp>0&&c.hp>0&&R()<.15)await this.fx(c,tg,[{ates:'yanik',zehir:'zehir',elektrik:'felc',buz:'donma'}[this.tur(c)]||'sersem',1]);
   {const q={g_ates:['yanik',.25],g_zehir:['zehir',.3],g_buz:['donma',.15]}[c.gt];if(q&&tg.hp>0&&c.hp>0&&!w.d&&R()<q[1])await this.fx(c,tg,[q[0],1])}
   if(tg.hp<=0){await this.oldu(tg);if(this.oz(c)==='cosku'&&c.hp>0)await this.fx(c,null,[LN[c.l].rol.includes(1)?'fs+':'ps+',1,1])}}
  for(const f of K.fx||[])if(c.hp>0||f[0].endsWith('-'))await this.fx(c,tg,f,!K.p)}
 async round(acts){ // acts: [{s,k,a}]
  this.turn++;const pr=a=>a.a.t==='sk'?(SK[a.a.id].once||0):5;
  acts.forEach(a=>{const c=this.at(a.s,a.k);a.c=c;a.h=c?this.stat(c,'hz')*(.95+R()*.1):0});acts.sort((a,b)=>pr(b)-pr(a)||b.h-a.h);
  for(const a of acts)if(a.a.cev&&a.c&&a.c.hp>0)await this.cevher(a.s,a.c);
  for(const a of acts){if(this.over())break;if(a.a.t==='sk'){if(this.at(a.s,a.k)===a.c)await this.use(a.s,a.k,a.a)}else if(a.a.t==='deg'){if(a.a.geri){if(this.at(a.s,a.k)!==a.a.geri||a.a.geri.hp<=0)continue;await this.ev({e:'geri',c:a.a.geri,s:a.s,k:a.k})}await this.swap(a.s,a.k,a.a.i)}else if(a.a.t==='fn')await a.a.fn()}
  for(const s of[0,1])for(const{c}of this.live(s)){if(this.over())break;const v=this.v(c),mx=c.st[0];
   if(this.hava==='kum'&&!['toprak','kaya'].includes(this.tur(c))&&!v.zirh&&!this.o.esik)await this.hurt(c,mx*.04,'kumdan yıprandı');if(c.hp<=0)continue;
   if(v.d&&(c.ds||0)>=50&&this.bizim(c)&&R()<.12){v.d=null;await this.ev({e:'uyan',c,m:`${spName(c)} sana bakıp güç buldu, silkinip kendine geldi.`})}
   if(v.d==='yanik')await this.hurt(c,mx*.06,'yanıyor');else if(v.d==='zehir'){v.dt++;await this.hurt(c,mx*Math.min(.16,.04+.02*v.dt),'zehirden acı çekiyor')}
   if(c.hp>0&&v.lanet)await this.hurt(c,mx*v.lanet,'lanetle sarsıldı');
   if(c.hp>0&&v.tohum){const x=mx*v.tq,th=v.tohum;await this.hurt(c,x,'tohuma can verdi');if(th.hp>0&&this.V.has(th))await this.heal(th,x)}
   if(c.hp>0&&this.oz(c)==='yenile'&&c.hp<mx)await this.heal(c,mx*.04);const sf=(IT[c.tk]?.can||0)+(IT[c.gt]?.can||0);if(c.hp>0&&sf&&c.hp<mx)await this.heal(c,mx*sf);v.yeni=0;v.kalkan=0;if(v.muhur)v.muhur--;if(v.diken)v.diken--;for(const i in v.cd)if(v.cd[i]>0)v.cd[i]--}
  if(this.havaT>0&&--this.havaT===0){this.hava=this.hava0;await this.ev({e:'hava',m:'Hava eski hâline döndü.'})}}
 async cevher(s,c){if(this.cevK[s])return;this.cevK[s]=1;this.cevler.set(c,c.ct);this.v(c).cev=c.ct;await this.ev({e:'cevher',c})}
 async swap(s,k,i){const S=this.S[s];S.act[k]=i;if(i!=null){this.enter(S.team[i]);await this.ev({e:'gir',s,k,c:S.team[i]});await this.gir(s,k)}}
 async gir(s,k){const c=this.at(s,k);if(c&&this.oz(c)==='urkut'){await this.ev({e:'yazi',m:`${spName(c)} ürkütücü bir bakış attı.`});for(const f of this.live(1-s))await this.fx(c,f.c,['fs-',1,1])}}
 over(){if(this.yak)return'yakala';if(this.kacti)return'kac';for(const s of[0,1])if(!this.S[s].team.some(c=>c.hp>0))return s===1?'kazan':'kaybet';return null}
 aiNext(s){const b=this.bench(s);if(!b.length)return null;if(!this.akil||s===0)return b[0];return this.zrYedek(s).map(i=>[this.zrPuan(this.S[s].team[i],s),i]).sort((x,y)=>y[0]-x[0])[0][1]}
}

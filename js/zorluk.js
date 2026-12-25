// ---------- Zorluk: akıllı rakip, seviye sınırı, aşamalı patron, zor yakalama, tek kayıt ----------
// Ayarlardaki zorluk "Kolay" ise akıl, meydan kuralı ve yakalarken saldırı kapanır, patronlar tek aşama değiştirir.
const zrZor=()=>S.opt.zor??1;
// yaratığın i. özelliği sv. seviyede olsaydı şimdikinin kaçta kaçı olurdu
const zrOran=(c,i,sv)=>c.lv<=sv?1:clamp((c.st[i]-beklen(snOf(c),c,i)*(c.lv-sv)*carp(c))/c.st[i],.12,1);
// dövüş başlamadan rakibi hazırlar. o: fight'a verilen ayarlar
function zrHazir(o){if(GOSTERI_()||o.dost)return;const T_=o.team,ust=Math.max(...T_.map(c=>c.lv)),z=zrZor(),son=T_[T_.length-1],vahsi=o.kind==='vahsi';
 // aşamalar: patronun canı bu oranlara inince tür ve saldırı değişir
 let F=null;if(vahsi){if(o.devc||o.noFlee)F=[.5]}else if(T_.length===1&&son.dev&&son.lv>=25){F=son.lv<40?[.5]:[.66,.33];/* aşamalar zaten zorlaştırır, canı biraz azalır */if(z){son.st=son.st.slice();son.st[0]=Math.round(son.st[0]*.85);son.hp=Math.min(son.hp,son.st[0])}}else if(o.ci!=null&&o.ci>=3)F=o.ci<40?[.5]:[.6,.3];
 if(F){if(!z)F=F.slice(-1);son.fz=F.slice();son.fzN=F.length+1}
 if(vahsi||!z)return;
 // meydan kuralı: fazla seviye işe yaramaz
 o.svSin=ust+(o.ci!=null||o.salon?2:3);
 o.akil=ust<9?0:ust<20?1:ust<45?2:3;if(z>1&&ust>8)o.akil=Math.min(3,o.akil+1);if(!o.akil)return;
 const biz=S.team.filter(c=>c.hp>0),tur=biz.map(c=>LN[c.l].t),puan=t=>tur.reduce((a,d)=>a+ustun(t,d),0);
 // şampiyon, kendi türünden olmayan bir yaratığını takımına göre seçer
 if(o.akil>2&&o.ci!=null)for(let i=0,n=0;i<T_.length-1&&n<1;i++){const c=T_[i],L=LN[c.l];if(L.t===o.type)continue;const t=TK.slice().sort((a,b)=>puan(b)-puan(a))[0];if(puan(t)<=puan(L.t))continue;const y=make(lineOfRar(t,Math.min(L.rar,2)),c.lv);sinifYuk(y,snOf(c));if(c.gt)y.gt='g_'+t;T_[i]=y;n++}
 // zayıf saldırısını, takımına en çok işleyenle değiştirir
 if(o.akil>1)for(const c of T_){const u=unlocked(c).filter(id=>SK[id].p&&!c.sk.includes(id)),d=id=>{const k=SK[id];return k.p*(k.multi?2.5:1)*k.a/(1+k.cd*.2)*(k.t===LN[c.l].t?1.2:1)*(k.k==='f'?c.st[1]:c.st[3])*tur.reduce((a,q)=>a+(k.t==='yok'?1:eff(k.t,q)),0)};if(!u.length)continue;
  const en=u.sort((a,b)=>d(b)-d(a))[0],za=c.sk.map((id,i)=>[SK[id].p?d(id):1e9,i]).sort((a,b)=>a[0]-b[0])[0];if(d(en)>za[0]){c.sk=c.sk.slice();c.sk[za[1]]=en}}
 // ilk çıkanı, senin öndekine göre seçer. En güçlüsü hep sona kalır
 if(T_.length>2&&biz.length){const on=LN[biz[0].l].t,A=T_.slice(0,-1).sort((a,b)=>ustun(LN[b.l].t,on)-ustun(LN[a.l].t,on));o.team=[...A,son]}}
// ---------- rakibin değiştirme aklı ----------
Object.assign(Battle.prototype,{
 // c, f karşısında ne kadar iyi: vereceği hasar eksi alacağı. Rakip yalnızca türünü ve gördüğü saldırıları bilir
 zrKarsi(c,f){const yok=!this.V.has(c);if(yok)this.enter(c);let v=0,a=0;for(const id of c.sk){const K=SK[id];if(K.p)v=Math.max(v,Math.min(1.2,this.est(c,f,id)*K.a/Math.max(1,f.hp)))}for(const id of f.sk){const K=SK[id];if(K.p&&(K.t===this.tur(f)||this.gor.has(id)))a=Math.max(a,Math.min(1.2,this.est(f,c,id)*K.a/Math.max(1,c.hp)))}if(yok)this.V.delete(c);return v-a},
 zrPuan(c,s){const L=this.live(1-s);return L.length?L.reduce((t,x)=>t+this.zrKarsi(c,x.c),0)/L.length:0},
 zrYedek(s){const b=this.bench(s),n=this.S[s].team.length-1;return b.length>1?b.filter(i=>i!==n):b},
 // hamle yerine geri çağırma. Bir dövüşte en çok akıl kadar, art arda değil
 aiDeg(s,k,al=[]){const c=this.at(s,k);if(!this.akil||!c||c.hp<=0||c.fz||this.degN>=this.akil||this.turn-this.degT<2||this.v(c).cev||c.hp/c.st[0]<.3)return null;
  const b=this.zrYedek(s).filter(i=>i!==this.S[s].team.length-1&&!al.includes(i));if(!b.length)return null;const su=this.zrPuan(c,s);if(su>-.12)return null;
  const e=b.map(i=>[this.zrPuan(this.S[s].team[i],s),i]).sort((a,b)=>b[0]-a[0])[0];if(e[0]<su+.35)return null;this.degN++;this.degT=this.turn;return{t:'deg',i:e[1],geri:c}},
 // ---------- aşamalar ----------
 fazSin(c){const F=c.fz;return F&&F.length?Math.ceil(F[0]*c.st[0]):0},
 async fazBak(c){if(!c.fz||!c.fz.length||c.hp<=0||c.hp>this.fazSin(c))return;c.fz.shift();const v=this.v(c),es=this.tur(c),as=LN[c.l].t,L=this.live(this.bizim(c)?1:0).map(x=>LN[x.c.l].t);
  const p=TK.filter(t=>t!==es&&t!==as).map(t=>[L.reduce((a,d)=>a+ustun(t,d),0)+R()*.9,t]).sort((a,b)=>b[0]-a[0]),t=p[0][1];
  if(!this.asil.has(c))this.asil.set(c,{sk:c.sk,sb:{...c.sb}});
  // yeni türün, seviyesine uygun en güçlü üç saldırısı; bir eski saldırısı ve durum saldırıları kalır
  const guc=id=>SK[id].p*(SK[id].multi?2.5:1)*SK[id].a*(SK[id].k==='f'?c.st[1]:c.st[3]),en=l=>l.sort((a,b)=>guc(b)-guc(a)),A=this.asil.get(c).sk,yeni=en([...new Set(byType[t].slice(0,4).flatMap(l=>pool(l.id).filter(q=>q[0]<=c.lv).map(q=>q[1])))].filter(id=>SK[id].p&&SK[id].t===t)).slice(0,3);
  const m=Object.values(c.sb),o=m.length?Math.round(m.reduce((a,b)=>a+b,0)/m.length):0;for(const id of yeni)if(!(id in c.sb))c.sb[id]=o;
  c.sk=[...new Set([...yeni,...en(A.filter(id=>SK[id].p)).slice(0,1),...A.filter(id=>!SK[id].p).slice(0,2)])];
  this.cevler.set(c,t);v.cev=t;v.cd={};v.d=null;v.dt=0;v.sr=0;v.tohum=null;v.lanet=0;v.muhur=0;for(const s in v.b)v.b[s]=Math.max(0,v.b[s]);if(!c.fz.length)v.b.hz=Math.min(4,v.b.hz+1);
  await this.ev({e:'faz',c,t,n:c.fzN-c.fz.length})},
 fazSon(){for(const[c,a]of this.asil){c.sk=a.sk;c.sb=a.sb}this.asil.clear();for(const s of this.S)for(const c of s.team){delete c.fz;delete c.fzN}}});
async function fazSahne(o){const c=o.c,g=VW.g.get(c),k=T[o.t].c;if(g){VW.focus=c;VW.cek('yuz',c,null,2,true);if(g.tac){g.remove(g.tac);g.tac=null}play(g,'kukre',1.4);const P=VW.mid(c,.5);snd(70,1.3,'sawtooth',.1,300);noise(.9,.3,300);fx.sh=.5;for(let i=0;i<50;i++){const a=i*.7;fx.emit({x:P.x+Math.cos(a)*2.6,y:.2+R()*2.8,z:P.z+Math.sin(a)*2.6,home:P,c:pick(['#fff',k,...PAL[o.t]]),s:.15,l:.8,del:i*.012})}}
 await say(`${spName(c)} öfkeden titriyor…`,.9);if(g){const P=VW.mid(c,.5);flash(k,.9);fx.burst(P,110,{c:['#fff',k,...PAL[o.t]],s:.17,g:5,l:1.2},7,3);for(let i=0;i<3;i++)fx.ring(VW.mid(c,.05+i*.25),i%2?'#fff':k,3+i*.6,.8);cevTac(g,o.t)}
 plates();await say(`${o.n}. aşama! ${spName(c)} artık ${T[o.t].n} türünde, saldırıları da değişti!`,1.8);VW.focus=null}
// ---------- zor yakalama ----------
// 0: sıradan. S ve SS sınıfı, nadirler, azmanlar ve kadimler kapsüle direnir
const zrGuc=e=>Math.min(6,Math.max(0,snOf(e)-3)+Math.max(0,LN[e.l].rar-1)+(e.az?1:0)+(LN[e.l].kadim?1:0));
const zrYak=e=>1-.06*zrGuc(e);
// yorgun yaratık kapsülü kırdı: kaçar ('kac'), saldırır ya da olduğu yerde kalır
async function zrKir(e,o,tries,gg){const q=zrGuc(e),z=zrZor();if(!o.noFlee&&R()<(q?.12+.05*q:tries>1?.28:0)){play(gg,'kac',.6);await say(`${spName(e)} ${q?'kapsülü parçaladı ve ':'toparlanıp '}kaçtı.`,1.1);return'kac'}
 if(!q||!z||R()>.3+.07*q)return'dur';const d=B.live(0)[0]?.c;if(!d)return'dur';
 play(gg,'kukre',1);snd(120,.6,'sawtooth',.09,60);fx.sh=.35;await say(`${spName(e)} kapsülü kırıp üstüne atıldı!`,.9);const t=LN[e.l].t,kalan=S.team.filter(c=>c.hp>0).length;hitFX(d,t,.7,0,true,e);
 // son ayaktaki yaratık bu darbeyle bayılmaz
 let x=d.st[0]*(.2+.04*q);if(kalan<2)x=Math.min(x,d.hp-1);if(x>=1)await B.hurt(d,x,'öfkeli darbeyle sarsıldı');plates();
 if(d.hp<=0){VW.rem(0,0);const b=B.bench(0);if(b.length)await B.swap(0,0,b[0])}return'dur'}
// ---------- tek kayıt ----------
// Dövüş başlarken kayda işaret konur, bitince silinir. Oyun dövüşün ortasında kapatılırsa işaret kalır ve dövüş kaybedilmiş sayılır.
function zrDvKoy(o){if(o.soft||o.kind==='vahsi'||window.KULEDE||GOSTERI_())return;S.dv=o.name||'Rakip';save(true)}
function zrDvBak(){if(!S.dv||mode!=='dunya')return;const ad=S.dv,m=Math.min(S.money,Math.round(S.money*.08));delete S.dv;S.money-=m;goHeal();save(true);hud();dlg('Yarım kalan dövüş',`<p><b>${ad}</b> ile dövüşün ortasında oyun kapandı. Dövüş kaybedilmiş sayıldı${m?`, ${m} akçe düşürdün`:''} ve şifa evine taşındın.</p>`,['Tamam'])}
// her oyunun bir kimliği olur; aynı oyunun daha eski ve daha ileri olmayan kaydına dönülemez
const zrGeri=o=>!!S.team.length&&(!o.oy||o.oy===S.oy)&&(o.t||0)<S.t&&ilerle(o)<=ilerle(S)+1e-6;
const zrRed=()=>dlg('Tek kayıt kuralı','<p>Bu, şimdiki oyununun daha eski bir hâli. Kaybettiğin bir dövüş eski kayda dönerek silinemez.</p><p>Kaydın bir gün bozulur ya da geri giderse yedekler yine buradan açılır.</p>',['Tamam']);

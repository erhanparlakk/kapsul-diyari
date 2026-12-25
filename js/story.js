// ---------- Ara sahne ve altyazı ----------
const film={on:false,act:[],shot:null,shake:0,joy:null};
const alt=(ad,txt,sec)=>new Promise(res=>{const e=$('#alt');e.className='on'+(sec?' sec':'');e.innerHTML=`${ad?`<b>${ad}</b>`:''}<p></p>${sec?`<div>${sec.map((s,i)=>`<button data-i="${i}">${s}</button>`).join('')}</div>`:'<i></i>'}`;const p=e.querySelector('p');let n=0,ok=false,t0=performance.now();const bit=()=>{if(ok)return;n=Math.min(txt.length,Math.floor((performance.now()-t0)/22));p.textContent=txt.slice(0,n);if(n>=txt.length){ok=true;e.classList.add('tam')}else requestAnimationFrame(bit)};bit();
 const son=v=>{e.className='';e.onclick=null;document.removeEventListener('keydown',ky);res(v)};const ky=v=>{if(v.repeat)return;if(v.key===' '||v.key==='Enter'||v.key==='e'){v.preventDefault();if(!ok){ok=true;p.textContent=txt;e.classList.add('tam')}else if(!sec)son(0)}};document.addEventListener('keydown',ky);
 e.onclick=v=>{const b=v.target.closest('[data-i]');if(b){snd(560,.05);return son(+b.dataset.i)}if(!ok){ok=true;p.textContent=txt;e.classList.add('tam')}else if(!sec)son(0)}});
const AD={ada:'Ada',umay:'Umay Nine',atlas:'Atlas',zuhal:'Amiral Zuhal',merih:'Merih',utarit:'Utarit',nefer:'Sönük nefer'};
const F={ // sahne yardımcıları: ileri = oyuncunun baktığı yön
 bas(){if(BIN)binDegisSes();film.on=true;mode='film';document.body.classList.add('film');closeAll();const L=cityAt(P.x,P.z)[0];if(L.lig&&Math.hypot(P.x-L.x,P.z-L.z)<40){P.x=L.x;P.z=L.z+7;P.r=0}F.o={x:P.x,z:P.z,r:P.r};P.v=0},
 son(){film.act.forEach(a=>scene.remove(a.g));film.act=[];film.shot=null;film.on=false;tutulma=film.kal?tutulma:0;document.body.classList.remove('film');mode='dunya';save();hud()},
 yer(sag,ileri){const{x,z,r}=F.o;return[x+Math.sin(r)*ileri-Math.cos(r)*sag,z+Math.cos(r)*ileri+Math.sin(r)*sag]},
 kisi(k,sag,ileri,gelis){const[x,z]=F.yer(sag,ileri),g=human(CHAR[k]),a={k,g,x,z,r:Math.atan2(P.x-x,P.z-z),v:0,hedef:null};if(gelis){const[a1,b1]=F.yer(...gelis);a.x=a1;a.z=b1;a.hedef=[x,z]}scene.add(g);film.act.push(a);return a},
 yar(l,sag,ileri,bo=1,y=0){const[x,z]=F.yer(sag,ileri),g=creature(l,LN[l].kadim?0:sonAs(l)),a={k:'y'+l,g,x,z,y,yar:1,bo,r:Math.atan2(P.x-x,P.z-z),v:0,hedef:null};g.scale.multiplyScalar(bo);scene.add(g);film.act.push(a);return a},
 bul:k=>film.act.find(a=>a.k===k),
 git(k,sag,ileri,hz=4){const a=F.bul(k);a.hedef=F.yer(sag,ileri);a.hz=hz;return sleep(Math.hypot(a.hedef[0]-a.x,a.hedef[1]-a.z)/hz+.1)},
 oyna(l,n){const a=F.bul('y'+l);if(!a)return;play(a.g,n,1.5);film.shake=.5;noise(.7,.25,170);wfx.ring(new V3(a.x,.4,a.z),T[LN[l].t].c,7*a.bo,.8,false)},
 cek(k,uz=3.1,yk=1.95,yan=.9){let a=k==='sen'?{x:P.x,z:P.z,r:P.r}:F.bul(k);if(!a)return;if(a.hedef){const[x,z]=a.hedef;a={...a,x,z,r:Math.atan2(P.x-x,P.z-z)}}const h=a.yar?(a.y+a.g.H*a.g.scale.y*.7):1.62*(CHAR[k]?.boyut||1),bk=a.yar?a.g.H*a.g.scale.y:0;uz=Math.max(uz,bk*1.9);yk=Math.max(yk,bk*.62);
  // bina ya da sütun araya giriyorsa başka açı dene
  const acik=n=>{for(const g of CT.values())if(Math.hypot(g.position.x-a.x,g.position.z-a.z)<75)for(const q of g.cl)for(let u=.15;u<=1.05;u+=.15)if(Math.hypot(a.x+Math.sin(n)*uz*u-q[0],a.z+Math.cos(n)*uz*u-q[1])<Math.min(q[2],16)*.9+.3)return false;return true};
  const an=[yan*.55,-yan*.55,0,1.1,-1.1,1.6,-1.6].map(q=>a.r+q).find(acik)??a.r;film.shot={p:new V3(a.x+Math.sin(an)*uz,(a.y||0)+yk,a.z+Math.cos(an)*uz),l:new V3(a.x,h,a.z)}},
 genis(uz=11,yk=5,l=1.4){const[x,z]=F.yer(5,-3.5),[a,b]=F.yer(0,3);const k=uz/11;film.shot={p:new V3(a+(x-a)*k,yk,b+(z-b)*k),l:new V3(a,l,b)}},
 async de(k,txt,sec){F.cek(k);const a=F.bul(k);if(a&&!a.yar)a.konus=1;const r=await alt(AD[k]||(k[0]==='y'&&LN[+k.slice(1)]?.root)||'',txt,sec);if(a)a.konus=0;return r},
 anlat:(t,s)=>alt('',t,s),
 // yenilince sahne kaybolmaz: aynı dövüş yeniden denenebilir. soft: yenilgi de hikâyeyi sürdürür
 async savas(o){film.act.forEach(a=>a.g.visible=false);document.body.classList.remove('film');const ilk=JSON.stringify(o.team);for(;;){if(!alive())healAll();const r=await fight({kind:'hikaye',type:cityAt(P.x,P.z)[0].t,noRun:1,...o,team:JSON.parse(ilk),soft:1});mode='film';document.body.classList.add('film');if(r==='kazan'||o.soft){film.act.forEach(a=>a.g.visible=true);if(o.sifa||o.soft)healAll();return r}
  if(await alt('','Yaratıkların yoruldu. Ama dövüş daha bitmedi.',['İyileştir, yeniden dene','Sonra döneceğim'])){film.act.forEach(a=>scene.remove(a.g));film.act=[];film.shot=null;film.on=false;tutulma=0;document.body.classList.remove('film');goHeal();throw'kayip'}healAll();document.body.classList.remove('film')}}};
const nTeam=(ts,n,lv,tier)=>{const r=R,o=[];for(let i=0;i<n;i++)o.push(...teamFor(pick(ts),1,lv-(i<n-1?1:0),tier,r));return o};
const odulVer=(it,g)=>{for(const k in it)S.items[k]=(S.items[k]||0)+it[k];if(g)S.money+=g;hud()};
// ---------- Bölümler ----------
// Yelbeğen: göğü yutan yedi başlı ejderha. Sönükler: onun için dünyadan dünyaya gezen uzaylı ekip.
const SONUK='Sönükler';
const adaL=()=>S.ada??(S.ada=(STARTERS.find(l=>YENER[l.t].includes(LN[(S.team[0]||{l:54}).l].t))||STARTERS[0]).id);
const sabit=(ts,lv,rar)=>ts.map(t=>make(byType[t].filter(l=>l.rar===rar)[1].id,lv));
const adaTakim=(n,lv)=>[...sabit(['ucus','elektrik','buz','dovus','psisik'].slice(0,n-1),lv-1,lv>60?2:1),make(adaL(),lv)];
const atlasTakim=(n,lv)=>[...sabit(['su','ates','toprak','elektrik'].slice(0,n-2),lv-1,lv>50?2:1),...sabit(['ucus'],lv,lv>50?2:1),make(byType.kaya.filter(l=>l.rar===(lv>40?3:2))[0].id,lv)].slice(-n);
const dev=(l,lv,k=1.6)=>{const c=make(l,lv);c.st[0]=Math.round(c.st[0]*k);c.hp=c.st[0];c.dev=1.3;return c};
const skorT=()=>`${S.skor[0]}-${S.skor[1]}`;
async function adaMac(n,lv,ad='Ada'){healAll();const r=await F.savas({team:adaTakim(n,lv),name:ad,soft:1});S.skor[r==='kazan'?0:1]++;healAll();return r==='kazan'}
const efsane=(l,lv,k)=>F.savas({team:[dev(l,lv,k)],name:LN[l].root,giris:`${LN[l].root} öfkeyle üzerine geliyor!`,smart:.8,sifa:1});
// Yelbeğen’in halktan halka değişen adları ve öğrenildikleri bölüm
const ADLAR=[['Boynuzlu Yılan',2],['Tiamat',6],['Bakunawa',7],['Apep',9],['Jörmungandr',11]];
const HIK=[
{c:0,b:0,ad:'Göz kırpan gökyüzü',ne:'Umay Nine seni Tozluova meydanında bekliyor.',async f(){const eski=S.team.length;
 {const[a,b]=F.yer(0,12);film.shot={p:new V3(P.x-Math.sin(P.r)*4,5,P.z-Math.cos(P.r)*4),l:new V3(a,11.5,b)}}
 skyShow('kardes');await F.anlat('Göğün iki bekçisi vardır. Tanyel yelesini savurur, gündüz olur. Tunay kuyruğunu dolar, gece iner.');
 await F.anlat('Bir de onların peşinde bir aç vardır. Yedi başlı, tek mideli. Bozkırda ona Yelbeğen derler.');
 skyShow('yelbegen');tutulma=.7;await F.anlat('Önce dünyanın Ay’ını yutar, sonra Güneş’ini. En son da karanlıkta kalan dünyayı.');
 await F.anlat('Çok eskiden buraya da geldi. Dokuz efsane yaratık onu dokuz halkalı bir zincirle bağladı ve toprağın altına gömdü.');
 skyShow(false);tutulma=0;await F.anlat('Dün gece, gökte bir yıldız göz kırptı ve yere indi.');F.genis();
 F.kisi('umay',-1.1,4);F.kisi('ada',1.3,4.4,[8,12]);
 await F.de('umay','Geldin demek. Dün gece düşen o ışığı sen de gördün. O bir yıldız değildi evlat. Yıldız düşerken yavaşlamaz.');
 await F.de('ada','Yetiştim! Koşarken iki kere düştüm ama yetiştim. Umay Nine, yaratıkları dağıttın mı? Bana kaldı mı?');
 await F.de('umay','Sana da kaldı, ona da. Siz ikiniz beşikten beri yarışırsınız, bu yarış ilk kez bir işe yarayacak.');
 if(!eski){await F.de('umay','Seç bakalım. Yol arkadaşını sen seçersin ama o da seni seçer, unutma.');await starter();const a=LN[adaL()];await F.de('ada',`O zaman ben de ${a.names[0]} ile gidiyorum! Seninkine karşı biraz avantajlı. Tamamen tesadüf.`)}
 else await F.de('umay','Yol arkadaşların zaten yanında. İyi. Bu kez onlara eskisinden çok ihtiyacın olacak.');
 await F.de('ada','Hadi, hemen şimdi! Kaybeden akşam bulaşıkları yıkar.');
 const k=await adaMac(1,eski?Math.max(5,S.team[0].lv-3):4);
 await F.de('ada',k?`Tamam, tamam! ${skorT()} oldu. Defterime yazdım, ama kurşun kalemle.`:`${S.skor[1]}-${S.skor[0]} bana! Bulaşıklar seni bekliyor. Şaka şaka, birlikte yıkarız.`);
 await F.de('ada','Söz ver. Bir gün Dünya Şampiyonluğu finalinde karşı karşıya geleceğiz. Sen ve ben. Son maç orada.');
 await F.de('umay','Güzel söz. Ama önce o finalin oynanacağı bir dünya kalsın. Arenaları gez, rozet topla, güçlen. Yolda tuhaf bir şey görürseniz bana haber edin.');
 if(!eski)await F.de('umay','Bunları da al. Kapsül yorgun yaratığı yakalar, iksir dostunu ayağa kaldırır. Şifa evinin kapısı hep açıktır.');
 toast(eski?'Yeni hikâye başladı! Yaratıkların ve rozetlerin duruyor.':'8 kapsül ve 4 şifa iksiri aldın.',4500)}},
{c:3,b:2,ad:'Yıldızdan gelenler',ne:'Yelkonak’ta gökten bir gemi inmiş diyorlar. Git, bak.',async f(){
 F.genis();skyShow('gemi');await F.anlat('Yelkonak’ın üzerinde bir gemi asılı duruyor. Ses çıkarmıyor. Kuşlar altından geçmiyor.');
 F.kisi('nefer',-1.5,5);const m=F.kisi('atlas',1.8,3.6,[8,2]);
 await F.de('nefer','Yerli tespit edildi. Boyu kısa, bakışı inatçı. Yerli, bu kule artık Sönüklerin ölçüm noktası. Dağıl.');
 await F.de('atlas','Dağılmıyoruz. Bu kulenin parasını benim ailem verdi. Adım Atlas. Ezberle, ileride lazım olacak.');
 await F.de('nefer','Atlas. Not edildi. Önemsiz.');
 await F.de('atlas','Önemsiz mi? Sen, köylü çocuğu, kenara çekil de bir ustayı izle. Ya da vazgeçtim. Sen döv, ben puan vereyim.');
 await F.savas({team:nTeam(['zehir','hayalet'],2,11,.1),name:'Sönük nefer',sifa:1});
 await F.de('nefer','Yerli beklenenden güçlü. Rapor: dokuz halkadan ilki bu yönde. Amiral Zuhal bilgilendirilecek.');
 await F.git('nefer',-12,14,7);skyShow(false);
 await F.de('atlas','On üzerinden altı. Duruşun kötü ama yaratığın sana güveniyor, o yüzden altı.');
 await F.de('atlas','Bu yılın şampiyonu ben olacağım. Sen de ikinci olursun belki. Üçüncü de olur, herkesin bir yeri var.');
 await F.git('atlas',11,13,5);await F.anlat('Yerde neferin düşürdüğü bir levha var. Üzerinde dokuz halka çizili. Birinin yanında bir şimşek işareti.');
 odulVer({kap2:3},300);toast('3 süper kapsül ve 300 akçe aldın.')}},
{c:6,b:5,ad:'Gök gürültüsünün sahibi',ne:'Voltova’da üç gündür durmadan şimşek çakıyor.',async f(){
 tutulma=.25;F.genis(12,5,3);F.kisi('ada',1.8,3);F.yar(FIRT,0,8.5,1.8,.2);F.oyna(FIRT,'kukre');F.cek('y'+FIRT,8,3.4);
 await F.anlat('Kanatlarını her çırpışında gök gürlüyor. Gözünü her açışında şimşek çakıyor.');
 await F.de('ada','Kuzey Amerika yerlilerinin anlattığı kuş bu! Fırtınakuşu! Kitapta daha küçük çizmişler. Çok daha küçük.');
 await F.de('ada','Boynuna bak. Siyah bir kıskaç takmışlar. Canı yanıyor, o yüzden saldırıyor.');
 await efsane(FIRT,17,1.25);
 await F.anlat('Kıskaç kırılıp düşüyor. Dev kuş başını eğip sana bakıyor.');
 await F.de('y'+FIRT,'Yıldızdan gelenler halkamı çaldı. Gök gürültüsünün gölgesinden dövülmüştü. O halka benim yeminimdi.');
 await F.de('y'+FIRT,'Bizim göllerin dibinde onu Boynuzlu Yılan diye bilirler. Kaç mevsim dövüştük. O adı unutma, küçük. Adını bildiğin şey seni daha az korkutur.');
 await F.de('ada','Boynuzlu Yılan… Yelbeğen’den mi söz ediyor? Yani aynı canavarı oradakiler de mi görmüş?');
 tutulma=0;odulVer({kap2:3,can2:2});toast('3 süper kapsül ve 2 büyük iksir aldın.')}},
{c:8,b:7,ad:'Kırmızıdan korkan',ne:'Meydanlı’da kimse sokağa çıkmıyor. Geceleri bir şey geziyormuş.',async f(){
 tutulma=.3;F.genis();F.kisi('nefer',-2.6,6.5);F.kisi('merih',0,6);
 await F.de('merih','Ben Merih. Sönüklerin yumruğuyum. Gerçek adım sizin dilinize sığmaz, o yüzden bir gezegeninizin adını aldım.');
 await F.de('merih','Bizim de bir yıldızımız vardı. Ilgım. Yelbeğen yuttu. Dokuz dünya yedirirsek bizimkini geri verecek. Siz dokuzuncusunuz.');
 const s=await F.anlat('Merih bunu bir ayıbı söyler gibi söylüyor.',['Sekiz dünyayı yok ettiniz yani.','Ona inanıyor musun gerçekten?']);
 await F.de('merih',s?'İnanmak zorundayım. Yoksa yaptıklarımın hepsi… Yeter. Nian! Çık!':'Saymıyorum artık. Sayarsam uyuyamıyorum. Nian! Çık!');
 F.yar(NIAN,0,9,1.7);F.oyna(NIAN,'kukre');F.cek('y'+NIAN,8,3.2);
 await F.anlat('Çin’de yılın son gecesi köylere inen Nian bu. Herkes kepenkleri indiriyor. Sen bir şey hatırlıyorsun: Nian üç şeyden korkar.');
 const d=await F.anlat('Ne yaparsın?',['Kırmızı atkımı sallar, bağırırım!','Sessizce arkasına dolanırım.','Ona yemek uzatırım.']);
 await F.anlat(d===0?'Kırmızı, ateş ve gürültü! Bütün mahalle tencere tava çalmaya başlıyor. Nian afallıyor, gücü yarıya iniyor.':'Nian burnunu çekiyor ve üstüne atlıyor. O sırada bir çocuk pencereden tencere çalıyor. Demek gürültüden korkuyor!');
 await efsane(NIAN,21,d===0?1.05:1.35);
 await F.de('y'+NIAN,'Kıskacı çıkardın mı? Oh. Yüz yıldır boynum kaşınıyordu. Kırmızıyı kaldır ama, lütfen.');
 await F.de('merih','Halkayı zaten aldık. Bu dövüş boşunaydı. Senin için değil, benim için.');await F.git('merih',12,14,5);
 tutulma=0;odulVer({can2:3,diri:1});toast('3 büyük iksir ve 1 diriltici aldın.')}},
{c:13,b:12,ad:'Bütün masalların sahibi',ne:'İpekli’de ağaçların arasına kocaman bir ağ gerilmiş.',async f(){
 F.genis();F.kisi('ada',1.7,3);F.yar(ANAN,-.4,7,1.5);F.cek('y'+ANAN,7,2.8);
 await F.de('y'+ANAN,'Hoş geldiniz, hoş geldiniz. Ben Anansi. Gana’dan gelirim. Dünyadaki bütün masallar benimdir, gök tanrısından satın aldım.');
 await F.de('ada','Satın mı aldın? Kaça?');
 await F.de('y'+ANAN,'Bir kovan eşekarısı, bir piton, bir de pars. Hepsini yakaladım. Hangisini kandırarak yakaladığımı sorma, hepsini.');
 await F.de('y'+ANAN,'O gökten gelenleri de kandırdım. Halkamı istediler, sahtesini verdim. Sonra… Biri de beni kandırdı. Gözlüklü olan.');
 const u=F.kisi('utarit',3,7.5,[10,9]);await F.de('utarit','Utarit. Bilim subayı. Örümcek, sahte halkayı ağırlığından anladım. Gerçeği de ağının tam ortasındaydı. Klişe.');
 await F.de('utarit','Kıskacı en yüksek güce getiriyorum. Gözlem notu: masalcılar acı çekince daha az konuşuyor.');F.oyna(ANAN,'kukre');
 await efsane(ANAN,30,1.6);
 await F.git('utarit',14,12,6);await F.de('y'+ANAN,'Ah, sekiz bacağım birden uyuşmuş. Borçlandım size. Karşılığında bedava bir masal, ömrümde ilk kez.');
 await F.de('y'+ANAN,'Yelbeğen bir masalın içinde bağlıydı. Masal anlatıldıkça zincir sağlam kaldı. Sonra insanlar anlatmayı bıraktı. Hırsızlar halkaları ondan sonra bulabildi.');
 await F.de('ada','O zaman biz de anlatırız! Herkese! Ama önce… Moralim bozuldu. Maç yapalım mı? Moralime iyi gelir.');
 const k=await adaMac(3,29);await F.de('ada',k?`Yine sen. ${skorT()}. İyi ki varsın, iyi ki sinirimi bozuyorsun.`:`Kazandım! ${S.skor[1]}-${S.skor[0]}! Yarım kalan moralim tamamlandı.`);
 odulVer({kap3:2},400);toast('2 ultra kapsül ve 400 akçe aldın.')}},
{c:17,b:16,ad:'Labirent',ne:'Mermerli’nin altındaki eski labirentten böğürtü geliyor.',async f(){
 F.genis();F.kisi('atlas',1.6,3.4);await F.de('atlas','Sen de mi buradasın? Bir saattir dönüyorum bu dehlizlerde. Dönüyorum derken, keşif yapıyorum.');
 const s=await F.anlat('Labirentin girişindesin. Yolunu nasıl bulacaksın?',['Atkımın ipini kapıya bağlarım.','Hep sağa dönerim.','Atlas’ı takip ederim.']);
 await F.anlat(['Girit’te Ariadne de Theseus’a bir yumak ip vermişti. İpin ucu elinde, doğruca ortaya varıyorsun.','Üç kere aynı heykelin önünden geçiyorsun ama sonunda ortaya varıyorsun.','Atlas kendinden çok emin yürüyor. İki kez dolap kapısı açıyor. Sonunda, tesadüfen, ortaya varıyorsunuz.'][s]);
 F.yar(MINO,-.4,8,1.55);F.oyna(MINO,'kukre');F.cek('y'+MINO,8,3);
 await F.de('y'+MINO,'Bir ses… İnsan sesi. Kimse buraya konuşmaya gelmez. Kılıçla gelirler. Şimdi de boynumda bu var. ÇIKARIN ŞUNU!');
 await F.de('atlas','Çekil, ben hallederim. Hayır, yardım istemiyorum. Ben hiç… Tamam, sen sağdan git.');
 await efsane(MINO,37,1.7);
 await F.de('y'+MINO,'Canavar dediler bana. Oysa beni buraya bir kral kapattı, utandığı için. Halkamı çalan gözlüklü de “Seni kimse aramaz” dedi. Haklıydı.');
 await F.de('atlas','…Ben arardım. Yani teorik olarak. Kaybolmuş olmasaydım.');
 await F.de('y'+MINO,'Güldün mü sen? Uzun zamandır burada kimse gülmemişti. Yukarı çıkıp güneşe bakacağım. Hâlâ yerindeyse.');
 await F.de('atlas','Bu bir şey değiştirmez. Lige kadar rakibiz. Ama ip fikri… On üzerinden dokuz.');
 odulVer({guc:1,kap2:5});toast('1 bilgelik taşı ve 5 süper kapsül aldın.')}},
{c:22,b:21,ad:'Kâbus yiyen',ne:'Rüyahisar’da bütün şehir uyuyor ve kimse uyanmıyor.',async f(){
 tutulma=.45;F.genis(12,5,3);F.kisi('umay',1.8,3.2);await F.de('umay','Uyuyorlar, çünkü Baku hasta. Japonya’da çocuklar kâbus görünce üç kez onu çağırır. Baku gelir, kâbusu yer.');
 await F.de('umay','Sönükler ona Yelbeğen’in düşünü yedirdi. O düş hiçbir mideye sığmaz. Hadi, üç kere çağır.');
 await F.anlat('Fısıldıyorsun: “Baku, gel kâbusumu ye. Baku, gel kâbusumu ye. Baku, gel kâbusumu ye.”');F.yar(BAKU,-.4,8,1.7,.2);F.cek('y'+BAKU,8,3.2);
 await F.de('y'+BAKU,'Doydum… Doydum ama bitmiyor… İçimde yedi ağız var, hepsi konuşuyor… Kaçın…');F.oyna(BAKU,'kukre');
 await efsane(BAKU,46,1.7);
 skyShow('yelbegen');await F.anlat('Baku yuttuğu düşü geri çıkarıyor. Bir an için hepiniz aynı düşü görüyorsunuz.');
 await F.anlat('Tuzlu, sonsuz bir deniz. Denizin üstünde yedi baş. İki nehrin arasında yaşayanlar tabletlere onun adını kazıyor: Tiamat.');
 await alt('Yelbeğen','Küçük ışık. Seni düşümde kokladım. Dokuz halkanın beşi elimde. Hangi yüzümden korkacağını seçebilirsin.');
 skyShow(false);await F.de('y'+BAKU,'Hık. Affedersiniz. Kendime geldim. Şehir birazdan uyanır. Güzel düşler bırakırım onlara, fazladan.');
 await F.de('umay','Boynuzlu Yılan, Tiamat, Yelbeğen… Hepsi aynı açlığın adı. Bir kenara yaz evlat. O adlar bir gün kapıdan sağlam kilit olacak.');
 tutulma=0;odulVer({kap3:3,can3:1});toast('3 ultra kapsül ve 1 tam iksir aldın.')}},
{c:26,b:25,ad:'Ada sandıkları şey',ne:'Yosunlu açıklarında dün olmayan bir ada belirmiş.',async f(){
 F.genis();F.kisi('ada',1.7,3.2);F.kisi('utarit',-2.4,6);await F.de('utarit','Yine siz. İstatistik olarak can sıkıcısınız. Adaya bir istasyon kurduk. Sonra ada gözünü açtı.');
 await F.de('ada','Norveçli denizciler de aynı hataya düşermiş! Üstünde ateş yakmışlar, ada dalmış. O bir ada değil, Kraken!');
 F.yar(KRAK,.2,9,2);F.oyna(KRAK,'kukre');F.cek('y'+KRAK,9,3.6);await F.anlat('Su girdap gibi dönüyor. Kollarının her biri bir gemi direği kadar kalın.');
 await F.de('utarit','Kıskaç uzaktan etkin. Siz oyalanın, ben altıncı halkayla gideyim. Hoşça kalın demeyeceğim, olasılığı düşük.');await F.git('utarit',-13,12,6);
 await efsane(KRAK,53,1.8);
 await F.de('y'+KRAK,'Bağırma, küçük. Kulağım yok ama bağırdığını anlıyorum. Sağ ol. O şey kolumu uyuşturmuştu, hangisini unuttum.');
 await F.de('y'+KRAK,'Güney adalarda ona Bakunawa derler. Bir zamanlar gökte yedi ay varmış, altısını o yemiş. Yedincide halk tencere çalmış, tükürüp kaçmış.');
 await F.de('ada','Bakunawa. Yazdım. Demek koskoca canavarı tencereyle kovalamışlar. İnsan olmak bazen çok güzel bir şey.');
 odulVer({can3:2,kap3:2},600);toast('2 tam iksir, 2 ultra kapsül ve 600 akçe aldın.')}},
{c:31,b:30,ad:'Sekiz baş, bir gurur',ne:'Atlas tek başına Asitdere bataklığına girmiş. Üç gündür dönmemiş.',async f(){
 tutulma=.3;F.genis(12,5,3);F.yar(OROC,0,9.5,1.9);F.kisi('atlas',-1.6,4.4);F.cek('atlas');
 await F.de('atlas','Gelme! Bu benim. Sekiz başı var ve ben yedisini… Tamam, ikisini yordum. Tek başıma yapabilirim. Hep tek başıma yaptım.');
 F.oyna(OROC,'kukre');F.cek('y'+OROC,9,3.8);await F.anlat('Yamata no Orochi. Japonya’da Susanoo onu sekiz fıçı içkiyle uyutup yenmişti. Burada fıçı yok, sen varsın.');
 await efsane(OROC,61,1.9);
 await F.de('y'+OROC,'Sekizimiz de özür dileriz. Biz de. Ben de. Sen sus. Hayır, sen sus. Kuyruğumdaki kılıcı saklayabilirdik ama halkayı saklayamadık.');
 F.kisi('zuhal',2.2,6.4,[10,12]);skyShow('gemi');await F.de('zuhal','Güzel dövüş. Ben Zuhal, Sönüklerin amirali. Oğlum Atlas, ne kadar yorulmuşsun. Gökyüzünü tek başına taşımak zor, değil mi?');
 await F.de('atlas','Ben… O bir kez daha kazandı. Hep bir adım önümde. Nasıl oluyor?');
 await F.de('zuhal','Çünkü dostları var. Dost ağırlıktır, zamanla öğrenirsin. Sana yıldız özü vereyim. Bir daha kimsenin gerisinde kalmazsın.');
 const s=await F.anlat('Atlas’ın eli Zuhal’in uzattığı parlak tüpün üzerinde duruyor.',['Atlas, onunla gitme!','Atlas, biz de senin dostunuz.']);
 await F.de('atlas',s?'Dost mu? Sana altı verdim, bir kere bile kızmadın. Kızsaydın belki kalırdım.':'Bana ne yapacağımı söyleme! Herkes söylüyor zaten.');
 await F.git('atlas',6,14,5);await F.de('zuhal','Bak, ne kolay. Dünyalar da böyledir. Önce kendilerini yalnız sanırlar.');
 skyShow(false);tutulma=0;odulVer({can3:3,diri:2});toast('3 tam iksir ve 2 diriltici aldın.')}},
{c:36,b:35,ad:'Sfenks’in sorusu',ne:'Kilyurt çölünde taştan bir aslan ayağa kalkmış.',async f(){
 F.genis();F.kisi('ada',1.7,3);F.yar(SFEN,-.3,8,1.8);F.cek('y'+SFEN,8,3.2);
 await F.de('y'+SFEN,'Dur. Bana soru soran çok oldu, doğru cevap veren az. Sabah dört ayakla, öğlen iki ayakla, akşam üç ayakla yürüyen nedir?');
 let i;while((i=await F.anlat('Sfenks cevabını bekliyor.',['İnsan','Masa','Aksak bir kedi']))!==0)await F.de('y'+SFEN,i===1?'Masa yürümez. Yürüdüyse o evden çık. Bir daha düşün.':'Kedi olsaydı ona soru sormaz, selam verirdim. Bir daha düşün.');
 await F.de('y'+SFEN,'Bebekken emekler, büyüyünce yürür, yaşlanınca bastona dayanır. Doğru. O hâlde sana güvenebilirim. Kaç!');
 F.kisi('atlas',2.6,7,[10,9]);F.kisi('nefer',-3,7.5);await F.de('atlas','Halkayı alın. Taş kediyle ben ilgilenirim. Ve onunla.');
 await F.de('ada','Atlas? Gözlerin… Neden parlıyor gözlerin?');
 await F.de('atlas','Yıldız özü. Artık yorulmuyorum, üşümüyorum, kimseye ihtiyacım yok. Yemeklerin tadı da yok ama alışılıyor.');
 await F.savas({team:atlasTakim(4,70),name:'Atlas',gold:900,sifa:1,smart:.85});
 await F.de('atlas','Yine mi? Bu kadar güçle… Yine mi? Zuhal bana söz vermişti!');await F.git('atlas',12,14,7);
 await F.de('y'+SFEN,'Halkam gitti. Ama sorularım bende. Mısır’da gece yolculuğunu bilirler. Güneş kayığa biner, karanlıktan geçer. Her gece bir yılan kayığın yolunu keser. Adı Apep.');
 await F.de('y'+SFEN,'Bak, iyi dinle: Güneş her gece saldırıya uğrar. Ve her sabah yine doğar. Bu bir teselli değil. Bu bir çalışma biçimidir.');
 await F.de('ada','Atlas’ı geri getireceğiz. Şimdi bana bir maç borcun var. Kafamı dağıtmam lazım, ağlamak istemiyorum.');
 const k=await adaMac(4,69);await F.de('ada',k?`${skorT()}. Biliyor musun, sana kaybedince üzülmüyorum. Sana yetişmek istiyorum. Arada fark var.`:`Aldım! ${S.skor[1]}-${S.skor[0]}. Bilerek yenilmedin, değil mi? Yenildiysen küserim.`);
 odulVer({kap3:4,guc:1});toast('4 ultra kapsül ve 1 bilgelik taşı aldın.')}},
{c:40,b:39,ad:'Dokuz kuyruklu yalan',ne:'Ada, Magmakale’den “Gel, halkayı buldum” diye haber yollamış.',async f(){
 F.genis();const a=F.kisi('ada',0,4);await F.de('ada','Geldin! Dinle, son halka kuzeyde değilmiş. Güneye gitmeliyiz. Hemen. Soru sorma.');
 const s=await F.anlat('Ada’nın gözleri bir tuhaf. Gülerken gölgesi kıpırdıyor. Ona bir şey sorsan?',['Skorumuz kaç kaç?','Bulaşık sırası kimde?']);
 await F.de('ada',s?'Bulaşık mı? Şey… Ben hiç bulaşık yıkamam?':'Skor mu? Şey… Çok? Çoka çok?');
 await F.anlat('Bu Ada değil. Gölgesinde dokuz kuyruk sallanıyor.');flash('#fff',.8);scene.remove(a.g);film.act.splice(film.act.indexOf(a),1);
 F.yar(KITS,0,7,1.5);F.cek('y'+KITS,7,2.8);await F.de('y'+KITS,'Tüh! Yüz yılda bir kuyruk kazanıyoruz, bir soruda dokuzu birden rezil oluyor. Ben Kitsune. Tilkiyim, kılık değiştiririm.');
 await F.de('y'+KITS,'Amiral dedi ki, onu güneye oyala, yavrularına dokunmayayım. Üzgünüm. Dövüşür gibi yapabilir miyiz? Gemiden izliyorlar. Gerçek gibi olsun.');
 await efsane(KITS,77,1.7);
 await F.de('y'+KITS,'“Gibi” demiştim! Neyse. Yavrularım kaçtı, haberini aldım. Şimdi sana gerçeği söyleyebilirim. Hem de bedava.');
 await F.de('y'+KITS,'Sekiz halka onlarda. Dokuzuncusu Tipikent’te, Fenrir’in ayağında. Halkayı çözerlerse yalnız Fenrir değil, Yelbeğen de uyanır. Arkadaşın Ada şimdi orada. Tek başına.');
 const g=F.kisi('merih',2.6,6,[11,8]);await F.de('merih','Tilki, kaybol, seni görmedim. Çocuk… Koş. Bana sorarsan geç kaldın. Ama ben hayatımda çok yanıldım.');
 odulVer({can3:3,kap3:3},900);toast('3 tam iksir, 3 ultra kapsül ve 900 akçe aldın.')}},
{c:45,b:44,ad:'Kurdun ayağındaki ip',ne:'Ada Tipikent’te Fenrir’in yanında. Acele et!',async f(){
 tutulma=.4;F.genis(13,5,3);F.yar(FENR,0,9,2);F.kisi('ada',1.8,3.6);F.cek('ada');
 await F.de('ada','Geldin! Gerçek sen misin? Skor kaç kaç? Tamam, sensin. Bak, bu Fenrir. Kuzeyin kurdu. Hiçbir zincir onu tutmamış, sonunda ipek gibi bir iple bağlamışlar.');
 F.cek('y'+FENR,9,3.6);await F.de('y'+FENR,'Kedinin ayak sesi. Dağın kökü. Balığın nefesi. Olmayan şeylerden dövülmüş bir ip. “Oyun oynuyoruz” dediler. O günden beri oyun sevmem.');
 await F.de('y'+FENR,'Ama o ipin ucunda başka biri daha bağlı. Kuzeyde ona kardeşimin adını verdiler: Jörmungandr, dünyayı saran yılan. İp koparsa o da kopar.');
 F.kisi('zuhal',-2.8,6.6,[-11,12]);F.kisi('atlas',2.9,6.8,[11,12]);skyShow('gemi');await F.de('zuhal','Ne düşünceli bir kurt. Atlas, kes şunu.');
 await F.de('ada','Atlas, yapma! Annen hâlâ kapının önüne senin ayakkabılarını koyuyor. Geçen hafta gördüm.');
 await F.de('atlas','…Kesersem en güçlü ben olacağım. Öyle demiştin, değil mi Amiral? En güçlü. Peki sonra ne olacak?');
 await F.de('zuhal','Sonra mı? Sonra diye bir şey yok ki çocuğum. Ver şunu, ben keserim.');F.oyna(FENR,'kukre');film.shake=1;flash('#fff',.8);
 await F.anlat('Dokuzuncu halka kopuyor. Kıskacın acısı Fenrir’i deliye çeviriyor.');
 await efsane(FENR,86,1.8);
 skyShow('yelbegen');tutulma=.85;film.shake=1.4;noise(1.2,.3,160);await F.anlat('Yer yarılıyor. Dağların ardından yedi baş birer birer yükseliyor. Yıldızlar tek tek sönüyor.');
 await alt('Yelbeğen','ACIKTIM.');
 await F.de('zuhal','Sonunda. Atlas, sen kalabilirsin. İşin bitti.');await F.git('zuhal',-13,14,7);
 await F.de('atlas','Ben yaptım. Bunu ben yaptım. Her şeyi tek başıma taşırım sanıyordum. Tek taşıdığım şey kendimmişim, onu da düşürdüm.');
 const s=await F.anlat('Atlas dizlerinin üzerine çökmüş.',['Kalk. Birlikte taşırız.','Kalk. On üzerinden iki. Telafi et.']);
 await F.de('atlas',s?'İki mi? Ha! Haklısın. Hatta cömertsin. Kalktım.':'Birlikte… Tamam. Nasıl yapılıyor bilmiyorum ama öğrenirim.');
 skyShow(false);odulVer({can3:4,diri:4});toast('4 tam iksir ve 4 diriltici aldın.')}},
{c:47,b:46,ad:'Tüylü yılanın yolu',ne:'Umay Nine sizi Kayıpşehir’e çağırıyor. Söyleyecek önemli bir şeyi var.',async f(){
 tutulma=.55;F.genis(12,5,3);F.kisi('umay',-1.6,3.4);F.kisi('ada',1.4,3.2);F.kisi('atlas',2.6,3.8);
 await F.de('umay','Ay bu gece geç doğdu, bir ucu da ısırılmıştı. Çok vaktimiz yok. Ama umut var. Çıkar mısın, eski dostum?');
 F.yar(KETZ,0,8.5,1.9,.8);F.cek('y'+KETZ,9,3.8);await F.de('y'+KETZ,'Ben Ketzalkoatl, Aztek ülkesinin tüylü yılanı. Bizim oralarda dünya dört kez yıkıldı. Bu, beşinci güneşin dünyası.');
 await F.de('y'+KETZ,'Dördüncüden sonra yeraltına indim, eski insanların kemiklerini getirdim. Kaçarken düşürdüm, kırıldılar. O yüzden kiminiz uzun, kiminiz kısa. Ama hepiniz ayaktasınız.');
 await F.de('atlas','Yani dünya yıkılsa bile yeniden kurulabilir mi?');await F.de('y'+KETZ,'Kurulur. Ama ben bir daha o kadar kemik taşıyamam. Belim ağrıyor. Bu kez yıktırmayalım.');
 F.kisi('merih',-3,6.5,[-11,9]);await F.de('merih','Ateş etmeyin. Yalnız geldim. Utarit’in kayıtlarını okudum. Ilgım’ın kapısını Yelbeğen’e açan… Zuhal’miş. Kendi yıldızımızı o sattı.');
 await F.de('merih','Geri verme sözü hiç olmamış. Bize yalan söylemiş. O, karanlıkta tek kalan ışık olmak istiyor. Sekiz dünya… Ben sekiz dünyayı bir yalan için…');
 const s=await F.anlat('Koca Merih’in omuzları titriyor.',['O zaman dokuzuncuyu bizimle kurtar.','Bunu düzeltemezsin. Ama durdurabilirsin.']);
 await F.de('merih',s?'Durdurabilirim. Evet. Bu kadarı bana yeter.':'Beni yanınıza mı alıyorsunuz? Siz… Siz tuhaf bir türsünüz.');
 await F.de('y'+KETZ,'Önce son sınav. Yelbeğen’in karşısına çıkacak olan, rüzgâra dayanmalı. Hazırsan göster bana.');F.oyna(KETZ,'kukre');
 await efsane(KETZ,90,1.9);
 await F.de('y'+KETZ,'Dayandın. Dinle: zincir artık yok. Onu yalnız adları bağlar. Her halk ona bir ad verdi, korktuğu şeye ad veren onu küçültür. Adları doğru söyle.');
 await F.de('umay','Şampiyonlar Vadisi’nde lig açılacak. Bütün dünya orada, bütün ışıklar orada. Yelbeğen de oraya gelecek. Kalan rozetleri topla. Orada buluşuruz.');
 tutulma=0;odulVer({kap4:1,can3:4,diri:3});toast('1 efsane kapsülü, 4 tam iksir ve 3 diriltici aldın.')}},
{c:50,b:50,ad:'Göğün yutulduğu gün',ne:'Şampiyonlar Vadisi’ne git. Yelbeğen oraya geliyor.',async f(){await kiyamet()}},
{c:50,b:50,lig:1,ad:'Dünya Şampiyonluğu',ne:'Dünya kurtuldu! Şampiyonlar Ligi’ni kazan ve Ada’ya verdiğin sözü tut.',async f(){await kupa()}}];
async function starter(){const lv=5;let sec=null;while(sec==null){const h=`<div class="str">${STARTERS.map((l,i)=>`<button data-i="${i}" style="--t:${T[l.t].c}">${th(l.id,0)}<b>${l.names[0]}</b><span>${T[l.t].n}</span></button>`).join('')}</div>`;const i=await new Promise(r=>{const e=$('#dlg');e.innerHTML=`<div class="gen"><h3>İlk yoldaşını seç</h3>${h}</div>`;e.className='on';e.onclick=v=>{const b=v.target.closest('[data-i]');if(b){e.className='';r(+b.dataset.i)}}});const l=STARTERS[i];if(await dlg(l.names[0],`<p>${tyT(l.t)} ${raT(l.rar)}</p><div class="evr">${l.names.map((q,i)=>`<div>${th(l.id,i)}<span>${q}</span></div>`).join('')}</div><p>${YENER[l.t].map(t=>T[t].n).join(' ve ')} türlerine karşı güçlüdür.</p>`,['Yola onunla çık','Başkasına bak'])===0)sec=l}
 const c=make(sec.id,lv,R,3);giveMon(c);S.team=[c];hud();toast(`${spName(c)} artık yanında.`)}
// ---------- Gökyüzü oyuncuları: kardes (Tanyel ile Tunay), yelbegen, gemi, av (Yelbeğen iki kardeşi kovalar) ----------
let skyB=null;
function gemi(){const g=new THREE.Group(),b=new Bld();b.add(G.sph,'#2a2740',0,0,0,7,1.5,7);b.add(G.sph,'#3d3a5c',0,.9,0,3.6,2,3.6);b.add(G.sph,'#7af0e0',0,1.6,0,2.2,1.6,2.2);b.add(G.tor,'#7af0e0',0,-.2,0,7,7,1.4,1.5708);for(let i=0;i<10;i++){const a=i*.6283;b.add(G.sph,i%2?'#ff5a7a':'#7af0e0',Math.sin(a)*5.2,-.9,Math.cos(a)*5.2,.5,.4,.5)}for(let i=0;i<3;i++){const a=i*2.094;b.add(G.con4,'#1c1a2c',Math.sin(a)*6.4,-1.6,Math.cos(a)*6.4,1,3,1,3.14)}g.add(b.mesh());return g}
function skyShow(n){if(skyB){skyB.forEach(x=>scene.remove(x.g));skyB=null}if(!n)return;const L={kardes:[[TANYEL,3.4],[TUNAY,3.4]],yelbegen:[[YELB,5]],gemi:[['gemi',1]],av:[[TANYEL,3],[TUNAY,3],[YELB,5.5]]}[n];skyB=L.map(([l,k],i)=>{const g=l==='gemi'?gemi():creature(l,0);g.scale.multiplyScalar(k);scene.add(g);return{g,l,i,n,s0:g.scale.x,yut:0}});if(film.on&&!(n==='kardes'&&film.shot)){const[a,b]=F.yer(2,-7),[c,d]=F.yer(0,24);film.shot={p:new V3(a,4.2,b),l:new V3(c,n==='gemi'?10:12.5,d)}}noise(.8,.12,l0(n))}
const l0=n=>n==='kardes'?900:n==='gemi'?320:140;
const skyYut=async i=>{const x=skyB&&skyB[i],y=skyB&&skyB.find(q=>q.l===YELB);if(!x)return;play(y.g,'kukre',1.6);x.yut=.001;await sleep(1.7);film.shake=1.2;flash(i?'#9fb4ff':'#ffb52e',1);noise(.9,.3,110);wfx.burst(y.g.position.clone(),70,{c:i?['#cfe0ff','#7a5cff','#fff']:['#ff9a1f','#ffe27a','#fff'],s:.7,l:1.4},18)};
function skyUpd(t,dt){if(!skyB)return;const o=F.o||P,av=skyB[0].n==='av',R0=av?13:14,D=24,cx=o.x+Math.sin(o.r)*D,cz=o.z+Math.cos(o.r)*D;for(const x of skyB){const g=x.g;
 if(x.l==='gemi'){g.position.set(cx,13+Math.sin(t*.9)*.6,cz);g.rotation.y=t*.25;if(R()<dt*14)wfx.emit({x:cx+(R()-.5)*7,y:12,z:cz+(R()-.5)*7,vy:-6,c:'#7af0e0',s:.3,l:1.2});continue}
 const Y=x.l===YELB,a=t*(av?.55:Y?.22:.35)+(av?[1.1,2.2,0][x.i]:x.i*Math.PI),q=Y&&!av?9:R0;let X=cx+Math.cos(a)*q,Z=cz+Math.sin(a)*q,H=(Y?9:10)+Math.sin(t*1.3+x.i*2)*1.6;
 if(x.yut){x.yut=Math.min(1,x.yut+dt*.6);const y=skyB.find(q=>q.l===YELB).g.position;X=lerp(X,y.x,x.yut);Z=lerp(Z,y.z,x.yut);H=lerp(H,y.y+3,x.yut);g.scale.setScalar(Math.max(.001,x.s0*(1-x.yut)));if(x.yut>=1)g.visible=false}
 g.position.set(X,H,Z);g.rotation.y=Y&&!av?Math.atan2(o.x-X,o.z-Z):-a;animC(g,t,dt,2);if(Y&&R()<dt*34)wfx.emit({x:X+(R()-.5)*8,y:H+R()*7,z:Z+(R()-.5)*8,vy:-1.5,c:pick(['#5a36c8','#1a1226','#8a5cff']),s:.55,l:1.3})}}
// ---------- Yelbeğen’e karşı ----------
async function kiyamet(){film.kal=1;tutulma=.45;F.genis(16,6,5);F.kisi('ada',1.7,3);F.kisi('atlas',3,3.4);F.kisi('umay',-1.8,3.2);
 await F.anlat('Şampiyonlar Vadisi. Elli ülkenin bayrağı dalgalanıyor. Davullar bir anda susuyor, çünkü öğle vakti hava kararıyor.');
 skyShow('av');await F.anlat('Tanyel ile Tunay gökte yan yana kaçıyor. Arkalarında yedi baş var.');
 await skyYut(1);tutulma=.7;await F.anlat('Yelbeğen Ay’ın bekçisini yutuyor. Bütün gölgeler birbirine karışıyor.');
 await skyYut(0);tutulma=.95;await F.anlat('Sonra Güneş’in bekçisini. Dünya buz gibi bir sessizliğe gömülüyor.');
 F.genis();F.kisi('zuhal',0,6,[0,15]);F.kisi('utarit',-2.6,7,[-9,14]);
 await F.de('zuhal','Bakın, ne güzel. Kimse gölgede kalmıyor artık. Çünkü her yer gölge. Yelbeğen doyunca geriye tek bir ışık kalacak: ben.');
 await F.de('ada','Senin halkın vardı! Onların da adları vardı, masalları vardı!');
 await F.de('zuhal','Adlarını hatırlamıyorum. Unutmak çok hafifletiyor. Sen de deneyeceksin birazdan, istesen de istemesen de.');
 await F.savas({team:[...nTeam(['psisik','buz','elektrik'],4,92,.95),make(byType.hayalet.find(l=>l.rar===3).id,93),make(byType.psisik.find(l=>l.rar===3).id,94)],name:'Amiral Zuhal',gold:5000,smart:.95,sifa:1});
 F.kisi('merih',2.6,7.6,[11,11]);await F.de('merih','Bitti Zuhal. Neferler silah bıraktı. Hepsine Ilgım’ı anlattım.');
 await F.de('zuhal','Aptallar! Yelbeğen! Bana gel! Sana dokuz dünya yedirdim, beni koru!');
 {const y=F.yar(YELB,0,13,3.4);F.oyna(YELB,'kukre');film.shake=1.5;noise(1.2,.35,120)}skyShow(false);F.cek('y'+YELB,15,5.5);
 await alt('Yelbeğen','Dokuz tabak getiren garson. Tanıdım seni. Masada bir tek sen kaldın.');
 {const z=F.bul('zuhal');z.hedef=F.yer(0,12);z.hz=11;await sleep(.8);scene.remove(z.g);film.act.splice(film.act.indexOf(z),1);flash('#1a1226',1);film.shake=1}
 await F.anlat('Tek lokma. Zuhal’in sesi yarıda kesiliyor.');
 await F.de('utarit','Gözlem notu… Boş ver notu. Kalkanı ben açık tutarım. Yanlış taraftaydım. Hesap hatası bendeymiş.');
 await alt('Yelbeğen','Sıra sizde. Kaçmayın, tadınız kaçıyor.');
 await F.de('atlas','Kuyruğunu ben tutarım. Uzun süre tutamam ama… Biriniz omuz verirse tutarım. Lütfen. Vay, söyleyebildim.');
 // efsaneler yardıma gelir
 [[FIRT,-6,8],[NIAN,-4.6,5.4],[MINO,4.8,5.6],[FENR,6.2,8.4],[SFEN,-7.4,11],[KITS,7.4,11.4]].forEach(([l,a,b])=>{const y=F.yar(l,a,b,1.15);y.r=Math.atan2(F.bul('y'+YELB).x-y.x,F.bul('y'+YELB).z-y.z)});F.genis(19,7,3.5);flash('#fff',.7);
 await F.anlat('Vadinin yamaçlarından sesler yükseliyor. Fırtınakuşu, Nian, Minotor, Fenrir, Sfenks, Kitsune… Kurtardığın herkes gelmiş.');
 await F.de('umay','Şimdi evlat! Adlarını söyle! Bütün halkların ağzından, hepsini!');
 while(!await adSor()){film.shake=.8;F.oyna(YELB,'kukre');await alt('Yelbeğen',pick(['Yanlış masal, küçük lokma.','O benim adım değil. O, dostlarından biri. Onu da yerim.']));await F.anlat('Yelbeğen daha da büyüyor. Baştan dene. Adları Görevler sayfasında da yazıyor.')}
 flash('#fff',1);film.shake=1;await F.anlat('Boynuzlu Yılan! Tiamat! Bakunawa! Apep! Jörmungandr! Bütün vadi seninle birlikte bağırıyor. Tencereler, davullar, çanlar çalıyor.');
 {const y=F.bul('y'+YELB);for(let i=0;i<20;i++){y.g.scale.multiplyScalar(.972);await sleep(.03)}}F.cek('y'+YELB,10,3.8);
 await alt('Yelbeğen','Susun! SUSUN! O adları unutmuştunuz! Küçülmem ben! Ben SONUM!');
 await F.savas({team:[dev(YELB,95,2.4)],name:'Yelbeğen',giris:'Göğü yutan Yelbeğen, yedi ağzını birden açtı!',gold:8000,smart:.95,sifa:1});
 {const y=F.bul('y'+YELB);F.cek('y'+YELB,10,3.8);await F.anlat('Yelbeğen sendeliyor. Göğsündeki ışık çatlıyor.');flash('#fff3c0',1);noise(1,.3,700);wfx.burst(new V3(y.x,3,y.z),120,{c:['#ffd23e','#fff','#cfe0ff'],s:.6,l:1.8},20);tutulma=0;for(let i=0;i<34;i++){y.g.scale.multiplyScalar(.952);await sleep(.03)}}
 const a=F.yar(TANYEL,-4.2,8,1.6,1.4),b=F.yar(TUNAY,4.2,8,1.6,1.4);F.genis(14,5,2.4);
 await F.anlat('Önce Güneş çıkıyor, sonra Ay. Ardından yuttuğu öteki ışıklar: sekiz ayrı renkte sekiz güneş, göğe doğru yükselip evlerine dönüyor.');
 await F.de('merih','Şu yeşil olan… O Ilgım. O bizim güneşimiz. Yanıyor. Utarit, bak, yanıyor!');
 F.cek('y'+TANYEL,8,3.4);await F.de('y'+TANYEL,'İçerisi çok karanlıktı. Ama dışarıdan sesiniz geliyordu. Sese doğru yürüdük.');
 F.cek('y'+TUNAY,8,3.4);await F.de('y'+TUNAY,'Bu gece rahat uyuyun. Nöbet bende.');
 F.cek('y'+YELB,2.6,1.1,.3);await F.anlat('Yelbeğen’den geriye avuç içi kadar, yedi başlı bir yavru kalmış. Yedisi birden hıçkırıyor.');
 F.kisi('zuhal',-1.2,8.6);await F.de('zuhal','Ben… İçeride hepsini duydum. Adlarını. Bana adlarını söylediler. Tek tek.');
 await F.de('merih','Bir daha unutmayacaksın. Ilgım’a dönüyoruz. Orada herkese anlatacaksın, sonra da yaptıklarının hesabını vereceksin.');
 await F.de('atlas','Bitti mi? Kolumu hissetmiyorum. İlk kez bir şeyi tek başıma yapmadım. Tuhaf. Güzel tuhaf.');
 await F.de('ada','Dünya kurtuldu! Şey… Yanlış zaman mı bilmiyorum ama… Lig hâlâ açılacak mı?');
 await F.de('umay','Açılacak elbet. Dünya biraz da bunun için kurtarılır.');
 film.kal=0;odulVer({kap4:3,can3:6,diri:6});healAll();toast('3 efsane kapsülü, 6 tam iksir ve 6 diriltici aldın. Şimdi sıra ligde: arena kapısındaki görevliyle konuş.',6000)}
const adSor=()=>new Promise(res=>{const D=ADLAR.map(a=>a[0]),o=[...D,'Tulpar','Anansi','Şahmaran','Kitsune'].sort(()=>R()-.5),s=[];const f=()=>{$('#dlg').innerHTML=`<div><h3>Yelbeğen’in adlarını söyle</h3><p class="ip">Halkların ona verdiği beş adı seç. ${s.length}/5</p><div class="dbt col">${o.map((n,i)=>`<button data-i="${i}" ${s.includes(n)?'disabled':''}>${n}</button>`).join('')}</div></div>`};f();const e=$('#dlg');e.className='on';e.onclick=v=>{const b=v.target.closest('[data-i]');if(!b||b.disabled)return;const n=o[+b.dataset.i];s.push(n);snd(330*Math.pow(1.15,s.length),.6,'sine',.12);if(D.includes(n)&&s.length<5)return f();e.className='';e.onclick=null;res(D.includes(n))}});
// ---------- Kupa töreni ----------
async function kupa(){F.genis(14,5,2);F.kisi('ada',-1.3,3.6);F.kisi('atlas',1.5,3.8);F.kisi('umay',3,4.6);F.kisi('merih',-3,5);skyShow('kardes');
 await F.anlat('Bütün vadi ayakta. Kupayı kaldırıyorsun. Güneş ile Ay bugünlük aynı anda gökte, ikisi de seyretmek istemiş.');
 await F.de('ada',`Dünya şampiyonu! Benim en yakın dostum dünya şampiyonu! Defterin son sayfasına yazdım: ${skorT()}. Bu kez tükenmez kalemle.`);
 await F.de('atlas','On üzerinden on. Bunu ilk kez veriyorum. Bir daha da vermem, ona göre. Seneye rövanş var.');
 await F.de('merih','Ilgım’da çocuklara sizi anlatacağım. Kayıtlara “dokuzuncu dünya” diye geçmişti. “İlk dünya” diye düzelttim.');
 await F.de('umay','Aferin size. Benim işim burada bitti. Beşiklerinizin başında çok bekledim, büyüdüğünüzü de gördüm ya…');
 await F.de('ada','Beşik mi? Umay Nine, sen kaç yaşındasın? Dur, nereye…');
 {const u=F.bul('umay');F.cek('umay',5,2.4);flash('#fff',1);wfx.burst(new V3(u.x,1.6,u.z),80,{c:['#fff','#ffe9a8','#ffd34d'],s:.3,l:1.8},9);scene.remove(u.g);film.act.splice(film.act.indexOf(u),1)}
 F.genis(14,5,2);await F.anlat('Durduğu yerde birkaç ak tüy kalıyor. Eski Türk masallarında çocukları koruyan kanatlı bir Umay vardır. Onu tanıyanlar adını hep fısıldayarak söyler.');
 await F.de('ada','…Bize hep “evlat” derdi. Tamam. Ağlamıyorum. Gözüme tüy kaçtı.');
 await F.de('ada','Hadi eve gidelim. Bulaşıkları yarışarak yıkarız.');
 S.son=1;S.st.bit=Date.now();odulVer({kap4:8,can3:6,diri:6});toast('8 efsane kapsülü, 6 tam iksir ve 6 diriltici aldın.',5000);
 await F.anlat('Tanyel ile Tunay vadide, küçük Yelbeğen Kayıpşehir’de seni bekliyor. Öteki efsaneler de kendi şehirlerinde. Hikâye bitti, masallar sürüyor.')}
function storyGoal(){const h=HIK[S.ch],ad=ADLAR.filter(a=>S.ch>a[1]).map(a=>a[0]),ek=ad.length&&S.ch<14?`<br><b>Yelbeğen’in öğrendiğin adları:</b> ${ad.join(', ')}`:'';if(!h){const n=EFS.filter(e=>!efsVar(e.l)).length;return n?['Efsanelerin izinde',`Dünya kurtuldu, şampiyon sensin! ${n} efsane yaratık seninle dövüşmek için bekliyor. Yerleri Pusula’nın Kadim sayfasında yazıyor.`]:['Masalların bekçisi','Bütün efsaneler seninle yürüyor. Defteri tamamlamak sana kalmış.']}return[h.ad,(S.b>=h.b?h.ne:`${h.ne} Önce ${h.b} rozet topla (${S.b}/${h.b}).`)+ek]}
let hikT=0;async function storyCheck(dt){if(UCK||(hikT-=dt)>0||mode!=='dunya'||DQ||SH||BSY)return;hikT=.4;const h=HIK[S.ch];if(!h||h.lig||S.b<h.b)return;const c=CITY[h.c];if(Math.hypot(P.x-c.x,P.z-c.z)>17)return;await runCh()}
async function runCh(){const h=HIK[S.ch];try{F.bas();$('#bolum').innerHTML=`<span>${S.ch?S.ch+'. bölüm':'Başlangıç'}</span><b>${h.ad}</b>`;$('#bolum').className='on';setTimeout(()=>$('#bolum').className='',3000);await h.f();S.ch++;film.kal=0;skyShow(false);F.son();if(S.ch===1){CM.yaw=Math.PI;P.r=Math.PI}const y=EFS.filter(e=>e.k===S.ch-1&&!efsVar(e.l));if(y.length&&!h.lig)setTimeout(()=>toast(`${y.map(e=>LN[e.l].root).join(', ')} artık ${CITY[y[0].c].n} yakınında yaşıyor. İstersen dövüşüp yakalayabilirsin.`,6000),2500)}catch(e){film.kal=0;skyShow(false);if(e!=='kayip')console.error(e);if(film.on)F.son();hikT=12;if(e==='kayip')toast('Hazır olunca geri dön, hikâye seni bekler.')}}
// ---------- Hikâyeden sonra yakalanabilen efsaneler ----------
const EFS=[[FIRT,6,2,20],[NIAN,8,3,24],[ANAN,13,4,33],[MINO,17,5,40],[BAKU,22,6,49],[KRAK,26,7,56],[OROC,31,8,64],[SFEN,36,9,73],[KITS,40,10,80],[FENR,45,11,89],[KETZ,47,12,92],[YELB,47,14,97]].map(([l,c,k,lv],i)=>{const C=CITY[c];let b=null;for(let q=0;q<90&&!b;q++){const a=i*1.7+q*2.4,d=46+q*.35,x=C.x+Math.cos(a)*d,z=C.z+Math.sin(a)*d;if(hAt(x,z)>WY+.7&&hAt(x,z)<7&&Math.abs(hAt(x+2,z)-hAt(x-2,z))<1.6&&!SHR.some(s=>Math.hypot(s.x-x,s.z-z)<16))b=[x,z]}b=b||[C.x+44,C.z];return{l,c,k,lv,x:b[0],z:b[1]}});
EFS.push({l:TANYEL,c:50,k:14,lv:95,x:CITY[50].x-9,z:CITY[50].z+14},{l:TUNAY,c:50,k:14,lv:95,x:CITY[50].x+9,z:CITY[50].z+14});
const efsVar=l=>l===TANYEL?S.ty:l===TUNAY?S.tu:S.mit[l],efsAcik=e=>S.ch>e.k&&!efsVar(e.l);
const ESOZ={[FIRT]:'Gök yine benim. Gel, küçük, biraz şimşek çakalım.',[NIAN]:'Yeni yıla daha var ama antrenman yapabiliriz. Kırmızı yok, anlaştık mı?',[ANAN]:'Seni yakalarsam masalın benim olur. Sen beni yakalarsan masallarım senin.',[MINO]:'Güneşi gördüm. Güzelmiş. Seninle bir dövüş daha isterim, bu kez isteyerek.',[BAKU]:'Kâbusun var mı? Yoksa dövüşelim, iştahım açılsın.',[KRAK]:'Üstüme kamp kurmadığın için teşekkürler. Bir girdap turu?',[OROC]:'Evet! Hayır! Evet! Olur! Dövüşelim! Sekizde altı, kabul edildi.',[SFEN]:'Yeni bir sorum var: Kim kazanır? Cevabı birlikte bulalım.',[KITS]:'Ben mi? Ben sıradan bir tilkiyim. Dokuz kuyruklu sıradan bir tilki. Dövüşelim mi?',[FENR]:'Bu kez ip yok, oyun da yok. Dürüst bir dövüş. Hoşuma gider.',[KETZ]:'Beşinci güneş hâlâ yerinde. Sayende. Rüzgârım hazır, sen de hazır mısın?',[YELB]:'Hık. Artık güneş yemiyorum. Köfte yiyorum. Bizi yanına alır mısın? Ama önce gücünü göster!',[TANYEL]:'Şafak kadar hızlı mısın? Gel, göster.',[TUNAY]:'Gece sabırlıdır. Ben beklerim, sen saldır.'};
async function kardes(e){const l=e.l,ad=LN[l].root,i=await alt(ad,ESOZ[l],['Dövüş','Sonra']);if(i||!alive())return;await fight({kind:'vahsi',team:[make(l,e.lv)],type:LN[l].t,noFlee:1,capMul:2.4,smart:.9,name:ad});if(S.caught[sidOf(l,0)]){if(l===TANYEL)S.ty=1;else if(l===TUNAY)S.tu=1;else S.mit[l]=1;save();if(S.ch>14&&EFS.every(q=>efsVar(q.l)))toast('Bütün efsaneler yanında. Masalların bekçisi oldun!',6000)}}
// ---------- Yan görevler ----------
const GAD='Hatice Teyze,Balıkçı Rıfkı,Demirci Sabri,Öğretmen Nuran,Çoban Yunus,Fırıncı Meral,Seyyah İlyas,Terzi Gülsüm,Kaptan Tekin,Doktor Sevim,Çırak Barış,Bahçıvan Naciye,Postacı Kadir,Ressam Tülay,Değirmenci Osman,Müzisyen Eylül'.split(',');
function quest(id){if(id>=1000)return evGor(id);const c=Math.floor(id/2),C=CITY[c],r=rngOf(id*37+101);r();const lv=c,kim=GAD[Math.floor(r()*GAD.length)],k=Math.floor(r()*7),nt=CITY[clamp(c+(r()<.5?1:2),0,49)].t;let t=C.t,n,ad,is,tip,soz,h;
 if(k<=1){tip='yen';n=ri(3,6,r);t=k?nt:t;ad=`${T[t].n} baskını`;is=`${n} ${T[t].n} türü yaratık yen.`;soz=`${pick(['Gökteki o ışıktan beri','Üç gecedir','Hava karardığından beri'],r)} ${T[t].n} yaratıkları yerinde duramıyor. Birkaçını yatıştırır mısın?`}
 else if(k===2){tip='yakala';n=ri(2,3,r);ad=`${T[t].n} araştırması`;is=`${n} ${T[t].n} türü yaratık yakala.`;soz=`Yaşlıların anlattığı masalları deftere geçiriyorum. ${T[t].n} bölümü bomboş kaldı. Bana birkaç örnek getirir misin?`}
 else if(k===3){tip='nadir';n=1;ad='Az bulunan';is='Nadir ya da daha değerli bir yaratık yakala.';soz='Torunum masallara inanmıyor artık. Ona nadir bir yaratık göstereyim, bakalım ne diyecek. Yakalayıp gelir misin?'}
 else if(k===4){tip='egitmen';n=ri(2,4,r);ad='Yolların ustası';is=`${n} gezgin eğitmeni yen.`;soz='Sönükler gelirse bizi kim koruyacak? Yollardaki eğitmenleri sına, bileklerinin gücünü görelim.'}
 else if(k===5){tip='mektup';n=1;h=clamp(c+ri(1,3,r),0,49);if(h===c)h=c-1;ad='Geciken mektup';is=`${CITY[h].n} şehrine mektup götür.`;soz=`Bu mektup ${CITY[h].n} şehrine gidecek. Kardeşimle yirmi yıldır küsüz. Gök kararınca insan küslüğü unutuyor. Götürür müsün?`}
 else{tip='kayip';n=1;ad='Kayıp eşya';is=`${C.n} çevresinde parlayan kayıp eşyayı bul.`;soz=pick(['Babaannemin masal defterini düşürdüm. Kapağı parlar, görürsün. İçinde kimsenin bilmediği üç masal var.','Pusulamı kaybettim. Gemi geçtiğinden beri zaten kuzeyi göstermiyordu ama hatırası var.','Davulumun tokmağını düşürdüm. Canavar gelirse neyle gürültü yapacağım?'],r)}
 const ca=lv<8?'kap1':lv<22?'kap2':'kap3',it={[ca]:lv<8?ri(4,7,r):ri(2,4,r)};if(r()<.5)it[lv<15?'can1':lv<30?'can2':'can3']=ri(1,3,r);if(id%7===3)it.guc=1;if(id%23===9)it.kap4=1;
 const a=r()*6.28,q={id,c,kim,ad,is,tip,t,n,h,soz,od:{g:120+lv*48+ri(0,60,r),it,mon:id%13===6?1:0}};if(tip==='kayip'){q.x=C.x+Math.cos(a)*48;q.z=C.z+Math.sin(a)*48}return q}
const odulT=o=>[`${o.g} akçe`,...Object.keys(o.it).map(k=>`${o.it[k]} ${IT[k].n.toLocaleLowerCase('tr')}`),o.mon?'bir nadir yaratık':''].filter(Boolean).join(', ');
function questEv(tip,c){if(window.KULEDE)return;if(c&&c.l!=null&&(tip==='yen'||tip==='yakala'))arasEkle(c.l,tip==='yakala'?2:1);for(const k in S.gor){const g=S.gor[k];if(g.bitti)continue;const q=quest(+k);if(g.p>=q.n)continue;const L=c&&c.l!=null?LN[c.l]:null;if((tip===q.tip&&(tip==='yen'||tip==='yakala')&&L.t===q.t)||(tip==='yakala'&&q.tip==='nadir'&&L.rar>0)||(tip==='egitmen'&&q.tip==='egitmen')||(tip==='sehir'&&q.tip==='mektup'&&c===q.h)||(tip==='kayip'&&+k===c)){g.p++;toast(g.p>=q.n?`Görev tamam: ${q.ad}. ${q.kim} seni ${CITY[q.c].n} şehrinde bekliyor.`:`${q.ad}: ${g.p}/${q.n}`)}}}
async function talkQuest(n){const q=quest(n.gid),g=S.gor[n.gid];n.bak=1;
 if(g&&g.bitti)await alt(q.kim,pick(['Senin masalını çocuklara anlatıyorum. Biraz abartıyorum, kusura bakma.','Işığın bol olsun evlat.','Sen geçince sokak lambası bile daha parlak yanıyor.']));
 else if(g&&g.p>=q.n){await alt(q.kim,'Yaptın demek! İçim ısındı. Al, bunlar senin hakkın.');g.bitti=1;S.st.gorev=(S.st.gorev||0)+1;if(q.ev)S.st.evg=(S.st.evg||0)+1;odulVer(q.od.it,q.od.g);toast('Ödül: '+odulT(q.od),4200);snd(523,.15,'triangle',.1);setTimeout(()=>snd(784,.3,'triangle',.1),150);if(q.od.mon){await alt(q.kim,'Bir de şu ufaklık var. Her akşam pencereden göğe bakıyor. Bence büyük bir yolculuk bekliyor. Seninle gelsin.');await caughtFlow(make(lineOfRar(q.t,1),Math.max(5,CITY[q.c].wild)))}}
 else if(g)await alt(q.kim,`Henüz bitmedi. ${q.is} (${g.p}/${q.n})`);
 else{const i=await alt(q.kim,q.soz,[`Kabul et (${odulT(q.od)})`,'Şimdi olmaz']);if(i===0){if(Object.values(S.gor).filter(x=>!x.bitti).length>=8)toast('Aynı anda en çok 8 görev alabilirsin.');else{S.gor[n.gid]={p:0};toast('Yeni görev: '+q.ad);if(q.tip==='mektup'&&!q.ev)await alt(q.kim,'Kaybetme, olur mu? İçinde yirmi yıllık bir özür var.')}}}
 n.bak=0;save()}
// ---------- Şehir sakinleri ----------
// [ilk bölüm, son bölüm, söz]: halk hikâyenin neresinde olduğunu bilir
const LAF=[[0,99,'Çalılardaki meyveler on beş dakikada bir yeniden olgunlaşır. Ben saydım, işim yok.'],[0,99,'Gece başka yaratıklar çıkar. Hayaletler, düş görenler, bir de kaynanam.'],[0,99,'Su kenarında dur, olta at. Şamandıra batmadan çekersen balıklar güler.'],[0,99,'Yaratığına bin, nehir bile yol olur. On iki seviyeyi geçmişse seni taşır.'],[0,99,'Işık saçan kaya halkası gördün mü? Dev ini orası. Kapsülsüz girme.'],[0,99,'Yağmurda ateş saldırısı mı? Çakmağı da havuza at bari.'],[0,99,'Kamp kur, yemek pişir, başını okşa. Seni seven yaratık yere zor düşer.'],[0,99,'Uzakta aynı yaratıktan bir sürü görürsen koş. Parıltılısı sürüde saklanır.'],[0,99,'Şifa evindeki yuvaya aynı türden iki yaratık bırak. Gerisi yumurta.'],[0,99,'Sonsuz Kule’nin tepesini gören yok. Çünkü tepesi yok.'],[0,99,'Yaratığın yorulunca şifa evine uğra, bilgisayar da orada.'],[0,99,'Aynı aileden iki yaratığın varsa güçlerini birleştirebilirsin, biliyor muydun?'],[0,99,'Kızım eğitmen olacakmış. İlk yaratığı koltuğu yedi. İkincisi kumandayı.'],[0,99,'Zehirlenen rakip her tur biraz daha erir. Sabırlı ol yeter.'],[0,99,'Önce kalkan, sonra yumruk. Dedem hep böyle derdi. Dedem hiç dövüşmedi.'],[0,99,'Haritadaki altın kareler eski tapınaklar. Bilmecesini çözene kapı açılırmış.'],[0,99,'Bazı eğitmenler ikili dövüş ister. Yanında iki sağlam yaratık olsun.'],[0,99,'Uyuyan rakibe psişik saldırı daha çok işler derler. Baku duymasın.'],[0,99,'Efsaneleri aramakla bulamazsın. Ama masalını bilirsen onlar seni bulur.'],[0,99,'Buz yaratığımı yazın salona koyuyorum. Klima masrafı sıfır.'],
[0,99,'Umay Nine kaç yaşında diye sordum, “Hangi takvime göre?” dedi.'],[0,99,'Ergenekon’u bilir misin? Bir halk demir dağı eritip çıkmış, yolu da bir kurt göstermiş. İnsan sıkışınca dağ bile erir.'],[0,99,'Çok kuyruklu bir tilki görürsen soru sor. Cevap veremiyorsa Kitsune’dir.'],[0,99,'Kapıya kırmızı kumaş astım. Nian gelirse korkar, gelmezse de güzel duruyor.'],
[0,2,'Dün gece bir yıldız düştü. Ama düşerken yavaşladı. Yıldız fren yapar mı?'],[0,3,'Horozlar bugün iki kere öttü. İkincisinde Güneş biraz daha loştu sanki.'],[1,11,'Mavi tenli biri ekmek almaya geldi. “Buğday, yerlilerin enerji çubuğu” diye not tuttu.'],[1,11,'Sönükler geçti buradan. Selam vermediler. Selam vermeyenden korkacaksın.'],[1,11,'Gökteki o gemi hiç ses çıkarmıyor. Kayınvalidem gibi, sessizse iş vardır.'],
[2,99,'Şimşek çakınca şapkamı çıkarıyorum. Fırtınakuşu görsün, selam verdiğimi bilsin.'],[4,99,'Örümceği öldürme, Anansi olabilir. Değilse de bir masalı vardır.'],[5,99,'Atlas adında bir oğlan yol sordu. Tarif ettim, “Biliyordum” dedi, ters yöne gitti.'],[6,99,'Üç kere “Baku, gel kâbusumu ye” de, mis gibi uyursun. Ben denedim, rüyamda köfte vardı.'],[7,99,'Balıkçılar artık her adaya önce “Kraken misin?” diye soruyor.'],
[7,12,'Filipinler’de Ay tutulunca herkes tencere çalarmış, Bakunawa Ay’ı tükürsün diye. Ben de tencereyi hazır tutuyorum.'],[9,13,'Güneş her gece yılanla dövüşür, her sabah yine doğar. Mısırlılar böyle dermiş. Ben de sabahları öyle kalkıyorum.'],[11,13,'Ay’ın bir ucu ısırılmış gibi. Çocuklara “kurabiye” dedim, inanmadılar.'],[11,13,'Yıldızlar azaldı. Dün gece saydım, on yedi eksik.'],[12,13,'Adı bilinen korku küçülürmüş. Ben de kiramın adını koydum, küçülmedi.'],[13,13,'Hepimiz vadiye bakıyoruz evlat. Tencereler hazır, davullar hazır.'],
[14,14,'Dünyayı kurtardın, şimdi de kupa mı? Boş günün olmuyor mu hiç?'],[14,14,'Finalde Ada’yı da seviyorum, seni de. İkinize birden bağıracağım.'],[15,99,'Dünya şampiyonu ekmek kuyruğunda! Geç, geç, öne geç.'],[15,99,'Küçük Yelbeğen’i gördüm. Yedi başı birden “köfte” dedi. Verdim, ne yapayım.'],[15,99,'Ak tüylü bir nine beşikleri sallıyormuş geceleri. Bebekler hiç ağlamıyor.'],[15,99,'Ilgım’dan mektup gelmiş. Zarfı mavi, içi güneş kokuyor.']];
const laf=()=>pick(LAF.filter(x=>S.ch>=x[0]&&S.ch<=x[1]))[2];
const TLAF={toprak:'Sfenks bizim çölden geçmiş derler. Kum hâlâ soru işareti şeklinde.',bocek:'Buradaki ağları bozma. Hangisinin Anansi’ye ait olduğunu bilmiyoruz.',su:'Deniz bugün sakin. Demek ki Kraken uyuyor. Yavaş kürek çek.',ucus:'Tulpar’ı gören anlatmazmış. Ben görmedim. Görmedim diyorum bak.',ates:'Yumurtayı kayaya kır, iki dakikada pişer. Ejderha gerekmez.',kaya:'Bu dağın altında labirent var. Dedem girdi, üç gün sonra karşı köyden çıktı.',elektrik:'Tokalaşmayalım. Saçın yeni belli.',zehir:'Şahmaran’ın diyarı burası. Yılan görürsen önce selam ver, sonra kaç.',dovus:'Burada selam yerine gard alınır. Alışırsın.',buz:'Karakoncolos soru sorarsa cevabın içinde “kara” geçsin. Karabiber bile olur.',psisik:'Ne soracağını biliyorum. Cevabı da evet.',hayalet:'Gece ıslık çalma. Çalarsan da güzel çal, dinleyen var.'};
async function talkNpc(n){n.bak=1;const C=n.c,ad=n.ad,now=Date.now(),haz=now-(S.npc[n.id]||0)>6e5;let x=R();
 if(haz&&x<.17){const b=pick(BILMECE),o=b[1].map((s,i)=>[s,i]).sort(()=>R()-.5);const i=await alt(ad,'Sfenks bana bir şey sormuş olsa bunu sorardı. '+b[0],o.map(q=>q[0]));S.npc[n.id]=now;if(o[i][1]===0){const it=pick(['kap1','kap2','can1','can2']),q=ri(1,3);odulVer({[it]:q},50+C.i*12);await alt(ad,'Bildin! Sfenks görse kuyruğunu sallardı. Al, helal olsun.');toast(`${q} ${IT[it].n.toLocaleLowerCase('tr')} ve ${50+C.i*12} akçe aldın.`)}else await alt(ad,`Olmadı. Cevap: ${b[1][0]}. Yine gel, bende bilmece çok.`)}
 else{await alt(ad,R()<.25?TLAF[C.t]:laf());if(haz){S.npc[n.id]=now;x=R();if(x<.018){await alt(ad,'Dur, gitme. Bunu Sönüklerin kıskacından kurtarıp iyileştirdim. Seni görünce kuyruğunu salladı. Ona sen bak, olur mu?');const c=make(lineOfRar(C.t,R()<.12?2:R()<.4?1:0),Math.max(5,C.wild));await caughtFlow(c)}else if(x<.2){const it=pick(C.i<10?['kap1','can1']:C.i<28?['kap2','can2','diri']:['kap3','can3','diri']),q=ri(1,2);odulVer({[it]:q});await alt(ad,'Dünyayı kurtaracak kişi aç kalmasın. Şunu da çantana at.');toast(`${q} ${IT[it].n.toLocaleLowerCase('tr')} aldın.`)}else if(x<.33){const g=ri(20,60)+C.i*9;odulVer({},g);await alt(ad,'Bugün işler iyi gitti. Benden bir çay iç.');toast(g+' akçe aldın.')}else if(x<.5){const k=takiSec(1.6);odulVer({[k]:1});await alt(ad,pick(['Dedem bunu bir devden aldığını söylerdi. Bence pazardan aldı. Yine de işe yarar.','Sandıkta duracağına yaratığına yakışsın.','İki tane örmüşüm, biri sana.']));toast(`${IT[k].n} aldın. ${IT[k].d}`,4200)}else if(x<.515){const k='g_'+C.t;odulVer({[k]:1});await alt(ad,'Eskiden ben de arena lideriydim. Bunu doğru kişi gelsin diye sakladım.');toast(`${IT[k].n} aldın! ${IT[k].d}`,4600)}else if(x<.522){odulVer({alfa:1});await alt(ad,'Bu taş geceleri kükrüyor. Komşular benden biliyor. Al götür, ne olur.');toast('Alfa taşı aldın!',4600)}}}
 n.bak=0;save()}
// ---------- Gezgin eğitmenler ----------
const TRS=['Göz göze geldik. Eski kural: göz göze gelen dövüşür!','Sönükler gelirse hazır olmam lazım. Seninle çalışayım mı?','Dün gece düşümde yedi başlı bir şey gördüm. Sinirim bozuk, dövüşmek iyi gelir.','Rozetlerin mi parlıyor, sen mi? Görelim.'],TRY=['İyiydin. Senin gibiler varken gök kolay kolay kararmaz.','Bir daha karşılaşırsak bu kadar kibar olmam!','Yaratığın sana nasıl bakıyor, fark ettin mi? İşte ben buna yenildim.'];
function trainer(id){const c=Math.floor(id/4),k=id%4,r=rngOf(id*61+7);r();const C=CITY[c],p=ROAD[c],q=p[[13,21,30,0][k]],cift=r()<.32,n=clamp((cift?2:1)+Math.floor(c/11)+(r()<.4?1:0),cift?2:1,6);let x=q[0]+2.6*(r()<.5?1:-1),z=q[1]+2.4*(r()<.5?1:-1);if(k===3){const a=r()*6.28;x=C.x+Math.cos(a)*41;z=C.z+Math.sin(a)*41}return{id,c,x,z,cift,n,ad:pick(LIDER,r),lv:clamp(C.wild+1+k%3,3,96),look:rndHuman(r),r:r()*6}}
async function talkTrainer(n){const t=n.t;n.bak=1;const dt=Date.now()-(S.tr[t.id]||0);if(dt<4*6e4){await alt(t.ad,pick(TRY)+' Biraz dinlenince yine dövüşürüz.');n.bak=0;return}
 const i=await alt(t.ad,(t.cift?'İkili dövüş severim: ikiye iki, aynı anda! ':'')+pick(TRS)+` (${t.n} yaratık, yaklaşık ${t.lv}. seviye)`,['Dövüşelim','Şimdi değil']);n.bak=0;if(i)return;if(!alive()){toast('Ayakta yaratığın yok. Şifa evine uğra.');return}
 const cift=t.cift&&S.team.filter(c=>c.hp>0).length>1;if(t.cift&&!cift)toast('Tek yaratığın ayakta, teke tek dövüşeceksiniz.');const r=await fight({kind:'egitmen',team:teamFor(CITY[t.c].t,t.n,t.lv,t.c/60,R),n:cift?2:1,name:t.ad,type:CITY[t.c].t,gold:40+t.c*14,noRun:1});if(r==='kazan'){S.tr[t.id]=Date.now();S.st.eg=(S.st.eg||0)+1;questEv('egitmen');if(R()<.22){const it=t.c<10?'kap1':t.c<28?'kap2':'kap3';odulVer({[it]:2});toast(`${t.ad} sana 2 ${IT[it].n.toLocaleLowerCase('tr')} verdi.`)}}save()}
// ---------- Arena ve lig ----------
const ASOZ={toprak:['Toprak acele etmez. Dağlar da acele etmedi ama bak, neredeler.','Ayağını yere sağlam basıyorsun. Bu rozet sana ağır gelmez.'],bocek:['Tek karınca ezilir. Bin karınca yolunu değiştirtir.','Ağımı yırttın. Yenisini örerken seni düşüneceğim.'],su:['Su yumuşaktır der, sonra kayayı deler. Buyur, del bakalım.','Aktın geçtin. Yatağını bulmuş bir nehirsin sen.'],ucus:['Rüzgâr kimseyi beklemez. Ben biraz beklerim, o da nezaketten.','Kanadın yok ama yükseldin. Tulpar görse kıskanırdı.'],ates:['Ateş ikiye ayrılır: ısıtan ve yakan. Hangisi olduğuma dövüşte karar veririm.','Benim ateşim söndü, seninki büyüdü. İyi bak ona, karanlık geliyor.'],kaya:['Ben kımıldamam. Sen yorulursun, ben kımıldamam. Plan bu.','Çatladım. Kırk yıldır ilk kez. Güzel histi.'],elektrik:['Hızlı konuşurum hızlı dövüşürüm hazır mısın başladık bile!','Beni bile yavaş gösterdin. Fırtınakuşu’na selamımı söyle.'],zehir:['İlaçla zehrin farkı dozdur. Bugün dozu biraz kaçıracağım.','Panzehirin iraden. Bunu şişeleyip satardım.'],dovus:['Önce selam. Sonra yumruk. Sonra yine selam. Kuralımız bu.','Selam veriyorum. Bu seferki gerçekten içten.'],buz:['Soğukta acele eden kayar. Kaymanı bekliyorum.','Buzum çözüldü. Sanırım gülümsüyorum. Yüzüm acıdı.'],psisik:['Bu dövüşü düşümde gördüm. Sonunu söylemeyeceğim.','Düşümde ben kazanıyordum. Demek ki uyanıkken daha iyisin.'],hayalet:['Buradan yalnız geçenler arkasına bakar. Sen bakmadın. İlginç.','Karanlıktan korkmuyorsun. İyi. Yakında çok karanlık olacak.']};
async function arena(c){const AZ=ASOZ[c.t];if(c.i<S.b){const i=await alt(c.lider,`${c.n} rozeti zaten sende. Ama rövanş için can atıyorum, saklamayacağım.`,['Dövüşelim','Sonra']);if(i)return}
 else if(c.i>S.b){await alt(c.lider,`Hevesini sevdim ama yolun sırası var. Önce ${CITY[S.b].n} arenasını kazan, sonra kapım açık.`);return}
 else{const i=await alt(c.lider,`${c.n} arenasına hoş geldin, ben ${c.lider}. ${trSize(c.i)} yaratığım var, en güçlüsü ${sampSv(c)}. seviye. ${AZ[0]}`,['Hazırım','Biraz daha çalışayım']);if(i)return}
 if(!alive()){toast('Ayakta yaratığın yok.');return}const r=rngOf(c.i*7+3),cift=c.i%7===5&&S.team.filter(x=>x.hp>0).length>1,res=await fight({kind:'arena',team:sampTakim(c,r),n:cift?2:1,ci:c.i,cev:c.i>=12,name:'Arena lideri '+c.lider,type:c.t,gold:250+c.i*90,noRun:1,smart:.7+c.i*.005});
 const ilk=!S.hed[c.i],lod={};if(res==='kazan'){S.hed[c.i]=1;if(ilk||R()<.2)lod['g_'+c.t]=1;if(ilk?c.i%5===4:R()<.05)lod.alfa=1;if(c.i!==S.b&&Object.keys(lod).length){odulVer(lod);save();await dlg('Liderin armağanı',Object.keys(lod).map(k=>`<div class="il"><div>${icn(k)}<span><b>${IT[k].n}</b><br>${IT[k].d}</span></div></div>`).join(''),['Sağ ol'])}}
 if(res==='kazan'&&c.i===S.b){await alt(c.lider,AZ[1]);S.b++;const it=c.i<10?{kap1:3,can1:2}:c.i<25?{kap2:3,can2:2}:{kap3:3,can3:1};if(c.i%5===4)it.guc=1;if(c.i%10===9)it.kap4=1;Object.assign(it,lod);odulVer(it);save();hud();await dlg(c.n+' rozeti senin!',`<div class="rz tek"><div class="on" style="--t:${T[c.t].c}"><i></i></div></div><p>${S.b}/50 rozet. Ek ödül: ${Object.keys(it).filter(k=>!lod[k]).map(k=>it[k]+' '+IT[k].n.toLocaleLowerCase('tr')).join(', ')}</p><div class="il">${Object.keys(lod).map(k=>`<div>${icn(k)}<span><b>${IT[k].n}</b><br>${IT[k].d}</span></div>`).join('')}</div><p>${S.b<50?`Sıradaki arena: ${CITY[S.b].n} (${sampSv(CITY[S.b])}. seviye).`:'Bütün rozetler tamam! Yelbeğen Şampiyonlar Vadisi’ne geliyor. Acele et!'}</p>`,['Harika'])}}
const LIG=[['Mercan','su','Çeyrek finale giden yol'],['Yıldırım Kaan','elektrik','İkinci tur'],['Demirbilek','dovus','Üçüncü tur, ikili dövüş'],['Asu','psisik','Çeyrek final'],['Atlas',null,'Yarı final'],['Ada',null,'Dünya Şampiyonluğu finali']];
const LSOZ=[['Yelbeğen gelirken deniz bile çekilmişti. Sen çekilmedin. Şimdi dalgayı benden gör.','Gelgit böyledir. Bugün sen geldin, ben gittim.'],['Göz kırpma. Kırparsan biter. Ben kırpmam, gözlerim o yüzden kuru.','Kırptım. Lanet olsun, kırptım.'],['Laf yok. İkiye iki. Meydan burada.','…İyiydi. İki kelime ettim, kıymetini bil.'],['Geçen yılın şampiyonu benim. Kupayı üç kere parlattım, vermeye niyetim yok.','Kupayı parlatmaya devam edeyim bari. Sana temiz gitsin.']];
async function lig(){if(S.b<50){await alt('Kapı görevlisi',`Dünya Şampiyonluğu’na yalnızca 50 rozeti olan girebilir. Sende ${S.b} tane var. Yolun açık olsun.`);return}
 if(HIK[S.ch]&&!HIK[S.ch].lig){await alt('Kapı görevlisi','Gökyüzüne baksana! Dünya kurtulmadan kimse maç yapmıyor. Önce hikâyeni tamamla, kapı burada.');return}
 const ilk=!!HIK[S.ch];if(await alt('Kapı görevlisi','Dünya Şampiyonluğu: altı dövüş, tek kupa. Turlar arasında şifa evi yok, yalnızca çantan var. Finalden önce hekimler bakacak. Girmek istiyor musun?',['Giriyorum','Hazırlanayım']))return;
 for(let k=0;k<6;k++){const[ad,t,tur]=LIG[k],team=k===4?atlasTakim(6,97):k===5?adaTakim(6,99):teamFor(t,6,91+k*2,.95,R,.7);if(k>3)alfaYap(team[5]);
  if(k<4)await alt(ad,LSOZ[k][0]);
  else if(k===4){await alt('Atlas',ilk?'Kuyruğunu tutarken sana borçlandım. Borcumu burada öderim: var gücümle dövüşerek.':'Rövanş. Defterime not düştüm: “Bu kez on üzerinden on bir gerekiyor.”');await alt('Atlas','Annem tribünde. İlk kez geldi. Lütfen beni çok kötü yenme. Şaka yapıyorum. Yenemezsin zaten.')}
  else{healAll();await alt('','Finalden önce hekimler yaratıklarını iyileştirdi.');await alt('Ada',ilk?`İşte buradayız. Sana söz verdiğim yer. Skor ${skorT()}, ama bugün hepsi siliniyor. Son maç, tek maç.`:`Skor ${skorT()}. Kurşun kalemi hazırladım. Hadi, en baştan!`);if(ilk)await alt('Ada','Bulaşıktan başladık, dünyanın tepesine çıktık. Kim kazanırsa kazansın, eve birlikte döneceğiz. Hazır mısın? Ben hiç değilim. Hadi!')}
  const r=await fight({kind:'lig',ci:50,team,name:ad,type:t||['kaya','ucus'][k-4],gold:2500+k*700,noRun:1,smart:.95,giris:k===5?'Dünya Şampiyonluğu finali! Ada karşında!':null,n:k===2&&S.team.filter(c=>c.hp>0).length>1?2:1});
  if(k===5)S.skor[r==='kazan'?0:1]++;
  if(r!=='kazan'){await alt(ad,k===5?'Kazandım mı? Ben mi? Dur, sevinemiyorum. Bir daha! Bu böyle bitemez, bir daha gel!':k===4?'Bugün benim günümdü. Ama sana altı vermiyorum artık. Dokuz. Yine gel.':'Bu yıl olmadı. Ama kapı kapanmaz, yine gel.');return}
  await alt(ad,k<4?LSOZ[k][1]:k===4?'Kaybettim. Tuhaf, canım yanmıyor. Final senin. Git, hak ettin. Ben de bağıracağım, ama kimseye söyleme.':'Sen… Sen kazandın! Neden ağlıyorum? Kaybettiğim için değil. Sözümüzü tuttuk, ondan!');
  if(k<4){let i;while((i=await dlg(`${tur} bitti`,`<p>Sırada: ${LIG[k+1][2]}, rakip ${LIG[k+1][0]}. Önce çantanı kullanabilirsin.</p>`,['Devam et','Eşya kullan','Takımı düzenle'],1))!==0){i===1?openBag():openTeam();do await sleep(.2);while(SH||DQ||$('#dlg').className)}}}
 S.champ++;odulVer({alfa:2});toast('Şampiyonluk ödülü: 2 Alfa taşı!',4500);save();await dlg('Dünya şampiyonu sensin!',`<div class="yk">${S.team.map(c=>th(c.l,c.s)).join('')}</div><p>Adın vadinin taşlarına kazındı, Ada’nınkinin hemen yanına.</p>`,['Kupayı kaldır']);healAll();if(HIK[S.ch]&&HIK[S.ch].lig)await runCh()}
// ---------- Kadim tapınaklar ----------
const pz=(title,ip,body,h)=>new Promise(res=>{const e=$('#dlg');const ciz=()=>{e.innerHTML=`<div class="gen"><h3>${title}</h3><p class="ip">${ip}</p>${body()}<div class="dbt"><button data-p="cik">Vazgeç</button></div></div>`};ciz();e.className='on';e.onclick=async v=>{const b=v.target.closest('[data-p]');if(!b||b.disabled)return;const son=q=>{e.className='';e.onclick=null;res(q)};if(b.dataset.p==='cik')return son(false);const r=await h(b.dataset.p,ciz);if(r===true||r===false)return son(r);if(r!=='sus')ciz()}});
const TAP=[
 {soz:'Yelbeğen bağlanırken düğümü toprağın altında Evran tuttu. O gün bugündür uyur. Üç bilmece bil, gözünü açsın.',async f(){const b=BILMECE.slice().sort(()=>R()-.5).slice(0,3);for(let k=0;k<3;k++){const o=b[k][1].slice().sort(()=>R()-.5);const i=await dlg(`${k+1}. bilmece`,`<p>${b[k][0]}</p>`,o.concat('Vazgeç'),1);if(o[i]!==b[k][1][0])return false}return true}},
 {soz:'Tulpar dokuz halkanın haberini dokuz diyara bir gecede yetiştirdi. Yolunu bu dokuz fener gösterdi. Hepsini yak. Bir fenere dokunan, komşularını da değiştirir.',f(){const a=Array(9).fill(1),fl=i=>{for(const[x,y]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const X=i%3+x,Y=Math.floor(i/3)+y;if(X>=0&&X<3&&Y>=0&&Y<3)a[Y*3+X]^=1}};const s=[0,1,2,3,4,5,6,7,8].sort(()=>R()-.5).slice(0,4);s.forEach(fl);return pz('Dokuz fener','Bütün fenerleri yak.',()=>`<div class="g3">${a.map((v,i)=>`<button data-p="${i}" class="fn ${v?'on':''}" aria-label="Fener ${i+1}"></button>`).join('')}</div>`,p=>{fl(+p);snd(400+p*50,.1);return a.every(x=>x)?true:null})}},
 {soz:'Yelbeğen’in yaktığı ovalara yağmuru Yada getirdi. Ne bir damla eksik, ne bir damla fazla. Büyük testiye tam 4 ölçü su koy.',f(){const c=[5,3],w=[0,0];return pz('İki testi','Büyük testi 5, küçük testi 3 ölçü alır. Büyükte tam 4 ölçü kalmalı.',()=>`<div class="tst">${[0,1].map(i=>`<div><div class="su"><u style="height:${w[i]/c[i]*100}%"></u></div><b>${w[i]}/${c[i]}</b></div>`).join('')}</div><div class="dbt col"><button data-p="d0">Büyüğü doldur</button><button data-p="d1">Küçüğü doldur</button><button data-p="b0">Büyüğü boşalt</button><button data-p="b1">Küçüğü boşalt</button><button data-p="a0">Büyükten küçüğe aktar</button><button data-p="a1">Küçükten büyüğe aktar</button></div>`,p=>{const i=+p[1];if(p[0]==='d')w[i]=c[i];if(p[0]==='b')w[i]=0;if(p[0]==='a'){const x=Math.min(w[i],c[1-i]-w[1-i]);w[i]-=x;w[1-i]+=x}snd(300,.12,'sine',.08,500);return w[0]===4?true:null})}},
 {soz:'Dağların arasında kalan halka yolu Gökbörü gösterdi. Demir dağ eridi, onlar kurdun ışığını izledi. Sen de izle: taşların yandığı sırayı aklında tut.',f(){let sq=[ri(0,3)],pos=0,lit=-1,go=0;const C=['#ffe14a','#4f6fae','#e8503a','#35b06a'];const show=async ciz=>{go=0;await sleep(.5);for(const s of sq){lit=s;ciz();snd(330+s*110,.25,'triangle',.1);await sleep(.45);lit=-1;ciz();await sleep(.16)}go=1;pos=0;ciz()};const e=pz('Işığın izi','Taşlar yanınca sırayı tekrarla. Beş tur sürer.',()=>`<div class="g2">${C.map((c,i)=>`<button data-p="${i}" class="tas ${lit===i?'on':''}" style="--c:${c}" ${go?'':'disabled'} aria-label="Taş ${i+1}"></button>`).join('')}</div><p class="ip">${go?`Sıra sende: ${pos}/${sq.length}`:'İzle…'}</p>`,async(p,ciz)=>{if(!go)return'sus';snd(330+p*110,.2,'triangle',.1);if(+p!==sq[pos])return false;pos++;if(pos<sq.length)return null;if(sq.length>=5)return true;sq.push(ri(0,3));show(ciz);return'sus'});const bul=()=>{const d=$('#dlg');const b=()=>{const g=d.querySelector('.g2');if(!g)return;g.innerHTML=C.map((c,i)=>`<button data-p="${i}" class="tas ${lit===i?'on':''}" style="--c:${c}" ${go?'':'disabled'} aria-label="Taş ${i+1}"></button>`).join('');const q=d.querySelectorAll('.ip')[1];if(q)q.textContent=go?`Sıra sende: ${pos}/${sq.length}`:'İzle…'};show(b)};bul();return e}},
 {soz:'Bütün yılanlar Yelbeğen’in soyundan sanılır. Şahmaran buna çok kırılır. O şifa verir, sır saklar. Üç pulun yerini sekiz denemede bul.',f(){const N=['Zümrüt','Yakut','Altın','Sedef','Oltu'],C=['#2f9d62','#d6336c','#f2b134','#cfe0ee','#2b2b35'],k=[0,1,2,3,4].sort(()=>R()-.5).slice(0,3),h=[];let s=[];const pul=i=>`<i class="pul" style="--c:${C[i]}"></i>`;return pz('Şahmaran’ın pulları','Üç farklı pulu doğru sırayla diz. Dolu nokta: doğru yer. Boş nokta: var ama yeri yanlış.',()=>`<div class="pus">${h.map(([a,d,y])=>`<div>${a.map(pul).join('')}<span>${'●'.repeat(d)}${'○'.repeat(y)||(d?'':'yok')}</span></div>`).join('')}<div class="su2">${s.map(pul).join('')||'Pul seç'}</div></div><div class="dbt pl5">${N.map((n,i)=>`<button data-p="${i}" ${s.includes(i)?'disabled':''}>${pul(i)}${n}</button>`).join('')}</div><p class="ip">Kalan deneme: ${8-h.length}</p>`,p=>{s.push(+p);if(s.length<3)return null;const d=s.filter((x,i)=>k[i]===x).length,y=s.filter(x=>k.includes(x)).length-d;h.push([s,d,y]);s=[];if(d===3)return true;return h.length>=8?false:null})}},
 {soz:'Güneş uzağa gidince Karakoncolos iner, yol kesip soru sorar. Büyükler bilir: kurtulmak için her cevabın içinde “kara” sözü geçmeli.',async f(){const s=[['Nereden gelirsin?',['Karaköy’den','Akşehir’den','Yolun başından']],['Nereye gidersin?',['Bahçeye','Ankara’ya','Dağa']],['Ne taşırsın?',['Bir çuval un','Karabiber','Hiçbir şey']],['Azığında ne var?',['Peynir','Kuru üzüm','Fukara ekmeği']],['Yoldaşın kim?',['Kimsem yok','Makaracı Hasan','Bir dost']]];for(const[q,o]of s){const m=o.slice().sort(()=>R()-.5),i=await dlg('Karakoncolos soruyor',`<p>${q}</p>`,m,1);if(!m[i].toLocaleLowerCase('tr').includes('kara'))return false}return true}},
 {soz:'Dünyanın üç kez yıkılıp kurulduğunu gören Zümrüdüanka yedi vadinin ardında bekler. Yolu karışmış. Taşları kaydırıp birden sekize diz.',f(){const a=[1,2,3,4,5,6,7,8,0],kom=i=>[i%3?i-1:-1,i%3<2?i+1:-1,i-3,i+3<9?i+3:-1].filter(x=>x>=0);let b=8;for(let q=0;q<46;q++){const n=pick(kom(b));a[b]=a[n];a[n]=0;b=n}return pz('Kayan taşlar','Boşluğun yanındaki taşa dokunup kaydır.',()=>`<div class="g3">${a.map((v,i)=>v?`<button data-p="${i}" class="kt">${v}</button>`:'<span></span>').join('')}</div>`,p=>{const i=+p,b=a.indexOf(0);if(kom(b).includes(i)){a[b]=a[i];a[i]=0;snd(260,.07,'square',.04)}return a.every((v,q)=>v===(q+1)%9)?true:null})}}];
async function shrine(s){S.shr['g'+s.i]=1;const L=LN[s.l],k='c'+s.i;if(S.shr['y'+s.i]){await alt('Yazıt',`${L.root} artık seninle yürüyor. Taş sessiz.`);return}
 if(!S.shr[k]){await alt('Yazıt',TAP[s.i].soz);if(await alt('Yazıt',`Burada yaşayan ${s.lv}. seviye civarında. Sınava gir?`,['Sınava gir','Sonra gelirim']))return;if(!await TAP[s.i].f()){toast('Sınavı geçemedin. İstediğin zaman yeniden deneyebilirsin.');return}S.shr[k]=1;save();flash(T[L.t].c,.8);snd(300,1.2,'sine',.12,1200);await alt('Yazıt',`Taş titriyor. ${L.root} uyandı.`)}
 if(await alt(L.root,'Efsane sana bakıyor. Onu yormayı başarırsan seninle yürür.',['Dövüş','Hazırlanayım']))return;if(!alive()){toast('Ayakta yaratığın yok.');return}await fight({kind:'vahsi',team:[make(s.l,s.lv)],type:L.t,noFlee:1,capMul:2.6,smart:.85,name:L.root});if(S.caught[sidOf(s.l,0)]){S.shr['y'+s.i]=1;odulVer({alfa:1});toast('Tapınağın dibinde bir Alfa taşı buldun!',4200)}save()}

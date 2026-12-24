// ---------- Yaratığın iç dünyası: huy, talim, dostluk, cevher türü; hava durumu kuralları ----------
// huy: [ad, artan özellik, azalan özellik, okşanınca verdiği tepki]. 1 F.sal 2 F.def 3 P.sal 4 P.def 5 Hız
const HUY=[['Dengeli',0,0,'gözlerini kısıp başını eline yasladı.'],['Atılgan',1,2,'üstüne atlayıp seni yere devirdi. Sevgiden.'],['Dobra',1,3,'burnunu yüzüne dayayıp homurdandı.'],['Hırçın',1,4,'elini hafifçe ısırdı. Bu onun “merhaba”sı.'],['Cesur',1,5,'göğsünü kabartıp omzuna yaslandı.'],
 ['Temkinli',2,1,'önce elini kokladı, sonra yanaştı.'],['Tasasız',2,3,'sırtüstü devrilip karnını gösterdi.'],['Umursamaz',2,4,'umursamıyormuş gibi yaptı ama kuyruğu kıpırdadı.'],['Sakin',2,5,'derin bir nefes alıp yanına çöktü.'],
 ['Ağırbaşlı',3,1,'başını ağır ağır eğip selam verdi.'],['Dalgın',3,2,'bir an nerede olduğunu unuttu, sonra sana sokuldu.'],['Sabırsız',3,4,'“devam et” der gibi elini dürttü.'],['Düşünceli',3,5,'uzun uzun gözlerinin içine baktı.'],
 ['Uysal',4,1,'başını avucuna bıraktı.'],['Nazik',4,2,'elini burnuyla usulca itti.'],['Tedbirli',4,3,'etrafı kolaçan edip öyle sevdirdi kendini.'],['Vakur',4,5,'kıpırdamadı ama gözleri gülüyordu.'],
 ['Ürkek',5,1,'önce kaçtı, sonra koşup geri geldi.'],['Aceleci',5,2,'etrafında üç tur attı.'],['Neşeli',5,3,'zıplaya zıplaya dans etti.'],['Saf',5,4,'gölgesini kovalayıp sana çarptı.']];
const TALMAX=60,TALTEK=25,HK5=['','F.sal','F.def','P.sal','P.def','Hız'];
const huyK=(c,i)=>{const h=HUY[c.hy||0];return h[1]&&h[1]===i?1.1:h[2]&&h[2]===i?.9:1},talK=(c,i)=>1+(c.ta?c.ta[i]:0)*.008,talTop=c=>(c.ta||[]).reduce((a,b)=>a+b,0);
const huyT=c=>{const h=HUY[c.hy||0];return h[1]?`${h[0]}: ${HK5[h[1]]} +%10, ${HK5[h[2]]} −%10`:`${h[0]}: bütün özellikleri eşit`};
// eski kayıtlardaki yaratıklara da eksik alanları verir
function derinle(c,r=R){const t=LN[c.l].t;if(c.hy==null)c.hy=Math.floor(r()*HUY.length);if(!c.ct)c.ct=r()<.72?t:pick(TK,r);if(c.ds==null)c.ds=20;if(!c.ta){c.ta=[0,0,0,0,0,0];c.tp=0}return c}
const dost=(c,x)=>{const o=c.ds||0;c.ds=clamp(o+x,0,100);return c.ds-o};
const DSB=[[90,'Can yoldaşı'],[70,'Kardeş gibi'],[50,'Güveniyor'],[30,'Alıştı'],[0,'Seni tanıyor']],dsAd=c=>DSB.find(q=>(c.ds||0)>=q[0])[1];
const kalpler=c=>`<span class="kalp">${[10,30,50,70,90].map(q=>`<i class="${(c.ds||0)>=q?'on':''}"></i>`).join('')}</span>`;
// ---------- Hava ----------
const HAVA={acik:{n:'Açık',c:'#ffc93c'},gunes:{n:'Kavurucu güneş',c:'#ff9a2e',i:{ates:1.3,bocek:1.1,su:.75},m:'Ateş güçlü, su zayıf'},yagmur:{n:'Yağmur',c:'#3f8fd8',i:{su:1.3,ates:.75},m:'Su güçlü, ateş zayıf'},firtina:{n:'Fırtına',c:'#6a6fd0',i:{elektrik:1.3,ucus:1.2,toprak:.85},m:'Elektrik ve uçuş güçlü'},kum:{n:'Kum fırtınası',c:'#c79a52',i:{toprak:1.2,kaya:1.2},m:'Toprak ve kaya güçlü, ötekiler her tur yıpranır'},kar:{n:'Kar',c:'#8fcfe8',i:{buz:1.3,dovus:.9},m:'Buz güçlü ve dayanıklı'},sis:{n:'Sis',c:'#9a90b8',i:{hayalet:1.25,psisik:1.2,zehir:1.15},m:'Hayalet, psişik ve zehir güçlü; isabet düşer'}};
const HTAB={toprak:['kum','gunes'],su:['yagmur','firtina'],ucus:['firtina','gunes'],ates:['gunes','kum'],elektrik:['firtina','yagmur'],zehir:['yagmur','sis'],buz:['kar','sis'],psisik:['sis','gunes'],hayalet:['sis','yagmur'],bocek:['gunes','yagmur'],kaya:['kum','gunes'],dovus:['gunes','firtina']};
const HTUR={gunes:['ates','bocek'],yagmur:['su','zehir'],firtina:['elektrik','ucus'],kum:['toprak','kaya'],kar:['buz'],sis:['hayalet','psisik']};
const havaK=(h,t)=>HAVA[h]&&HAVA[h].i&&HAVA[h].i[t]||1;
// her şehrin havası yedi dakikada bir değişir
const HAVSN=42e4,havaAt=(c,n=Date.now())=>{const r=rngOf(Math.floor(n/HAVSN)*71+c.i*13+5);r();return r()<.48?'acik':HTAB[c.t][r()<.65?0:1]};
// hava çağıran saldırılar: her türün havuzuna 34. seviyede eklenir
const HCAG={ates:['Güneş Çağrısı','gunes'],bocek:['Yaz Vızıltısı','gunes'],dovus:['Meydan Güneşi','gunes'],su:['Yada Yağmuru','yagmur'],zehir:['Zehirli Sağanak','yagmur'],elektrik:['Fırtına Davulu','firtina'],ucus:['Kasırga Çağrısı','firtina'],toprak:['Kum Kaldıran','kum'],kaya:['Toz Boran','kum'],buz:['Zemheri Duası','kar'],psisik:['Düş Sisi','sis'],hayalet:['Mezar Sisi','sis']};
for(const t of TK)SK[t+'_k']={t,n:HCAG[t][0],k:'d',p:0,a:1,cd:4,fx:[['hava',1,HCAG[t][1]]]};
const KENDI=['sifa','kalkan','arin','kritik','diken','hava'];
// ---------- Yeni eşyalar ----------
Object.assign(IT,{m_kiz:{n:'Kızılcık',d:'30 can doldurur. Yemekte fiziksel güce iyi gelir.',f:0,heal:30,mey:1,c:'#d8283c',r:99},m_kar:{n:'Karadut',d:'60 can doldurur. Yemekte dayanıklılığa iyi gelir.',f:0,heal:60,mey:2,c:'#5a2a6e',r:99},m_ali:{n:'Alıç',d:'Dövüşte zehri, yanığı, uykuyu ve benzerlerini geçirir. 20 can doldurur.',f:0,heal:20,ari:1,mey:3,c:'#f08a2a',r:99},m_kus:{n:'Kuşburnu',d:'Dövüşte kötü durumları geçirir. 50 can doldurur.',f:0,heal:50,ari:1,mey:4,c:'#e8503a',r:99},m_bog:{n:'Böğürtlen',d:'80 can doldurur. Yemekte hıza iyi gelir.',f:0,heal:80,mey:5,c:'#3a3f8a',r:99},m_nar:{n:'Nar',d:'200 can doldurur. Yemeği bereketli yapar.',f:0,heal:200,mey:6,c:'#c42f3c',r:99},
 toz:{n:'Cevher tozu',d:'20 tanesi bir yaratığın cevher türünü istediğin türe çevirir. Dev inlerinden çıkar.',f:0,toz:1,c:'#8fe0ff',r:99}});
const MEYV=Object.keys(IT).filter(k=>IT[k].mey);
Object.assign(IT,{cay:{n:'Huy çayı',d:'Bir yaratığın huyunu senin seçtiğin huya çevirir. Kule dükkânında bulunur.',f:0,cay:1,c:'#7fae4a',r:99}});
const bereket=(k,v)=>(S.yem&&S.yem[k]>Date.now()?v:1)*haftaK(k);
// ---------- Aile araştırması: tanıdıkça o ailenin parıltılı ihtimali artar ----------
const ARS=[3,8,15,25,40],arasSv=l=>ARS.filter(x=>(S.aras[l]||0)>=x).length,arasK=l=>(1+arasSv(l)*.4)*zinK(l);
function arasEkle(l,n){const o=arasSv(l);S.aras[l]=(S.aras[l]||0)+n;const y=arasSv(l);if(y>o)toast(`${LN[l].root} ailesi araştırması ${y}. düzeye çıktı. Parıltılı çıkma ihtimali %${y*40} arttı.`,4200)}
const azYap=e=>{e.az=1;e.st=e.st.map((x,i)=>Math.round(x*(i?1.1:1.35)));e.hp=e.st[0];return e};

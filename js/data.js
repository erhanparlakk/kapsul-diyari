// ---------- Yardımcılar ----------
const rngOf=s=>{s=(s*2654435761)>>>0;return()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const R=Math.random,pick=(a,r=R)=>a[Math.floor(r()*a.length)],clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
const ri=(a,b,r=R)=>a+Math.floor(r()*(b-a+1));

// ---------- Türler ----------
const TK=['toprak','bocek','su','ucus','ates','kaya','elektrik','zehir','dovus','buz','psisik','hayalet'];
const T={
 toprak:{n:'Toprak',c:'#b07a3e',h:30,s:.5,l:.48,acc:['#6f9b3c','#e0b46a','#5b4030'],ground:'#86b84e',ground2:'#a9a04c',road:'#d9b67c',sky:'#7cc4ee',hor:'#dff1ea',water:'#3f9fd0',wall:'#f0dcb6',roof:'#b5542f'},
 ucus:{n:'Uçuş',c:'#69b7e8',h:203,s:.72,l:.68,acc:['#ffffff','#ff9d7a','#3d6fb5'],ground:'#a5d47c',ground2:'#d3e59a',road:'#f2e6c8',sky:'#62b5f5',hor:'#eaf7ff',water:'#5cc1ee',wall:'#ffffff',roof:'#4a8fd6'},
 su:{n:'Su',c:'#2b86d9',h:209,s:.7,l:.5,acc:['#7fe0e6','#f7e3b0','#ff8f70'],ground:'#ead79a',ground2:'#9fcf86',road:'#fff3cf',sky:'#58c3ee',hor:'#e2fbf7',water:'#1fa3cf',wall:'#fdf6e6',roof:'#1f8f9e'},
 ates:{n:'Ateş',c:'#ea5527',h:13,s:.8,l:.53,acc:['#ffc23c','#5a2a22','#ffe6a3'],ground:'#5d4640',ground2:'#7b4c38',road:'#a5786a',sky:'#d9713f',hor:'#ffd08a',water:'#ff6a1a',wall:'#d8b09a',roof:'#7d2418'},
 elektrik:{n:'Elektrik',c:'#e8b800',h:48,s:.9,l:.52,acc:['#1fa9a0','#32405e','#fff3a8'],ground:'#a9b04e',ground2:'#7fa05c',road:'#c9cbd2',sky:'#6f86cf',hor:'#f3e4b8',water:'#38b6c4',wall:'#e8ebf2',roof:'#3d4c7a'},
 zehir:{n:'Zehir',c:'#9a45bd',h:285,s:.52,l:.5,acc:['#b6e04a','#4b2a5e','#f0d5ff'],ground:'#667a3e',ground2:'#6a5278',road:'#a59a72',sky:'#93ae6a',hor:'#e6e8a8',water:'#8b46b4',wall:'#ded3b5',roof:'#6b3a8c'},
 buz:{n:'Buz',c:'#6fcfe0',h:188,s:.62,l:.72,acc:['#ffffff','#4d79c9','#cfe9ff'],ground:'#eef5f8',ground2:'#cfe2ee',road:'#b9cad6',sky:'#8ec7ea',hor:'#f6fbff',water:'#7fc6e6',wall:'#f7fbff',roof:'#3f6fae'},
 psisik:{n:'Psişik',c:'#e0559c',h:328,s:.68,l:.62,acc:['#ffe3f2','#6a58d6','#ffd166'],ground:'#c9a6cf',ground2:'#e5b7c4',road:'#fdeaf3',sky:'#b58be6',hor:'#ffdff0',water:'#c45fc9',wall:'#fff3fa',roof:'#8a4bc2'},
 hayalet:{n:'Hayalet',c:'#6b55b8',h:255,s:.42,l:.5,acc:['#b7f5e6','#2a2148','#d5c5ff'],ground:'#565077',ground2:'#40506a',road:'#8d88a8',sky:'#463a80',hor:'#b59ad0',water:'#3d2f78',wall:'#a7a0bd',roof:'#2c2348'},
 bocek:{n:'Böcek',c:'#6a9e1f',h:88,s:.62,l:.42,acc:['#ffcf4a','#d9482b','#23401c'],ground:'#5f9c3a',ground2:'#87b84a',road:'#c9b27e',sky:'#6fc0d8',hor:'#e6f5c9',water:'#3b9a8c',wall:'#f3e8c4',roof:'#55752a'},
 kaya:{n:'Kaya',c:'#7d858f',h:215,s:.12,l:.52,acc:['#e39a4f','#53d0c0','#3b4048'],ground:'#a89a82',ground2:'#c2a27c',road:'#dccbb0',sky:'#83b6da',hor:'#f5e6d0',water:'#4b8fae',wall:'#d6cfc2',roof:'#59616b'},
 dovus:{n:'Dövüş',c:'#b8323c',h:356,s:.58,l:.46,acc:['#f6efe2','#27304a','#f2b134'],ground:'#c08a5e',ground2:'#9fa85a',road:'#ecd3ae',sky:'#79b2e2',hor:'#ffe3c4',water:'#3f97b8',wall:'#faeedb',roof:'#8f1f2c'}};
const YENER={ates:['buz','bocek','hayalet'],su:['ates','toprak','kaya'],toprak:['elektrik','ates','zehir'],elektrik:['su','ucus'],ucus:['bocek','dovus'],buz:['ucus','toprak'],zehir:['su','toprak'],hayalet:['psisik','buz'],psisik:['dovus','zehir'],dovus:['kaya','buz'],kaya:['ates','ucus','bocek'],bocek:['psisik','elektrik']};
const eff=(a,d)=>!YENER[a]?1:YENER[a].includes(d)?1.6:YENER[d].includes(a)?.62:a===d?.75:1;

// ---------- Nadirlik ----------
const RAR=[
 {n:'Sıradan',c:'#7d8a94',w:70,base:10,cap:.72,gold:1,evo:[16,34,50]},
 {n:'Nadir',c:'#1f86dd',w:22,base:12,cap:.48,gold:1.7,evo:[18,38,54]},
 {n:'Destansı',c:'#9a3fd1',w:6.8,base:14,cap:.28,gold:3,evo:[22,44,62]},
 {n:'Efsane',c:'#e8920c',w:1.2,base:17,cap:.12,gold:6,evo:[30,55,74]}];

// ---------- Yetenekler ----------
// k: f fiziksel, p psikolojik, d durum | fx: [etki, şans, değer] ; + kendine, - rakibe
const SK={
 tos:{n:'Toslama',t:'yok',k:'f',p:12,a:1,cd:0},
 hizli:{n:'Şimşek Adım',t:'yok',k:'f',p:10,a:1,cd:1,once:1},
 cifte:{n:'Seri Darbe',t:'yok',k:'f',p:6,a:.95,cd:1,multi:[2,4]},
 bilen:{n:'Pençe Bileme',t:'yok',k:'d',p:0,a:1,cd:2,fx:[['fs+',1,2]]},
 odak:{n:'Derin Odak',t:'yok',k:'d',p:0,a:1,cd:2,fx:[['ps+',1,2]]},
 kabuk:{n:'Sertleşme',t:'yok',k:'d',p:0,a:1,cd:2,fx:[['fd+',1,2]]},
 perde:{n:'Zihin Perdesi',t:'yok',k:'d',p:0,a:1,cd:2,fx:[['pd+',1,2]]},
 cevik:{n:'Çeviklik',t:'yok',k:'d',p:0,a:1,cd:2,fx:[['hz+',1,2]]},
 kalkan:{n:'Kalkan Duruşu',t:'yok',k:'d',p:0,a:1,cd:3,once:2,fx:[['kalkan',1]]},
 kukre:{n:'Kükreme',t:'yok',k:'d',p:0,a:1,cd:2,fx:[['fs-',1,1],['ps-',1,1]]},
 toz:{n:'Göze Toz',t:'yok',k:'d',p:0,a:.95,cd:2,fx:[['is-',1,1]]},
 dinlen:{n:'Soluklanma',t:'yok',k:'d',p:0,a:1,cd:4,fx:[['sifa',1,.4]]},
 arin:{n:'Silkinme',t:'yok',k:'d',p:0,a:1,cd:3,fx:[['arin',1],['hz+',1,1]]},
 nisan:{n:'Can Alıcı Bakış',t:'yok',k:'d',p:0,a:1,cd:3,fx:[['kritik',1]]},
 muhur:{n:'Mühürleme',t:'yok',k:'d',p:0,a:.9,cd:4,fx:[['muhur',1,3]]}};
// her tür: a b zayıf | c etkili | d e güçlü | f g durum | h orta+etki | i özel | j son vuruş
const D=(n,fx,x={})=>({n,k:'d',p:0,a:1,cd:3,fx,...x}),A=(n,k,p,x={})=>({n,k,p,a:.95,cd:p>20?2:1,...x});
const skDef={
 ates:[['Kor Pençe','Alev Üfleme'],A('Kavurma','p',9,{fx:[['yanik',.7]]}),'Volkan Darbesi','Cehennem Nefesi',D('İç Ateş',[['fs+',1,1],['ps+',1,1]]),D('Köz Zırhı',[['diken',1,.25],['fd+',1,1]]),A('Alev Çarkı','f',18,{fx:[['yanik',.3],['hz+',.4,1]]}),A('Kendini Yakma','f',34,{cd:2,recoil:.25}),['Güneş Patlaması','p',{fx:[['yanik',.4]]}]],
 su:[['Dalga Tokadı','Su Fışkırtma'],A('Köpük Hapsi','p',10,{fx:[['hz-',.8,1]]}),'Girdap Dalışı','Dev Dalga',D('Şifa Pınarı',[['sifa',1,.35],['arin',1]],{cd:4}),D('Sis Perdesi',[['is-',1,1],['pd+',1,1]]),A('Emici Dalga','p',17,{drain:.5}),A('Yağmur Oku','p',7,{multi:[2,4]}),['Okyanus Öfkesi','p',{fx:[['is-',.5,1]]}]],
 toprak:[['Taş Yumruk','Kum Savurma'],A('Çamur Atma','p',10,{fx:[['is-',.6,1]]}),'Yer Sarsıntısı','Dağın Öfkesi',D('Kaya Zırhı',[['fd+',1,2],['pd+',1,1]]),D('Diken Tarlası',[['diken',1,.3]]),A('Zırh Kıran','f',17,{fx:[['fd-',.7,1]]}),A('Taş Yağmuru','f',7,{multi:[2,4]}),['Kıta Çarpışması','f',{fx:[['sersem',.3]]}]],
 elektrik:[['Kıvılcım Diş','Volt Oku'],A('Statik Ağ','p',9,{fx:[['felc',.6]]}),'Yıldırım Hücumu','Gök Gürültüsü',D('Felç Dalgası',[['felc',1]],{a:.9}),D('Aşırı Yükleme',[['ps+',1,2],['hz+',1,1]]),A('Akım Çekme','p',17,{drain:.4}),A('Çakım','f',14,{once:1}),['Göğü Yaran Yıldırım','p',{fx:[['felc',.35]]}]],
 hayalet:[['Gölge Pençe','Ürperti'],A('Ruh Emme','p',11,{drain:.6}),'Karanlık Kucak','Kâbus Çöküşü',D('Korku Fısıltısı',[['fs-',1,2],['ps-',1,1]]),D('Lanet Mührü',[['lanet',1,.1]],{a:.95}),A('Sessiz Çığlık','p',16,{fx:[['sersem',.4]]}),A('Arkadan Vuruş','f',14,{once:1}),['Son Fener','p',{fx:[['pd-',.6,1]]}]],
 zehir:[['Zehirli Diş','Asit Püskürtme'],A('Zehir Bulutu','p',8,{fx:[['zehir',.8]]}),'Ölümcül Sokma','Toksik Sel',D('Ağır Zehir',[['zehir',1]],{a:.92}),D('Sömürgen Tohum',[['tohum',1,.08]],{a:.92}),A('Eritici Salya','p',16,{fx:[['pd-',.7,1]]}),A('İğne Yağmuru','f',6,{multi:[2,5]}),['Kara Panzehir','p',{fx:[['zehir',.6]]}]],
 ucus:[['Kanat Darbesi','Hava Bıçağı'],A('Toz Girdabı','p',10,{fx:[['is-',.5,1],['hz-',.4,1]]}),'Pike Dalışı','Kasırga',D('Rüzgâr Dansı',[['hz+',1,1],['fs+',1,1]]),D('Süzülüş',[['kc+',1,1],['hz+',1,1]]),A('Kulak Çınlatan','p',16,{fx:[['sersem',.35]]}),A('Rüzgâr Adımı','f',14,{once:1}),['Fırtına Tacı','f',{fx:[['hz+',1,1]]}]],
 buz:[['Buz Diş','Kar Üfürüğü'],A('Ayaz Dokunuşu','p',9,{fx:[['donma',.3]]}),'Buzul Ezici','Tipi',D('Dondurucu Bakış',[['donma',1]],{a:.7,cd:4}),D('Buz Aynası',[['pd+',1,2],['diken',1,.2]]),A('Kırağı Kesiği','f',17,{fx:[['hz-',.8,1]]}),A('Buz Sarkıtı','f',7,{multi:[2,4]}),['Sonsuz Kış','p',{fx:[['donma',.25]]}]],
 psisik:[['Zihin Tokadı','Düş Işını'],A('Baş Döndürme','p',10,{fx:[['sersem',.6]]}),'Yerçekimi Ezişi','Yıldız Çöküşü',D('Hipnoz',[['uyku',1]],{a:.75,cd:4}),D('Üçüncü Göz',[['ps+',1,1],['kritik',1]]),A('Düş Hırsızı','p',17,{drain:.4,uyku:1.6}),A('Öngörü Darbesi','p',14,{once:1}),['Evrenin Sesi','p',{fx:[['ps-',.6,1]]}]],
 dovus:[['Düz Yumruk','Nefes Vuruşu'],A('Çelme','f',10,{fx:[['hz-',.8,1]]}),'Döner Tekme','Ruh Topu',D('Savaş Narası',[['fs+',1,1],['ps+',1,1],['fs-',1,1]]),D('Demir Duruş',[['fd+',1,1],['pd+',1,1],['kritik',1]]),A('Gard Kıran','f',17,{fx:[['fd-',.7,1]]}),A('Yumruk Yağmuru','f',6,{multi:[2,5]}),['Meydan Gürzü','f',{fx:[['sersem',.35]]}]],
 kaya:[['Kaya Fırlatma','Kristal Parıltı'],A('Taş Hapsi','f',10,{fx:[['hz-',.8,1]]}),'Heyelan','Maden Işını',D('Taş Kesilme',[['fd+',1,2],['pd+',1,1]]),D('Kristal Kabuk',[['diken',1,.3],['pd+',1,1]]),A('Oyma Darbe','f',17,{fx:[['fd-',.6,1]]}),A('Meteor Kıymığı','f',7,{multi:[2,4]}),['Göktaşı','f',{fx:[['sersem',.3]]}]],
 bocek:[['Çene Kapanı','Vızıltı'],A('Yapışkan Ağ','p',9,{fx:[['hz-',1,1],['kc-',.5,1]]}),'Mahmuz Darbesi','Sürü Çağrısı',D('Kozaya Çekilme',[['sifa',1,.25],['fd+',1,1]],{cd:4}),D('Uyku Tozu',[['uyku',1]],{a:.75,cd:4}),A('Özsu Emme','f',16,{drain:.5}),A('Kanat Fırtınası','p',6,{multi:[2,5]}),['Kraliçenin Buyruğu','p',{fx:[['ps+',1,1]]}]]};
for(const t of TK){const d=skDef[t],s=(x,o)=>SK[t+'_'+x]={t,...o};
 s('a',{n:d[0][0],k:'f',p:14,a:1,cd:0});s('b',{n:d[0][1],k:'p',p:14,a:1,cd:0});s('c',d[1]);
 s('d',{n:d[2],k:'f',p:25,a:.92,cd:1});s('e',{n:d[3],k:'p',p:25,a:.92,cd:1});s('f',d[4]);s('g',d[5]);s('h',d[6]);s('i',d[7]);
 s('j',{n:d[8][0],k:d[8][1],p:36,a:.88,cd:3,...d[8][2]});}
const DUR={yanik:'Yanık',zehir:'Zehirli',uyku:'Uykuda',felc:'Felçli',donma:'Donmuş'};
const ST2={fs:'fiziksel saldırı',fd:'fiziksel defans',ps:'psikolojik saldırı',pd:'psikolojik defans',hz:'hız',is:'isabet',kc:'kaçınma'};
const fxText=([f,ch,v])=>{const y=ch<1?`%${Math.round(ch*100)} şansla `:'';if(f.endsWith('+'))return `${y}kendi ${ST2[f.slice(0,2)]} +${v}`;if(f.endsWith('-'))return `${y}rakibin ${ST2[f.slice(0,2)]} -${v}`;
 return y+{yanik:'yakar (her tur can kaybı, fiziksel saldırı düşer)',zehir:'zehirler (dövüş boyunca artan can kaybı)',uyku:'uyutur (1-3 tur)',felc:'felç eder (yavaşlar, bazen kıpırdayamaz)',donma:'dondurur (1-2 tur)',sersem:'sersemletir (kendine vurabilir)',sifa:`canının %${Math.round(v*100)} kadarını yeniler`,kalkan:'bu tur gelen saldırıyı durdurur',arin:'kötü etkileri siler',kritik:'sonraki vuruş kesin kritik',muhur:'rakip 3 tur durum saldırısı kullanamaz',diken:`4 tur vuranın hasarını %${Math.round(v*100)} geri yansıtır`,hava:`beş tur boyunca havayı değiştirir: ${v&&HAVA[v]?HAVA[v].n.toLocaleLowerCase('tr'):''}`,tohum:'her tur rakipten can emer',lanet:'her tur canının %10 kadarını götürür'}[f]};
const skText=k=>{const o=[];if(k.multi)o.push(`${k.multi[0]}-${k.multi[1]} kez vurur`);if(k.once===1)o.push('hep önce vurur');if(k.drain)o.push(`hasarın %${k.drain*100} kadarını can olarak alır`);if(k.recoil)o.push(`hasarın %${k.recoil*100} kadarı geri teper`);if(k.uyku)o.push('uyuyana 1,6 kat vurur');(k.fx||[]).forEach(f=>o.push(fxText(f)));return o.join(', ')||(k.k==='f'?'Fiziksel vuruş':'Psikolojik vuruş')};
const KN={f:'Fiziksel',p:'Psikolojik',d:'Durum'};
const COVER={ates:['elektrik','toprak'],su:['buz','psisik'],toprak:['su','zehir'],elektrik:['psisik','buz'],hayalet:['zehir','elektrik'],zehir:['toprak','hayalet'],ucus:['toprak','su'],buz:['psisik','ucus'],psisik:['ates','ucus'],dovus:['toprak','ucus'],kaya:['toprak','dovus'],bocek:['ucus','zehir']};
const STN=['Can puanı','Fiziksel saldırı','Fiziksel defans','Psikolojik saldırı','Psikolojik defans','Hız'];

// ---------- 297 aile x 3 evrim + 2 dörtlü soy + 21 kadim = 914 yaratık ----------
const KOK={
 ates:'Köz Kor Alev Kül Lav Magma Yalaz Çıngı Kıvıl Tütsü Meşale Mangal Ocak Fırın Güneş Kızıl Yangın Duman İs Kömür Barut Fişek Şafak Volkan Tandır',
 su:'Damla Dalga Mercan İnci Yosun Sel Deniz Irmak Dere Pınar Çağlar Köpük Girdap Yağmur Göl Derya Sedef Kumsal Tuz Resif Mavi Çiy Nehir Liman Yelken',
 toprak:'Kum Kil Çamur Toprak Boz Dağ Yar Kök Tepe Ova Bozkır Tuğla Kerpiç Çöl Kumul Yamaç Obruk Toz Höyük Çorak Mağara Hendek Tarla Saman Yayla',
 elektrik:'Volt Amper Kıvılcım Şimşek Yıldırım Çakar Bobin Dinamo Ampul Pil Tel Motor Radyo Mıknat Neon Lazer Devre Akım Şarj Turbo Radar Sinyal Çarpan Gürle Parıl',
 hayalet:'Gölge Fısıl Ruh Karan Gece Mezar Kâbus Sis Tekin Hortlak Perde Fani Loş Yitik Kayıp Ürper Ah Matem Pelerin Zindan Lanet Tılsım Ayna Kuytu Issız',
 zehir:'Ağu Zehir Asit Balçık Mantar Çürük Küf Zıkkım Isırgan Baldıran İğne Kıymık Toksin Bataklık Sarmaşık Diken Salya Safra Kekre Pas Cıva Arsen Kükürt Spor Yapış',
 ucus:'Yel Rüzgâr Bulut Gök Esin Meltem Poyraz Lodos Uçar Sema Karayel Kasırga Hortum Tayfun Zirve Süzül Pike Ufuk Hava Pırpır Uçurt Samyel Keşiş İmbat Bora',
 buz:'Kar Buz Ayaz Kırağı Tipi Don Buzul Çığ Zemheri Kış Soğuk Kristal Kutup Sarkıt Dolu Lapa Beyaz Donuk Titrek Üşüm Karakış Billur Şubat Aralık Kardelen',
 psisik:'Zihin Düş Rüya Akıl Sezgi Bilge Kâhin Yıldız Ay Astral Evren Kozmos Nebula Telepat Mistik Fal Kehanet Sır Mana Aura Işın Prizma Hafıza Trans Denge',
 kaya:'Kaya Çakıl Kireç Mermer Granit Taş Moloz Kalker Bazalt Cevher Maden Demir Bakır Çelik Oniks Kuvars Akik Yakut Safir Zümrüt Sütun Menhir Lüle Sarp',
 dovus:'Cenk Akın Savaş Güreş Tekme Kılıç Mızrak Gürz Topuz Balta Zafer Yiğit Alp Çevik Hamle Talim Kuşak Meydan Sancak Efe Zeybek Kama Hançer Atak',
 bocek:'Vız Kanca Petek Polen Nektar Yaprak Kovan Larva Tırtıl Güve Kırk Çiçek Filiz Bal Mum İpek Ağ Kozalak Cırcır Uğur Sap Dal Tohum Çekir'};
const kucult=w=>{const v=[...w.toLocaleLowerCase('tr')].filter(c=>'aâeıioöuü'.includes(c)).pop();const u={a:'ı','â':'ı','ı':'ı',e:'i',i:'i',o:'u',u:'u','ö':'ü','ü':'ü'}[v];
 return('fstkçşhp'.includes(w.slice(-1).toLocaleLowerCase('tr'))?'ç':'c')+u+'k'};
const ROL={quad:[5,1],biped:[1,0],bird:[5,3],blob:[0,4],insect:[5,1],golem:[2,1],serpent:[3,1],spirit:[3,4],turtle:[2,4],crab:[1,2],fish:[0,3],dragon:[3,1]};
const hsl=(h,s,l)=>{h=((h%360)+360)%360/360;s=clamp(s,0,1);l=clamp(l,0,1);const q=l<.5?l*(1+s):l+s-l*s,p=2*l-q,f=t=>{t=(t+1)%1;return t<1/6?p+(q-p)*6*t:t<.5?q:t<2/3?p+(q-p)*(2/3-t)*6:p};return'#'+[f(h+1/3),f(h),f(h-1/3)].map(x=>Math.round(x*255).toString(16).padStart(2,'0')).join('')};
const LN=[];
// dört evrimli soylar
const DORT=[54,279],DAD=[['Selcik','Selyunus','Selyüzgeç','Selejder'],['Sisçik','Sisfener','Sispelerin','Sishan']];
// her ailenin adı, sınıfı ve görünüşü kavram.js'teki tariften gelir
const aile=(t,b0,k,rar,x)=>{const id=LN.length,n=x.n,h=q=>HAY[x.h[Math.min(q,x.h.length-1)]],b=h(n-1).b;x.t=t;KAVRAM.push(x);LN.push({t,b,rar,root:k,names:x.ad||Array.from({length:n},(_,q)=>{const e=h(q).ek[Math.min(q,2)];return k+(e==='-'?kucult(k):e)}),rol:ROL[b],id,st:n,x,get p(){return paletOf(id,n-1)}})};
TK.forEach((t,ti)=>{const ks=KOK[t].split(' '),N=ks.length;ks.forEach((k,i)=>{const o=(i*7+ti*4)%N,x=kavramKur(t,i),d=DORT.indexOf(LN.length);x.n=d<0?3:4;if(d>=0)x.ad=DAD[d];aile(t,'',k,o<12?0:o<19?1:o<N-2?2:3,x)})});
const KADIM='Tanyel ates|Tunay hayalet|Evran toprak|Tulpar ucus|Yada su|Gökbörü elektrik|Şahmaran zehir|Karakoncolos buz|Zümrüdüanka psisik|Fenrir buz|Kraken su|Sfenks toprak|Fırtınakuşu elektrik|Orochi zehir|Ketzalkoatl ucus|Baku psisik|Nian dovus|Minotor kaya|Anansi bocek|Kitsune ates|Yelbeğen hayalet'.split('|').map(x=>x.split(' '));
KADIM.forEach(([n,t],i)=>{const x=kavramKur('kadim',i);x.n=1;x.ad=[n];aile(t,'',n,3,x);LN[LN.length-1].kadim=true});
const TANYEL=297,TUNAY=298,FENR=306,KRAK=307,SFEN=308,FIRT=309,OROC=310,KETZ=311,BAKU=312,NIAN=313,MINO=314,ANAN=315,KITS=316,YELB=317;
const sidOf=(l,s)=>s===3?900+DORT.indexOf(l):l<297?l*3+s:l<306?891+l-297:596+l, lineOf=sid=>sid>=902?[sid-596,0]:sid>=900?[DORT[sid-900],3]:sid<891?[Math.floor(sid/3),sid%3]:[297+sid-891,0], NSP=900+DORT.length+LN.length-306;
const spName=c=>c.ad||turAd(c),turAd=c=>LN[c.l].names[LN[c.l].kadim?0:c.s];
const sonAs=l=>LN[l].names.length-1;
const byType={};TK.forEach(t=>byType[t]=LN.filter(l=>l.t===t&&!l.kadim));
const STARTERS=[120,54,2,150,74,230,175,247,279,213,134,40].map(i=>LN[i]);

// ---------- Eşyalar ----------
const IT={
 kap1:{n:'Kapsül',d:'Yenilen yaratığı yakalar.',f:50,cap:1,c:'#e8503a',r:0},
 kap2:{n:'Süper kapsül',d:'Yakalama şansı 1,5 kat.',f:160,cap:1.5,c:'#1f86dd',r:5},
 kap3:{n:'Ultra kapsül',d:'Yakalama şansı 2,3 kat.',f:480,cap:2.3,c:'#9a3fd1',r:16},
 kap4:{n:'Efsane kapsülü',d:'Yakalama şansı 5 kat.',f:3200,cap:5,c:'#e8920c',r:32},
 can1:{n:'Şifa iksiri',d:'40 can doldurur.',f:40,heal:40,c:'#e2557b',r:0},
 can2:{n:'Büyük iksir',d:'120 can doldurur.',f:140,heal:120,c:'#c42f8c',r:8},
 can3:{n:'Tam iksir',d:'Canı tamamen doldurur.',f:420,heal:9999,c:'#7a2fc4',r:20},
 diri:{n:'Diriltici',d:'Bayılan yaratığı yarı canla kaldırır.',f:260,rev:.5,c:'#f0a81c',r:3},
 guc:{n:'Bilgelik taşı',d:'Bir yaratığa 1 seviye atlatır. Sıradaki şampiyonun seviyesine kadar kullanılır.',f:0,lvl:1,c:'#2bb3a3',r:99},
 alfa:{n:'Alfa taşı',d:'Son evrimindeki bir yaratığı kalıcı olarak alfa hâline dönüştürür.',f:60000,alfa:1,c:'#ffb52e',r:20},
 // takılar: her yaratık bir tane takar. w: çıkma ağırlığı, sat: satış
 t_xp:{n:'Tecrübe boncuğu',d:'Takan yaratık dövüşlerden 1,5 kat tecrübe kazanır.',tk:1,xp:1.5,c:'#3fbf6b',w:9,sat:220},
 t_kol:{n:'Paylaşım kolyesi',d:'Takımdaki bütün yaratıklar, dövüşe girmese de bayılsa da tam tecrübe kazanır.',tk:1,kol:1,c:'#2b86d9',w:4,sat:600},
 t_para:{n:'Altın kese',d:'Takımda dururken kazanılan akçe 1,4 kat olur.',tk:1,para:1.4,c:'#e0a51c',w:7,sat:260},
 t_dis:{n:'Kaplan dişi',d:'Fiziksel saldırı yüzde 12 artar.',tk:1,m:{fs:1.12},c:'#e8503a',w:13,sat:90},
 t_goz:{n:'Bilge gözü',d:'Psikolojik saldırı yüzde 12 artar.',tk:1,m:{ps:1.12},c:'#b45be0',w:13,sat:90},
 t_bil:{n:'Taş bilezik',d:'Fiziksel defans yüzde 14 artar.',tk:1,m:{fd:1.14},c:'#8a7c64',w:13,sat:90},
 t_sal:{n:'İpek şal',d:'Psikolojik defans yüzde 14 artar.',tk:1,m:{pd:1.14},c:'#e87fa0',w:13,sat:90},
 t_tuy:{n:'Rüzgâr tüyü',d:'Hız yüzde 18 artar.',tk:1,m:{hz:1.18},c:'#58b8e8',w:13,sat:90},
 t_yap:{n:'Şifalı yaprak',d:'Her tur sonunda canın yüzde 5’i yenilenir.',tk:1,can:.05,c:'#4fae4a',w:9,sat:180},
 t_yon:{n:'Şans yoncası',d:'Kritik vuruş ihtimali 8 puan artar.',tk:1,kr:.08,c:'#2f9d52',w:9,sat:180},
 t_ag:{n:'Avcı ağı',d:'Takımda dururken yakalama şansı 1,3 kat olur.',tk:1,ag:1.3,c:'#b07a3a',w:7,sat:260},
 t_yil:{n:'Yıldız tozu şişesi',d:'Takımda dururken parıltılı yaratıklar iki kat sık çıkar.',tk:1,yil:2,c:'#ffd84a',w:3,sat:700},
 // arena liderlerinin güç nişanları: her yaratık bir tane taşır
 g_ates:{n:'Kor yüreği',d:'Vurduğu rakibi yüzde 25 şansla yakar.',gt:1,c:'#f0562b',sat:900},
 g_su:{n:'Gelgit incisi',d:'Her tur sonunda canın yüzde 8’i yenilenir.',gt:1,can:.08,c:'#2b86d9',sat:900},
 g_toprak:{n:'Dağ kökü',d:'Alınan saldırı hasarı yüzde 18 azalır.',gt:1,c:'#a4703a',sat:900},
 g_bocek:{n:'Kovan tacı',d:'Yüzde 25 şansla ikinci kez, yarı güçle vurur.',gt:1,c:'#8fb52a',sat:900},
 g_ucus:{n:'Fırtına kanadı',d:'Saldırılardan yüzde 15 şansla sıyrılır.',gt:1,c:'#7cc4f0',sat:900},
 g_kaya:{n:'Menhir zırhı',d:'Fiziksel vuranlara hasarın yüzde 20’sini geri yansıtır.',gt:1,c:'#8d8577',sat:900},
 g_elektrik:{n:'Şimşek tacı',d:'Hız bir buçuk katına çıkar.',gt:1,c:'#e8c61c',sat:900},
 g_zehir:{n:'Engerek mührü',d:'Vurduğu rakibi yüzde 30 şansla zehirler.',gt:1,c:'#9a45bd',sat:900},
 g_dovus:{n:'Dev pençesi',d:'Bütün saldırıları yüzde 20 daha güçlü olur.',gt:1,c:'#d63a34',sat:900},
 g_buz:{n:'Zemheri kristali',d:'Vurduğu rakibi yüzde 15 şansla dondurur.',gt:1,c:'#8fdcf7',sat:900},
 g_psisik:{n:'Düş aynası',d:'Dövüş alanına çıktığı tur gelen saldırıları engeller.',gt:1,c:'#ff6cb8',sat:900},
 g_hayalet:{n:'Ruh feneri',d:'Dövüş başına bir kez, bayılınca yüzde 30 canla ayağa kalkar.',gt:1,c:'#6a4fd0',sat:900}};
const TAKI=Object.keys(IT).filter(k=>IT[k].tk);
const takiSec=(iyi=1,r=R)=>{const w=k=>IT[k].w<10?IT[k].w*iyi:IT[k].w;let x=r()*TAKI.reduce((a,k)=>a+w(k),0);for(const k of TAKI)if((x-=w(k))<0)return k;return TAKI[0]};
// parıltılı ve alfa biçimleri: c.p, c.a
const PARC=1.12,ALFC=1.25,vr=c=>(c.p?1:0)+(c.a?2:0),carp=c=>(c.p?PARC:1)*(c.a?ALFC:1);
const buyut=(c,k)=>{const h=c.hp/c.st[0];c.st=c.st.map(v=>Math.round(v*k));c.hp=Math.round(c.st[0]*h)};
const parilt=c=>{sinifYuk(c,3);c.p=1;buyut(c,PARC);return c},alfaYap=c=>{sinifYuk(c,3);c.a=1;buyut(c,ALFC);c.hp=c.st[0];return c};
const sonEv=c=>LN[c.l].kadim||c.s>=sonAs(c.l);

// ---------- Yaratık üretimi ----------
// sınıf (c.sn): her yaratığın kendi gücü. Seviye başına artışı belirler (r: +0,+1,+2,+3 olasılıkları): SS hep 3, S 2-3, A 2, B 1-2, C 1, D 0-1. e: eski dağılım, yalnızca sınıfsız eski kayıtları tanımak için; nadirlik yalnızca hangi sınıfın çıkacağını etkiler
const SNF=[{n:'D',c:'#7c8590',r:[.5,.5,0,0],e:[.3,.45,.2,.05],k:1.15},{n:'C',c:'#3f9a4c',r:[0,1,0,0],e:[.2,.42,.28,.1],k:1.08},{n:'B',c:'#2580d6',r:[0,.5,.5,0],e:[.12,.36,.34,.18],k:1},{n:'A',c:'#8b45d0',r:[0,0,1,0],e:[.07,.26,.38,.29],k:.93},{n:'S',c:'#d9650a',r:[0,0,.5,.5],e:[.03,.16,.38,.43],k:.85},{n:'SS',c:'#c9152f',r:[0,0,0,1],e:[0,.07,.3,.63],k:.77}];
const SNA=[[22,32,27,14,4,1],[5,19,33,28,11,4],[0,5,21,39,25,10],[0,0,5,30,45,20]];
const snOf=c=>c.sn??2,snAr=sn=>{const v=[0,1,2,3].filter(i=>SNF[sn].r[i]);return v.length>1?v.join(' ya da '):''+v[0]};
const sinifSec=(l,r=R)=>{const a=SNA[LN[l].rar];let x=r()*100;for(let i=0;i<6;i++)if((x-=a[i])<0)return i;return 5};
const roll=(sn,r)=>{let x=r(),a=SNF[sn].r;for(let i=0;i<4;i++){if((x-=a[i])<0)return i}return 3};
// bir özelliğin seviye başına beklenen artışı (growOne ile aynı kurallar)
function beklen(sn,c,i,eski){const a=eski?SNF[sn].e:SNF[sn].r,L=LN[c.l],n=1+(L.rol.includes(i)?1:0)+(c.p||c.a?1:0);let t=0,e=0,o=0;for(let v=0;v<4;v++){t+=a[v];const q=Math.pow(Math.min(1,t),n);e+=(i?v:Math.max(1,v))*(q-o);o=q}return e}
// o sınıfta doğmuş bir yaratığın bu seviyedeki özelliği. Eski kurallarla büyümüş yaratıklar sınıf yükseltince bunu aşamaz
const snIdeal=(n,c,i)=>{const L=LN[c.l],B=RAR[L.rar].base+(L.kadim?3:0),q=L.rol.includes(i);return Math.round(((i?B+n-1+(q?3:0)+c.s*4:34+B+(n-2)*2+(q?8:0)+c.s*10)*(c.yumurta?1.15:1)+beklen(n,c,i)*(c.lv-1))*carp(c))};
// sınıfı yükseltir: geçmiş seviyelerin farkını da özelliklere ekler
function sinifYuk(c,n){const o=snOf(c);if(n<=o){c.sn=o;return c}const k=carp(c),f=c.st.map((_,i)=>Math.round(((beklen(n,c,i)-beklen(o,c,i))*(c.lv-1)+(n-o)*(i?1:2))*k));const h=c.st[0];c.st=c.st.map((v,i)=>Math.max(v,Math.min(v+f[i],snIdeal(n,c,i))));if(c.hp>0)c.hp+=c.st[0]-h;c.sn=n;return c}
// sınıfı olmayan eski kayıtlar: gerçek özelliklerine en yakın sınıf bulunur, özelliklere dokunulmaz
function sinifBul(c){if(c.lv<6)return sinifSec(c.l,rngOf((c.u||1)*53+c.l*7));const L=LN[c.l],B=RAR[L.rar].base+(L.kadim?3:0),k=carp(c)*(c.yumurta?1.15:1),x=c.st.reduce((a,b)=>a+b,0)/k-(34+B*6+(L.rol.includes(0)?8:0)+L.rol.filter(i=>i).length*3+2.5+c.s*30);let b=0,m=1e9;for(let s=0;s<6;s++){let e=(s-2)*7;for(let i=0;i<6;i++)e+=beklen(s,c,i,1)*(c.lv-1);if(Math.abs(e-x)<m){m=Math.abs(e-x);b=s}}return b}
// aynı aileden d'yi c'ye katınca oluşacak hâl: yüksek sınıf ve yüksek özellikler geçer
function aktarHal(c,d){const y={...c,st:[...c.st]};sinifYuk(y,Math.max(snOf(c),snOf(d)));y.st=y.st.map((v,i)=>Math.max(v,Math.round(d.st[i]/carp(d)*carp(c))));return y}
const stageFor=(l,lv)=>{if(LN[l].kadim)return 0;let s=0;const E=RAR[LN[l].rar].evo;while(s<sonAs(l)&&lv>=E[s])s++;return s};
let UID=1;
// saldırı havuzu: [seviye, saldırı]
const NOTR=['hizli','cifte','bilen','odak','kabuk','perde','cevik','kalkan','kukre','toz','dinlen','arin','nisan','muhur'];
const HAVUZ={};
function pool(l){if(HAVUZ[l])return HAVUZ[l];const L=LN[l],t=L.t,r=rngOf(l*17+3);r();r();
 const f=L.rol.includes(1)&&!L.rol.includes(3),w=f?'a':'b',o=f?'b':'a',s=f?'d':'e',s2=f?'e':'d',[c1,c2]=COVER[t];
 const own=['bilen','odak'],n=NOTR.filter(x=>x!==own[f?1:0]).sort(()=>r()-.5);const boost=own[f?0:1];const nn=n.filter(x=>x!==boost);
 return HAVUZ[l]=[[1,'tos'],[1,t+'_'+w],[3,nn[0]],[5,t+'_f'],[7,t+'_'+o],[9,t+'_c'],[12,boost],[15,t+'_i'],[19,t+'_'+s],[23,nn[1]],[26,t+'_g'],[29,c1+'_'+w],[33,t+'_h'],[34,t+'_k'],[37,nn[2]],[41,c2+'_'+(f?'i':'h')],[45,t+'_'+s2],[50,t+'_j'],[56,c1+'_'+s],[63,nn[3]],[70,c2+'_'+s],[78,c1+'_f'],[86,c1+'_j']]}
const unlocked=c=>[...pool(c.l).filter(p=>p[0]<=c.lv).map(p=>p[1]),...(c.ek||[])];
function bestSix(c){const u=unlocked(c),v=id=>{const k=SK[id];if(!k.p)return 0;return k.p*(k.multi?3:1)*(k.t===LN[c.l].t?1.2:1)*(k.k==='f'?c.st[1]:c.st[3])*k.a/(1+k.cd*.25)};
 const at=u.filter(i=>SK[i].p).sort((a,b)=>v(b)-v(a)),du=u.filter(i=>!SK[i].p).reverse();
 const o=[],ty={};for(const i of at){if(o.length>=4)break;if((ty[SK[i].t]||0)<2){o.push(i);ty[SK[i].t]=(ty[SK[i].t]||0)+1}}
 o.push(...du.slice(0,2));for(const i of[...at,...du])if(o.length<6&&!o.includes(i))o.push(i);return o.slice(0,6)}
function growOne(c,r=R){const L=LN[c.l],g=[];
 for(let i=0;i<6;i++){let v=roll(snOf(c),r);if(L.rol.includes(i))v=Math.max(v,roll(snOf(c),r));if(c.p||c.a)v=Math.max(v,roll(snOf(c),r));if(i===0)v=Math.max(1,v);c.st[i]+=v;g.push(v)}
 const sg={};for(const id in c.sb){const v=roll(snOf(c),r);c.sb[id]+=v;sg[id]=v}return{g,sg}}
function evoBonus(c){c.st[0]+=10;for(let i=1;i<6;i++)c.st[i]+=4}
function newSkills(c){const v=Object.values(c.sb),m=v.length?Math.round(v.reduce((a,b)=>a+b,0)/v.length):0,n=[];
 for(const id of unlocked(c))if(!(id in c.sb)){c.sb[id]=m;n.push(id);if(c.sk.length<6)c.sk.push(id)}return n}
function make(l,lv,r=R,sn){const L=LN[l],B=RAR[L.rar].base+(L.kadim?3:0);if(sn==null)sn=r===R?sinifSec(l):sinifSec(l,rngOf(l*977+lv*31+5));
 const c={u:0,l,sn,s:0,lv:1,xp:0,hp:0,st:[34+B+(sn-2)*2,0,0,0,0,0],sk:[],sb:{}};
 for(let i=1;i<6;i++)c.st[i]=B+sn-2+ri(-1,2,r)+(L.rol.includes(i)?3:0);if(L.rol.includes(0))c.st[0]+=8;
 newSkills(c);while(c.lv<lv){c.lv++;growOne(c,r);newSkills(c);const s=stageFor(l,c.lv);if(s>c.s){c.s=s;evoBonus(c)}}
 c.sk=bestSix(c);c.hp=c.st[0];return derinle(c,r===R?R:rngOf(l*131+lv*17+7))}
// Tecrübe: hız XPK ile ayarlanır. Takım, sıradaki şampiyonun seviyesine gelince yavaşlar ve birkaç seviye üstünde neredeyse durur;
// yeni rozet sınırı yükseltir. Geride kalan yaratık güçlü rakipten çok daha fazla kazanıp takıma yetişir
const XPK=.62,svSinir=()=>S.b>=50?100:sampSv(CITY[S.b]),svFren=lv=>{const u=lv-svSinir();return S.b>=50||u<-1?1:u<0?.6:u<1?.25:0};
const xpNeed=l=>15+l*12, xpGain=(e,lv,tr)=>{const f=e.lv-lv;return XPK*(8+e.lv*4)*(tr===true?1.4:tr||1)*(1+LN[e.l].rar*.12)*(f>=0?Math.min(2.4,1+f*.12):Math.max(.04,Math.pow(.8,-f)))};
function addXp(c,x){const ev=[];if(c.lv>=100)return ev;c.xp+=x;
 while(c.lv<100&&c.xp>=xpNeed(c.lv)){c.xp-=xpNeed(c.lv);c.lv++;const g=growOne(c);if(c.hp>0)c.hp+=g.g[0];const n=newSkills(c);ev.push({lv:c.lv,g:g.g,sg:g.sg,n})}
 if(c.lv>=100)c.xp=0;return ev}
const canEvo=c=>stageFor(c.l,c.lv)>c.s;
// sıradaki evrim seviyesi; son evrim ve kadimlerde null
const evSev=c=>sonEv(c)?null:RAR[LN[c.l].rar].evo[c.s],
 evYaz=c=>{const n=evSev(c);return n==null?LN[c.l].kadim?'Evrim geçirmez':'Son evrim':canEvo(c)?'Evrime hazır':`Evrim: Sv ${n}`},
 evRoz=c=>`<i class="evs ${evSev(c)==null?'':canEvo(c)?'haz':'var'}">${evYaz(c)}</i>`;
const goldFor=e=>Math.round((12+e.lv*4.2)*RAR[LN[e.l].rar].gold);
function pickRar(r=R,cap=3){let x=r()*100;for(let i=3;i>=0;i--){if(x<RAR[i].w)return Math.min(i,cap);x-=RAR[i].w}return 0}
const lineOfRar=(t,rar,r=R)=>{const a=byType[t].filter(l=>l.rar===rar);return pick(a.length?a:byType[t],r).id};

// ---------- 50 şehir ----------
const SEHIR={toprak:['Tozluova','Bozkırhan','Çakıltepe','Kilyurt','Dağkapı'],bocek:['Kovanköy','İpekli','Kozabahçe','Peteksaray','Güvehan'],su:['Mercanköy','Dalgakent','Yosunlu','Deryaşehir'],ucus:['Yelkonak','Bulutören','Rüzgârtepe','Göksaray'],ates:['Külkent','Lavhisar','Alevdere','Magmakale'],kaya:['Kayabaşı','Mermerli','Granithisar','Kristalbel'],elektrik:['Voltova','Şimşekli','Bobinşehir','Gerilim'],zehir:['Ağuluk','Mantarlı','Asitdere','Zifirköy'],dovus:['Meydanlı','Güreşova','Kılıçkaya','Yiğithisar'],buz:['Ayazköy','Buzhisar','Karlıbel','Tipikent'],psisik:['Düşkent','Rüyahisar','Yıldıztepe','Bilgekale'],hayalet:['Gölgeköy','Fısıltıhan','Ruhkale','Kayıpşehir']};
const LIDER='Asena Bora Ceylan Demir Ekin Ferda Gökçe Hazar İpek Jülide Kaan Lale Mert Nehir Ozan Pelin Rüzgar Selin Toprak Umut Volkan Yağmur Zeynep Alp Beste Cenk Derya Emre Figen Gün Hande Ilgaz Işık Koray Leman Mira Nazlı Onur Perihan Rana Sarp Tuna Ufuk Vildan Yaman Zerrin Aras Bade Çınar Duru'.split(' ');
const CS=150,CITY=[];{const r=rngOf(77);for(let i=0;i<50;i++){const row=Math.floor(i/10),q=i%10,col=row%2?9-q:q,t=TK[i%12];
 CITY.push({i,t,n:SEHIR[t][Math.floor(i/12)],x:(col-4.5)*CS+(r()-.5)*44,z:-((row-2)*CS)+(r()-.5)*44,lv:Math.round(6+i*1.76),wild:Math.round(3+i*1.72),lider:LIDER[i]})}
 CITY.push({i:50,t:'psisik',n:'Şampiyonlar Vadisi',x:5.6*CS,z:-2*CS,lv:92,wild:88,lig:true})}
const trSize=()=>6;
// Rakipler ilk bölgelerde olduğu gibi kalır, seviye ilerledikçe sınıfları yükselir ve güç nişanı takarlar.
// zr: 0-1+ arası sertlik (yol eğitmeni ve kule .55, arena savaşçısı .7-.9, lig .7, şampiyon 1)
const ZK={bas:12,sn:2.9,son:.6,gt:1.1,sev:2.4},zorSv=lv=>Math.pow(clamp((lv-ZK.bas)/80,0,1),.45);
const sampSv=c=>Math.min(100,c.lv+Math.round(zorSv(c.lv)*ZK.sev));
// şampiyon kadrosu: 6 yaratık, ilerledikçe daha nadir ve arka sıradakiler de şampiyonun seviyesine yakın
const sampTakim=(c,r)=>teamFor(c.t,trSize(c.i),c.lv,Math.min(.66,.12+c.i/50*.45+zorSv(c.lv)*.2),r,1);
function guclen(o,g,r){o.forEach((c,k)=>{const n=Math.min(5,Math.floor(g*(ZK.sn+(k===o.length-1?ZK.son:0))+r()*.99*Math.min(1,g*4))),t=r();sinifYuk(c,n);if(!c.gt&&t<g*ZK.gt)c.gt='g_'+LN[c.l].t;
 // yeniden ayağa kaldıran Ruh feneri takımda yalnızca en güçlüde olur
 if(c.gt==='g_hayalet'&&k<o.length-1)delete c.gt});return o}
function teamFor(t,n,lv,tier,r,zr=.55){const o=[],g=zorSv(lv)*zr;for(let k=0;k<n;k++){const last=k===n-1;let rar=clamp(Math.floor(tier*2.2+r()*1.1+(last?.5:0)-.35),0,last&&tier>.75?3:2);const ty=r()<.8||last?t:pick(TK,r);o.push(make(lineOfRar(ty,rar,r),clamp(lv-(last?0:Math.round(ri(1,2,r)*(1-g)))+Math.round(g*ZK.sev),2,100),r))}return guclen(o,g,r)}

// ---------- Bilmeceler ----------
const BILMECE=[
 ['Kanadı yok uçar, ayağı yok kaçar, kapıyı çalmadan içeri dolar.',['Rüzgâr','Kuş','Hırsız']],
 ['Gündüz kaybolur, gece göz kırpar; sayamazsın, gökte bin tane var.',['Yıldız','Ateş böceği','Kar']],
 ['Ben konuşurum, o tekrarlar; dağa sorarsan aynısını anlatır.',['Yankı','Papağan','Ayna']],
 ['Işıkta peşinden gelir, karanlıkta seni terk eder.',['Gölge','Köpek','Rüya']],
 ['Yedikçe büyür, su içince ölür.',['Ateş','Bitki','Balina']],
 ['Dişi var ısırmaz, saçları sever.',['Tarak','Testere','Kurt']],
 ['Ne kadar alırsan o kadar büyür, ne kadar koyarsan o kadar küçülür.',['Çukur','Borç','Kese']],
 ['Yatağı var uyumaz, ağzı var konuşmaz, durmadan yürür.',['Nehir','Yılan','Bulut']],
 ['Beyaz örtü serilir, güneş görünce erir gider.',['Kar','Bulut','Süt']],
 ['Söylersen bozulur, saklarsan ağırlaşır.',['Sır','Cam','Yumurta']],
 ['Dün ondan kaçtı, yarın ona varamadı; hep burada, hiç durmaz.',['Bugün','Yol','Nefes']],
 ['Kilidi yok sandık, içinde altın saklı.',['Yumurta','Hazine','Ceviz']],
 ['Gözün kapalıyken görürsün, açınca kaybolur.',['Rüya','Karanlık','Yıldız']],
 ['Ağlar gözü yok, gezer ayağı yok, gürler ağzı yok.',['Bulut','Deniz','Davul']],
 ['Kırılınca ses çıkarmaz ama en çok o acıtır.',['Kalp','Buz','Dal']],
 ['Dağdan gelir taştan gelir, bağlasan durmaz, bıraksan gider.',['Sel','Keçi','Duman']]];

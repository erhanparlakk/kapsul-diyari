// ---------- Uygulama: ana ekrana kurma, tam ekran, internetsiz açılış ----------
const UYG=navigator.standalone===true||matchMedia('(display-mode:fullscreen)').matches||matchMedia('(display-mode:standalone)').matches;
const IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
let KUR=null;
if('serviceWorker'in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{const bak=()=>{if(!document.hidden&&navigator.onLine)r.update().catch(()=>{})};bak();document.addEventListener('visibilitychange',bak)}).catch(()=>{});
// Kendini güncelleme: oyuna her dönüşte (ve açıkken 5 dakikada bir) yeni sürüm var mı bakılır. Başlıkta ya da haritada boştayken
// önce kaydedilir, sonra sayfa yenilenir ve oyun kaldığı yerden sürer. Dövüş, ev, pencere gibi anlarda bir sonraki dönüşe bırakılır
const gunBos=()=>!KITLI&&!DQ&&!SH&&!$('#dlg').className&&(mode==='baslik'||mode==='dunya'&&!BSY&&!film.on&&!EV&&!UCK&&!YRS&&!window.KULEDE&&!window.MAGD&&!$('#alt').className);
let gunS=0;async function guncelBak(donus){if(!/^https?:$/.test(location.protocol)||document.hidden||!navigator.onLine||gunS)return;gunS=1;try{
 const r=await fetch('sw.js?z='+Date.now(),{cache:'no-store'}),m=r.ok&&/kd-(\d+)/.exec(await r.text());
 // aynı sürüm için yalnızca bir kez yenilenir, sunucu eski sayfayı verirse döngüye girmez
 if(m&&+m[1]>+SURUM&&sessionStorage.getItem('kd-gun')!==m[1]&&gunBos()&&(donus||mode==='baslik')){if(mode==='dunya'){save(true);if(!oku())return;sessionStorage.setItem('kd-devam','1')}sessionStorage.setItem('kd-gun',m[1]);location.reload()}}catch(e){}finally{gunS=0}}
document.addEventListener('visibilitychange',()=>guncelBak(1));addEventListener('online',()=>guncelBak(0));setInterval(()=>guncelBak(0),3e5);
function guncelDevam(){let d=0;try{d=sessionStorage.getItem('kd-devam');sessionStorage.removeItem('kd-devam')}catch(e){}if(d&&S.team.length&&mode==='baslik'&&!$('#dlg').className){start();toast('Oyun güncellendi, kaldığın yerdesin.',3500)}else guncelBak(0)}
// tarayıcıda oynarken tam ekran; iPhone buna izin vermez, orada ana ekrana ekleyince tam ekran açılır
const tamVar=()=>!UYG&&!!document.documentElement.requestFullscreen&&matchMedia('(pointer:coarse)').matches;
function tamEkran(ac){if(!tamVar())return;try{if(ac&&S.opt.tam&&!document.fullscreenElement)document.documentElement.requestFullscreen({navigationUI:'hide'}).catch(()=>{});else if(!ac&&document.fullscreenElement)document.exitFullscreen().catch(()=>{})}catch(e){}}
const kurYaz=()=>{$('#bkur').hidden=UYG};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();KUR=e;kurYaz()});
addEventListener('appinstalled',()=>{KUR=null;toast('Kuruldu! Kapsül Diyarı artık ana ekranında.',5000)});
async function kurAc(){if(KUR){const k=KUR;KUR=null;try{await k.prompt();await k.userChoice}catch(e){}return}
 const v=S.team.length||oku(),i=await dlg('Uygulama olarak kur',(IOS?'<p>1. Bu sayfayı <b>Safari</b> ile aç.<br>2. <b>Paylaş</b> düğmesine dokun.<br>3. <b>Ana Ekrana Ekle</b> seçeneğini seç.</p>':'<p>Tarayıcının menüsünü (⋮) aç, <b>Uygulamayı yükle</b> ya da <b>Ana ekrana ekle</b> seçeneğine dokun. Seçenek yoksa sayfayı Chrome ile aç.</p>')+'<p>Simgesinden açınca oyun tam ekran çalışır, internet olmadan da açılır.</p>'+(IOS&&v?'<p><b>İlerlemen kaybolmasın:</b> iPhone’da uygulamanın kaydı Safari’den ayrıdır. Önce kodunu kopyala, sonra uygulamadaki “Kaydım ve yedekler” bölümüne yapıştır.</p>':''),IOS&&v?['Kayıt kodumu kopyala','Tamam']:['Tamam']);
 if(IOS&&v&&i===0){if(mode!=='baslik')save(true);const s=oku()||JSON.stringify(S);try{await navigator.clipboard.write([new ClipboardItem({'text/plain':kayitKodu(s).then(k=>new Blob([k],{type:'text/plain'}))})]);toast('Kod kopyalandı. Uygulamada “Kaydım ve yedekler” bölümüne yapıştır.',6000)}catch(e){openKayit()}}}
kurYaz();$('#bkur').onclick=kurAc;

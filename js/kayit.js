// ---------- Kayıt koruması ----------
// Kayıt iki ayrı yerde durur (localStorage + IndexedDB), ayrıca geri dönülebilen yedekler tutulur.
// Güncelleme, yeni oyun, sıfırlama ve yükleme öncesinde yedek alınır. Kural: okunamayan kayıt asla silinmez, üstüne yazılmadan önce saklanır.
const SURUM=window.SURUM||'0';
const VT=(()=>{let p;const ac=()=>p=p||new Promise((r,j)=>{const q=indexedDB.open('kapsul-diyari',1);q.onupgradeneeded=()=>q.result.createObjectStore('k');q.onsuccess=()=>r(q.result);q.onerror=q.onblocked=()=>j(q.error)}),
 is=(m,f)=>ac().then(d=>new Promise((r,j)=>{const t=d.transaction('k',m),q=f(t.objectStore('k'));t.oncomplete=()=>r(q&&q.result);t.onerror=t.onabort=()=>j(t.error)}));
 return{al:k=>is('readonly',s=>s.get(k)),koy:(k,v)=>is('readwrite',s=>s.put(v,k)),sil:k=>is('readwrite',s=>s.delete(k)),anahtar:()=>is('readonly',s=>s.getAllKeys())}})();
let KITLI=0,SONT=0,KYH=0,vtS=null;
const damga=s=>{const m=/^\{"v":1,"t":(\d+)/.exec((s||'').slice(0,60));if(m)return+m[1];try{return JSON.parse(s).t||0}catch(e){return 0}};
const oku=()=>{try{return localStorage.getItem(KEY)}catch(e){return null}};
const ilerle=o=>o?(o.b||0)*12+(o.ch||0)*6+Object.keys(o.caught||{}).length+(o.uid||0)*.1:-1;
const ozet=o=>`${o.b||0} rozet, ${Object.keys(o.caught||{}).length} yaratık`;
function save(now){if(KITLI||window.GOSTERI||window.KULEDE||mode==='baslik'||!S.team.length)return;
 // başka bir sekme bizden sonra kaydettiyse onun ilerlemesini ezme
 if(damga(oku())>SONT){sekmeKilit();return}
 S.t=Math.max(Date.now(),SONT+1);S.sur=SURUM;if(typeof P!=='undefined'&&!film.on){S.x=P.x;S.z=P.z}
 let s;try{s=JSON.stringify(S)}catch(e){return kayitHata()}
 let ok=0;try{localStorage.setItem(KEY,s);ok=1}catch(e){}SONT=ok?S.t:SONT;
 clearTimeout(vtS);const y=()=>VT.koy('son',{t:S.t,s}).catch(()=>{if(!ok)kayitHata()});if(now||!ok)y();else vtS=setTimeout(y,1200);
 clearTimeout(save.c);save.c=setTimeout(cloudSave,now?0:6000)}
function kayitHata(){if(Date.now()-KYH<9e4)return;KYH=Date.now();toast('<b>Kayıt yapılamıyor!</b> Gizli sekmede olabilirsin ya da telefonda yer kalmamış olabilir. Menü, Ayarlar, Kaydım bölümünden kaydını indir.',9000)}
function sekmeKilit(){if(KITLI)return;KITLI=1;const e=document.createElement('div');e.id='kilit';e.innerHTML='<div><h3>Oyun başka bir sekmede ilerledi</h3><p>Oradaki ilerlemen silinmesin diye bu sekme durduruldu. Yenileyince son kaydından devam edersin.</p><button>Son kayıttan devam et</button></div>';e.querySelector('button').onclick=()=>location.reload();document.body.append(e)}
addEventListener('storage',e=>{if(e.key!==KEY||!e.newValue||KITLI)return;if(damga(e.newValue)>SONT){if(mode==='baslik')location.reload();else sekmeKilit()}});
addEventListener('pagehide',()=>save(true));
// ---------- yedekler ----------
async function yedekle(ad,s){s=s||oku();if(!s)return;try{let o=null;try{o=JSON.parse(s)}catch(e){}if(o&&!(o.team||[]).length)return;const z=Date.now();await VT.koy('y:'+z,{z,ad,oz:o?ozet(o):'okunamadı',il:ilerle(o),s});
 // son 8 yedek ve en çok ilerlemiş olan kalır
 const k=(await VT.anahtar()).filter(k=>String(k).startsWith('y:')).sort(),L=await Promise.all(k.map(q=>VT.al(q))),en=L.reduce((a,b)=>b.il>a.il?b:a,L[0]);for(let i=0;i<k.length-8;i++)if(L[i]!==en)await VT.sil(k[i])}catch(e){}}
async function yedekler(){try{const k=(await VT.anahtar()).filter(k=>String(k).startsWith('y:')).sort().reverse();return await Promise.all(k.map(q=>VT.al(q)))}catch(e){return[]}}
// ---------- açılış: sağlam ve en ileri kaydı bul ----------
async function kayitBul(){const sure=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(()=>r(null),ms))]).catch(()=>null);
 const dene=s=>{if(!s)return null;try{const o=JSON.parse(s);if(!o||!o.v||!Array.isArray(o.team)||!Array.isArray(o.pc)||!o.team.length)return null;return fixS(o)}catch(e){return null}};
 const sa=oku(),d=await sure(VT.al('son'),2500),sb=d&&d.s,a=dene(sa),b=sb===sa?a:dene(sb);SONT=damga(sa);
 if(sa&&!a&&/"team":\[\{/.test(sa))await sure(yedekle('Okunamayan kayıt',sa),1500);
 let o=a||b,s=a?sa:sb,sor=null;if(a&&b&&a!==b){if(ilerle(b)>ilerle(a)+3)sor=b;else if(b.t>a.t){o=b;s=sb}}
 if(o&&o.sur!==SURUM)await sure(yedekle('Güncellemeden önce',s),1500);
 return{o,sor,bozuk:!!sa&&!a&&!b&&/"team":\[\{/.test(sa),sb}}
async function kayitSor(k){if(!k.sor||mode!=='baslik')return;const i=await dlg('İki kayıt bulundu',`<p>Yedekte daha ileri bir kaydın var. Hangisiyle devam edelim? Öteki, Kaydım bölümünde yedek olarak kalır.</p>`,[`Yedekteki: ${ozet(k.sor)}`,`Şimdiki: ${ozet(S)}`]);if(i===0){await yedekle('Seçilmeyen kayıt');S=k.sor;baslik()}else await yedekle('Seçilmeyen kayıt',k.sb)}
const kaliciIste=()=>{try{navigator.storage?.persist?.()}catch(e){}};
// ---------- taşıma: kod ve dosya ----------
const b64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)};
async function kayitKodu(s){const u=new TextEncoder().encode(s);try{const c=new Response(new Blob([u]).stream().pipeThrough(new CompressionStream('gzip')));return'KDK1-'+b64(new Uint8Array(await c.arrayBuffer()))}catch(e){return'KDK0-'+b64(u)}}
// kod ve dosya dışarıdan gelir: yapısı denetlenir, metinlerden işaret karakterleri atılır
async function kayitCoz(k){try{k=String(k).trim();let s=k;if(k.length>8e6)return null;if(/^KDK[01]-/.test(k)){const u=Uint8Array.from(atob(k.slice(5).replace(/\s/g,'')),c=>c.charCodeAt(0));s=k[3]==='1'?await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).text():new TextDecoder().decode(u)}
 if(s.length>3e7)return null;const tz=/[<>&"'`]/g,o=JSON.parse(s,(k,v)=>typeof v==='string'?v.replace(tz,''):v),say=v=>typeof v==='number'&&isFinite(v),tam=(v,m)=>Number.isInteger(v)&&v>=0&&v<=m;
 const anh=v=>!v||typeof v!=='object'||Object.keys(v).every(q=>!/[<>&"'`]/.test(q)&&anh(v[q]));if(!o||o.v!==1||!anh(o)||!Array.isArray(o.team)||!Array.isArray(o.pc)||!o.team.length||o.team.length>6||!say(o.money)||!say(o.x)||!say(o.z)||!tam(o.b,50)||!o.items||!o.caught)return null;
 for(const n in o.items)if(!Object.hasOwn(IT,n)||!say(o.items[n]))return null;
 for(const c of[...o.team,...o.pc]){if(!c||!tam(c.l,LN.length-1)||!tam(c.s,sonAs(c.l))||!tam(c.lv,100)||!c.lv||!say(c.hp)||!say(c.xp)||!Array.isArray(c.st)||c.st.length!==6||!c.st.every(say)||!Array.isArray(c.sk)||!c.sk.every(q=>Object.hasOwn(SK,q))||!c.sb||(c.ek||[]).some(q=>!Object.hasOwn(SK,q))||c.ct&&!TK.includes(c.ct)||c.tk&&!Object.hasOwn(IT,c.tk)||c.gt&&!Object.hasOwn(IT,c.gt))return null;for(const q in c.sb)if(!Object.hasOwn(SK,q)||!say(c.sb[q]))return null}
 fixS(JSON.parse(JSON.stringify(o)));return o}catch(e){return null}}
async function kayitKoy(o){if(mode!=='baslik')save(true);await yedekle('Yüklemeden önce');KITLI=1;o.t=Math.max(Date.now(),SONT+1);const s=JSON.stringify(o);let ok=0;try{localStorage.setItem(KEY,s);ok=1}catch(e){}try{await VT.koy('son',{t:o.t,s});ok=1}catch(e){}if(!ok){KITLI=0;toast('Kayıt yüklenemedi, bu tarayıcı kayda izin vermiyor.',5000);return}location.reload()}
async function kayitSil(){await yedekle('Baştan başlamadan önce');KITLI=1;clearTimeout(vtS);try{localStorage.removeItem(KEY)}catch(e){}await VT.sil('son').catch(()=>{})}
async function openKayit(){let y=await yedekler();const son=()=>{const s=oku();return s?new Date(damga(s)).toLocaleString('tr-TR',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}):'yok'};
 const f=()=>`<div class="gv ana"><b>Son kayıt: ${son()}</b><p>Oyun bu tarayıcıya kendiliğinden kaydolur ve güncellemeler kaydına dokunmaz. Başka bir tarayıcıda, gizli sekmede ya da bir uygulamanın içinden açarsan orada ayrı bir oyun görürsün. Kaydını oraya kodla ya da dosyayla taşıyabilirsin.</p>${S.team.length||oku()?'<div class="acts"><button class="ana" data-a="ind">Dosya olarak indir</button><button data-a="kop">Kodu kopyala</button></div>':''}</div>
 <div class="gv"><b>Kayıt yükle</b><p>Kodu buraya yapıştır ya da indirdiğin dosyayı seç. Şimdiki oyunun yedeklenir.</p><textarea id="kyk" class="dkt" rows="3" placeholder="KDK1- ile başlar" aria-label="Kayıt kodu"></textarea><div class="acts"><button data-a="yuk">Koddan yükle</button><button data-a="dos">Dosya seç</button></div><input id="kyd" type="file" accept=".txt,text/plain" hidden></div>
 <h3>Yedekler</h3>${y.map((q,i)=>`<div class="gv"><b>${new Date(q.z).toLocaleString('tr-TR',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})}</b><p>${q.ad} · ${q.oz}</p>${q.il>=0?`<button data-a="don" data-v="${i}">Buna dön</button>`:''}</div>`).join('')||'<p class="ip">Henüz yedek yok. Her güncellemeden önce kendiliğinden alınır.</p>'}`;
 const al=async t=>{const o=await kayitCoz(t);if(!o){toast('Bu bir kayıt kodu değil ya da eksik kopyalanmış.',4000);return}if(await dlg('Bu kayıt yüklensin mi?',`<p>${ozet(o)}</p><p>Şimdiki oyunun yedeklerde kalır.</p>`,['Yükle','Vazgeç'])===0)kayitKoy(o)};
 const bag=()=>{const d=$('#kyd');if(d)d.onchange=async()=>{const x=d.files[0];if(x)al(await x.text());d.value=''}};
 const p=sheet('Kaydım',f(),async(a,v)=>{if(a==='ind'||a==='kop'){if(mode!=='baslik')save(true);const k=await kayitKodu(oku()||JSON.stringify(S));if(a==='kop'){try{await navigator.clipboard.writeText(k);toast('Kod kopyalandı. Kendine mesaj olarak gönderip saklayabilirsin.',4000)}catch(e){$('#kyk').value=k;$('#kyk').select();toast('Kod kutuya yazıldı, oradan kopyala.',4000)}}else{const u=URL.createObjectURL(new Blob([k],{type:'text/plain'})),e=document.createElement('a');e.href=u;e.download=`kapsul-diyari-kayit-${new Date().toISOString().slice(0,10)}.txt`;e.click();setTimeout(()=>URL.revokeObjectURL(u),4000)}}
  if(a==='yuk')al($('#kyk').value);if(a==='dos')$('#kyd').click();
  if(a==='don'){const q=y[v];if(await dlg('Bu yedeğe dönülsün mü?',`<p>${q.oz}</p><p>Şimdiki oyunun da yedeklenir.</p>`,['Dön','Vazgeç'])===0){let o=null;try{o=JSON.parse(q.s);fixS(JSON.parse(q.s))}catch(e){o=null}if(o)kayitKoy(o);else toast('Bu yedek okunamadı, ama silinmedi.')}}});bag();await p}

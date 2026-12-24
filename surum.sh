#!/bin/sh
# Yayından önce çalıştır: sürüm numarasını artırır ve sw.js dosyasını yeniden üretir
cd "$(dirname "$0")" || exit 1
e=$(sed -n "s/.*window.SURUM='\([0-9]*\)'.*/\1/p" index.html); y=$((e+1))
sed -i "s/window.SURUM='$e'/window.SURUM='$y'/; s/\.js?v=$e\"/.js?v=$y\"/g" index.html
D=$(grep -o 'src="[a-z]*/[a-z.]*js?v=[0-9]*"' index.html | sed 's/src=//' | tr '\n' ',')
D="$D$(ls f/*.woff2 icon-*.png manifest.webmanifest | sed 's/.*/"&"/' | tr '\n' ',')"
cat > sw.js <<S
// surum.sh üretir, elle değiştirme. Oyunu telefona indirir, internetsiz açar. Kayda hiç dokunmaz.
const V='kd-$y',F=[$D];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(['./',...F].map(u=>new Request(u,{cache:'no-cache'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kd-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.registration.scope))return;
 // sayfa: önce internetten en yeni sürüm, olmazsa telefondaki. Dosyalar: sürüm numarasıyla birlikte telefondan.
 if(q.mode==='navigate')e.respondWith(caches.open(V).then(async c=>{const k=await c.match('./'),a=fetch(new Request(q.url,{cache:'no-cache'}));if(!k)return a;try{const r=await Promise.race([a,new Promise((_,j)=>setTimeout(j,4000))]);return r.ok?r:k}catch(x){a.catch(()=>{});return k}}));
 else e.respondWith(caches.open(V).then(async c=>await c.match(q)||fetch(q)))});
S
echo "sürüm $y"

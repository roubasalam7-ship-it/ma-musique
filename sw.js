const C='ma-musique-v61',SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.hostname==='api.deezer.com'||u.hostname==='lrclib.net'||u.hostname==='itunes.apple.com'||/wikipedia.org$/.test(u.hostname)||u.hostname==="www.googleapis.com"||u.hostname==="accounts.google.com")return;
  // l'appli elle-même : réseau d'abord (toujours la dernière version), copie de secours hors ligne
  if(r.mode==='navigate'||(u.origin===location.origin&&/\.(html|webmanifest|js)$|\/$/.test(u.pathname))){
    e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('./index.html'))));return}
  // images, polices : copie d'abord, réseau sinon
  e.respondWith(caches.match(r).then(hit=>(hit&&!(r.mode==='cors'&&hit.type==='opaque'))?hit:fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})))});

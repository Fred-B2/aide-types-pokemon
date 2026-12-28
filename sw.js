const V='types-v35',CORE=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png','descriptions.json','attaques.json','fonts/fredoka-latin.woff2','fonts/nunito-latin.woff2','img/mini.webp','img/grand-0.webp','img/grand-1.webp','img/grand-2.webp','img/grand-3.webp','img/grand-4.webp','img/grand-5.webp','img/grand-6.webp','img/grand-7.webp','img/grand-8.webp','img/grand-9.webp','img/grand-10.webp','img/grand-11.webp','img/grand-12.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{
    const net=fetch(e.request).then(r=>{if(r&&(r.ok||r.type==='opaque')){const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp))}return r}).catch(()=>hit);
    return hit||net}))});

const cacheName='meteo-arlon-v12';
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.add(new Request('./index.html',{cache:'reload'}))).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil(self.clients.claim());
self.onfetch=e=>{
 const u=new URL(e.request.url);
 if(e.request.mode==='navigate' && [self.registration.scope,self.registration.scope+'index.html'].includes(u.origin+u.pathname)){
 e.respondWith(fetch(e.request,{cache:'no-cache'}).catch(()=>caches.open(cacheName).then(c=>c.match('./index.html'))))
 }
};
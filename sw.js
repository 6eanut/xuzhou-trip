const name='xz-shell-v4';
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const c=await caches.open(name);
 await c.addAll(['./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'].map(path=>new Request(path,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{await self.clients.claim();await caches.delete('xz-shell-v1');await caches.delete('xz-shell-v2');await caches.delete('xz-shell-v3')})()));
self.addEventListener('fetch',event=>{
 const u=new URL(event.request.url);
 if(event.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return;
 const home=u.pathname===new URL(self.registration.scope).pathname||u.pathname===new URL('index.html',self.registration.scope).pathname;
 event.respondWith((async()=>{
  const c=await caches.open(name);
  return await c.match(home?'./index.html':event.request)||fetch(event.request);
 })());
});

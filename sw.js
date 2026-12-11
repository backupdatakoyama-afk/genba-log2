const CACHE='genba-log-share-f68ae2565ca0';
const FILES=['./','./index.html','./sharing.js','./sharing.css','./manifest.webmanifest','./firebase-config.json','./setup-guide.html','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES))));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('genba-log-share-')&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('message',event=>{if(event.data?.type==='SKIP_WAITING')self.skipWaiting();});
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url),scope=new URL(self.registration.scope);
 if(event.request.method!=='GET'||url.origin!==scope.origin)return;
 const relative=url.pathname.slice(scope.pathname.length);
 if(!['','index.html','sharing.js','sharing.css','manifest.webmanifest','firebase-config.json','setup-guide.html','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png','icons/apple-touch-icon.png'].includes(relative))return;
 if(relative==='firebase-config.json'){
  event.respondWith(fetch(event.request).then(response=>{if(response.ok){const copy=response.clone();event.waitUntil(caches.open(CACHE).then(cache=>cache.put(new URL('./firebase-config.json',scope),copy)));}return response;}).catch(()=>caches.match(new URL('./firebase-config.json',scope))));return;
 }
 event.respondWith(caches.open(CACHE).then(async cache=>{
  const key=event.request.mode==='navigate'?new URL('./index.html',scope):new URL(url.pathname,scope);
  const saved=await cache.match(key);if(saved)return saved;
  const response=await fetch(event.request);if(response.ok)await cache.put(key,response.clone());return response;
 }));
});

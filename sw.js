/* Caché del aula completa. Rutas relativas compatibles con GitHub Pages. */
'use strict';
const CACHE='ceper-g27-tcae-salud-1dd6876ed4cd';
const PREFIX='ceper-g27-tcae-salud-';
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(['./','index.html'])).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET'||request.mode!=='navigate'||new URL(request.url).origin!==self.location.origin)return;
  event.respondWith(fetch(request).then(response=>{
    if(response.ok){const copy=response.clone();event.waitUntil(caches.open(CACHE).then(cache=>cache.put(new URL('index.html',self.registration.scope).href,copy)));}
    return response;
  }).catch(async()=>{
    const cache=await caches.open(CACHE);
    return await cache.match(new URL('index.html',self.registration.scope).href)||await cache.match(new URL('./',self.registration.scope).href)||Response.error();
  }));
});

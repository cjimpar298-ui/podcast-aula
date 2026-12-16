const CACHE_NAME='podcast-aula-shell-0.4.4-audit-2';
const BASE=self.registration.scope;
const INDEX_URL=new URL('index.html',BASE).href;
const CORE=[
  INDEX_URL,
  new URL('manifest.webmanifest',BASE).href,
  new URL('icon.svg',BASE).href
];

self.addEventListener('install',event=>{
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache=>cache.addAll(CORE))
      .then(()=>self.skipWaiting())
  );
});

self.addEventListener('activate',event=>{
  event.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(
        keys.filter(key=>key.startsWith('podcast-aula-shell-')&&key!==CACHE_NAME)
          .map(key=>caches.delete(key))
      ))
      .then(()=>self.clients.claim())
  );
});

self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;

  const url=new URL(request.url);
  if(url.origin!==self.location.origin)return;

  if(request.mode==='navigate'){
    const networkResponse=fetch(request);
    const cacheUpdate=networkResponse.then(response=>{
      if(!response||!response.ok)return;
      return caches.open(CACHE_NAME).then(cache=>
        cache.put(INDEX_URL,response.clone())
      );
    }).catch(()=>{});
    event.waitUntil(cacheUpdate);
    event.respondWith(networkResponse.catch(async()=>{
      return (await caches.match(request))
        || (await caches.match(INDEX_URL))
        || new Response('Podcast Aula no está disponible sin conexión. Abre primero la aplicación con conexión.',{
          status:503,
          headers:{'Content-Type':'text/plain; charset=utf-8'}
        });
    }));
    return;
  }

  let shouldCache=false;
  const responsePromise=caches.match(request).then(cached=>{
    if(cached)return cached;
    shouldCache=true;
    return fetch(request);
  });
  const cacheUpdate=responsePromise.then(response=>{
    if(!shouldCache||!response||!response.ok)return;
    return caches.open(CACHE_NAME).then(cache=>cache.put(request,response.clone()));
  }).catch(()=>{});
  event.waitUntil(cacheUpdate);
  event.respondWith(responsePromise);
});

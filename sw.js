const C="council-1",FILES=["./","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png"];
addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>skipWaiting())));
addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("council-")&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener("fetch",e=>{const r=e.request;if(r.method!="GET"||new URL(r.url).origin!=location.origin)return;
 e.respondWith(fetch(r).then(a=>{if(a.ok){const b=a.clone();e.waitUntil(caches.open(C).then(c=>c.put(r.mode=="navigate"?"./":r,b)))}return a}).catch(async()=>await caches.match(r.mode=="navigate"?"./":r,{cacheName:C})||Response.error()))});

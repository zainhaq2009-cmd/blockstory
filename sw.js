// lets the app install and open quickly; always tries the newest version first
self.addEventListener("install",e=>e.waitUntil(caches.open("v1").then(c=>c.addAll(["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"]))));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
e.respondWith(fetch(e.request).catch(()=>caches.match(e.request,{ignoreSearch:true})))});

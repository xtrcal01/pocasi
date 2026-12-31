// Nejdřív síť, při výpadku připojení uložená kopie aplikace.
var C='pocasi-1',F=['./','manifest.webmanifest','ikona-192.png','ikona-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(function(x){if(x.ok){var k=x.clone();caches.open(C).then(function(c){c.put(r,k)})}return x}).catch(function(){return caches.match(r,{ignoreSearch:true}).then(function(m){return m||(r.mode==='navigate'?caches.match('./'):Response.error())})}))});

var CACHE='kids-games-v1';
var FILES=["./", "./sw.js", "./hub-icon.png", "./color/index.html", "./color/manifest.json", "./color/icon.png", "./color/icon512.png", "./spanish/index.html", "./spanish/manifest.json", "./spanish/icon.png", "./spanish/icon512.png", "./truck/index.html", "./truck/manifest.json", "./truck/icon.png", "./truck/icon512.png", "./loop/index.html", "./loop/manifest.json", "./loop/icon.png", "./loop/icon512.png", "./train/index.html", "./train/manifest.json", "./train/icon.png", "./train/icon512.png", "./toy/index.html", "./toy/manifest.json", "./toy/icon.png", "./toy/icon512.png", "./color/", "./spanish/", "./truck/", "./loop/", "./train/", "./toy/"];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES.map(function(f){return new Request(f,{cache:'reload'});}));}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET') return;
  e.respondWith(caches.open(CACHE).then(function(c){return c.match(e.request,{ignoreSearch:true}).then(function(hit){
    var net=fetch(e.request).then(function(r){if(r&&r.ok&&new URL(e.request.url).origin===location.origin) c.put(e.request,r.clone()); return r;}).catch(function(){return hit;});
    return hit||net;});}));});

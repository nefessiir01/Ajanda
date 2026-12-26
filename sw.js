/* Ajandam – çevrimdışı çalışma */
var SURUM = "ajanda-v2";
var DOSYALAR = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png"];
self.addEventListener("install", function(e){
    e.waitUntil(caches.open(SURUM).then(function(c){ return c.addAll(DOSYALAR); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener("activate", function(e){
    e.waitUntil(caches.keys().then(function(k){ return Promise.all(k.filter(function(x){ return x !== SURUM; }).map(function(x){ return caches.delete(x); })); }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener("fetch", function(e){
    if(e.request.method !== "GET") return;
    e.respondWith(
        fetch(e.request).then(function(r){
            var kopya = r.clone();
            caches.open(SURUM).then(function(c){ c.put(e.request, kopya); });
            return r;
        }).catch(function(){ return caches.match(e.request).then(function(r){ return r || caches.match("./index.html"); }); })
    );
});

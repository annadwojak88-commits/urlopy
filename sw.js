// Urlopy — service worker: zawsze najnowsza wersja z internetu, kopia tylko na wypadek braku sieci
var CACHE='urlopy-shell-v1';
self.addEventListener('install',function(e){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
  var nav=req.mode==='navigate'||/\.html($|\?)|\/$/.test(new URL(req.url).pathname);
  var fresh=nav?fetch(req.url,{cache:'no-cache',credentials:'same-origin'}):fetch(req);
  e.respondWith(fresh.then(function(res){var copy=res.clone();caches.open(CACHE).then(function(c){c.put(req,copy);});return res;})
    .catch(function(){return caches.match(req).then(function(r){return r||caches.match('./');});}));
});

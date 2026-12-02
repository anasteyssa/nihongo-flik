const CACHE='nihongo-flik-pwa-v7';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon.svg','./illustrations.js','./lessons.js','./updater.js','./version.json','./apple-touch-icon.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(async cache=>{await cache.addAll(ASSETS);await self.skipWaiting()}))});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',event=>{
if(event.request.method!=='GET')return;
const u=new URL(event.request.url);
if(u.origin!==self.location.origin)return;
event.respondWith((async()=>{
try{
const resp=await fetch(event.request,{cache:'no-store'});
if(resp && resp.ok){
const cache=await caches.open(CACHE);
cache.put(event.request,resp.clone()).catch(()=>{});
}
return resp;
}catch(e){
const matched=await caches.match(event.request,{ignoreSearch:true});
if(matched)return matched;
if(event.request.mode==='navigate'){
const cached=await caches.match('./index.html');
if(cached)return cached;
}
throw e;
}
})());
});

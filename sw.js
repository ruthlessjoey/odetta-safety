"use strict";
const CACHE="odetta-safety-shell-v2.5";
const ASSETS=["./","./index.html","./styles.css","./crypto.js","./db.js","./app.js","./manifest.json","./icon.svg"];
self.addEventListener("install",event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    await Promise.allSettled(ASSETS.map(asset=>cache.add(new Request(new URL(asset,self.registration.scope),{cache:"reload"}))));
    await self.skipWaiting();
  })());
});
self.addEventListener("activate",event=>{
  event.waitUntil((async()=>{
    const names=await caches.keys();
    await Promise.all(names.filter(name=>name.startsWith("odetta-safety-shell-")&&name!==CACHE).map(name=>caches.delete(name)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch",event=>{
  const request=event.request;
  if(request.method!=="GET")return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin)return;
  event.respondWith((async()=>{
    const cached=await caches.match(request,{ignoreSearch:true});
    try{
      const response=await fetch(request);
      if(response&&response.ok&&response.type!=="opaque"){
        const cache=await caches.open(CACHE);
        cache.put(request,response.clone()).catch(()=>{});
      }
      return response;
    }catch(error){
      if(cached)return cached;
      if(request.mode==="navigate"){
        const shell=await caches.match(new URL("./index.html",self.registration.scope).href);
        if(shell)return shell;
      }
      return new Response("This resource is not available offline yet. Reconnect and reload the app.",{status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}});
    }
  })());
});

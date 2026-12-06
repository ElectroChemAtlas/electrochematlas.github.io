// Release-specific offline cache. Cache only the explicitly published files.
const {version,files}=ATLAS_RELEASE;
const prefix="electrochem-atlas-"+encodeURIComponent(self.registration.scope)+"-";
const cacheName=prefix+version;
const absolute=p=>new URL(p,self.registration.scope).href;
const published=new Set(files.map(absolute));
self.addEventListener("install",event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(cacheName);
  try{
   for(let i=0;i<files.length;i+=12){
    await cache.addAll(files.slice(i,i+12).map(p=>new Request(absolute(p),{cache:"reload"})));
   }
  }catch(error){await caches.delete(cacheName);throw error;}
 })());
});
// Do not force activation over an open tab running the previous release.
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener("fetch",event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=="GET"||!u.href.startsWith(self.registration.scope))return;
 // Search/anchor queries use the same static HTML. User input is never cached.
 if(req.mode==="navigate"){
  u.search="";u.hash="";
  if(u.pathname.endsWith("/index.html"))u.pathname=u.pathname.slice(0,-10);
  if(!published.has(u.href)&&!u.pathname.endsWith("/"))u.pathname+="/";
 }
 if(!published.has(u.href)&&req.mode!=="navigate")return;
 event.respondWith((async()=>{
  const cache=await caches.open(cacheName);
  const local=published.has(u.href)?await cache.match(u.href):null;
  if(local)return local;
  try{return await fetch(req);}catch(error){
   if(req.mode==="navigate"){
    const fallback=await cache.match(absolute("offline-unavailable.html"));
    if(fallback){const html=(await fallback.text()).replace(/href="[^"]*">Return to Atlas home/,'href="'+self.registration.scope+'">Return to Atlas home');return new Response(html,{headers:{"Content-Type":"text/html; charset=utf-8"}});}
   }
   return new Response("Offline: this resource is unavailable.",{status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}});
  }
 })());
});

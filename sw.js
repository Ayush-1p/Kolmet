const prefix='kolmet-'+self.registration.scope+'-'
const cacheName=prefix+'v13-static'
const files=["index.html","plan.html","train.html","train.css","train.js","coach-parts.js","train-renderer.js","times.html","times.css","times.js","times-engine.js","times-ids.js","times-waypoints.js","times-main.js","times-branch.js","app.css","planner.css","planner.js","routes.js","metro-map.js","map-lines.js","metro-map.css","home.css","home.js","stations.js","lang.js","app.js","monsoon.png","track.png","icon-192.png","icon-512.png","app.webmanifest"]
// Static previews need actual files. Pages serves the same documents at clean URLs.
const onPages=self.location.hostname.endsWith('.pages.dev')
const documents=files.filter(name=>name.endsWith('.html'))
function pagePath(name){
 if(name==='index.html')return './'
 if(onPages)return name.replace(/\.html$/,'')
 return documents.includes(name+'.html')?name+'.html':name
}
const paths=files.map(pagePath)
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(paths))))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 if(event.request.method!=='GET'||!url.href.startsWith(self.registration.scope))return
 const filename=pagePath(url.pathname.slice(new URL(self.registration.scope).pathname.length)||'index.html')
 if(!paths.includes(filename))return
 event.respondWith((async()=>{
 const cache=await caches.open(cacheName)
 // Keep local edits visible on refresh while retaining the offline copy.
 if(!onPages){
  try{
   const response=await fetch(event.request)
   if(response.ok)return response
  }catch{}
 }
 return await cache.match(filename)||fetch(event.request)
 })())
})

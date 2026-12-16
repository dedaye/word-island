// Only local public game assets. Save data stays in IndexedDB.
const prefix='word-island:'+self.registration.scope+':'
const version=prefix+'mentor-1'
const assets=['index.html','farm.css','mobile.css','game.js','study.js','storage.js','mentors.js','farm.js','offline.js','island.webmanifest','map.webp','farm.webp',
 ...Array.from({length:8},(_,i)=>'buddy'+i+'.png'),
 ...Array.from({length:8},(_,i)=>'p'+i+'.webp'),
 'house0.png','house1.png','house2.png'].map(x=>new URL(x,self.registration.scope).href)
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(assets))))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==version)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 const url=e.request.url===self.registration.scope?assets[0]:e.request.url
 if(assets.includes(url))e.respondWith(caches.open(version).then(async c=>(await c.match(url))||fetch(e.request)))
})

// Only local public game assets. Save data stays in IndexedDB.
const prefix='word-island:'+self.registration.scope+':'
const version=prefix+'f33941e160fc7ee1'
const assets=[
  "index.html",
  "island.webmanifest",
  "assert/farm/house0.png",
  "assert/farm/house1.png",
  "assert/farm/house2.png",
  "assert/icons/star-192.png",
  "assert/icons/star-512.png",
  "assert/legends/nanshan.png",
  "assert/pets/buddy0.png",
  "assert/pets/buddy1.png",
  "assert/pets/buddy2.png",
  "assert/pets/buddy3.png",
  "assert/pets/buddy4.png",
  "assert/pets/buddy5.png",
  "assert/pets/buddy6.png",
  "assert/pets/buddy7.png",
  "assert/pets/p0.webp",
  "assert/pets/p1.webp",
  "assert/pets/p2.webp",
  "assert/pets/p3.webp",
  "assert/pets/p4.webp",
  "assert/pets/p5.webp",
  "assert/pets/p6.webp",
  "assert/pets/p7.webp",
  "assert/scenes/farm.webp",
  "assert/scenes/map.webp",
  "src/data/fieldbook.js",
  "src/data/harbor.js",
  "src/data/passages.js",
  "src/data/transfer.js",
  "src/game/farm.js",
  "src/game/game.js",
  "src/learning/expedition.js",
  "src/learning/guardians.js",
  "src/learning/mentors.js",
  "src/learning/paper.js",
  "src/learning/reading.js",
  "src/learning/study.js",
  "src/main.js",
  "src/platform/offline.js",
  "src/platform/storage.js",
  "src/styles/base.css",
  "src/styles/farm.css",
  "src/styles/mobile.css"
].map(x=>new URL(x,self.registration.scope).href)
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

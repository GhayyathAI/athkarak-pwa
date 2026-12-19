const CACHE='athkarak-v1-2-4';
const FILES=["./","./index.html","./manifest.json","./icon.svg","./install.html","./assets/illustrations/after-prayer.svg","./assets/illustrations/clothes.svg","./assets/illustrations/evening.svg","./assets/illustrations/food.svg","./assets/illustrations/home.svg","./assets/illustrations/lantern.svg","./assets/illustrations/morning.svg","./assets/illustrations/mosque.svg","./assets/illustrations/prayer-qiyam.svg","./assets/illustrations/prayer-ruku.svg","./assets/illustrations/prayer-sujood.svg","./assets/illustrations/prayer-tashahhud.svg","./assets/illustrations/quran.svg","./assets/illustrations/rain.svg","./assets/illustrations/sleep.svg","./assets/illustrations/travel.svg","./assets/illustrations/wudu.svg"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{
if(e.request.method!=='GET')return;
const url=new URL(e.request.url);
if(url.origin!==location.origin)return;
e.respondWith(caches.match(e.request).then(c=>c||fetch(e.request).then(r=>{
if(r.ok){let copy=r.clone();caches.open(CACHE).then(cache=>cache.put(e.request,copy));}
return r;
}).catch(()=>caches.match('./index.html'))));
});
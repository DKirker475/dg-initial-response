// DG Initial Response service worker. Version changes whenever index.html or local/nsw.json changes.
const CACHE='dg-a5682c99df';
// Scanner (Tesseract OCR) files live in their own cache so app updates don't re-download ~7 MB.
const OCR_CACHE='dg-ocr-v7';
// Map tiles you have viewed or saved (NSW Imagery, OpenStreetMap) so the satellite map works with no signal. Esri tiles are not kept (their terms forbid it).
const TILE_CACHE='dg-tiles-v1', TILE_MAX=8000;
const TILE_HOST=/^(maps\.six\.nsw\.gov\.au|tile\.openstreetmap\.org)$/;
let tileAdds=0;
function trimTiles(){ return caches.open(TILE_CACHE).then(c=>c.keys().then(ks=>{ const n=ks.length-TILE_MAX; return n>0?Promise.all(ks.slice(0,n).map(k=>c.delete(k))):0; })); }
const CORE=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png','icons/apple-touch-icon.png','icons/favicon-32.png','local/nsw.json','lib/leaflet/leaflet.js','lib/leaflet/leaflet.css','lib/leaflet/images/layers.png','lib/leaflet/images/layers-2x.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==OCR_CACHE&&k!==TILE_CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET') return;
  const url=new URL(req.url);
  if(url.origin===location.origin){
    if(req.mode==='navigate'){
      // network first for the page so updates arrive, cache when offline
      e.respondWith(fetch(req).then(r=>{const cp=r.clone(); caches.open(CACHE).then(c=>c.put('index.html',cp)); return r;}).catch(()=>caches.match('index.html')));
      return;
    }
    if(url.pathname.includes('/ocr/')){
      // scanner files: cache first, save on first download
      e.respondWith(caches.match(req.url).then(r=>r||fetch(req).then(res=>{ if(res.ok){const cp=res.clone(); caches.open(OCR_CACHE).then(c=>c.put(req.url,cp));} return res;})));
      return;
    }
    e.respondWith(caches.match(req).then(r=>r||fetch(req)));
    return;
  }
  if(TILE_HOST.test(url.hostname)){
    // cache first; fetch with CORS so the cache stores a real (not padded opaque) response; fall back to a plain fetch
    e.respondWith(caches.open(TILE_CACHE).then(c=>c.match(req.url).then(hit=>hit||fetch(req.url,{mode:'cors',credentials:'omit'}).then(res=>{
      if(res.ok){ c.put(req.url,res.clone()); if(++tileAdds%200===0) trimTiles(); }
      return res;
    }).catch(()=>fetch(req)))));
    return;
  }
  if(/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)){
    e.respondWith(caches.match(req).then(r=>r||fetch(req).then(res=>{const cp=res.clone(); caches.open(CACHE).then(c=>c.put(req,cp)); return res;})));
  }
});

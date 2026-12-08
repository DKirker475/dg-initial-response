// DG Initial Response service worker. Version changes whenever index.html or local/nsw.json changes.
const CACHE='dg-db639e7a3b';
// Scanner (Tesseract OCR) files live in their own cache so app updates don't re-download ~7 MB.
const OCR_CACHE='dg-ocr-v7';
const CORE=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png','icons/apple-touch-icon.png','icons/favicon-32.png','local/nsw.json','lib/leaflet/leaflet.js','lib/leaflet/leaflet.css','lib/leaflet/images/layers.png','lib/leaflet/images/layers-2x.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==OCR_CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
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
  if(/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)){
    e.respondWith(caches.match(req).then(r=>r||fetch(req).then(res=>{const cp=res.clone(); caches.open(CACHE).then(c=>c.put(req,cp)); return res;})));
  }
});

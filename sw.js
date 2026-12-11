'use strict';
/* سرویس‌ورکر قیمت‌یاب: کش پوسته سایت برای باز شدن سریع و آفلاین.
   قیمت‌ها و داده زنده هرگز کش نمی‌شوند. */
const CACHE='pingyou-v2';
const SHELL=['./','index.html','styles.css','app.js','theme-init.js','manifest.webmanifest','privacy.html','terms.html'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(e.request.method!=='GET'||url.origin!==location.origin)return;
  if(url.pathname.includes('/content/'))return; /* محتوا همیشه تازه */
  e.respondWith(
    fetch(e.request).then(res=>{
      const copy=res.clone();
      caches.open(CACHE).then(c=>c.put(e.request,copy));
      return res;
    }).catch(()=>caches.match(e.request).then(hit=>hit||caches.match('index.html')))
  );
});

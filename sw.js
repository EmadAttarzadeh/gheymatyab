'use strict';
/* سرویس‌ورکر PingYou: کش پوسته سایت برای باز شدن سریع و آفلاین.
   قیمت‌ها و داده زنده هرگز کش نمی‌شوند. */
const CACHE='pingyou-v5';
const SHELL=['./','index.html','styles.css','app.js','theme-init.js','manifest.webmanifest','privacy.html','terms.html','assets/logo-mark.png','assets/logo-full.png','assets/icon-192.png','assets/icon-512.png','assets/apple-touch-icon.png','favicon.png'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(SHELL.map(u=>c.add(u)))).then(()=>self.skipWaiting()));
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

'use strict';
const CACHE='pingyou-v11';
const SHELL=['./','index.html','styles.css?v=11','app.js?v=11','theme-init.js','manifest.webmanifest?v=11','privacy.html','terms.html','assets/fonts/vazirmatn-400.woff2','assets/fonts/vazirmatn-700.woff2','assets/logo-mark.png','assets/icon-192.png','assets/icon-512.png','favicon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(SHELL.map(u=>c.add(u)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);
 if(e.request.method!=='GET'||url.origin!==location.origin||url.pathname.includes('/content/'))return;
 if(e.request.mode==='navigate'){
  e.respondWith(Promise.race([fetch(e.request),new Promise((_,rej)=>setTimeout(rej,3500))]).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put('index.html',c))}return r}).catch(()=>caches.match('index.html')));
  return;
 }
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{
  const net=fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r}).catch(()=>hit);
  return hit||net;
 }));
});

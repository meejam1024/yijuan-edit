// 自己的檔案先抓最新版，沒網路才用存起來的；字型和辨識模型存一次就好
const C='yijuan-edit-1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('yijuan-edit')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith('http'))return;const own=new URL(q.url).origin===location.origin;
 const net=()=>fetch(q).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(q,k))}return r});
 e.respondWith(own?net().catch(()=>caches.match(q)):caches.match(q).then(r=>r||net()))});

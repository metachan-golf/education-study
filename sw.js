// Network-only: no private materials, authentication responses or history cached by this worker.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===self.location.origin&&e.request.mode==='navigate')e.respondWith(fetch(e.request,{cache:'no-store'}).catch(()=>new Response('インターネット接続が必要です。',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})));});

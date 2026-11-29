// v2.0.5: network-only navigation
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===self.location.origin&&e.request.mode==='navigate')e.respondWith(fetch(e.request,{cache:'no-store'}).catch(()=>new Response('Internet connection required',{status:503})));});

/* Service worker: o app abre sem internet. Página principal busca da rede primeiro (para pegar atualizações) e cai no cache se estiver offline. */
const V="r100-v38";
const SHELL=["./","./index.html","./hover.js?v=4","./painel.js?v=3","./ui.js?v=5","./p1.js?v=5","./sync.js?v=2","./p2.js?v=3","./p3.js?v=1","./p4.js?v=13","./onboard.js?v=2","./feedback.js?v=1","./v2.js?v=1","./onda1.js?v=2","./onda6.js?v=3","./onda2.js?v=4","./onda3.js?v=1","./onda4.js?v=4","./onda5.js?v=4","./icons.js?v=6","./config.js?v=1","./mapa.js?v=1","./a11y.js?v=3","./mapa/leonida.webp","./toque.css?v=6","./fonts/fonts.css","./fonts/inter-latin-400-normal.woff2","./fonts/inter-latin-600-normal.woff2","./fonts/inter-latin-800-normal.woff2","./fonts/bebas-neue-latin-400-normal.woff2","./v2.css?v=3","./manifest.webmanifest","./icons/icon-192.png","./icons/apple-touch-icon.png","./icons/icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
 const nav=e.request.mode==="navigate"||u.pathname.endsWith(".html")||u.pathname.endsWith("/");
 if(nav){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match("./index.html"))));return}
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put(e.request,c));return n})))});

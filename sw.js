// Abre na hora com o que já está guardado no celular e, em segundo plano,
// busca a versão nova no GitHub (ela entra na próxima vez que abrir o app).
const C='agenda-v10';
const F=['./','index.html','carros.js','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','icon-maskable-512.png','fonts/inter.woff2','fonts/sora.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return; // GitHub API e outros sites: sempre direto pela internet
  const key=r.mode==='navigate'?'index.html':r;
  e.respondWith(caches.open(C).then(c=>c.match(key,{ignoreSearch:r.mode==='navigate'}).then(hit=>{
    const net=fetch(u.href,{cache:'no-cache'}).then(res=>{if(res&&res.ok)c.put(key,res.clone());return res});
    if(hit){e.waitUntil(net.catch(()=>{}));return hit}
    return net.catch(()=>c.match('index.html'));
  })));
});

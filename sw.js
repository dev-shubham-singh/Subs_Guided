const C='still-v4',F=['./','index.html','meditate.html','player.html','breathe.html','sounds.html','progress.html','style.css','app.js','data.json','manifest.json','icon.png','hero.jpg','lotus.jpg','night.jpg','say-in.mp3','say-out.mp3','say-f-in.mp3','say-f-out.mp3','tejan.html','tejan.js','tejan.json','tejan1.json','tejan2.json','tejan3.json','tejan4.json','tejan5.json','tejan6.json','tejan7.json','tejan8.json','tejan9.json','tejan10.json','tejan11.json','tejan12.json','tejan13.json','tejan14.json','tejan15.json','tejan16.json','tejan17.json','tejan18.json','tejan19.json','tejan20.json','tejan21.json','tejan22.json','tejan23.json','tejan24.json','tejan25.json','tejan26.json','tejan27.json','tejan28.json','tejan29.json','tejan30.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.open('still-audio').then(async c=>{for(const q of await c.keys())if(/\/tejan\d/.test(q.url))await c.delete(q)}).then(()=>caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('still-v')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))));
self.addEventListener('fetch',e=>e.respondWith((async()=>{
const r=e.request,opt={ignoreSearch:true};
const hit=await(await caches.open(C)).match(r.url,opt)||await(await caches.open('still-audio')).match(r.url,opt);
if(!hit)return fetch(r);
const m=/bytes=(\d+)-(\d*)/.exec(r.headers.get('range')||'');
if(!m)return hit;
const b=await hit.arrayBuffer(),s=+m[1],end=m[2]?Math.min(+m[2],b.byteLength-1):b.byteLength-1;
return new Response(b.slice(s,end+1),{status:206,headers:{'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Content-Range':`bytes ${s}-${end}/${b.byteLength}`,'Content-Length':end-s+1}})})()));

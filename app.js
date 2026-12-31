const $=i=>document.getElementById(i),fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem('still-'+k))??d}catch(e){return d}},put=(k,v)=>{try{localStorage.setItem('still-'+k,JSON.stringify(v))}catch(e){}};
const key=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
function record(sec){if(sec<60)return;const l=get('log',{}),k=key(new Date()),e=l[k]||{s:0,n:0};e.s+=sec;e.n++;l[k]=e;put('log',l)}
function streak(){const l=get('log',{}),p=new Date();if(!l[key(p)])p.setDate(p.getDate()-1);let n=0;while(l[key(p)]){n++;p.setDate(p.getDate()-1)}return n}
function week(){const l=get('log',{});return '<div class="week">'+[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);return `<div><b class="${l[key(d)]?'y':''}">${l[key(d)]?'✓':''}</b>${d.toLocaleDateString('en',{weekday:'short'})}</div>`}).join('')+'</div>'}
const page=document.body.dataset.page;
document.body.insertAdjacentHTML('beforeend','<nav>'+[['index','⌂','Home'],['meditate','❀','Meditate'],['tejan','✦','Tejan'],['breathe','≈','Breathe'],['sounds','♫','Sounds'],['progress','▥','Progress']].map(([f,i,t])=>`<a href="${f}.html" class="${page===f?'on':''}"><span>${i}</span>${t}</a>`).join('')+'</nav>');
let data;const load=()=>data?Promise.resolve(data):fetch('data.json').then(r=>r.json()).then(d=>data=d);
// keep a played file for offline use
const save=f=>{if(window.caches)caches.open('still-audio').then(async c=>{if(!await c.match(f))await c.add(f)}).catch(()=>{})};
// counts real listening time
function track(a){let h=0,p=null;const flush=()=>{record(h);h=0;p=null};a.addEventListener('timeupdate',()=>{const t=a.currentTime;if(!a.paused&&p!==null&&t>p&&t-p<5||document.hidden&&p!==null&&t>p&&t-p<90)h+=t-p;p=t});a.addEventListener('seeking',()=>p=null);a.addEventListener('ended',flush);addEventListener('pagehide',flush);return flush}
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');

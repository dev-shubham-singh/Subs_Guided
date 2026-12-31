// daily artwork, drawn in code
function art(n){const h=(n*47+230)%360,r=i=>((Math.sin(n*91.7+i*13.3)*43758)%1+1)%1;
let s=`<svg class="art" viewBox="0 0 360 170" aria-hidden="true"><defs><linearGradient id="s${n}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="hsl(${h} 55% 14%)"/><stop offset="1" stop-color="hsl(${(h+60)%360} 50% 36%)"/></linearGradient><radialGradient id="g${n}"><stop stop-color="#fff"/><stop offset=".25" stop-color="#ffe39a"/><stop offset="1" stop-color="#ffd36b" stop-opacity="0"/></radialGradient></defs><rect width="360" height="170" fill="url(#s${n})"/>`;
for(let i=0;i<40;i++)s+=`<circle cx="${r(i)*360}" cy="${r(i+50)*110}" r="${r(i+99)*1.5+.3}" fill="#fff" opacity=".7"/>`;
for(let i=0;i<n%4+1;i++)s+=`<ellipse cx="180" cy="82" rx="${70+i*30}" ry="${22+i*11}" fill="none" stroke="#ffe7ad" opacity=".3" transform="rotate(${(r(i+7)-.5)*50} 180 82)"/>`;
s+=`<circle cx="180" cy="84" r="72" fill="url(#g${n})"/><path d="M0 ${140-r(1)*20}L${60+r(2)*40} ${100+r(3)*25}L150 150L${230+r(4)*40} ${105+r(5)*25}L360 ${135-r(6)*20}V170H0Z" fill="hsl(${h} 40% 16%)"/>`;
s+=`<g fill="#fff4cf"><circle cx="180" cy="70" r="10"/><path d="M180 82c14 0 18 12 21 32l20 24c3 6-4 8-9 4l-18-18 3 16c12 2 21 7 18 12h-70c-3-5 6-10 18-12l3-16-18 18c-5 4-12 2-9-4l20-24c3-20 7-32 21-32z"/></g><circle cx="180" cy="100" r="7" fill="url(#g${n})"/></svg>`;return s}
const qs=+new URLSearchParams(location.search).get('day'),n=qs>=1&&qs<=30?qs:0;
let fav=get('tfav',[]),done=get('tdone',[]);
fetch('tejan.json').then(r=>r.json()).then(D=>{if(!n)return home(D);day(D)});
function home(D){let only=false;const draw=()=>{$('pc').textContent=done.length+' of 30 days complete';$('pb').style.width=done.length/.3+'%';
$('list').innerHTML=D.map((d,i)=>i+1).filter(i=>!only||fav.includes(i)).map(i=>`<a class="card day" href="tejan.html?day=${i}">${art(i)}<h3>${done.includes(i)?'✓ ':''}Day ${i}${fav.includes(i)?' ♥':''}</h3><small>${D[i-1][0]}</small></a>`).join('')||'<p class="center mut">No favourites yet.</p>';
$('all').classList.toggle('sel',!only);$('favs').classList.toggle('sel',only)};draw();$('all').onclick=()=>{only=false;draw()};$('favs').onclick=()=>{only=true;draw()}}
function day(D){$('home').hidden=true;$('one').hidden=false;const a=$('a'),flush=track(a);let len=get('tlen',20),C,lock,ac,bin;
$('art').innerHTML=art(n);$('t').textContent=`Day ${n}: ${D[n-1][0]}`;$('q').textContent=D[n-1][1];$('next').href='tejan.html?day='+(n%30+1);$('note').value=get('tnote'+n,'');$('note').oninput=e=>put('tnote'+n,e.target.value);
const file=()=>`tejanv2-${n}-${len}.mp3`;
const paint=()=>{const t=a.currentTime,q=C&&C[len].filter(c=>c[0]<=t).pop();$('line').textContent=q?q[1]:'Lie back or sit comfortably, then press play.';$('seek').value=t;$('time').textContent=fmt(t)+' / '+fmt(len*60)};
const marks=()=>{$('fav').textContent=fav.includes(n)?'♥ Favourite':'♡ Favourite';$('done').textContent=done.includes(n)?'Completed ✓':'Mark complete'};marks();
const set=v=>{a.pause();flush();len=v;put('tlen',v);a.src=file();$('seek').max=v*60;[...$('len').children].forEach(b=>b.classList.toggle('sel',+b.dataset.v===v));$('dl').textContent='⤓ Save offline';if(window.caches)caches.match(file()).then(h=>{if(h)$('dl').textContent='Saved offline ✓'});$('seek').value=0;$('time').textContent='0:00 / '+fmt(v*60);$('line').textContent='Lie back or sit comfortably, then press play.'};set(len);
fetch(`tejan${n}.json`).then(r=>r.json()).then(c=>{C=c});
const keep=()=>caches.open('still-audio').then(async c=>{if(!await c.match(file()))await c.add(file())});
$('len').onclick=e=>{const v=+e.target.dataset.v;if(v)set(v)};
$('dl').onclick=()=>{const f=file();$('dl').textContent='Saving…';keep().then(()=>{if(f===file())$('dl').textContent='Saved offline ✓'}).catch(()=>{$('dl').textContent='Could not save. Tap to retry'})};
function binOff(){bin?.forEach(o=>o.stop());bin=null;$('bin').textContent='Binaural off';$('bin').classList.remove('sel')}
$('bin').onclick=()=>{if(bin)return binOff();ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();bin=[[200,-1],[206,1]].map(([f,p])=>{const o=ac.createOscillator(),g=ac.createGain(),s=ac.createStereoPanner();o.frequency.value=f;g.gain.value=.025;s.pan.value=p;o.connect(g).connect(s).connect(ac.destination);o.start();return o});$('bin').textContent='Binaural on';$('bin').classList.add('sel')};
$('play').onclick=()=>{if(!a.paused)return a.pause();try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}a.play().then(()=>{if(window.caches)keep().catch(()=>{});if('mediaSession'in navigator)navigator.mediaSession.metadata=new MediaMetadata({title:`Day ${n}: ${D[n-1][0]}`,artist:'Stillspace · Tejan'})}).catch(()=>{$('line').textContent='Could not play. Check your connection and tap again.'})};
$('back').onclick=()=>a.currentTime=Math.max(0,a.currentTime-15);$('fwd').onclick=()=>a.currentTime+=15;$('seek').oninput=e=>{a.currentTime=+e.target.value;paint()};a.ontimeupdate=paint;
a.onplay=async()=>{$('play').textContent='❚❚ Pause';try{lock=await navigator.wakeLock.request('screen')}catch(e){}};a.onpause=()=>{$('play').textContent='▶ Play';lock?.release().catch(()=>{});binOff()};
a.addEventListener('ended',()=>{if(!done.includes(n)){done.push(n);put('tdone',done)}marks();$('line').textContent='Aham Tejan.'});
$('fav').onclick=()=>{fav=fav.includes(n)?fav.filter(x=>x!==n):[...fav,n];put('tfav',fav);marks()};
$('done').onclick=()=>{done=done.includes(n)?done.filter(x=>x!==n):[...done,n];put('tdone',done);marks()}}

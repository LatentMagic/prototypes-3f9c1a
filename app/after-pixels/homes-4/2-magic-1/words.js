// The shop with the missing word: the shelf from ../2-alt/site.js, then your words crossing into the answer.
// Without this script every answer stands whole.
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=x=>Math.min(1,Math.max(0,x)),soft=x=>x*x*(3-2*x),span=(c,t)=>{const s=document.createElement('span');if(c)s.className=c;s.textContent=t;return s};

// ---- your words, crossing ----
// Opens the answer's gaps and gives back put(p): 0 is your words where you said them, 1 is the answer whole.
const cross=box=>{const from=$('.mcp-chat-me .ec',box),to=$$('.mcp-chat-me~.mcp-chat-ai .ec',box).pop(),whole=to.textContent,src=[],gaps=[];
 const said=from.textContent,at=whole.toLowerCase().indexOf(said.toLowerCase());
 const split=(el,text,cls,keep)=>text.split(/(\s+)/).forEach(w=>{if(!w.trim())return el.append(w);const s=span(cls,cls?'':w);if(cls){const b=document.createElement('b');b.textContent=w;s.append(b)}el.append(s);keep.push(s)});
 from.textContent='';split(from,said,'',src);to.textContent=whole.slice(0,at);split(to,whole.slice(at),'gap',gaps);
 let way=null,p=0;const n=gaps.length;
 const measure=()=>way=gaps.map((g,i)=>{const a=src[i].getBoundingClientRect(),b=g.getBoundingClientRect();return[a.left-b.left,a.top-b.top+(a.height-b.height)/2]});
 const put=v=>{p=v;if(!way)measure();gaps.forEach((g,i)=>{const q=clamp(p*(1+.12*(n-1))-.12*i),[x,y]=way[i];g.firstChild.style.transform=`translate(${x*(1-soft(q))}px,${y*(1-q)}px)`;g.classList.toggle('is-full',q>.97)})};
 const end=()=>{from.textContent=said;to.textContent=whole};
 return{put,end,to,again:()=>{way=null;put(p)}}};

// ---- an answer arriving, once for each game you pick: the die or the board, then the words around the gap, then yours ----
const words=el=>{let i=0;const walk=n=>[...n.childNodes].forEach(c=>{
  if(c.nodeType===1)return c.matches('.ec')||walk(c);
  if(!c.data.trim())return;
  const f=document.createDocumentFragment();c.data.split(/(\s+)/).forEach(w=>{if(!w.trim())return f.append(w);const s=span('w1',w);s.style.setProperty('--i',i++);f.append(s)});c.replaceWith(f)});
 walk(el)};
const open=$('.open'),pans=$$('.case .pan');
let flight=null;
const land=()=>{if(!flight)return;cancelAnimationFrame(flight.raf);flight.c.end();flight=null};
const play=p=>{land();open.classList.remove('is-first');pans.forEach(x=>x.classList.remove('is-in'));if(still.matches)return;
 const fire=p.id==='p-delve';if(fire)strike(p.dataset.seen?200:700);if(p.dataset.seen)return;
 $$('.mcp-chat-me~.mcp-chat-ai > p:not(.mcp-cb)',p).forEach(words);
 p.dataset.seen=1;p.style.setProperty('--b',fire?'500ms':'240ms');p.classList.add('is-in');if(fire)return;
 const c=cross($('.chat',p)),t0=performance.now()+300,f=flight={c,raf:0};c.put(0);
 const step=t=>{const q=clamp((t-t0)/560);c.put(soft(q));if(q<1)f.raf=requestAnimationFrame(step);else setTimeout(()=>{if(flight===f)land()},220)};f.raf=requestAnimationFrame(step)};

// ---- the shelf ----
const tabs=$$('[role=tab]');
const pick=(t,o={})=>{tabs.forEach(x=>{const on=x===t,p=document.getElementById(x.getAttribute('aria-controls'));
  x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;p.hidden=!on;
  if(on){const to=$('.mcp-btn',p).getAttribute('href');open.className='open is-first g-'+x.id.slice(2);$$('[data-start]').forEach(a=>a.href=to.includes('start.html')?to:'../2-alt/start.html');if(o.quiet)p.dataset.seen=1;else play(p)}});
 if(!o.quiet)history.replaceState(null,'','#'+t.id.slice(2));run();if(o.focus)t.focus()};
tabs.forEach((t,i)=>{t.addEventListener('click',()=>pick(t));t.addEventListener('keydown',e=>{const n=tabs.length,j={ArrowRight:(i+1)%n,ArrowLeft:(i+n-1)%n,Home:0,End:n-1}[e.key];if(j===undefined)return;e.preventDefault();pick(tabs[j],{focus:true})})});
const go=()=>{const t=document.getElementById('t-'+location.hash.slice(1));if(t){pick(t,{quiet:true});if(t.id==='t-delve'&&letters.length)strike(300)}};

// ---- Delve: the spark you flicked, and the beard it sets alight ----
// The words burn letter by letter, each letter one flat colour that cools a step at a time. Once caught they never quite go out.
const delve=$('#p-delve'),beard=$('.mcp-chat-me~.mcp-chat-ai .ec',delve),flick=$('.flick',delve);
let heat=[],lit=[],letters=[],tick=0,seen=false,struck=0,home=0,front=0,due=0;
const sparks=document.createElement('span');sparks.className='sparks';sparks.setAttribute('aria-hidden','true');sparks.innerHTML='<i></i><i></i><i></i>';
// A screen reader gets the phrase whole; the letters are for the eye.
const tinder=()=>{const t=beard.textContent,show=span('','');show.setAttribute('aria-hidden','true');beard.textContent='';beard.classList.add('is-tinder');beard.append(span('ap-sr',t),show);
 letters=[...t].map(c=>{const s=span('cold',c);show.append(s);return s});heat=letters.map(()=>0);lit=letters.map(()=>Infinity);front=home=t.lastIndexOf(' ')+1;$('.chat',delve).append(sparks)};
const paint=(i,h)=>{if(heat[i]===h)return;heat[i]=h;letters[i].className=h?'h'+h:''};
const burn=()=>{const now=performance.now();
 letters.forEach((l,i)=>{if(lit[i]>0&&lit[i]<=now){lit[i]=-1;l.className='';paint(i,4)}else if(lit[i]===-1&&heat[i]&&Math.random()<.42)paint(i,heat[i]-1)});
 if(now>due&&struck&&now>struck){due=now+260+Math.random()*640;front=Math.round((front+Math.random()*11-5.5+letters.length)%letters.length);
  [[0,3],[-1,2],[1,2]].forEach(([d,h])=>{const i=front+d;if(letters[i]&&lit[i]===-1&&heat[i]<h)paint(i,h)})}};
const run=()=>{const on=letters.length&&seen&&!delve.hidden&&!document.hidden&&!still.matches;if(on&&!tick)tick=setInterval(burn,90);if(!on&&tick){clearInterval(tick);tick=0}};
let waiting=0;
const strike=ms=>{clearTimeout(waiting);waiting=setTimeout(()=>{if(delve.hidden||still.matches)return;run();
 const o=sparks.getBoundingClientRect(),a=flick.getBoundingClientRect(),hit=home,b=letters[hit].getBoundingClientRect();
 const x0=a.left+a.width/2-o.left,y0=a.top+a.height/2-o.top,x1=b.left+b.width/2-o.left,y1=b.top+b.height/2-o.top,up=26;
 flick.classList.add('is-struck');
 const T=560,path=[...Array(17)].map((_,i)=>{const t=i/16;return{transform:`translate(${x0+(x1-x0)*t}px,${y0+(y1-y0)*t*t-up*4*t*(1-t)*.8}px)`,opacity:i===16?0:1}});
 $$('i',sparks).forEach((s,k)=>s.animate(path,{duration:T,delay:140+k*34}));
 setTimeout(()=>flick.classList.remove('is-struck'),260);
 const t0=performance.now()+140+T;letters.forEach((l,i)=>{if(lit[i]===-1)paint(i,0);lit[i]=t0+Math.abs(i-hit)*24});struck=t0+1300},ms)};

open.classList.add('is-first');pans.find(p=>!p.hidden).dataset.seen=1;go();addEventListener('hashchange',go);
if(still.matches)return;
tinder();new IntersectionObserver(([e])=>{seen=e.isIntersecting;run();if(seen&&!struck){struck=Infinity;document.fonts.ready.then(()=>strike(900))}},{threshold:.5}).observe(beard);
document.addEventListener('visibilitychange',run);

// ---- Games that talk back: your words cross under your thumb, and drop in when you let go ----
let raf=0,last=0,moved=0;
const turns=$$('.exs li').map((li,i)=>({c:cross(li),li,i,p:0,done:false}));turns.forEach(t=>t.c.put(0));
const frame=now=>{const dt=Math.min(50,now-last||16),vh=innerHeight,rest=now-moved>140;last=now;let busy=false;
 turns.forEach(t=>{if(t.done)return;const y=t.c.to.getBoundingClientRect().bottom,wide=innerWidth>=720?t.i*46:0;
  let to=clamp((vh-44-wide-y)/130);if(rest&&to>0||t.p>.8&&to>.8)to=1;
  const was=t.p;t.p+=(to-t.p)*(1-Math.exp(-dt/(rest?110:55)));if(to===1&&t.p>.996){t.done=true;t.c.put(1);setTimeout(t.c.end,220);return}
  if(Math.abs(t.p-was)>.0005)t.c.put(t.p);
  if(to>0||t.p>.001)busy=true});
 raf=busy?requestAnimationFrame(frame):0;if(!busy)last=0};
const wake=()=>{moved=performance.now();raf||=requestAnimationFrame(frame)};
addEventListener('scroll',wake,{passive:true});addEventListener('resize',()=>{turns.forEach(t=>t.done||t.c.again());wake()});document.fonts.ready.then(()=>turns.forEach(t=>t.done||t.c.again()));wake();
still.addEventListener('change',()=>{if(!still.matches)return;land();turns.forEach(t=>{if(!t.done){t.done=true;t.c.end()}});run();letters.forEach(l=>l.className='')});
})();

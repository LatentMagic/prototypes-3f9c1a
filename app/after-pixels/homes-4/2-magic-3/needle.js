// Name any country: a playable sample of Where. The needle stands as far from the amber square as your country is from the
// hidden one, and points at it. It shows how far and never which way, as the real game does.
// It moves when you do. Left alone it stirs now and then like a real compass, and settles each time within four seconds.
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion: reduce)');

// ---- the way in: at the foot of the page your thumb brings the needle to its mark ----
const way=$('.way');
if(way){let due=0;const set=()=>{due=0;const h=innerHeight,t=way.getBoundingClientRect().top,last=t-(document.documentElement.scrollHeight-h-scrollY),to=Math.max(h*.5,last+24),p=still.matches?1:Math.max(0,Math.min(1,(h*.96-t)/(h*.96-to)));way.style.setProperty('--p',p.toFixed(4));way.classList.toggle('is-there',p===1)};
 ['scroll','resize'].forEach(e=>addEventListener(e,()=>{due||=requestAnimationFrame(set)},{passive:true}));still.addEventListener('change',set);set()}

// ---- the page's start buttons follow the game that is open, when it has a free start ----
const shelf=$('.open .shelf');
if(shelf){const go=()=>{const h=$('.case .pan:not([hidden]) .mcp-btn-main').getAttribute('href');$$('[data-go]').forEach(a=>a.setAttribute('href',h.includes('start.html')?h:'../2-alt/start.html'))};
 new MutationObserver(go).observe(shelf,{subtree:true,attributeFilter:['aria-selected']});go()}

// ---- the needle ----
const f=$('.dl'),far=$('.far',f),el=$('.far-n',f),pan=f.closest('.pan'),LOST=-45;
let a=LOST,v=0,to=LOST,off=1,kicked=0,spin=0,run=0,last=0,seen=false,timer=0;
const draw=()=>el.style.transform=`rotate(${(a+90).toFixed(2)}deg)`;
const step=now=>{const dt=Math.min(now-last,48)||16;last=now;
 if(spin){const t=Math.min(1,(now-spin)/1100);a=-360*(1-(t<.5?4*t*t*t:1-Math.pow(2-2*t,3)/2));v=0;if(t===1)a=spin=0;run=spin?requestAnimationFrame(step):0;return draw()}
 const near=1-off,lost=to===LOST,pull=lost?22:55+90*near,drag=now-kicked>3000?9:lost?1.9:5;
 for(let t=0;t<dt;t+=4){const h=Math.min(4,dt-t)/1000;v+=((to-a)*pull-v*drag)*h;a+=v*h}
 if(Math.abs(v)<.6&&Math.abs(to-a)<.2){a=to;v=0;run=0}else run=document.hidden?0:requestAnimationFrame(step);
 draw()};
const move=k=>{if(still.matches){a=to;v=0;return draw()}v+=k;kicked=performance.now();if(!run){last=kicked;run=requestAnimationFrame(step)}};
const over=()=>f.classList.contains('is-won')||f.classList.contains('is-lost');
const later=()=>{clearTimeout(timer);timer=setTimeout(()=>{if(seen&&!document.hidden&&!pan?.hidden&&!over()&&document.activeElement!==box&&!run)move((Math.random()<.5?-1:1)*(to===LOST?95:26+40*(1-off)));later()},7000+2500*Math.random())};
new IntersectionObserver(([e])=>{const was=seen;seen=e.isIntersecting;if(seen&&!was&&!over())move(to===LOST?130:30)},{threshold:.6}).observe(far);

// ---- the game ----
const box=$('input',f),q=$('.rd-q',f),ans=$('.rd-a',f),no=$('.rd-no',f),[head,sub]=ans.children,live=$('[role=status]',f),fd=$('.fd',f),end=$('.fd-end',f);
const names=WHERE.countries.map(c=>c.split('|')),TRIES=6,left=['No guesses','One guess','Two guesses','Three guesses','Four guesses','Five guesses'];
const norm=t=>t.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().replaceAll('&',' and ').replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim().replace(/^the /,'');
const known=new Map(names.flatMap((c,i)=>c.map(n=>[norm(n),i]))),other=new Map(WHERE.others.flatMap(o=>o.split('|').map((n,_,l)=>[norm(n),l[0]])));
const the=i=>(/^(United|Neth|Phil|Baham|Gambia|Demo|Rep|Central|Mald|Comoros|Dom.* Rep|Marshall|Solomon|Seych)/.test(names[i][0])?'the ':'')+names[i][0],cap=s=>s[0].toUpperCase()+s.slice(1);
const say=km=>km.toLocaleString('en-GB')+'\u00a0km',tag=(n,t)=>{const e=document.createElement(n);e.textContent=t;return e};
// Where a distance stands on the line. The near ones are spread out, because that is where the game is won.
const place=km=>km?.12+.88*Math.log(1+km/60)/Math.log(1+20000/60):.06;
const keep=(s,k,v)=>{try{if(v===undefined)return JSON.parse(s.getItem(k));s.setItem(k,JSON.stringify(v))}catch{return null}};
let round=keep(localStorage,'ap-where')||0,got=keep(sessionStorage,'ap-where')||[],row,busy=false;
if(!got.length&&keep(localStorage,'ap-where-used')){keep(localStorage,'ap-where',++round);keep(localStorage,'ap-where-used',false)}
const deal=()=>{const h=WHERE.hidden[round%WHERE.hidden.length];row={at:h[0],km:h[1].split(' ').map(d=>d*10)}};deal();
const show=p=>[q,ans,no].forEach(x=>x.hidden=x!==p),stand=o=>{off=o;far.style.setProperty('--off',o.toFixed(4))};
const dots=l=>{$$('.far-p',far).forEach(d=>d.remove());l.forEach(x=>{const d=tag('i','');d.className='far-p';d.style.setProperty('--at',place(row.km[x]).toFixed(4));d.style.setProperty('--d',Math.round(90+330*place(row.km[x])));far.append(d)})};
const tried=l=>l.map(x=>[tag('span',`${names[x][0]} ${row.km[x]?say(row.km[x]):'next door'}`),' ']).flat();
const read=(i,quiet)=>{ // the needle and the words for a country already in `got`
 const won=i===row.at,lost=!won&&got.length>=TRIES,km=row.km[i],older=got.filter(x=>x!==i&&x!==row.at),slow=!quiet&&!still.matches;
 f.classList.remove('is-new','is-won','is-lost','is-found');void f.offsetWidth;f.classList.toggle('is-new',!quiet);f.classList.toggle('is-won',won);f.classList.toggle('is-lost',lost);f.classList.add('is-read');
 dots(lost?got:won?older.filter(x=>place(row.km[x])>.17):older);show(ans);box.placeholder='Another country';busy=won||lost;
 head.replaceChildren(tag('mark',cap(the(i))),' ',tag('b',won?'is the one':km?`is ${say(km)} away`:'is next door'));
 sub.replaceChildren(...[tag('span',won?`Found in ${got.length} of ${TRIES}`:`${left[TRIES-got.length]} left`),' ',...tried(older)]);
 const was=off,o=won?0:place(km);far.style.setProperty('--o',(far.clientWidth/100).toFixed(2));stand(o);to=0;if(won&&slow)spin=performance.now(); // on the very spot a compass cannot settle: it goes once round, then stops dead
 move(was===o?40:(o<was?1:-1)*(60+160*Math.abs(o-was)));
 if(!busy){if(!quiet)live.textContent=`${head.textContent}. ${left[TRIES-got.length]} left.`;return}
 // The last guess: the needle comes all the way in and stops. Only then does the square turn round.
 const done=()=>{f.classList.add('is-found');$('#t-where')?.classList.toggle('is-on',won);
  if(lost){head.replaceChildren('It was ',tag('mark',the(row.at)));sub.replaceChildren(tag('span','Six guesses used'),' ',...tried(got));stand(0)}
  fd.hidden=true;end.hidden=false;if(!quiet)head.focus({preventScroll:true})};
 slow?setTimeout(done,won?1120:1700):done()};
const refuse=(...nodes)=>{no.replaceChildren(...nodes);show(no);live.textContent=no.textContent;box.setAttribute('aria-invalid','true');move(110);box.select()};
const pick=(text,l)=>{refuse(text,tag('br',''),...l.flatMap(j=>{const b=tag('button',names[j][0]);b.type='button';b.onclick=()=>{guess(names[j][0]);if(!busy)matchMedia('(pointer:fine)').matches?box.focus():head.focus({preventScroll:true})};return[b,' ']}));live.textContent=`${text} ${l.map(j=>names[j][0]).join(' or ')}${text.endsWith('?')?'':'?'}`};
// The countries a sentence names, in order: the longest name wins, so Papua New Guinea is not Guinea. Short forms count
// inside a sentence only when they cannot be an ordinary word.
const named=(k,map)=>{const w=k.split(' '),out=[];for(let i=0;i<w.length;){let n=Math.min(7,w.length-i);for(;n;n--){const s=w.slice(i,i+n).join(' ');if(map.has(s)&&(s.length>3||/^(uk|usa|uae)$/.test(s)))break}n?(out.push([map.get(w.slice(i,i+n).join(' ')),w.slice(0,i).join(' ')]),i+=n):i++}return out};
const edits=(s,t)=>{let p=Array.from({length:t.length+1},(_,j)=>j);for(let i=1;i<=s.length;i++){const r=[i];for(let j=1;j<=t.length;j++)r[j]=Math.min(p[j]+1,r[j-1]+1,p[j-1]+(s[i-1]!==t[j-1]));p=r}return p[t.length]};
const like=k=>k.length<4?[]:[...new Set([...known].map(([m,j])=>[m.length<4?9:(' '+m+' ').includes(' '+k+' ')?.5:edits(k,m),j]).filter(x=>x[0]<=(k.length<6?1:k.length<9?2:3)).sort((x,y)=>x[0]-y[0]).map(x=>x[1]))].slice(0,2);
const LANDS=/\b(africa|european?|asian?|america|oceania|antarctica|continent)\b/;
const guess=t=>{if(busy)return;const k=norm(t);if(!k)return box.focus();
 // The last thing said counts first: "It touches Germany. Austria" is a guess at Austria.
 let i=known.get(k)??known.get(norm(t.split(/[.,;:!?…]+/).filter(x=>x.trim()).at(-1)||''));
 if(i===undefined&&!other.has(k)){ // said in your own words: the one country you plainly mean
  let l=named(k,known);const fresh=l.filter(x=>!got.includes(x[0]));if(fresh.length)l=fresh;
  const cue=l.filter(x=>/\b(try|guess|say|go with|go for|how about|what about|is it|maybe)( the)?$/.test(x[1]));if(cue.length)l=cue.slice(-1);
  const set=[...new Set(l.map(x=>x[0]))];if(set.length>1)return pick('Which one first?',set.slice(0,3));i=set[0]}
 if(i===undefined){
  const o=other.get(k)||named(k,other)[0]?.[0];if(o)return refuse(o,' isn’t in this game, which uses the 193 countries of the United Nations.');
  const few=k.split(' ').length<4,part=()=>[...new Set(k.split(' ').filter(w=>w.length>4).flatMap(w=>[...known].filter(([m])=>m.length>4&&edits(w,m)===1).map(x=>x[1])))].slice(0,2);
  let near=LANDS.test(k)?[]:few?like(k):[];if(!near.length&&!LANDS.test(k))near=part();
  if(near.length)return pick('Did you mean',near);
  return few&&!LANDS.test(k)?refuse('No country called ',tag('mark',t.trim().slice(0,30)),' here.'):refuse('That’s one for the real game. Here, name a country.')}
 if(got.includes(i))return refuse('You’ve tried ',tag('mark',the(i)),'. It’s ',row.km[i]?say(row.km[i])+' away.':'next door.');
 box.removeAttribute('aria-invalid');box.value='';got.push(i);keep(sessionStorage,'ap-where',got);keep(localStorage,'ap-where-used',true);read(i)};
f.addEventListener('submit',e=>{e.preventDefault();guess(box.value)});
box.addEventListener('input',()=>move(a<to?38:-38)); // it feels every letter
$('[data-again]',f).addEventListener('click',()=>{got=[];busy=false;round++;keep(sessionStorage,'ap-where',got);keep(localStorage,'ap-where',round);keep(localStorage,'ap-where-used',false);deal();
 dots([]);f.classList.remove('is-found','is-new','is-read','is-won','is-lost');$('#t-where')?.classList.remove('is-on');fd.hidden=false;end.hidden=true;box.placeholder='Name any country';box.removeAttribute('aria-invalid');show(q);stand(1);to=LOST;move(-160);
 live.textContent='';matchMedia('(pointer:fine)').matches?box.focus({preventScroll:true}):q.focus({preventScroll:true})});
if(got.length)read(got.at(-1),true); // coming back to the page finds it as it was left
later();
// The iPhone keyboard takes half the screen. Once it has opened, keep the needle, its answer and the box in what is left.
const vv=window.visualViewport;let wait=0;
vv?.addEventListener('resize',()=>{clearTimeout(wait);wait=setTimeout(()=>{if(document.activeElement!==box)return;const t=far.getBoundingClientRect().top-vv.offsetTop,b=box.getBoundingClientRect().bottom-vv.offsetTop;
 if(t<68||b>vv.height-8)scrollBy({top:t-76,behavior:still.matches?'auto':'smooth'})},160)});
})();

// The shop, magic: the shelf, the chosen cover's shapes crossing to the answer, and the week dealing its days.
// Without this script every chat stands finished and the week still reaches every game.
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion: reduce)');
const open=$('.open'),shelf=$('.shelf'),tabs=$$('[role=tab]'),layer=document.createElement('div');layer.className='fly';layer.setAttribute('aria-hidden','true');open.append(layer);
const TIME=560,STEP=24,ART='cubic-bezier(.45,0,.2,1)';

// ---- the crossing ----
// The shapes that leave each cover, each with the places it becomes, counted along the answer's `.to`. Salvage's second hit is a dive: it lands on E1 and runs to G1.
const LEAVE={delve:{'.ga-d-fl.r':[0]},guess:{'.ga-w1':[0],'.ga-w2':[1],'.ga-w3':[2]},accuse:{'.ga-m-ring':[0]},where:{'.ga-wh-ans':[0]},salvage:{'.ga-sv-h1':[0],'.ga-sv-h2':[1,2,3]},
 chain:{'.ga-ch-1':[0],'.ga-ch-2':[1],'.ga-ch-3':[2],'.ga-ch-4':[3],'.ga-ch-5':[4]},common:{'.ga-cm-1':[0],'.ga-cm-2':[1],'.ga-cm-3':[2],'.ga-cm-4':[3]}};
const CUT={'.ga-cm-3':'polygon(50% 7%,50% 7%,100% 93%,0% 93%)','.ga-cm-4':'polygon(50% 0%,100% 50%,50% 100%,0% 50%)'},FULL='polygon(0% 0%,100% 0%,100% 100%,0% 100%)';
// The platform's art curve, worked out here so a shape can swing out a little on its way, and be full size before it is halfway.
const art=x=>{if(x<=0)return 0;if(x>=1)return 1;let a=0,b=1,u;for(let i=0;i<16;i++){u=(a+b)/2;const v=1-u;(3*v*v*u*.45+3*v*u*u*.2+u*u*u<x)?a=u:b=u}return u*u*(3-2*u)};
const steps=[...Array(29)].map((_,i)=>i/28),px=v=>parseFloat(v)||0;

class Shape{
 constructor(sel,cover,to){this.src=$(sel,cover);this.to=to;this.sel=sel;
  const c=getComputedStyle(to[0]);this.look={fill:c.backgroundColor,edge:px(c.borderTopWidth),line:c.borderTopColor,round:c.borderRadius,ink:c.color}}
 // Off the cover as it looks this instant, which may be part-way into a pose, and onto its place.
 go(i){const s=this.src,c=getComputedStyle(s),v=n=>c.getPropertyValue(n).trim(),o=open.getBoundingClientRect(),a=s.getBoundingClientRect(),fire=this.sel==='.ga-d-fl.r',all=this.to.map(e=>{const r=e.getBoundingClientRect(),n=fire?e.offsetWidth:0;return n?new DOMRect(r.x+(r.width-n)/2,r.y+(r.height-n)/2,n,n):r}),b=all[0],end=all.at(-1),look=this.look,sel=this.sel;
  const turns=sel.startsWith('.ga-cm'),wide=px(c.width),size=wide*(turns?1:a.width/wide),h=b.height,w=end.right-b.left,k=size/h;
  const ring=sel==='.ga-m-ring',hollow=ring||sel==='.ga-w3'||s.classList.contains('ga-ch-o');
  const line=ring?c.borderTopColor:hollow?c.boxShadow.match(/^(.*?\)) /)?.[1]||look.line:look.line,edge=hollow?(ring?px(c.borderTopWidth)*size/wide:Math.max(1.33,px(c.boxShadow.match(/([\d.]+)px inset$/)?.[1])))/k:0;
  // Out: the shape itself, moved and scaled. In: its form, which holds until it is nearly there.
  const out=document.createElement('i'),form=document.createElement('b'),delay=i*STEP,time={duration:TIME,delay,fill:'both'};
  out.style.cssText=`left:${b.left-o.left}px;top:${b.top-o.top}px;width:${w}px;height:${h}px;transform-origin:${h/2}px 50%`;
  // A shape is centred on its place's height; a wide place opens from the middle, a dive from its first square.
  const dive=all.length>1,mid=dive?b.left+h/2:b.left+w/2;if(!dive){form.style.marginInline='auto';out.style.transformOrigin='50% 50%'}
  if(dive)form.style.setProperty('--cell',`${b.width}px`),form.style.setProperty('--next',`${all[1].left-b.left}px`),form.className='dive';if(fire)form.className='fire';
  out.append(form);layer.append(out);
  const dx=a.left+a.width/2-mid,dy=a.top+a.height/2-b.top-h/2;
  this.move=out.animate(steps.map(t=>{const grow=art(t/.62);return{transform:`translate(${dx*(1-art(t*1.12-.12))}px,${dy*(1-art(t))}px) scale(${(k+(1-k)*grow)*(fire?1+.9*Math.sin(Math.PI*art(t)):1)})`}}),time);
  const fill=hollow?'transparent':c.backgroundColor,own=turns?v('--c'):fill,round=/fl|cm-1$|sv/.test(sel)?fire?'50%':h/2+'px':ring?'99px':look.round,cut=CUT[sel];
  const from={width:h+'px',backgroundColor:own,boxShadow:`inset 0 0 0 ${edge}px ${line}`,borderRadius:round,...cut&&{clipPath:cut}},land={width:w+'px',backgroundColor:own,boxShadow:`inset 0 0 0 ${look.edge}px ${look.line}`,borderRadius:look.round,...cut&&{clipPath:FULL}};
  if(!hollow)from.boxShadow=`inset 0 0 0 0px ${look.line}`;
  form.animate([{...from,backgroundColor:fill},{...from,offset:.22},{...from,offset:.58,easing:ART},land],time);
  // The new colour comes quickly, as it touches down, so it never turns to mud on the way.
  form.animate({backgroundColor:[own,look.fill]},{duration:60,delay:delay+TIME*.76,fill:'forwards'});
  // As its shape slides in behind it, a word takes its new ink and the outline that held the place goes.
  this.ink=this.to.map(e=>e.animate([{},{color:look.ink,borderColor:'transparent',boxShadow:'none'}],{duration:60,delay:delay+TIME*.76,fill:'forwards'}));
  this.el=out;s.style.visibility='hidden';
  // And the cover makes itself whole again while they land.
  this.grow=s.animate([{scale:0,visibility:'visible'},{scale:1,visibility:'visible'}],{duration:400,delay:TIME*.8,easing:ART});this.grow.onfinish=()=>s.style.visibility='';
  return this.move.finished.then(()=>this.land(),()=>{})}
 land(){this.to.forEach(e=>e.classList.add('is-here'));this.ink?.forEach(x=>x.cancel());this.el?.remove();this.el=this.ink=null}
 // Another game was picked: whatever is in the air goes, and the cover is whole.
 drop(){this.grow?.cancel();this.src.style.visibility='';if(this.el){const e=this.el;this.el=null;this.move.cancel();e.remove()}this.ink?.forEach(x=>x.cancel());this.ink=null;this.to.forEach(e=>e.classList.remove('is-here'))}
}
// How each place looks once it is filled is read while the answers stand finished.
const root=document.documentElement,games={};root.classList.remove('mo');
tabs.forEach(t=>{const g=t.id.slice(2),pan=$('#p-'+g),places=$$('.to',pan);games[g]={t,pan,shapes:Object.entries(LEAVE[g]).map(([s,n])=>new Shape(s,t,n.map(i=>places[i])))}});
root.classList.toggle('mo',!still.matches);
const send=g=>{const k=games[g];if(still.matches)return;k.pan.classList.add('is-on');k.shapes.forEach((s,i)=>s.go(i))};
const drop=g=>{games[g].pan.classList.remove('is-on');games[g].shapes.forEach(s=>s.drop())};

// ---- the shelf ----
let was;
const pick=(t,o={})=>{const g=t.id.slice(2);if(g===was)return;
 tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;games[x.id.slice(2)].pan.hidden=!on});
 open.className='open g-'+g;const to=$('.mcp-btn',games[g].pan).getAttribute('href');$$('[data-start]').forEach(a=>a.href=to.includes('start.html')?to:'../2-alt/start.html');
 if(was)drop(was);if(!o.wait)send(g);was=g;
 if(o.user){see.disconnect();clearTimeout(go);history.replaceState(null,'','#'+g)}if(o.focus)t.focus()};
tabs.forEach((t,i)=>{t.addEventListener('click',()=>pick(t,{user:true}));t.addEventListener('keydown',e=>{const n=tabs.length,j={ArrowRight:(i+1)%n,ArrowLeft:(i+n-1)%n,Home:0,End:n-1}[e.key];if(j===undefined)return;e.preventDefault();pick(tabs[j],{user:true,focus:true})})});
const named=()=>document.getElementById('t-'+location.hash.slice(1));
addEventListener('hashchange',()=>{const t=named();if(t)pick(t,{user:true})});

// On arrival the first cover does it by itself, once its picture and the place it lands are both on the screen.
const first=named()||tabs[0],seen=new Set;let go;
const see=new IntersectionObserver(es=>{es.forEach(e=>seen[e.isIntersecting?'add':'delete'](e.target));clearTimeout(go);if(seen.size===2)go=setTimeout(()=>{see.disconnect();if(was===first.id.slice(2))send(was)},600)},{threshold:.4});
pick(first,{wait:true});[$('.cv',first),games[was].shapes[0].to[0].parentNode].forEach(e=>see.observe(e));

// ---- always alive: the shelf plays one cover at a time, each in its own way ----
const turns=['common','accuse','where','chain','delve','salvage','guess'];let n=0,inView=false;
new IntersectionObserver(([e])=>inView=e.isIntersecting).observe(shelf);
const hover=matchMedia('(hover: hover)');
setInterval(()=>{if(still.matches||!inView||document.hidden||layer.firstChild||seen.size===2&&!$('.pan.is-on')||shelf.querySelector(':focus-visible')||hover.matches&&shelf.matches(':hover'))return;
 let g=turns[n++%turns.length];if(g===was)g=turns[n++%turns.length];const t=games[g].t;t.classList.add('is-on');setTimeout(()=>t.classList.remove('is-on'),1000)},2200);

// ---- the week: a row that has come fully into view deals out its days, once, and gathers them only out of sight ----
const deal=new IntersectionObserver(es=>es.forEach(e=>{if(e.intersectionRatio>.98)e.target.classList.add('is-dealt');else if(!e.isIntersecting&&e.boundingClientRect.top>0)e.target.classList.remove('is-dealt')}),{threshold:[0,1]});
$$('.week li.wr').forEach(r=>deal.observe(r));

// Motion turned off or on while the page is open.
still.addEventListener('change',()=>{root.classList.toggle('mo',!still.matches);drop(was);if(!still.matches)send(was)});
})();

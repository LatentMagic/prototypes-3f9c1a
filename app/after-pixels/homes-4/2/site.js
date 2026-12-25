// The shop: the game list, the chat that plays its last exchange, and the start page. Everything here is an extra:
// without it every page still reads, each chat stands finished, and the footer reaches every game.
(()=>{
const $$=(s,r=document)=>[...r.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion: reduce)');
// ---- a chat being played ----
// The turns marked data-play keep their room while they wait, so nothing on the page moves when they arrive.
const words=el=>{let i=0;const walk=n=>[...n.childNodes].forEach(c=>{
  if(c.nodeType===1)return c.matches('.mcp-cb')||walk(c);
  if(c.nodeType!==3||!c.data.trim())return;
  const f=document.createDocumentFragment();c.data.split(/(\s+)/).forEach(w=>{if(!w.trim())return f.append(w);const s=document.createElement('span');s.className='wd';s.style.setProperty('--i',i++);s.textContent=w;f.append(s)});c.replaceWith(f)});
 walk(el);return i};
class Win{
 constructor(el){this.el=el;this.box=el.querySelector('.win-t');this.comp=el.querySelector('.mcp-chat-comp');this.ctl=el.querySelector('[data-ctl]');
  this.turns=$$('[data-play]',el);this.ph=this.box.innerHTML;this.run=0;this.paused=false;this.state='idle';
  this.turns.filter(t=>t.matches('.mcp-chat-ai')).forEach(t=>{const roll=!!t.querySelector('.mcp-cb-roll'),n=words(t),b=roll?1300:0,mark=t.querySelector('.ec .wd');
   t.style.setProperty('--b',b+'ms');t.style.setProperty('--e',b+n*26+200+'ms');t.lit=mark?b+26*mark.style.getPropertyValue('--i'):b;t.long=b+n*26+700});
  this.ctl.hidden=still.matches;
  this.ctl.addEventListener('click',()=>{if(this.state==='playing')this.hold(!this.paused);else this.play()});
  if(!still.matches)this.reset();this.label()}
 label(){const t=this.state==='done'?'Play again':this.paused?'Play':'Pause';this.ctl.querySelector('.win-bt').textContent=t;this.ctl.classList.toggle('is-done',this.state==='done'||this.paused);this.ctl.style.visibility=this.state==='idle'?'hidden':''}
 reset(){this.el.classList.add('is-busy');this.el.classList.remove('is-echo','is-held');this.turns.forEach(t=>{t.classList.add('is-wait');t.classList.remove('is-in')});this.empty()}
 empty(){this.box.innerHTML=this.ph;this.comp.style.marginTop='';this.comp.classList.remove('is-lit')}
 // A long line makes the box grow upwards, over the room the answer will take, so the page below stays put.
 fit(){this.comp.style.marginTop='';const extra=this.comp.offsetHeight-this.one;if(extra>0)this.comp.style.marginTop=-extra+'px'}
 hold(p){this.paused=p;this.el.classList.toggle('is-held',p);this.label()}
 async wait(ms,run){let left=ms;while(left>0){await new Promise(r=>setTimeout(r,Math.min(left,60)));if(run!==this.run)throw 0;if(!this.paused&&!document.hidden)left-=60}}
 stop(){this.run++;this.state='idle';this.paused=false}
 async play(){const run=++this.run;this.paused=false;this.state='playing';this.reset();this.label();this.one=this.comp.offsetHeight;
  try{await this.wait(2200,run);
   for(const t of this.turns){
    if(t.matches('.mcp-chat-me')){const s=t.querySelector('.w').textContent;this.comp.classList.add('is-lit');
     for(let i=1;i<=s.length;i++){this.box.textContent=s.slice(0,i);this.box.insertAdjacentHTML('beforeend','<span class="car"></span>');this.fit();await this.wait(/[.?,…]/.test(s[i-1])?240:32,run)}
     await this.wait(520,run);this.empty()}
    else await this.wait(620,run);
    t.classList.remove('is-wait');t.classList.add('is-in');
    if(t.long){await this.wait(t.lit,run);this.el.classList.add('is-echo');await this.wait(t.long-t.lit,run)}else await this.wait(260,run)}
   this.state='done';this.el.classList.remove('is-busy','is-echo');this.label()}catch(e){if(e!==0)throw e}}
}
const wins=new Map($$('[data-win]').map(e=>[e,new Win(e)]));
const seen=new IntersectionObserver(es=>es.forEach(e=>{const w=wins.get(e.target);if(e.isIntersecting&&w.state==='idle'&&!still.matches)w.play()}),{threshold:.4});
wins.forEach((w,e)=>seen.observe(e));
// ---- films: play while in view, unless motion is off or you paused it ----
$$('[data-film]').forEach(v=>{const b=v.closest('.film').querySelector('[data-film-ctl]');let held=still.matches;
 const lab=()=>{b.classList.toggle('is-done',v.paused);b.querySelector('.win-bt').textContent=v.paused?'Play':'Pause'};
 v.addEventListener('play',lab);v.addEventListener('pause',lab);b.addEventListener('click',()=>{if(v.paused){held=false;v.play()}else{held=true;v.pause()}});
 new IntersectionObserver(([e])=>{if(!e.isIntersecting)v.pause();else if(!held)v.play().catch(()=>{})},{threshold:.4}).observe(v)});
// ---- the list of games ----
const tabs=$$('[role=tab]');
if(tabs.length){
 const pick=(t,o={})=>{tabs.forEach(x=>{const on=x===t,p=document.getElementById(x.getAttribute('aria-controls')),w=wins.get(p.querySelector('[data-win]'));
   x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;p.hidden=!on;if(!on)w.stop();else if(!still.matches&&!o.quiet)w.play();
   if(on){const to=p.querySelector('.det-a .mcp-btn').getAttribute('href');$$('[data-start]').forEach(a=>a.href=to.startsWith('start')?to:'start.html')}});
  if(!o.quiet)history.replaceState(null,'','#'+t.id.slice(2));if(o.focus)t.focus()};
 tabs.forEach((t,i)=>{t.addEventListener('click',()=>pick(t));t.addEventListener('keydown',e=>{const n=tabs.length,wide=innerWidth>=1024,row=innerWidth<640?4:n;
   const d={ArrowRight:1,ArrowLeft:-1,ArrowDown:wide?1:row,ArrowUp:wide?-1:-row}[e.key];let j=d?(i+d+n)%n:e.key==='Home'?0:e.key==='End'?n-1:-1;if(j<0)return;e.preventDefault();pick(tabs[j],{focus:true})})});
 const from=()=>{const t=document.getElementById('t-'+location.hash.slice(1));if(t)pick(t,{quiet:true})};from();addEventListener('hashchange',from);
}
// ---- the game you came from, carried to the Pass and to How to start ----
const q=new URLSearchParams(location.search),g=q.get('game'),row=g&&document.querySelector(`[data-row="${CSS.escape(g)}"]`);
if(row&&!row.closest('.is-free')&&g!=='delve'){row.classList.add('is-you');const p=document.querySelector('[data-for]');p.textContent=`${row.querySelector('a').textContent} comes with the Pass.`;p.hidden=false}
const go=document.querySelector('.go');
if(go){
 const show=(s,on)=>$$(s,go).forEach(e=>e.hidden=!on(e)),card=g&&go.querySelector(`[data-g="${CSS.escape(g)}"]`);
 if(card){card.hidden=false;card.parentNode.classList.add('is-set');go.querySelector('[data-h]').textContent=`Start playing ${card.querySelector('b').textContent}.`;show('[data-line]',e=>e.dataset.line===g);
  go.querySelector('[data-after]').textContent=g==='delve'?'The story opens in the chat. Pick a hero, and the first move is yours.':'It opens in the chat, and the first move is yours.';
  // Sign-up already ends on How to start. Carrying the game lets it end on this same page.
  $$('[data-up]').forEach(a=>a.search='?game='+encodeURIComponent(g))}
 if(card&&/With the Pass/.test(card.textContent)){go.querySelector('[data-pass]').hidden=false;go.querySelector('[data-h2]').textContent='Four steps, and you only do the first three once.'}
 const app=()=>{const v=go.querySelector('[name=app]:checked').value;show('[data-app]',e=>e.dataset.app===v);show('[data-film-for]',e=>e.dataset.filmFor.split(' ').includes(v))};
 $$('[name=app]',go).forEach(i=>i.addEventListener('change',app));app();
 $$('[data-copy]',go).forEach(b=>b.addEventListener('click',async()=>{let t='Copied';try{await navigator.clipboard.writeText(b.dataset.copy)}catch{t='Select it';getSelection().selectAllChildren(b.previousElementSibling)}
  b.textContent=t;b.nextElementSibling.textContent=t==='Copied'?t:'Copy didn’t work. The text is selected, so you can copy it yourself.';setTimeout(()=>b.textContent='Copy',2000)}))
}
})();

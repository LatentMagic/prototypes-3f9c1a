// The shop: the games on the shelf, the answer arriving, and the start page. Without it every page still reads,
// each chat stands finished, and the week reaches every game.
(()=>{
const $$=(s,r=document)=>[...r.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion: reduce)');
// ---- an answer arriving, once for each game you pick: the die or the board, then the words ----
const words=el=>{let i=0;const walk=n=>[...n.childNodes].forEach(c=>{
  if(c.nodeType===1)return walk(c);
  if(!c.data.trim())return;
  const f=document.createDocumentFragment();c.data.split(/(\s+)/).forEach(w=>{if(!w.trim())return f.append(w);const s=document.createElement('span');s.className='w1';s.style.setProperty('--i',i++);s.textContent=w;f.append(s)});c.replaceWith(f)});
 walk(el)};
const open=document.querySelector('.open'),pans=$$('.case .pan');
const play=p=>{open.classList.remove('is-first');pans.forEach(x=>x.classList.remove('is-in'));if(still.matches||p.dataset.seen)return;
 const a=p.querySelector('.mcp-chat-me~.mcp-chat-ai');$$(':scope > p:not(.mcp-cb)',a).forEach(words);
 p.dataset.seen=1;p.style.setProperty('--b',a.querySelector('.mcp-cb-roll')?'500ms':'300ms');p.classList.add('is-in')};
// ---- the shelf ----
const tabs=$$('[role=tab]');
if(tabs.length){
 const pick=(t,o={})=>{tabs.forEach(x=>{const on=x===t,p=document.getElementById(x.getAttribute('aria-controls'));
   x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;p.hidden=!on;
   if(on){const g=x.id.slice(2),to=p.querySelector('.mcp-btn').getAttribute('href');open.className='open is-first g-'+g;$$('[data-start]').forEach(a=>a.href=to.startsWith('start')?to:'start.html');if(o.quiet)p.dataset.seen=1;else play(p)}});
  if(!o.quiet)history.replaceState(null,'','#'+t.id.slice(2));if(o.focus)t.focus()};
 tabs.forEach((t,i)=>{t.addEventListener('click',()=>pick(t));t.addEventListener('keydown',e=>{const n=tabs.length,j={ArrowRight:(i+1)%n,ArrowLeft:(i+n-1)%n,Home:0,End:n-1}[e.key];if(j===undefined)return;e.preventDefault();pick(tabs[j],{focus:true})})});
 const from=()=>{const t=document.getElementById('t-'+location.hash.slice(1));if(t)pick(t,{quiet:true})};open.classList.add('is-first');pans.find(p=>!p.hidden).dataset.seen=1;from();addEventListener('hashchange',from);
}
// ---- films: play while in view, unless motion is off or you paused it ----
$$('[data-film]').forEach(v=>{const b=v.closest('.film').querySelector('[data-film-ctl]');let held=still.matches;
 const lab=()=>{b.classList.toggle('is-done',v.paused);b.querySelector('.win-bt').textContent=v.paused?'Play':'Pause'};
 v.addEventListener('play',lab);v.addEventListener('pause',lab);b.addEventListener('click',()=>{if(v.paused){held=false;v.play()}else{held=true;v.pause()}});
 new IntersectionObserver(([e])=>{if(!e.isIntersecting)v.pause();else if(!held)v.play().catch(()=>{})},{threshold:.4}).observe(v)});
// ---- the game you came from, carried to the Pass and to How to start ----
const g=new URLSearchParams(location.search).get('game'),row=g&&document.querySelector(`.ps [data-row="${CSS.escape(g)}"]`),run=document.querySelector('.ps .is-run');
if(row&&row!==run){run.classList.remove('is-run');row.classList.add('is-run');row.querySelector('.wd').append(run.querySelector('.wd b'));
 row.closest('.ps').className='ps g-'+g;if(g!=='accuse')document.querySelector('.ps h1').textContent=`${row.querySelector('.wt').firstChild.data} and every other game, £3\u00a0a\u00a0month`}
const go=document.querySelector('.go');
if(go){
 const show=(s,on)=>$$(s,go).forEach(e=>e.hidden=!on(e)),card=g&&go.querySelector(`[data-g="${CSS.escape(g)}"]`);
 if(card){card.hidden=false;card.parentNode.classList.add('is-set');go.querySelector('[data-h]').textContent=`Start playing ${card.querySelector('b').textContent}`;show('[data-line]',e=>e.dataset.line===g);
  // Sign-up already ends on How to start. Carrying the game lets it end on this same page.
  $$('[data-up]').forEach(a=>a.search='?game='+encodeURIComponent(g))}
 if(card&&/With the Pass/.test(card.textContent))go.querySelector('[data-pass]').hidden=false;
 const app=()=>{const v=go.querySelector('[name=app]:checked')?.value||'';show('[data-app]',e=>e.dataset.app===v);show('[data-film-for]',e=>e.dataset.filmFor.split(' ').includes(v))};
 $$('[name=app]',go).forEach(i=>i.addEventListener('change',app));app();
 $$('[data-copy]',go).forEach(b=>b.addEventListener('click',async()=>{let t='Copied';try{await navigator.clipboard.writeText(b.dataset.copy)}catch{t='Select it';getSelection().selectAllChildren(b.previousElementSibling)}
  b.textContent=t;b.nextElementSibling.textContent=t==='Copied'?t:'Copy didn’t work. The text is selected, so you can copy it yourself.';setTimeout(()=>b.textContent='Copy',2000)}))
}
})();

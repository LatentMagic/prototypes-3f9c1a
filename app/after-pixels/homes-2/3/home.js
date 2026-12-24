(function(){
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion: reduce)');
/* game art answers hover, focus and a finger held down, as on Discover */
$$('.index a').forEach(a=>{const on=()=>a.classList.add('on'),off=()=>a.classList.remove('on');
 a.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')on()});a.addEventListener('pointerdown',on);
 ['pointerup','pointercancel','pointerleave','blur'].forEach(t=>a.addEventListener(t,off));a.addEventListener('focus',()=>{if(a.matches(':focus-visible'))on()})});

/* the phone's menu closes once used, and on Escape */
const menu=$('#menu');
$$('a',menu).forEach(a=>a.addEventListener('click',()=>{menu.open=false}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;$('summary',menu).focus()}});
document.addEventListener('pointerdown',e=>{if(menu.open&&!menu.contains(e.target))menu.open=false});

/* Guess: an invented edition, scored as the game scores */
const ANSWER='CHAIR', board=$('#board'), rows=$$('.row',board), input=$('#word'), verdict=$('#verdict'), stage=$('#guess');
const guesses=[['SPRAY',score('SPRAY')],['GUARD',score('GUARD')]];
let over=false, won=false, busy=false, played=false;
function score(w){const m=Array(5).fill('miss'), left=ANSWER.split('');
 for(let i=0;i<5;i++)if(w[i]===ANSWER[i]){m[i]='hit';left[i]=null}
 for(let i=0;i<5;i++)if(m[i]!=='hit'){const j=left.indexOf(w[i]);if(j>-1){m[i]='near';left[j]=null}}
 return m}
const join=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
function say(w,m){const pick=k=>[...new Set([...w].filter((c,i)=>m[i]===k))];
 const hit=pick('hit'), near=pick('near').filter(c=>!hit.includes(c)), out=[];
 if(hit.length)out.push(join(hit)+(hit.length>1?' are in place.':' is in its place.'));
 if(near.length)out.push(join(near)+(near.length>1?' are':' is')+' in the word.');
 return out.join(' ')||'None of those letters are in the word.'}
function draft(){if(over||busy)return;const v=input.value;
 $$('.t',rows[guesses.length]).forEach((t,i)=>{t.textContent=v[i]||'';t.classList.toggle('is-typed',!!v[i])})}
input.addEventListener('input',()=>{input.value=input.value.replace(/[^a-z]/gi,'').slice(0,5).toUpperCase();$('#try').hidden=!!input.value;draft()});
/* not a dictionary: it turns away what is plainly no word, and a turned-away word costs nothing */
const noword=w=>!/[AEIOUY]/.test(w)||/(.)\1\1/.test(w)||/[^AEIOUY]{5}/.test(w);
function guess(w){
 if(over||busy)return;
 if(w.length!==5){verdict.textContent='A word needs five letters.';input.focus();return}
 if(noword(w)){verdict.textContent='That isn’t a word I know. It costs nothing.';input.select();return}
 if(guesses.some(g=>g[0]===w)){verdict.textContent='You’ve said that one. It costs nothing.';return}
 busy=true;$('#said').textContent=w[0]+w.slice(1).toLowerCase();verdict.textContent='';
 const m=score(w), cells=$$('.t',rows[guesses.length]), gap=still.matches?0:90;
 const show=(t,i)=>{t.textContent=w[i];t.className='t is-'+m[i]};
 cells.forEach((t,i)=>{t.textContent=w[i];
  if(!gap){show(t,i);return}
  setTimeout(()=>{t.classList.add('flip');setTimeout(()=>show(t,i),140)},i*gap)});
 setTimeout(()=>{guesses.push([w,m]);played=true;busy=false;input.value='';
  won=w===ANSWER;over=won||guesses.length===6;
  verdict.textContent=won?`${ANSWER}, in ${guesses.length} of 6. There’s a new word every day.`:over?`The word was ${ANSWER}. There’s a new one every day.`:say(w,m)+' Your turn.';
  board.setAttribute('aria-label','The word board. Guesses made: '+guesses.map(g=>g[0]).join(', ')+'.');
  if(over){stage.classList.add('over');const a=$('#after');a.hidden=false;$('a',a).focus({preventScroll:true})}
  keep();later()},gap?gap*4+300:0);
}
$('#talk').addEventListener('submit',e=>{e.preventDefault();guess(input.value)});
$('#try').addEventListener('click',e=>{const b=e.currentTarget;b.hidden=true;input.value='';guess(b.dataset.word)});

/* what is kept: a sample player's few days, with today yours to fill */
function keep(){
 const today=won?'won now':over?'lost now':'now';
 const run=$('#run');run.innerHTML='';
 ['lost','','won','won','won','won',today].forEach(m=>{const i=document.createElement('i');i.className=m;run.appendChild(i)});
 const n=won?5:over?0:4;
 $('#s-n').textContent=n;
 run.setAttribute('aria-label','The last seven days: a run of four days completed, today '+(won?'completed':over?'failed':'not yet played')+'.');
 $('#k-day').textContent=n+' of 7 days.';
 const three=won&&guesses.length<=3;
 $('#ach .badge').classList.toggle('todo',!three);
 $('#k-ach').textContent=three?'Earned just now, on this page.':'Win in three guesses.';
}
/* on a phone the tries still to come are thin, so the word box stays on the first screen */
function later(){rows.forEach((r,i)=>r.classList.toggle('later',i>Math.max(2,over?guesses.length-1:guesses.length)))}
keep();later();

/* the adventure's first room: the cover's door opens into it, and a line said changes what you see */
const view=$('#view'), out=$('#outcome');
new IntersectionObserver((es,o)=>{if(!es[0].isIntersecting)return;o.disconnect();view.classList.add('open')},{threshold:.6}).observe(view);
let hook=false;
$$('[data-move]').forEach(b=>b.addEventListener('click',()=>{
 $$('[data-move]').forEach(x=>x.setAttribute('aria-pressed',x===b));
 view.classList.add('open');
 const cave=b.dataset.move==='cave';
 view.classList.toggle('cave-in',cave);
 $('.roost').alt=cave?'':$('.roost').dataset.alt;
 if(cave){out.innerHTML='<p><b>The cave is your way up.</b>What’s at the top is for you to find.<br><a class="mcp-btn mcp-btn-main" href="#start">Start free and go in</a></p>'}
 else{out.innerHTML='<p><svg class="die" viewBox="0 0 36 40" aria-hidden="true"><path d="M18 0L36 10V30L18 40L0 30V10Z" fill="#4CC38A"/><text x="18" y="25.5" text-anchor="middle" font-weight="700" font-size="15" fill="#08140E">14</text></svg><b>You rolled 14. Success.</b>Wedged in the wrack, half buried, is a boat-hook from the galley’s last visit. You work it loose.<br><a class="kept-link" href="#kept">It’s in Halvard’s pack</a></p>';
  if(!hook){hook=true;const s=$('#k-slot');s.className='got';$('.lb',s).textContent='Boat-hook'}}
 if(innerWidth<1000)view.scrollIntoView({block:'nearest'});
}));
$('.roost').dataset.alt=$('.roost').alt;
/* puzzles: one at a time. Picking one says its line, and its cover opens from its own pieces */
const tiles=$$('.tile'), picks=$$('[data-pick]'), daily=$('#daily');
let timer;
function open(t,on){t.classList.toggle('open',on)}
function pick(id){clearTimeout(timer);
 tiles.forEach(t=>{const on=t.id===id;t.classList.toggle('on',on);open(t,false)});
 picks.forEach(p=>p.setAttribute('aria-pressed',p.dataset.pick===id));
 const t=document.getElementById(id);
 if(still.matches)open(t,true);else timer=setTimeout(()=>open(t,true),260)}
daily.classList.add('js');
$('#t-accuse').classList.add('on');
picks.forEach(p=>p.addEventListener('click',()=>{touched=true;pick(p.dataset.pick)}));
/* the first one opens by itself, once, when the board is in view */
let touched=false;
new IntersectionObserver((es,o)=>{if(!es[0].isIntersecting)return;o.disconnect();if(!touched&&!$('.tile.open'))pick('t-accuse')},{threshold:.15}).observe($('.grid'));
/* the first screen's covers land on their own puzzle */
$$('.index a[href="#delve"]').forEach(a=>a.addEventListener('click',()=>{view.classList.remove('open','cave-in');setTimeout(()=>view.classList.add('open'),still.matches?0:700)}));
$$('.index a[href^="#t-"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();touched=true;const id=a.getAttribute('href').slice(1);
 daily.scrollIntoView();if(innerWidth<1000)$('.grid').scrollIntoView();pick(id);$('[data-pick="'+id+'"]').focus({preventScroll:true})}));

$('#copy').addEventListener('click',()=>{const note=$('#copied');
 const no=()=>{note.textContent='Copying was blocked. Type “Play After Pixels” in your AI app.'};
 if(!navigator.clipboard)return no();
 navigator.clipboard.writeText('Play After Pixels').then(()=>{note.textContent='Copied. Now paste it into your AI chat.'},no)});

$$('[data-video]').forEach(b=>b.addEventListener('click',()=>{
 const v=document.createElement('video');v.src=b.dataset.video;v.controls=true;v.playsInline=true;v.poster=$('img',b).src;v.setAttribute('aria-label',b.getAttribute('aria-label').replace('Play: ',''));
 b.parentNode.classList.add('playing');b.replaceWith(v);v.focus();v.play().catch(()=>{});
}));
})();

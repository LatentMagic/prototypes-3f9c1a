(function(){
/* ---------- the words, from the play (which turn each is from: ../delve.md) ---------- */
// "What do you do?" ends every answer in the play. Here it is the heading.
const OPEN=['The bandits have dropped rope ends, a broken lantern, and a small clay pot wedged in a crack.','Reaching blindly could earn you a bite.'];
const MOVE1='I pull off one gauntlet with my teeth and reach into the crack for the pot';
const TRY='You tug your gauntlet off with your teeth and slide your bare fingers into the crack after the pot.';
const CRAB='You find a crab instead. It does not let go quickly, and by the time it does, your hand has paid for the introduction.';
const MOVE2='I pull my gauntlet back on and go in after the pot again';
const SQUARE='The crab has squared itself in front of the pot with its claws raised, and it has the look of a tenant who knows his rights.';
const STAYS='You’ve had your one go at that crack, and the pot stays with him.';

/* ---------- the edit, in seconds ---------- */
const TYPE1=2.6,KEY=.045,IDEA=.55;           // the opening holds until TYPE1. IDEA: the pause before "with my teeth"
const SENT=.35,SCROLL=.7;                    // last key to send; how long the chat takes to move up
const DIE_IN=.75,SETTLE=.4,TELL=1.75;        // after the send: the die, and the first word
const HOLD=1.4;                              // "It does not let go" ... and the text does not either
const READ1=1.5,READ2=3,FADE=.25;          // the finished answer, before the next move and before the loop
const BOX=125,FOOT=34,WIN=1112,LINE=58,TOP=40; // the reply box on one line, its gap from the foot, its line height; where a turn comes to rest

/* ---------- helpers ---------- */
const $=s=>document.querySelector(s),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,k)=>a+(b-a)*k;
const out=x=>1-Math.pow(1-cl(x),4),inout=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},p=(t,a,d)=>cl((t-a)/d);
const words=s=>s.split(' ').map(w=>`<span class="w">${w}</span>`).join(' ');
const chars=s=>s.split(' ').map(w=>`<span class="w">${[...w].map(c=>`<i style="font-style:normal">${c}</i>`).join('')}</span>`).join('<i style="font-style:normal"> </i>');
const turn='<div class="turn"></div>',gap='<div class="gap"></div>';
$('#log').innerHTML=`<div class="tool"><img src="mark.svg" alt=""><span>After Pixels · <b>Called Delve</b></span></div>${gap}<p>${OPEN[0]}</p>${gap}<p id="o1">${OPEN[1]}</p>${turn}
<div class="me" id="m1"><div>${words(MOVE1)}</div></div>${turn}
<div class="roll" id="roll"><svg width="97" height="105" viewBox="-5 -5 46 50"><polygon class="hx" points="18,0 36,10 36,30 18,40 0,30 0,10"/><text class="nm" x="18" y="20.5">3</text></svg><span>needed 10</span><span class="tag">Failure</span></div>
${gap}<div class="track" id="hp"><b>Health</b><span class="bar"><i id="hg"></i><i id="hr"></i></span><span id="hv"></span></div><div class="gap" style="height:30px"></div>
<p id="try">${words(TRY)}</p>${gap}<p id="crab">${words(CRAB)}</p>${turn}
<div class="me" id="m2"><div>${words(MOVE2)}</div></div>${turn}
<p id="sq">${words(SQUARE)}</p>${gap}<p id="stays">${words(STAYS)}</p>`;

let M={},T={},END=1;
function measure(){
 const log=$('#log');log.style.transform='none';const L=log.getBoundingClientRect();
 const r=e=>{const b=e.getBoundingClientRect();return{y:b.top-L.top,b:b.bottom-L.top,x:b.left,r:b.right}},list=id=>[...document.querySelectorAll(id+' .w')];
 // a bubble is as wide as its longest line
 for(const id of['#m1','#m2']){const ws=list(id).map(r);$(id+'>div').style.width=Math.ceil(Math.max(...ws.map(w=>w.r))-Math.min(...ws.map(w=>w.x))+2)+'px'}
 M={m1:r($('#m1')).y,crab:r($('#crab')),end1:r($('#crab')).b,end2:r($('#stays')).b,w:{m1:list('#m1'),try:list('#try'),crab:list('#crab'),sq:list('#sq'),stays:list('#stays')}};
 // each key's moment, steady with a little human unevenness; the same on every render
 const keys=(s,at,idea)=>{let t=at,o=[];for(let i=0;i<s.length;i++){if(i===idea)t+=IDEA;const n=Math.sin(i*12.9898)*43758.5453,j=n-Math.floor(n);t+=KEY*(.62+.76*j)*(s[i]===' '?1.25:1);o.push(t)}return o};
 // when each word of an answer lands; the storyteller's pauses are in rests
 const say=(n,at,step,rests={})=>{let t=at,o=[];for(let i=0;i<n;i++){t+=rests[i]||0;o.push(t);t+=step}return o},last=a=>a[a.length-1];
 T.k1=keys(MOVE1,TYPE1,MOVE1.indexOf('with'));T.send1=last(T.k1)+SENT;
 T.roll=T.send1+DIE_IN;T.try=say(M.w.try.length,T.send1+TELL,.15);T.yours=T.try[5]; // "with your teeth" starts at word 5
 T.crab=say(M.w.crab.length,last(T.try)+.75,.13,{5:.9,10:HOLD,11:.35});T.hurt=T.crab[9]+.5;
 T.k2=keys(MOVE2,last(T.crab)+READ1,-1);T.send2=last(T.k2)+SENT;
 T.sq=say(M.w.sq.length,T.send2+1,.13,{14:.35});T.stays=say(M.w.stays.length,last(T.sq)+.8,.13);
 T.again=last(T.stays)+READ2;END=Math.round((T.again+FADE*2+.1)*30)/30;
}
let typedFor='';
function type(s){if(typedFor===s)return;typedFor=s;const e=$('#typed');e.innerHTML=chars(s);
 const o=$('#box').getBoundingClientRect();M.ch=[...e.querySelectorAll('i')].map(c=>{const b=c.getBoundingClientRect();return{e:c,r:b.right-o.left,y:b.top}});const y0=M.ch[0].y;M.ch.forEach(c=>c.line=Math.round((c.y-y0)/LINE))}

function draw(at,still){
 at=((at%END)+END)%END;
 /* the loop's join: the chat fades out on the waiting reply box, and the opening fades in */
 const cut=at>=T.again+FADE,t=cut?0:at;$('#log').style.opacity=cut?p(at,T.again+FADE,FADE):1-p(at,T.again,FADE);
 /* the reply box */
 const second=t>=T.send1+.5,s=second?MOVE2:MOVE1,k=second?T.k2:T.k1,sent=second?T.send2:T.send1;type(s);
 const n=t<sent?k.filter(x=>x<=t).length:0;M.ch.forEach((c,i)=>c.e.style.visibility=i<n?'visible':'hidden');
 let grow=0;for(let l=1;l<4;l++){const i=M.ch.findIndex(c=>c.line===l);if(i>=0)grow+=out(p(t,k[i]-.06,.3))}
 grow*=1-out(p(t,sent,.35));
 const H=BOX+LINE*grow;$('#box').style.height=H+'px';const boxTop=WIN-FOOT-H;
 $('#ph').style.opacity=n?0:t<k[0]?1:p(t,sent+.25,.2);
 const lastKey=n?M.ch[n-1]:null,typing=n&&n<s.length&&t-k[n-1]<.3;
 const mine=!n&&(t<T.k1[0]||(second&&t>T.crab[T.crab.length-1]+.5&&t<T.k2[0])||t>T.stays[T.stays.length-1]+.5); // your move: the cursor waits
 const phase=at>T.send2?at-END:second?t-k[0]:t,on=((phase%1.06)+1.06)%1.06<.6; // the blink runs on across the loop
 const c=$('#caret');c.style.opacity=typing||still?1:(mine||n)&&on?1:0;c.style.left=(lastKey?lastKey.r+1:42)+'px';c.style.top=(35+LINE*(lastKey?lastKey.line:0))+'px';
 const sb=$('#send');sb.style.background=n?'var(--send-on)':'var(--send)';sb.firstElementChild.style.stroke='var(--bg)';
 sb.style.transform=`scale(${1-.1*p(t,sent-.1,.1)*(1-p(t,sent,.14))})`;
 /* the chat moves up once for each message sent, then holds still while the answer comes */
 const y1=TOP-M.m1,y2=TOP-10-M.crab.y,room=(y,b)=>Math.min(y,boxTop-24-b); // room: the box growing never covers the last line
 let y=t<T.send1+.12?0:mix(0,y1,inout(p(t,T.send1+.12,SCROLL)));if(t>=T.k2[0])y=room(y1,M.end1);if(t>=T.send2)y=mix(Math.min(y1,WIN-FOOT-BOX-LINE*M.ch[M.ch.length-1].line-24-M.end1),y2,inout(p(t,T.send2+.05,SCROLL)));
 $('#log').style.transform=`translateY(${y.toFixed(2)}px)`;$('#view').style.height=(boxTop-6)+'px';
 for(const[id,a]of[['#m1',T.send1],['#m2',T.send2]]){const q=out(p(t,a,.25));$(id).style.opacity=q;$(id).style.transform=`translateY(${(1-q)*14}px)`}
 /* the roll: the die settles straight onto the play's 3 */
 const land=T.roll+SETTLE,q=out(p(t,T.roll,SETTLE));$('#roll').style.opacity=out(p(t,T.roll,.2));$('.hx').setAttribute('transform',`rotate(${((1-q)*-60).toFixed(2)} 18 20)`);
 $('.nm').style.opacity=p(t,T.roll+.15,.15);$('.tag').style.opacity=p(t,land+.05,.12);
 /* the answer. "with my teeth" lights in your message as "with your teeth" lands in the game's */
 for(const id of['try','crab','sq','stays'])M.w[id].forEach((w,i)=>w.style.opacity=p(t,T[id][i],.14));
 const lit=still?1:out(p(t,T.yours,.3))*(1-p(t,T.hurt-.9,.5)),col=`color-mix(in srgb,var(--yours) ${(lit*100).toFixed(1)}%,var(--ink))`;
 for(const w of[...M.w.m1.slice(5,8),...M.w.try.slice(5,8)])w.style.color=col;
 /* the bite: the two points go while the sentence is stuck on "does not let go" */
 $('#hp').style.opacity=out(p(t,land+.15,.3));const hurt=t>=T.hurt,left=hurt?18:20,pt=100/24;
 $('#hg').style.cssText=`left:0;width:${left*pt}%;background:var(--health)`;$('#hr').style.cssText=`left:${left*pt}%;width:${hurt?2*pt*(1-inout(p(t,T.hurt+.6,.5))):0}%;background:var(--hurt)`;
 const hv=$('#hv');hv.textContent=left+'/24';hv.style.color=hurt&&t<T.hurt+1.4&&!still?'var(--hurt)':'var(--ink2)';
}
window.seek=t=>draw(t);window.still=()=>draw(T.k2[0]-.3,true); // the still: the first exchange, finished, with the words lit
window.ready=Promise.all(['42px "Chat Inter"','600 42px "Hanken Grotesk"','700 17px "Bricolage Grotesque"'].map(f=>document.fonts.load(f))).then(()=>Promise.all([...document.images].map(i=>i.decode()))).then(()=>{measure();measure();window.DURATION=END;window.TIMES=T;window.M=M;draw(0);
 if(!location.hash.includes('render')){const t0=performance.now();(function f(n){draw((n-t0)/1000);requestAnimationFrame(f)})(t0)}});
})();

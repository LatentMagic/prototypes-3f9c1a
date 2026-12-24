/* Each puzzle's Discover cover (160x120), and the board its own pieces open into. A piece is
   [kind, rest, open, fill, openFill] with rest/open as [x, y, w, h]. Kinds: r square, c circle, o outline square, t triangle, d diamond, g ring. */
(function(){
const G='#4CC38A',A='#E5A63B',O='#D66847',C='#F2EBE0',L='#A390B2',T='#328A88',E='#918B80',N='none';
const none=(x,y)=>[x,y,0,0];
const games={
 Guess:{bg:'#163328',free:1,make(){const P=[],X=c=>26+c*22,Y=r=>14+r*22,marks=['xxaax','xxgax'],word=['SPRAY','GUARD'];
   const col={x:'#2F4A40',a:A,g:G};
   for(let r=0;r<4;r++)for(let c=0;c<5;c++){const m=marks[r]?col[marks[r][c]]:'#244236';const at=[X(c),Y(r),20,20];
     if(r===2&&c===0)P.push(['r',[24,44,32,32],at,G,m]);else if(r===2&&c===1)P.push(['r',[64,44,32,32],at,A,m]);else if(r===2&&c===2)P.push(['r',[110,50,20,20],at,'#163328',m]);
     else P.push(['r',[80,60,0,0],at,m,m]);
     if(word[r])P.push(['x',[80,60,0,0],[X(c)+10,Y(r)+14.5,1,1],marks[r][c]==='x'?C:'#10241C',null,word[r][c]]);}
   P.push(['o',[110,50,20,20],none(120,60),E]);return P}},
 Accuse:{bg:'#421A28',free:1,make(){const P=[['g',[42,30,60,60],[22,20,22,22],O]];
   for(let i=1;i<4;i++)P.push(['g',[72,60,0,0],[22+i*31,20,22,22],O]);
   P.push(['r',[114,24,10,72],[137,20,3,80],C]);P.push(['r',[114,24,10,20],[137,20,3,22],A]);
   [0,1,2].forEach(r=>[0,1,2,3].forEach(c=>P.push(['r',[80,60,0,0],[22+c*31,52+r*18,22,11],(r+c*2)%3?'#6A3346':C])));return P}},
 Where:{bg:'#163328',make(){const P=[['n',[52,60,16,56],[80,60,18,66],O]];P.push(['r',[96,44,32,32],[126,14,18,18],A]);
   [[80,14],[113,27],[126,60],[113,93],[80,106],[47,93],[34,60],[47,27]].forEach(([x,y])=>P.push(['c',none(80,60),[x-4,y-4,8,8],C]));return P}},
 Salvage:{bg:'#1D1B3A',make(){const P=[],seed=[[32,60,C],[104,36,C],[56,84,C],[128,84,C],[56,60,O],[80,60,O]],at=[[1,2],[4,1],[2,3],[5,3],[2,2],[3,2]];
   seed.forEach(([x,y,f],i)=>{const[c,r]=at[i];P.push(['c',[x-6,y-6,12,12],[20+c*20,14+r*22,12,12],f])});
   for(let r=0;r<5;r++)for(let c=0;c<7;c++)if(!at.some(a=>a[0]===c&&a[1]===r))P.push(['c',none(80,60),[24+c*20,18+r*22,4,4],'#5F5A86']);
   P.push(['c',none(80,60),[100,58,12,12],O]);return P}},
 Chain:{bg:'#421A28',make(){const P=[['r',[24,52,16,16],[32,10,16,16],C],['r',[120,52,16,16],[112,94,16,16],C]];
   [[50,O],[74,A],[98,L]].forEach(([x,c],i)=>P.push(['o',[x,54,12,12],[52+i*20,31+i*21,16,16],c]));
   P.push(['r',[32,57.3,16,5.3],[46,21,12,4],C]);P.push(['r',[112,57.3,16,5.3],[104,93,12,4],C]);return P}},
 Common:{bg:'#1D1B3A',make(){const P=[],kinds=[['c',O],['r',T],['t',L],['d',C]],rest=[[24,50,20,20],[54,50,20,20],[86,51,20,17],[116,50,20,20]];
   for(let r=0;r<4;r++)for(let c=0;c<4;c++){const k=kinds[(c+r*3+(r>1))%4],at=[38+c*23,14+r*24,16,16];
     if(r===1){const j=kinds[c];P.push([j[0],rest[c],at,j[1]])}else P.push([k[0],none(80,60),at,k[1]])}return P}}
};
const shape=(k)=>({r:'<rect x="0" y="0" width="1" height="1"/>',c:'<circle cx=".5" cy=".5" r=".5"/>',t:'<path d="M.5 0L1 1H0Z"/>',d:'<path d="M.5 0L1 .5L.5 1L0 .5Z"/>',
 g:'<circle cx=".5" cy=".5" r=".4" fill="none" stroke-width=".2"/>',o:'<rect x=".08" y=".08" width=".84" height=".84" fill="none" stroke-width=".16"/>'}[k]);
window.Covers=function(host){Object.entries(games).forEach(([name,g])=>{
 const P=g.make(),b=document.createElement('button');b.className='tile';b.setAttribute('aria-pressed','false');
 const tf=(p,s)=>{const[x,y,w,h]=s;if(p[0]==='n')return`translate(${x}px,${y}px) rotate(${s===p[1]?45:135}deg) scale(${w/16},${h/56})`;
   if(p[0]==='x')return`translate(${x}px,${y}px) scale(${w})`;return`translate(${x}px,${y}px) scale(${w},${h})`};
 const svg=P.map(p=>{const stroke=p[0]==='g'||p[0]==='o';
   if(p[0]==='n')return`<g style="transform:${tf(p,p[1])}"><path d="M0-28L8 0H-8Z" fill="${O}"/><path d="M-8 0H8L0 28Z" fill="${C}"/></g>`;
   if(p[0]==='x')return`<g style="transform:${tf(p,p[1])}"><text text-anchor="middle" font-family="Hanken Grotesk" font-weight="700" font-size="12" fill="${p[3]}">${p[5]}</text></g>`;
   return`<g style="transform:${tf(p,p[1])}" fill="${stroke?N:p[3]}" stroke="${stroke?p[3]:N}">${shape(p[0])}</g>`}).join('');
 b.innerHTML=`<svg viewBox="0 0 160 120" aria-hidden="true"><rect width="160" height="120" fill="${g.bg}"/>${svg}</svg><span><b>${name}</b><em>${g.free?'Free':'Pass'}</em></span>`;
 const nodes=[...b.querySelectorAll('svg>g')];
 b.onclick=()=>{const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);
   nodes.forEach((n,i)=>{const p=P[i];n.style.transitionDelay=(i%6)*25+'ms';n.style.transform=tf(p,on?p[2]:p[1]);
     if(p[4]){n.style.fill=on?p[4]:p[3]}})};
 host.appendChild(b);})};
})();

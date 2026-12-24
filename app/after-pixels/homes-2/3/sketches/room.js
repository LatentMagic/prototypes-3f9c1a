/* The Delve cover as one SVG of flat primitives. Each piece has a rest transform (the cover, as on Discover)
   and an open transform (the first room). step = which narrator sentence brings it. */
(function(){
const P=[];
const rect=(fill,a,b,step,x='')=>P.push({t:'r',fill,a,b:b||a,step,x});
const circ=(fill,a,b,step,x='')=>P.push({t:'c',fill,a,b:b||a,step,x});
/* stars (the sky) */
[[86,46],[138,22],[232,30],[334,116],[72,132],[318,14],[206,58]].forEach(([x,y],i)=>P.push({t:'s',fill:'#F2EBE0',a:[x,y,0],b:[x,y,i%3?5:8],step:1}));
/* rings above the cliff */
[52,40,28].forEach((r,i)=>P.push({t:'ring',a:[292,64,0],b:[292,64,r*.86],step:4,o:i}));
/* cliff (grows out of the arch) */
rect('#5B2A44',[125,100,150,200],[96,150,150,150],3);
rect('#5B2A44',[125,100,150,200],[268,132,200,170],3);
P.push({t:'tri',fill:'#5B2A44',a:[150,300,0],b:[96,151,1],step:3});
/* keep on the cliff top */
rect('#A390B2',[200,100,1,1],[292,104,22,30],3);
rect('#A390B2',[200,100,1,1],[322,118,54,16],3);
rect('#A390B2',[200,100,1,1],[384,96,20,38],3);
rect('#1D1B3A',[200,100,1,1],[300,112,6,12],3);
rect('#E5A63B',[200,100,1,1],[391,106,6,11],3);
/* the arch */
rect('#A390B2',[125,100,150,200],[172,160,128,140],3);
circ('#A390B2',[200,100,75],[236,160,64],3);
rect('#1D1B3A',[160,130,80,170],[190,172,92,128],3);
circ('#1D1B3A',[200,130,40],[236,172,46],3);
/* steps: down the middle at rest, a stair climbing inside the cave when open */
rect('#E5A63B',[160,220,80,20],[244,198,30,9],3);
rect('#E5A63B',[170,250,60,20],[224,220,34,9],3);
rect('#E5A63B',[180,280,40,20],[206,242,38,9],3);
/* shingle and swell */
rect('#1D1B3A',[-600,300,1600,1],[-600,264,1600,200],2);
rect('#F2EBE0',[-600,300,1600,0],[-600,264,740,3],2);
rect('#F2EBE0',[1000,300,0,0],[56,282,70,3],2);
rect('#F2EBE0',[1000,300,0,0],[104,292,44,3],2);
rect('#2F2140',[400,300,0,0],[150,270,600,200],1);
/* torches -> the galley's mooring posts */
rect('#F2EBE0',[72.5,115,15,75],[76,214,9,66],2,'post');
rect('#F2EBE0',[312.5,115,15,75],[122,226,9,58],2,'post');
circ('#D66847',[80,95,20],[80.5,212,7],2);
circ('#D66847',[320,95,20],[126.5,224,7],2);
/* wrack and the boat-hook in it */
rect('#163328',[200,300,0,0],[138,280,30,6],2);
rect('#328A88',[200,300,0,0],[150,274,22,6],2);
rect('#163328',[200,300,0,0],[170,284,26,5],2);
P.push({t:'hook',step:2});
const T=(p,s)=>p.t==='r'?`translate(${s[0]}px,${s[1]}px) scale(${s[2]},${s[3]})`:`translate(${s[0]}px,${s[1]}px) scale(${s[2]})`;
window.Room=function(el){
  let h='<rect x="-600" y="-600" width="1600" height="1200" fill="#421A28"/>';
  P.forEach((p,i)=>{
    const st=`style="transform:${p.t==='hook'?'translate(142px,292px) scale(0)':T(p,p.a)}"`;
    if(p.t==='tri')h+=`<path data-i="${i}" d="M1 0L1 150L-58 150Z" fill="${p.fill}" ${st}/>`;
    if(p.t==='r')h+=`<rect data-i="${i}" width="1" height="1" fill="${p.fill}" ${st}/>`;
    if(p.t==='c')h+=`<circle data-i="${i}" r="1" fill="${p.fill}" ${st}/>`;
    if(p.t==='s')h+=`<path data-i="${i}" d="M0 -1L.22 -.22L1 0L.22 .22L0 1L-.22 .22L-1 0L-.22 -.22Z" fill="${p.fill}" ${st}/>`;
    if(p.t==='ring')h+=`<circle data-i="${i}" r="1" fill="none" stroke="#F2EBE0" stroke-width=".9" vector-effect="non-scaling-stroke" ${st}/>`;
    if(p.t==='hook')h+=`<g data-i="${i}" class="hook" ${st}><path d="M0 0L40 -24" stroke="#F2EBE0" stroke-width="4" fill="none"/><path d="M38 -23L44 -18L48 -26" stroke="#F2EBE0" stroke-width="4" fill="none"/></g>`;
  });
  el.innerHTML=h;
  const nodes=[...el.querySelectorAll('[data-i]')];
  return {
    to(step){nodes.forEach(n=>{const p=P[n.dataset.i],on=step>=p.step;
      if(p.t==='hook'){n.style.transform=on?'translate(140px,286px) scale(1)':'translate(142px,292px) scale(0)';return}
      n.style.transform=T(p,on?p.b:p.a);});},
    take(){const n=el.querySelector('.hook');n.style.transitionDelay='0ms';n.style.transform='translate(140px,286px) scale(0)'}
  };
};
})();

import * as THREE from 'three';
const $=id=>document.getElementById(id), cv=$('c');
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true});
R.setPixelRatio(Math.min(devicePixelRatio,2));
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();scene.background=new THREE.Color('#1b1917');
const cam=new THREE.OrthographicCamera(-1,1,1,-1,1,400);
scene.add(new THREE.HemisphereLight('#d9d6ff','#2a1c18',1.35));
const sun=new THREE.DirectionalLight('#fff0dc',2.1);sun.position.set(-28,44,18);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-36,right:36,top:36,bottom:-36,near:1,far:120});sun.shadow.bias=-.0012;sun.shadow.normalBias=.02;scene.add(sun);
const C=h=>new THREE.Color(h);
const hash=(x,z)=>{const s=Math.sin(x*127.1+z*311.7)*43758.5453;return s-Math.floor(s)};
const noise=(x,z)=>{const i=Math.floor(x),j=Math.floor(z),f=x-i,g=z-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return (hash(i,j)*(1-u)+hash(i+1,j)*u)*(1-v)+(hash(i,j+1)*(1-u)+hash(i+1,j+1)*u)*v};

/* The field is SPAN units wide, cut into N x N square tiles: pixels that can stand up. */
const SPAN=48,N=64,S=SPAN/N,HALF=SPAN/2,COUNT=N*N;
const X=i=>(i+.5)*S-HALF, I=x=>Math.max(0,Math.min(N-1,Math.floor((x+HALF)/S)));

/* ---------- three worlds, as (x,z) -> {h, c, water} ---------- */
const coastAt=x=>-1+Math.sin(x*.19)*2.6+(noise(x*.4+9,4)-.5)*2.4;
function keep(x,z){
  const n=noise(x*.22+5,z*.22+5),m=hash(Math.round(x*7),Math.round(z*7)),coast=coastAt(x),kx=x+4,kz=z+11;
  if(Math.abs(kx)<=7.2&&Math.abs(kz)<=5.2){
    if(Math.abs(Math.abs(kx)-6)<=1.25&&Math.abs(Math.abs(kz)-4)<=1.25){ const merlon=(Math.floor(x/S)+Math.floor(z/S))&1; return {h:12.6+merlon*.8-(kx>0&&kz>0?2.4*m:0),c:C('#a390b2')}; }
    if(Math.abs(kx)>5.6||Math.abs(kz)>3.7){ if(kx>1.6&&kz>3.6&&kx<4.6) return {h:6.8+m*2.2,c:C('#8b7b98')}; return {h:9.2+((Math.floor(x/S/2)+Math.floor(z/S/2))&1)*.8,c:C('#9886a8')}; }
    return {h:6.2,c:C(m>.5?'#4a3f55':'#52465d')};
  }
  if(x>6&&x<8.6&&z>-12&&z<coast+.6) return {h:Math.max(1.5,6-(z+12)*.55),c:C('#e5a63b')}; // the sea stair
  if(z<coast-1.5){ const h=5.4+n*2.4+(z<-15?n*2.2:0)-Math.max(0,(z-coast+4)*.45);
    if(z<coast-3.1) return {h,c:C(m>.8?'#2a5941':m>.4?'#1f4633':'#193a2a')};
    return {h:h+(m-.5)*.7,c:C(m>.5?'#5d5266':'#554b5e')}; }
  if(z<coast+1.5) return {h:1.15+m*.35,c:C(m>.88?'#d9cfbd':m>.45?'#8d857a':'#797167')}; // shingle
  const d=Math.min(1,(z-coast)/13);
  return {h:1,water:true,c:C('#328a88').lerp(C('#1d1b3a'),d)};
}
function ship(x,z){
  const m=hash(Math.round(x*5),Math.round(z*5)),ax=Math.abs(x);
  if(ax<2.6&&z>-7&&z<6) return {h:6.6-ax*.6+(z>2.5?1.6:0),c:C(z<-4?'#e5a63b':'#f2ebe0')};
  if(ax<(z<0?Math.max(0,9+z*.42):9)&&z>-20&&z<15) return {h:3.4+((Math.floor(x/2.3)+Math.floor(z/3))&1)*.45-(ax>6?.8:0),c:C(ax>7.2?'#d66847':m>.55?'#a7a2b8':'#8c88a0')};
  if(Math.abs(ax-14)<2.5&&z>-5&&z<12) return {h:5.2-Math.abs(ax-14)*.8,c:C(z>9.6||(z>-1&&z<0)?'#d66847':'#a390b2')};
  if(ax<14&&Math.abs(z-3)<1.8) return {h:2.6,c:C('#5d5266')};
  const star=hash(Math.round(x*3),Math.round(z*3))>.988;
  return {h:star?1.1:.3,c:C(star?'#f2ebe0':'#1d1b3a')};
}
function shrine(x,z){
  const m=hash(Math.round(x*4),Math.round(z*4));
  if(Math.abs(x-6-Math.sin(z*.22)*5)<2.4) return {h:.8,water:true,c:C('#328a88')};
  const r=Math.max(Math.abs(x+4),Math.abs(z+6));
  if(r<9){const step=Math.floor((9-r)/1.6);return {h:1.6+step*1.35,c:C(r<2.2?'#e5a63b':step&1?'#b9ad97':'#d8cfbc')};}
  const tx=Math.floor(x/2.7),tz=Math.floor(z/2.7),t=hash(tx,tz),cx=(tx+.5)*2.7,cz=(tz+.5)*2.7,d=Math.hypot(x-cx,z-cz);
  if(t>.45&&d<1.25) return {h:3+t*5-d*1.6,c:C(t>.93?'#d66847':m>.5?'#2c6a4a':'#1f5139')};
  return {h:1.1+noise(x*.3,z*.3)*1.2,c:C(m>.5?'#1d4231':'#163328')};
}
const data=[keep,ship,shrine].map(f=>{const a=[];for(let j=0;j<N;j++)for(let i=0;i<N;i++)a.push(f(X(i),X(j)));return a});

/* ---------- state, kept between visits ---------- */
const KEY='ap-field-1';
let saved={};try{saved=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
let world=0,T=0;
const h=new Float32Array(COUNT).fill(.12),vel=new Float32Array(COUNT),awake=new Uint8Array(COUNT),wakeAt=new Float32Array(COUNT).fill(1e9),
      cellW=new Uint8Array(COUNT),turnAt=new Float32Array(COUNT).fill(1e9),turnTo=new Uint8Array(COUNT),wave=new Float32Array(COUNT),wv=new Float32Array(COUNT),push=new Float32Array(COUNT),col=[];
const returning=typeof saved.a==='string'&&saved.a.length===COUNT;
if(returning)document.getElementById('hint').textContent='It\u2019s how you left it.';
if(returning)for(let k=0;k<COUNT;k++)if(saved.a[k]==='1')wakeAt[k]=.2+Math.hypot(k%N-N/2,(k/N|0)-N/3)*.02;
const sleepC=[C('#2b2825'),C('#312e2a')];
for(let k=0;k<COUNT;k++)col.push(sleepC[((k%N)+(k/N|0))&1].clone());
const save=()=>{if(typeof world!=='number'||world)return;let a='';for(let k=0;k<COUNT;k++)a+=awake[k]||wakeAt[k]<1e9?'1':'0';try{localStorage.setItem(KEY,JSON.stringify({a}))}catch{}};

/* ---------- the field ---------- */
const geo=new THREE.BoxGeometry(S*.9,1,S*.9);geo.translate(0,.5,0);
const field=new THREE.InstancedMesh(geo,new THREE.MeshLambertMaterial(),COUNT);
field.castShadow=field.receiveShadow=true;field.frustumCulled=false;scene.add(field);
const base=new THREE.Mesh(new THREE.BoxGeometry(SPAN,2.4,SPAN),new THREE.MeshLambertMaterial({color:'#24211e'}));
base.position.y=-1.22;scene.add(base);

/* ---------- standing pieces: the brand's flat shapes, given depth ---------- */
const mat=(c,e=0)=>new THREE.MeshLambertMaterial({color:c,emissive:C(c).multiplyScalar(e)});
const props=[],flames=[];
function prop(w,x,z,y,build){const g=new THREE.Group();build(g);g.position.set(x,y,z);g.scale.setScalar(.001);g.visible=false;g.traverse(o=>{if(o.isMesh&&!o.material.isMeshBasicMaterial)o.castShadow=true});scene.add(g);const p={w,g,x,z,y,s:0,sv:0};props.push(p);return p}
function arch(wd,ht,d,c,e){const s=new THREE.Shape(),r=wd/2;s.moveTo(-r,0);s.lineTo(-r,ht);s.absarc(0,ht,r,Math.PI,0,true);s.lineTo(r,0);s.closePath();return new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:24}),mat(c,e))}
const torch=g=>{const s=new THREE.Mesh(new THREE.BoxGeometry(.4,2.6,.4),mat('#f2ebe0',.3));s.position.y=1.3;const f=new THREE.Mesh(new THREE.SphereGeometry(.56,18,14),new THREE.MeshBasicMaterial({color:'#e8774f'}));f.position.y=3.1;const l=new THREE.PointLight('#ff8a50',12,11,1.6);l.position.set(0,3.3,.8);g.add(s,f,l);flames.push({f,l,k:Math.random()*9,i:12})};
const door=prop(0,-4,-5.5,6.2,g=>{g.add(arch(4.8,2.6,.6,'#c3afd4',.12),arch(2.6,2.1,.75,'#1d1b3a'));for(let s=0;s<3;s++){const st=new THREE.Mesh(new THREE.BoxGeometry(2.6-s*.6,.32,.3),mat('#e5a63b',.5));st.position.set(0,.3+s*.6,.8);g.add(st)}});
prop(0,-8.2,-4.8,6.2,torch);prop(0,.2,-4.8,6.2,torch);
prop(0,-12,coastAt(-12)-1.7,1,g=>{g.add(arch(4.2,1.7,.5,'#8d857a'));const hole=arch(3,1.6,.6,'#0f0d0c');hole.position.z=.02;g.add(hole)});
const rings=prop(0,-4,-11,19,g=>{for(const [r,t] of [[4.6,.07],[3,.05]]){const m=new THREE.Mesh(new THREE.TorusGeometry(r,t,8,96),new THREE.MeshBasicMaterial({color:'#d9d2ff',transparent:true,opacity:.7}));m.rotation.x=Math.PI/2.3;g.add(m)}});
const wings=[];
const griffin=prop(0,-10,-15,16,g=>{const tri=(p,c)=>{const b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.Float32BufferAttribute(p.flat(),3));b.computeVertexNormals();const m=mat(c,.25);m.side=THREE.DoubleSide;return new THREE.Mesh(b,m)};
 g.add(tri([[0,0,2],[-.7,0,-1.2],[.7,0,-1.2]],'#e5a63b'),tri([[0,0,-.8],[-.9,0,-2.6],[.9,0,-2.6]],'#d66847'));
 const head=new THREE.Mesh(new THREE.SphereGeometry(.5,14,10),mat('#f2ebe0',.3));head.position.z=2.1;g.add(head);
 for(const s of [-1,1]){const w=new THREE.Group();w.add(tri([[0,0,1],[s*4.4,0,-.5],[0,0,-.9]],'#e5a63b'),tri([[s*2,0,.15],[s*4.4,0,-.5],[s*2.3,0,-1.5]],'#f2ebe0'));g.add(w);wings.push({w,s})}});
const galley=prop(0,9,13,1.6,g=>{const s=new THREE.Shape();s.moveTo(-3.8,.9);s.lineTo(4.2,.9);s.quadraticCurveTo(2.5,-1,0,-1);s.quadraticCurveTo(-2.8,-1,-3.8,.9);const hull=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:1.7,bevelEnabled:false}),mat('#8a4230'));hull.position.z=-.85;const mast=new THREE.Mesh(new THREE.BoxGeometry(.2,6,.2),mat('#f2ebe0'));mast.position.y=3.6;const sh=new THREE.Shape();sh.moveTo(0,1.6);sh.lineTo(3.3,1.6);sh.lineTo(0,6.4);const sail=new THREE.Mesh(new THREE.ShapeGeometry(sh),mat('#f2ebe0',.25));sail.material.side=THREE.DoubleSide;g.add(hull,mast,sail)});
for(const x of [-14,0,14]) prop(1,x,x?12.6:7.4,x?3:6,g=>{const e=new THREE.Mesh(new THREE.SphereGeometry(x?1.3:1.7,18,12),new THREE.MeshBasicMaterial({color:'#8fe8e4'}));const l=new THREE.PointLight('#6fd8d4',50,18,1.5);g.add(e,l);flames.push({f:e,l,k:x,i:50})});
prop(1,0,-13,6,g=>{const m=new THREE.Mesh(new THREE.TorusGeometry(3.2,.35,10,60),mat('#e5a63b',.4));m.rotation.x=Math.PI/2;g.add(m)});
prop(2,-4,-6,8.4,g=>{g.add(arch(2.6,2,.8,'#421a28'));const o=new THREE.Mesh(new THREE.SphereGeometry(.9,18,14),new THREE.MeshBasicMaterial({color:'#ffd23a'}));o.position.set(0,4.6,.4);const l=new THREE.PointLight('#ffd23a',40,16,1.5);l.position.copy(o.position);g.add(o,l);flames.push({f:o,l,k:2,i:40})});
prop(2,3,5,1.8,torch);prop(2,-15,5,1.8,torch);
const moon=new THREE.Mesh(new THREE.SphereGeometry(1.5,28,20),new THREE.MeshBasicMaterial({color:'#f2ebe0'}));scene.add(moon);

/* You: the orange dot of the logo. It falls in, and hops where you send it. */
const you=new THREE.Mesh(new THREE.SphereGeometry(.85,28,22),new THREE.MeshLambertMaterial({color:'#e86f4a',emissive:'#8a3017'}));you.castShadow=true;scene.add(you);
const hero={x:-1,z:5,fx:-1,fz:5,tx:-1,tz:5,t:1,dur:.4,y:30,vy:0,sq:0,landed:false,queue:[]};
const top=(x,z)=>Math.max(.12,h[I(z)*N+I(x)]);
function hopTo(x,z){const d=Math.hypot(x-hero.x,z-hero.z);if(d<.3)return;const n=Math.ceil(d/4.5);hero.queue=[];for(let s=1;s<=n;s++)hero.queue.push([hero.x+(x-hero.x)*s/n,hero.z+(z-hero.z)*s/n])}
function land(){hero.sq=1;wake(hero.x,hero.z,hero.landed?5.5:10,hero.landed?.02:.05);stir(hero.x,hero.z,1.2,1.6);hero.landed=true;save()}

/* ---------- waking and stirring ---------- */
function wake(x,z,rad,delay=.02){
  const r=Math.ceil(rad/S),ci=I(x),cj=I(z);
  for(let j=Math.max(0,cj-r);j<=Math.min(N-1,cj+r);j++)for(let i=Math.max(0,ci-r);i<=Math.min(N-1,ci+r);i++){
    const d=Math.hypot(X(i)-x,X(j)-z);if(d>rad)continue;const k=j*N+i,at=T+d*delay+Math.random()*.08;if(!awake[k]&&at<wakeAt[k])wakeAt[k]=at;}
}
function stir(x,z,f,rad){
  const r=Math.ceil(rad/S),ci=I(x),cj=I(z);
  for(let j=Math.max(0,cj-r);j<=Math.min(N-1,cj+r);j++)for(let i=Math.max(0,ci-r);i<=Math.min(N-1,ci+r);i++){
    const d=Math.hypot(X(i)-x,X(j)-z);if(d>rad)continue;const k=j*N+i;if(!awake[k])continue;const q=1-d/(rad+.01);
    if(data[cellW[k]][k].water)wv[k]=Math.max(-1.3,wv[k]-q*q*.5*f);else push[k]=Math.max(push[k],q*q*1.9*f);}
}

/* ---------- hand ---------- */
const ray=new THREE.Raycaster(),ndc=new THREE.Vector2(),ptr={x:0,y:0};
let last=null,downAt=null,moonDrag=false,tideSet=0,tide=0,touched=false;
function aim(e){const r=cv.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(ndc,cam)}
function surface(){const o=ray.ray.origin,d=ray.ray.direction;
  for(let t=20;t<240;t+=.3){const x=o.x+d.x*t,y=o.y+d.y*t,z=o.z+d.z*t;if(y<0)return null;if(Math.abs(x)>HALF||Math.abs(z)>HALF)continue;
    const k=I(z)*N+I(x);if(y<=Math.max(h[k],data[cellW[k]][k].h*.35))return{x,z}}return null}
function first(){if(!touched){touched=true;$('hint').textContent='It stays how you leave it.'}}
cv.addEventListener('pointerdown',e=>{aim(e);downAt={x:e.clientX,y:e.clientY,t:performance.now()};last=null;
  if(ray.intersectObject(moon).length||Math.hypot(...screenOf(moon).map((v,i)=>v-[e.clientX,e.clientY][i]))<32){moonDrag=true;cv.setPointerCapture(e.pointerId)}});
cv.addEventListener('pointermove',e=>{ptr.x=e.clientX/innerWidth-.5;ptr.y=e.clientY/innerHeight-.5;
  if(moonDrag){tideSet=Math.max(-.6,Math.min(1.6,tideSet-(e.clientY-(downAt.ly??downAt.y))*.012));downAt.ly=e.clientY;return}
  aim(e);const p=surface();if(!p){last=null;return}
  const drag=e.buttons>0||e.pointerType!=='mouse';
  if(!drag&&e.pointerType!=='mouse'){last=p;return}
  if(last){const d=Math.hypot(p.x-last.x,p.z-last.z),n=Math.max(1,Math.ceil(d)),f=Math.min(1.3,.35+d*.25);
    for(let s=1;s<=n;s++){const x=last.x+(p.x-last.x)*s/n,z=last.z+(p.z-last.z)*s/n;stir(x,z,f,2.4);wake(x,z,drag?4.2:2.9)}
    {first();hopTo(p.x,p.z)}}
  last=p});
addEventListener('pointerup',e=>{
  if(downAt&&!moonDrag&&e.target===cv&&Math.hypot(e.clientX-downAt.x,e.clientY-downAt.y)<10){aim(e);const p=surface();if(p){first();hopTo(p.x,p.z)}}
  moonDrag=false;downAt=null;last=null;save()});
addEventListener('pointercancel',()=>{moonDrag=false;downAt=null;last=null});
const v3=new THREE.Vector3();
function screenOf(o){v3.copy(o.position).project(cam);const r=cv.getBoundingClientRect();return[r.left+(v3.x+1)/2*r.width,r.top+(1-v3.y)/2*r.height]}

if(!returning&&matchMedia('(pointer:fine)').matches)$('hint').innerHTML='You\u2019re the orange dot. Lead it through the dark.';
/* ---------- the game, said aloud: the first room of Delve 1, its own words ---------- */
const MOVES=[
 {say:'I search the wrack along the tideline',ans:'Wedged in the wrack, half buried, is a boat-hook from the galley\u2019s last visit. You work it loose.',x:3,z:coastAt(3)+.6,tide:.55},
 {say:'I go into the sea cave',ans:'A wide cave opens in the cliff\u2019s foot and swallows the swell, and somewhere inside it a stair climbs to the keep.',x:-12,z:coastAt(-12)+.3,tide:.55},
];
let typing=0,kept=null;
function say(m){first();clearInterval(typing);$('you').textContent=m.say;$('ans').textContent='';hopTo(m.x,m.z);wake(m.x,m.z,9,.06);
  setTimeout(()=>{tideSet=Math.min(1.6,tideSet+m.tide);let i=0;typing=setInterval(()=>{$('ans').textContent=m.ans.slice(0,i+=2);if(i>=m.ans.length)clearInterval(typing)},18)},700)}
MOVES.forEach(m=>{const b=document.createElement('button');b.textContent=m.say.replace(/^I (.)/,(_,c)=>c.toUpperCase());b.onclick=()=>say(m);$('moves').appendChild(b)});

/* A new week rolls across the field as one swell: the same tiles, another world. */
const wk=[...$('weeks').children];
wk.forEach((b,n)=>b.onclick=()=>{if(n===world)return;if(world===0)kept=awake.slice();world=n;wk.forEach((x,k)=>x.setAttribute('aria-pressed',k===n));
  for(let k=0;k<COUNT;k++){const d=(k%N+(k/N|0))*S*.022;turnAt[k]=T+d+Math.random()*.05;turnTo[k]=n}
  $('moves').style.visibility=n?'hidden':'';$('you').textContent='';clearInterval(typing);$('ans').textContent=n?['','A starship, the next.','A drowned shrine, after that.'][n]:''});

/* ---------- loop ---------- */
const M=new THREE.Matrix4(),tmp=new THREE.Color(),FOAM=C('#a9ddd8'),look=new THREE.Vector3();
function size(){const r=cv.getBoundingClientRect();R.setSize(r.width,r.height,false)}
addEventListener('resize',size);size();
let sp=0,prev=performance.now(),acc=0,breath=3;
function step(){
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i;if(!awake[k]||!data[cellW[k]][k].water)continue;
    const nb=q=>awake[q]&&data[cellW[q]][q].water?wave[q]:wave[k];
    const s=(i>0?nb(k-1):wave[k])+(i<N-1?nb(k+1):wave[k])+(j>0?nb(k-N):wave[k])+(j<N-1?nb(k+N):wave[k]);
    wv[k]+=(s*.25-wave[k])*.9-wave[k]*.004;wv[k]*=.978}
  for(let k=0;k<COUNT;k++){wave[k]+=wv[k]*.5;wave[k]*=.997}
}
function frame(now){
  requestAnimationFrame(frame);
  const dt=Math.min(.05,(now-prev)/1000);prev=now;T+=dt;
  const r=cv.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
  acc+=dt;while(acc>1/60){step();acc-=1/60}
  tide+=(tideSet-tide)*.03;$('tide').style.height=Math.round((tide+.8)/2.4*100)+'%';
  // until someone touches it, the sleeping field breathes outward from you
  if(!touched&&T>breath){breath=T+3.6}
  const br=touched?-1:(T-(breath-3.6))*14;
  let n=0;
  for(let k=0;k<COUNT;k++){
    const i=k%N,j=k/N|0;
    if(T>=turnAt[k]){turnAt[k]=1e9;cellW[k]=turnTo[k];vel[k]+=14+Math.random()*4;wave[k]=wv[k]=0;if(cellW[k]===0&&kept&&!kept[k]){awake[k]=0;wakeAt[k]=1e9}else if(!awake[k])wakeAt[k]=T}
    const t=data[cellW[k]][k];
    if(!awake[k]&&T>=wakeAt[k]){awake[k]=1;vel[k]+=3}
    let goal;
    if(awake[k]){n++;goal=t.h;if(t.water)goal=1+tide*.75+Math.max(-.9,Math.min(1.3,wave[k]*.6))+Math.sin(X(i)*.6+T*1.3+X(j)*.25)*.14+Math.sin(X(j)*.8-T*1.7)*.11}
    else{ // a ghost of the land under the dark, and the breath passing over it
      goal=.12+t.h*.018;if(br>=0){const d=Math.hypot(X(i)-hero.x,X(j)-hero.z),q=(d-br)/2.2;if(q*q<4)goal+=Math.exp(-q*q)*Math.max(0,1-d/34)*.75}}
    goal=Math.max(.1,goal-push[k]);push[k]*=.88;
    if(t.water&&awake[k]){vel[k]*=.86;h[k]+=(goal-h[k])*.3+vel[k]*dt}
    else{vel[k]+=(goal-h[k])*130*dt;vel[k]*=Math.pow(.0012,dt);h[k]+=vel[k]*dt}
    M.makeScale(1,Math.max(.05,h[k]),1);M.setPosition(X(i),0,X(j));field.setMatrixAt(k,M);
    col[k].lerp(awake[k]?t.c:sleepC[(i+j)&1],.1);tmp.copy(col[k]);
    if(awake[k]&&t.water)tmp.lerp(FOAM,Math.max(0,Math.min(.28,(wave[k]-.45)*.35)));
    field.setColorAt(k,tmp)}
  field.instanceMatrix.needsUpdate=true;field.instanceColor.needsUpdate=true;
  const woken=n/COUNT;
  for(const p of props){const k=I(p.z)*N+I(p.x);let on=awake[k]&&cellW[k]===p.w;if(p===rings||p===griffin)on=on||(p.w===0&&world===0&&woken>.28);
    p.sv+=((on?1:0)-p.s)*90*dt;p.sv*=Math.pow(.002,dt);p.s+=p.sv*dt;p.g.scale.setScalar(Math.max(.001,p.s));p.g.visible=p.s>.02}
  for(const f of flames){const k=1+Math.sin(T*9+f.k)*.07+Math.sin(T*23+f.k*3)*.05;f.f.scale.setScalar(k);f.l.intensity=f.i*k*k*(f.l.parent.scale.x>.5?1:0)}
  rings.g.children.forEach((m,i)=>{m.rotation.z=T*(i?-.3:.18);m.rotation.y=Math.sin(T*.4+i)*.18});
  if(griffin.s>.02){const g=griffin.g,rear=Math.pow(Math.max(0,Math.sin(T*.55)),6); // chained on the tower: it rears, beats, settles
    g.position.set(-10,14.4+rear*1.6+Math.sin(T*1.7)*.08,-15);g.rotation.set(-rear*.35,.7+Math.sin(T*.3)*.35,0);for(const {w,s} of wings)w.rotation.z=s*(.22+Math.sin(T*1.6)*.08+rear*Math.sin(T*11)*.6)}
  galley.g.position.y=1.5+tide*.75+Math.sin(T*1.4)*.18+wave[I(13)*N+I(9)]*.4;galley.g.position.z=14-Math.max(0,tide)*4;galley.g.rotation.z=Math.sin(T*1.1)*.05;
  // you
  if(hero.landed===false){hero.vy-=90*dt;hero.y+=hero.vy*dt;const f=top(hero.x,hero.z)+.85;if(T>.5){if(hero.y<=f){hero.y=f;land()}}else{hero.y=30;hero.vy=0}}
  else{ if(hero.t>=1&&hero.queue.length){const [x,z]=hero.queue.shift();hero.fx=hero.x;hero.fz=hero.z;hero.tx=x;hero.tz=z;hero.t=0;hero.dur=.2+Math.hypot(x-hero.x,z-hero.z)*.03}
    if(hero.t<1){hero.t=Math.min(1,hero.t+dt/hero.dur);hero.x=hero.fx+(hero.tx-hero.fx)*hero.t;hero.z=hero.fz+(hero.tz-hero.fz)*hero.t;const a=top(hero.fx,hero.fz),b=top(hero.tx,hero.tz);hero.y=a+(b-a)*hero.t+.85+Math.sin(Math.PI*hero.t)*(2+Math.abs(b-a)*.45);if(hero.t===1)land()}
    else hero.y+=(top(hero.x,hero.z)+.85-hero.y)*.35}
  hero.sq*=Math.pow(.001,dt);you.position.set(hero.x,hero.y,hero.z);you.scale.set(1+hero.sq*.35,1-hero.sq*.35,1+hero.sq*.35);
  // the camera: looks down on the field; as you scroll it comes down to stand before the door
  const k=Math.max(0,Math.min(1,scrollY/(innerHeight*1.45)));sp+=(k-sp)*.09;const e=sp*sp*(3-2*sp);
  const asp=r.width/r.height;
  const az=(.62+ptr.x*.14)*(1-e),el=(.66+ptr.y*.08)*(1-e)+.13*e,D=110;
  look.set(0,asp<1?4:6,0).lerp(v3.set(door.x,9,door.z),e);
  cam.position.set(look.x+Math.sin(az)*Math.cos(el)*D,look.y+Math.sin(el)*D,look.z+Math.cos(az)*Math.cos(el)*D);cam.lookAt(look);
  const wide0=asp<1?39:Math.max(72,44*asp),wide1=asp<1?17:36,wide=wide0+(wide1-wide0)*e;
  const hw=wide/2,hv=hw/asp;cam.left=-hw;cam.right=hw;cam.top=hv;cam.bottom=-hv;cam.updateProjectionMatrix();
  moon.position.set(asp<1?11:20,19+tideSet*3.2,-13);
  for(const el2 of [$('moves').parentElement,document.querySelector('.tide'),document.querySelector('h1')])el2.style.opacity=Math.max(0,1-sp*2.4),el2.style.visibility=sp>.4?'hidden':'';
  R.render(scene,cam);
}
requestAnimationFrame(frame);
window.__f={wake,say:n=>say(MOVES[n]),reset(){localStorage.removeItem(KEY)},get woken(){let n=0;for(const a of awake)n+=a;return n/COUNT}};

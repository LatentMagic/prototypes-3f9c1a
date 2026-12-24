import * as THREE from 'three';
const cv=document.getElementById('c');
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true});
R.setPixelRatio(Math.min(devicePixelRatio,2));
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();scene.background=new THREE.Color('#1b1917');
const cam=new THREE.OrthographicCamera(-1,1,1,-1,1,400);
scene.add(new THREE.HemisphereLight('#d9d6ff','#2a1c18',1.35));
const sun=new THREE.DirectionalLight('#fff0dc',2.1);sun.position.set(-28,44,18);sun.castShadow=true;
sun.shadow.mapSize.set(1536,1536);Object.assign(sun.shadow.camera,{left:-36,right:36,top:36,bottom:-36,near:1,far:120});sun.shadow.bias=-.0015;scene.add(sun);

const N=46,H=N/2,COUNT=N*N;
const C=(h)=>new THREE.Color(h);
const hash=(x,z)=>{const s=Math.sin(x*127.1+z*311.7)*43758.5453;return s-Math.floor(s)};
const noise=(x,z)=>{const i=Math.floor(x),j=Math.floor(z),f=x-i,g=z-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return (hash(i,j)*(1-u)+hash(i+1,j)*u)*(1-v)+(hash(i,j+1)*(1-u)+hash(i+1,j+1)*u)*v};

/* ---------- worlds: each cell -> {h, c, water} ---------- */
function keep(i,j){
  const x=i-H+.5,z=j-H+.5,n=noise(i*.22,j*.22),m=noise(i*.7+9,j*.7);
  const coast=-1+Math.sin(x*.19)*2.6+(noise(i*.3,4)-.5)*3;
  // keep on the headland
  const kx=x+4,kz=z+11;
  if(Math.abs(kx)<=7&&Math.abs(kz)<=5){
    const tower=Math.abs(Math.abs(kx)-6)<=1.2&&Math.abs(Math.abs(kz)-4)<=1.2;
    if(tower) return {h:13+((i+j)%2)*.9+(kx>0&&kz>0?-3*m:0),c:C('#a390b2')};
    const wall=Math.abs(kx)>5.6||Math.abs(kz)>3.6;
    if(wall){ if(kx>1&&kz>3.6&&kx<5) return {h:7+m*2.4,c:C('#8b7b98')}; return {h:9.6+((i+j)%2)*.8,c:C('#a390b2')};}
    return {h:6.2,c:C((i+j)%2?'#4a3f55':'#54485f')};
  }
  if(z<coast-1.5){ // cliff
    const h=5.6+n*2.2+(z<-15?n*2:0)-Math.max(0,(z-coast+4)*.5);
    const top=z<coast-3.2;
    if(x>6&&x<8.5&&z>-12) return {h:Math.max(1.6,6-(z+12)*.62),c:C('#e5a63b')}; // sea stair
    return {h,c:top?C(m>.72?'#24503c':m>.35?'#1d4231':'#183728'):C('#5d5266')};
  }
  if(z<coast+1.6) return {h:1.25+m*.45,c:C(m>.82?'#d9cfbd':m>.45?'#8d857a':'#746d66')}; // shingle
  const d=Math.min(1,(z-coast)/14);
  return {h:1,water:true,c:C('#328a88').lerp(C('#1d1b3a'),d)};
}
function ship(i,j){
  const x=i-H+.5,z=j-H+.5,m=noise(i*.6,j*.6);
  const a=Math.atan2(z,x),r=Math.hypot(x,z);
  const hull=Math.abs(x)<(z<0?Math.max(0,9+z*.38):9)&&z>-20&&z<15;
  if(Math.abs(x)<3&&z>-6&&z<7) return {h:6.5-Math.abs(x)*.6+(z>3?1.5:0),c:C(z<-3?'#e5a63b':'#f2ebe0')};
  if(hull) return {h:3.6+(((i>>1)+(j>>1))%3)*.45+(Math.abs(x)>6?-.8:0),c:C(Math.abs(x)>7?'#d66847':m>.55?'#a7a2b8':'#8c88a0')};
  if(Math.abs(Math.abs(x)-14)<2.6&&z>-4&&z<12) return {h:5-Math.abs(Math.abs(x)-14)*.7,c:C(z>10?'#d66847':'#a390b2')};
  if(Math.abs(x)<14&&Math.abs(z-3)<2) return {h:2.6,c:C('#5d5266')};
  return {h:hash(i*3,j*7)>.985?1.2:.25,c:C(hash(i*3,j*7)>.985?'#f2ebe0':'#1d1b3a'),star:true};
}
function shrine(i,j){
  const x=i-H+.5,z=j-H+.5,n=noise(i*.25,j*.25),m=noise(i*.8,j*.8);
  const river=Math.abs(x-6-Math.sin(z*.22)*5);
  if(river<2.6) return {h:.8,water:true,c:C('#328a88')};
  const r=Math.max(Math.abs(x+6),Math.abs(z+4));
  if(r<9){const step=Math.floor((9-r)/2);return {h:2+step*2,c:C(r<2?'#e5a63b':step%2?'#b9ad97':'#d8cfbc')};}
  const t=hash(Math.floor(i/3),Math.floor(j/3));
  if(t>.56&&(i%3<2)&&(j%3<2)) return {h:3.5+t*4+m,c:C(t>.9?'#d66847':m>.5?'#2c6a4a':'#1f5139')};
  return {h:1.2+n*1.4,c:C(m>.5?'#1d4231':'#163328')};
}
const WORLDS=[keep,ship,shrine];
const data=WORLDS.map(f=>{const a=[];for(let j=0;j<N;j++)for(let i=0;i<N;i++)a.push(f(i,j));return a});
let world=0;

/* ---------- the field ---------- */
const geo=new THREE.BoxGeometry(.9,1,.9);geo.translate(0,.5,0);
const field=new THREE.InstancedMesh(geo,new THREE.MeshLambertMaterial(),COUNT);
field.castShadow=field.receiveShadow=true;field.frustumCulled=false;scene.add(field);
const base=new THREE.Mesh(new THREE.BoxGeometry(N+.1,2.4,N+.1),new THREE.MeshLambertMaterial({color:'#26221f'}));
base.position.y=-1.25;base.receiveShadow=true;scene.add(base);
const h=new Float32Array(COUNT).fill(.14),vel=new Float32Array(COUNT),awake=new Float32Array(COUNT),wakeAt=new Float32Array(COUNT).fill(1e9),col=[],wave=new Float32Array(COUNT),wv=new Float32Array(COUNT),push=new Float32Array(COUNT);
const sleepC=[C('#2c2926'),C('#33302b')];
for(let k=0;k<COUNT;k++)col.push(sleepC[((k%N)+(k/N|0))%2].clone());
let tide=0,moonT=0;

/* ---------- props (brand shapes) ---------- */
const mat=(c,e)=>new THREE.MeshLambertMaterial({color:c,emissive:e?C(c).multiplyScalar(e):0});
const props=[];
function prop(w,x,z,y,build){const g=new THREE.Group();build(g);g.position.set(x,y,z);g.scale.setScalar(0.001);g.traverse(o=>{if(o.isMesh){o.castShadow=true}});scene.add(g);const p={w,g,x,z,y,s:0,sv:0,on:false};props.push(p);return p;}
function arch(w2,ht,d,c,e){const s=new THREE.Shape();const r=w2/2;s.moveTo(-r,0);s.lineTo(-r,ht);s.absarc(0,ht,r,Math.PI,0,true);s.lineTo(r,0);s.closePath();return new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:24}),mat(c,e));}
const flames=[];
const torch=(g)=>{const s=new THREE.Mesh(new THREE.BoxGeometry(.45,2.6,.45),mat('#f2ebe0',.3));s.position.y=1.3;const f=new THREE.Mesh(new THREE.SphereGeometry(.62,16,12),new THREE.MeshBasicMaterial({color:'#ff8a5c'}));f.position.y=3.2;const l=new THREE.PointLight('#ff8a50',14,11,1.6);l.position.set(0,3.4,.8);g.add(s,f,l);flames.push({f,l,k:Math.random()*9})};
// the Delve cover's door, stood up in the keep's front wall
prop(0,-4,-5.35,6.2,g=>{const a=arch(4.8,2.6,.5,'#c3afd4');const b=arch(2.6,2.1,.7,'#1d1b3a');g.add(a,b);for(let s=0;s<3;s++){const st=new THREE.Mesh(new THREE.BoxGeometry(2.6-s*.6,.32,.3),mat('#e5a63b',.5));st.position.set(0,.3+s*.6,.75);g.add(st);}});
prop(0,-8.2,-4.6,6.2,torch);prop(0,.2,-4.6,6.2,torch);
// sea cave at the foot
prop(0,-12,0.6,1.2,g=>{g.add(arch(4,1.6,.6,'#0f0d0c'))});
// rings of light
const rings=prop(0,-4,-11,19,g=>{for(const [r,t] of [[4.6,.07],[3,.05]]){const m=new THREE.Mesh(new THREE.TorusGeometry(r,t,8,90),new THREE.MeshBasicMaterial({color:'#d9d2ff',transparent:true,opacity:.75}));m.rotation.x=Math.PI/2.3;g.add(m);}});
// griffin: triangles
const wings=[];
const griffin=prop(0,-10,-15,16,g=>{const tri=(pts,c)=>{const b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.Float32BufferAttribute(pts.flat(),3));b.computeVertexNormals();const m=mat(c,.25);m.side=THREE.DoubleSide;return new THREE.Mesh(b,m)};
 const body=new THREE.Group();body.add(tri([[0,0,2.4],[-.7,0,-1.4],[.7,0,-1.4]],'#e5a63b'),tri([[0,0,-1],[-.9,0,-2.8],[.9,0,-2.8]],'#d66847'));
 const head=new THREE.Mesh(new THREE.SphereGeometry(.55,12,10),mat('#f2ebe0',.3));head.position.z=2.4;body.add(head);
 for(const s of [-1,1]){const w=new THREE.Group();w.add(tri([[0,0,1],[s*4.6,0,-.4],[0,0,-1]],'#e5a63b'),tri([[s*2,0,.2],[s*4.6,0,-.4],[s*2.4,0,-1.5]],'#f2ebe0'));body.add(w);wings.push({w,s});}
 g.add(body);});
// the galley
const galley=prop(0,9,13,1.6,g=>{const s=new THREE.Shape();s.moveTo(-4,.9);s.lineTo(4.4,.9);s.quadraticCurveTo(2.6,-1,0,-1);s.quadraticCurveTo(-3,-1,-4,.9);const hull=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:1.8,bevelEnabled:false}),mat('#7d3b2c'));hull.position.z=-.9;const mast=new THREE.Mesh(new THREE.BoxGeometry(.22,6,.22),mat('#f2ebe0'));mast.position.y=3.6;const sh=new THREE.Shape();sh.moveTo(0,1.6);sh.lineTo(3.4,1.6);sh.lineTo(0,6.4);const sail=new THREE.Mesh(new THREE.ShapeGeometry(sh),mat('#f2ebe0',.2));sail.material.side=THREE.DoubleSide;g.add(hull,mast,sail);});
// the moon
const moon=new THREE.Mesh(new THREE.SphereGeometry(1.7,24,20),new THREE.MeshBasicMaterial({color:'#f2ebe0'}));moon.position.set(15,17,-14);scene.add(moon);
// starship: engines
for(const x of [-14,0,14]) prop(1,x,x?13:8,x?3:6,g=>{const e=new THREE.Mesh(new THREE.SphereGeometry(x?1.4:1.8,18,12),new THREE.MeshBasicMaterial({color:'#8fe8e4'}));const l=new THREE.PointLight('#6fd8d4',60,20,1.5);g.add(e,l);flames.push({f:e,l,k:x,c:true})});
prop(1,0,-13,6,g=>{const m=new THREE.Mesh(new THREE.TorusGeometry(3.4,.35,10,60),mat('#e5a63b',.4));m.rotation.x=Math.PI/2;g.add(m)});
// shrine
prop(2,-6,-4,10,g=>{g.add(arch(2.6,2,.8,'#421a28'));const o=new THREE.Mesh(new THREE.SphereGeometry(.9,18,14),new THREE.MeshBasicMaterial({color:'#ffd23a'}));o.position.set(0,4.6,.4);const l=new THREE.PointLight('#ffd23a',50,18,1.5);l.position.copy(o.position);g.add(o,l);flames.push({f:o,l,k:2,c:true})});
prop(2,3,5,2,torch);prop(2,-15,5,2,torch);

/* ---------- waking ---------- */
let T=0,woken=0;
function wake(x,z,rad,delayScale=.018){
  const ci=Math.round(x+H-.5),cj=Math.round(z+H-.5),r=Math.ceil(rad);
  for(let j=cj-r;j<=cj+r;j++)for(let i=ci-r;i<=ci+r;i++){
    if(i<0||j<0||i>=N||j>=N)continue;const d=Math.hypot(i-ci,j-cj);if(d>rad)continue;
    const k=j*N+i;const at=T+d*delayScale+Math.random()*.06;if(at<wakeAt[k])wakeAt[k]=at;
  }
}
function touch(x,z,speed){
  wake(x,z,4.6);
  const ci=Math.round(x+H-.5),cj=Math.round(z+H-.5);
  for(let j=cj-3;j<=cj+3;j++)for(let i=ci-3;i<=ci+3;i++){
    if(i<0||j<0||i>=N||j>=N)continue;const k=j*N+i,d=Math.hypot(i-ci,j-cj);if(d>3.2||!awake[k])continue;
    const f=1-d/3.3;if(data[world][k].water)wv[k]=Math.max(-1.1,wv[k]-f*f*(.35+speed*.45));else push[k]=Math.max(push[k],f*f*(1.4+speed));
  }
}
/* ---------- input ---------- */
const ray=new THREE.Raycaster(),ndc=new THREE.Vector2(),plane=new THREE.Plane(new THREE.Vector3(0,1,0),-3),hit=new THREE.Vector3();
let last=null,ptr={x:0,y:0},down=false,moonDrag=false,touched=0;
function at(e){const r=cv.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(ndc,cam);return ray;}
function move(e,tap){
  ptr.x=e.clientX/innerWidth-.5;ptr.y=e.clientY/innerHeight-.5;
  at(e);
  if(moonDrag){moonT=Math.max(-1,Math.min(1,moonT-(e.movementY||0)*.012));return;}
  // walk the ray down to the surface actually under the finger
  let found=null;const o=ray.ray.origin,d=ray.ray.direction;
  for(let t=20;t<220;t+=.45){const px=o.x+d.x*t,py=o.y+d.y*t,pz=o.z+d.z*t;const i=Math.floor(px+H),j=Math.floor(pz+H);
    if(i<0||j<0||i>=N||j>=N){if(py<0)break;continue;}
    const tg=data[world][j*N+i];if(py<=Math.max(h[j*N+i],tg.h*.4)){found={x:px,z:pz};break;}}
  if(!found){last=null;return;}
  const sp=last?Math.min(1.5,Math.hypot(found.x-last.x,found.z-last.z)*.25):.4;
  if(last){const n=Math.ceil(Math.hypot(found.x-last.x,found.z-last.z)/2);for(let s=1;s<=n;s++)touch(last.x+(found.x-last.x)*s/n,last.z+(found.z-last.z)*s/n,sp);}
  else touch(found.x,found.z,sp);
  last=found;
  if(tap){wake(found.x,found.z,11,.035);}
  if(!touched){touched=1;document.getElementById('hint').textContent='It stays where you woke it.';}
}
cv.addEventListener('pointerdown',e=>{down=true;last=null;at(e);if(ray.intersectObject(moon).length){moonDrag=true;cv.setPointerCapture(e.pointerId);return;}move(e,true)});
cv.addEventListener('pointermove',e=>move(e));
addEventListener('pointerup',()=>{down=false;moonDrag=false;last=null});
addEventListener('pointercancel',()=>{down=false;moonDrag=false;last=null});

/* ---------- the game, said aloud: real first-room moves from Delve 1 ---------- */
const MOVES=[
 {say:'Search the wrack along the tideline',ans:'Wedged in the wrack, half buried, is a boat-hook from the galley\u2019s last visit. You work it loose.',x:-3,z:1},
 {say:'Into the sea cave at the cliff\u2019s foot',ans:'A wide cave opens in the cliff\u2019s foot and swallows the swell, and somewhere inside it a stair climbs to the keep.',x:-12,z:0},
];
const you=document.getElementById('you'),ans=document.getElementById('ans'),movesEl=document.getElementById('moves');
MOVES.forEach(m=>{const b=document.createElement('button');b.textContent=m.say;b.onclick=()=>{you.textContent='\u201c'+m.say+'\u201d';ans.textContent='';let i=0;const t=setInterval(()=>{ans.textContent=m.ans.slice(0,i+=3);if(i>=m.ans.length)clearInterval(t)},22);wake(m.x,m.z,13,.045);setTimeout(()=>touch(m.x,m.z,1.5),500);moonT=Math.min(1,moonT+.45);};movesEl.appendChild(b)});
[...document.querySelectorAll('#weeks button')].forEach((b,n)=>b.onclick=()=>setWorld(n));
function setWorld(n){
  if(n===world)return;world=n;
  [...document.querySelectorAll('#weeks button')].forEach((b,k)=>b.setAttribute('aria-pressed',k===n));
  // a swell crosses the field and leaves the new world behind it
  for(let k=0;k<COUNT;k++){const i=k%N,j=k/N|0;const d=(i+j)*.016;if(awake[k]){awake[k]=0;}wakeAt[k]=T+d+.02+Math.random()*.1;vel[k]+=3+Math.random()*3;wave[k]=wv[k]=0;}
  movesEl.style.display=n?'none':'flex';you.textContent=ans.textContent='';
}

/* ---------- loop ---------- */
const M=new THREE.Matrix4(),tmp=new THREE.Color();
function size(){const r=cv.getBoundingClientRect();R.setSize(r.width,r.height,false);}
addEventListener('resize',size);size();
let scrollP=0,prev=performance.now(),acc=0;
wake(-4,-5,7.5,.07); // it arrives with the door already standing
function step(){
  // water: a plain height-field wave
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i;if(!data[world][k].water||!awake[k]){continue;}
    const nb=(q)=>data[world][q].water&&awake[q]?wave[q]:wave[k];
    const s=(i>0?nb(k-1):wave[k])+(i<N-1?nb(k+1):wave[k])+(j>0?nb(k-N):wave[k])+(j<N-1?nb(k+N):wave[k]);
    wv[k]+=(s*.25-wave[k])*.55-wave[k]*.004;wv[k]*=.975;wave[k]*=.997;}
  for(let k=0;k<COUNT;k++)wave[k]+=wv[k]*.5;
}
function frame(now){
  requestAnimationFrame(frame);
  const dt=Math.min(.05,(now-prev)/1000);prev=now;T+=dt;
  const r=cv.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
  acc+=dt;while(acc>1/60){step();acc-=1/60;}
  tide+=(moonT-tide)*.02;
  const W=data[world];let n=0;
  for(let k=0;k<COUNT;k++){
    const t=W[k],i=k%N,j=k/N|0;
    if(!awake[k]&&T>=wakeAt[k]){awake[k]=1;vel[k]+=2;if(t.water)wv[k]+=((i+j)%9?0:.12);}
    let goal=.14;
    if(awake[k]){n++;goal=t.h;if(t.water)goal=1+tide*.8+Math.max(-1,Math.min(1.3,wave[k]*.5))+Math.sin(i*.45+T*1.3+j*.2)*.13+Math.sin(j*.6-T*1.7)*.11;}
    goal=Math.max(.14,goal-push[k]);push[k]*=.86;
    if(t.water&&awake[k]){h[k]+=(goal-h[k])*.35;vel[k]*=.9;h[k]+=vel[k]*dt;}
    else{vel[k]+=(goal-h[k])*120*dt;vel[k]*=Math.pow(.0009,dt);h[k]+=vel[k]*dt;}
    const hh=Math.max(.06,h[k]);
    M.makeScale(1,hh,1);M.setPosition(i-H+.5,0,j-H+.5);field.setMatrixAt(k,M);
    const want=awake[k]?t.c:sleepC[(i+j)%2];col[k].lerp(want,.09);
    tmp.copy(col[k]);
    if(t.water&&awake[k]){const crest=Math.max(0,Math.min(.34,(wave[k]-.25)*.4));tmp.lerp(FOAM,crest);}
    field.setColorAt(k,tmp);
  }
  woken=n/COUNT;
  field.instanceMatrix.needsUpdate=true;field.instanceColor.needsUpdate=true;
  // props stand once the ground under them has
  for(const p of props){
    const i=Math.max(0,Math.min(N-1,Math.floor(p.x+H))),j=Math.max(0,Math.min(N-1,Math.floor(p.z+H)));
    let on=p.w===world&&awake[j*N+i]>0;
    if(p===rings||p===griffin)on=p.w===world&&woken>.3;
    p.sv+=((on?1:0)-p.s)*90*dt;p.sv*=Math.pow(.002,dt);p.s+=p.sv*dt;p.g.scale.setScalar(Math.max(.001,p.s));p.g.visible=p.s>.02;
  }
  for(const f of flames){const k=1+Math.sin(T*9+f.k)*.08+Math.sin(T*23+f.k*3)*.05;f.f.scale.setScalar(k);if(!f.c)f.l.intensity=14*k*k;}
  rings.g.children.forEach((m,i)=>{m.rotation.z=T*(i?-.3:.18);m.rotation.y=Math.sin(T*.4+i)*.18});
  if(griffin.s>.02){const a=T*.42;const g=griffin.g;g.position.set(-4+Math.cos(a)*11,18+Math.sin(T*.9)*1.2,-9+Math.sin(a)*7);g.rotation.y=Math.atan2(-Math.sin(a)*11,Math.cos(a)*7);for(const {w,s} of wings)w.rotation.z=s*Math.sin(T*3.2)*.42;}
  galley.g.position.y=1.5+tide*.8+Math.sin(T*1.4)*.2;galley.g.position.z=14-tide*5;galley.g.rotation.z=Math.sin(T*1.1)*.05;
  moon.position.y=17+moonT*5;
  // camera: looks down at the dark field, leans in as you scroll
  const sc=Math.max(0,Math.min(1,scrollY/(innerHeight*1.6)));scrollP+=(sc-scrollP)*.08;
  const az=.62+ptr.x*.16-scrollP*.5,el=.66+ptr.y*.08-scrollP*.14,D=110;
  cam.position.set(Math.sin(az)*Math.cos(el)*D,Math.sin(el)*D,Math.cos(az)*Math.cos(el)*D);
  cam.lookAt(0,4,0);
  const asp=r.width/r.height;const wide=asp<1?43-scrollP*4:Math.max(58/asp,52)-scrollP*10;
  const hw=wide/2,hv=hw/asp;cam.left=-hw;cam.right=hw;cam.top=hv;cam.bottom=-hv;cam.updateProjectionMatrix();
  R.render(scene,cam);
}
const FOAM=C('#a9ddd8');
requestAnimationFrame(frame);
window.__s={wake,touch,setWorld,get woken(){return woken}};

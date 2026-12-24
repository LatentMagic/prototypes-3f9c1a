// The world behind the door, drawn in one fragment shader: flat planes at real depths, so the view
// has true parallax, and water that mirrors whatever stands over it.
export const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }`;

export const FRAG = `
precision highp float;
uniform vec2 uRes, uPP;
uniform float uF, uTime, uOpen, uWorld, uHook, uTake, uLit, uRear, uFound, uSpin;
uniform vec2 uWrack, uMoon; // where the wrack lies and the moon hangs, placed for the shape of the screen
uniform vec3 uCam;
uniform vec2 uLook;
uniform vec4 uRip[10];
uniform vec4 uBird[9];

const float ZW = 6.0, DW = 1.05, DS = 2.5;

vec3 C(float r,float g,float b){ return vec3(r,g,b)/255.; }
float h21(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float box(vec2 p, vec2 c, vec2 h){ vec2 d = abs(p-c)-h; return length(max(d,0.))+min(max(d.x,d.y),0.); }
float seg(vec2 p, vec2 a, vec2 b){ vec2 pa=p-a, ba=b-a; return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.)); }
float tri(vec2 p, vec2 a, vec2 b, vec2 c){
  vec2 e0=b-a,e1=c-b,e2=a-c,v0=p-a,v1=p-b,v2=p-c;
  vec2 q0=v0-e0*clamp(dot(v0,e0)/dot(e0,e0),0.,1.), q1=v1-e1*clamp(dot(v1,e1)/dot(e1,e1),0.,1.), q2=v2-e2*clamp(dot(v2,e2)/dot(e2,e2),0.,1.);
  float s=sign(e0.x*e2.y-e0.y*e2.x);
  vec2 d=min(min(vec2(dot(q0,q0),s*(v0.x*e0.y-v0.y*e0.x)),vec2(dot(q1,q1),s*(v1.x*e1.y-v1.y*e1.x))),vec2(dot(q2,q2),s*(v2.x*e2.y-v2.y*e2.x)));
  return -sqrt(d.x)*sign(d.y);
}
float arch(vec2 p, float w, float s){ // round-headed opening standing on y=0
  if(p.y > s) return length(p-vec2(0.,s))-w;
  return max(abs(p.x)-w, -p.y);
}
float cov(float d, float px){ return clamp(.5 - d/px, 0., 1.); }
void paint(inout vec3 col, vec3 c, float d, float px){ col = mix(col, c, cov(d,px)); }

/* ---------- palettes: 0 the cove, 1 the dunes, 2 the glass lake ---------- */
vec3 pick(vec3 a, vec3 b, vec3 c){ return uWorld<.5 ? a : (uWorld<1.5 ? b : c); }

/* ---------- sky ---------- */
vec3 sky(vec3 rd){
  vec2 q = rd.xy/max(rd.z,.05);
  float h = clamp(q.y/.75,0.,1.);
  vec3 lo = pick(C(66.,57.,112.), C(148.,66.,62.), C(30.,78.,74.));
  vec3 hi = pick(C(19.,17.,33.), C(34.,16.,30.), C(11.,20.,30.));
  vec3 col = mix(lo, hi, sqrt(h));
  float px = 2.*uF/uRes.y;
  // stars: small square pixels
  vec2 g = q*46.; vec2 id = floor(g); float r = h21(id);
  if(r > .93){
    vec2 o = fract(g) - (.25+.5*vec2(h21(id+3.1), h21(id+7.7)));
    float sz = .035 + .09*pow(h21(id+1.3),3.);
    float tw = .72 + .28*sin(uTime*(.4+r)+r*60.);
    col = mix(col, C(242.,235.,224.), cov(max(abs(o.x),abs(o.y))-sz, px*46.) * tw * smoothstep(.02,.16,q.y));
  }
  if(uWorld < .5){
    vec2 m = q - uMoon;
    col += vec3(.13,.12,.19)*exp(-max(length(m)-.052,0.)*8.);
    paint(col, C(242.,235.,224.), length(m)-.052, px);
    paint(col, C(214.,205.,196.), length(m-vec2(.014,.01))-.011, px);
    paint(col, C(214.,205.,196.), length(m-vec2(-.018,-.016))-.007, px);
  } else if(uWorld < 1.5){
    paint(col, C(229.,166.,59.), length(q-vec2(-.01,.31))-.085, px);
    paint(col, C(242.,235.,224.), length(q-vec2(-.19,.21))-.026, px);
  } else {
    vec2 m = q - vec2(.0,.33);
    float e = length(m*mat2(.94,.34,-.34,.94)*vec2(1.,3.4));
    if(e>.2 && m.y>0.) paint(col, C(163.,144.,178.), abs(e-.235)-.012, px*2.4);
    paint(col, C(50.,138.,136.), length(m)-.078, px);
    paint(col, C(92.,170.,158.), max(length(m)-.078, -(length(m-vec2(.03,-.025))-.078)), px);
    if(e>.2 && m.y<=0.) paint(col, C(163.,144.,178.), abs(e-.235)-.012, px*2.4);
  }
  // the pale rings, far above the cliff
  if(uWorld < .5){
    vec2 c = q - vec2(.11,.44);
    for(int i=0;i<3;i++){
      float fi = float(i);
      float a = .42 - fi*.33 + sin(uTime*.11+fi*2.)*.12;
      mat2 R = mat2(cos(a),-sin(a),sin(a),cos(a));
      vec2 v = R*c; v.y *= 2.7 + .5*sin(uTime*.17+fi);
      float rad = .085 + fi*.036;
      float th = atan(v.y,v.x);
      float gap = smoothstep(.10,.30,abs(sin(th*.5 - uSpin*(1.-fi*.3) - fi*2.1)));
      float d = abs(length(v)-rad) - .0012;
      col = mix(col, C(242.,235.,224.), cov(d, px*1.8)*gap*(.62-fi*.12));
      // a bead riding each ring
      float b = uSpin*(2.-fi*.6)+fi*2.;
      vec2 bp = vec2(cos(b),sin(b))*rad;
      col = mix(col, C(242.,235.,224.), cov(max(abs(v.x-bp.x),abs(v.y-bp.y))-.006, px*2.)*.9);
    }
  }
  return col;
}

/* ---------- the things that stand up, far to near ---------- */
float cliffL(float y){ // the cliff's seaward edge
  if(y<1.3) return .05 + y*.08;
  if(y<2.9) return .15 + (y-1.3)*.5;
  return .95 + (y-2.9)*.12;
}
float crag(float x){
  float k = (x-4.9)*1.3, i = floor(k);
  return mix(h21(vec2(i,11.)), h21(vec2(i+1.,11.)), fract(k));
}
float cliffT(float x){
  if(x<1.35) return 3.15 + (x-.9)*.2;
  if(x<1.95) return 3.95;
  if(x<4.9) return 4.55;
  // past the keep the rock breaks into crags
  float t = 4.5 - smoothstep(4.9,8.,x)*1.1 + smoothstep(8.,12.,x)*.9;
  return t + ((crag(x)-.42)*1.9 + abs(fract(x*2.7)-.5)*.22) * smoothstep(4.9,5.5,x);
}

void cliff(inout vec3 col, vec2 p, float px){
  float d = max(cliffL(p.y)-p.x, p.y-cliffT(p.x));
  if(d>px) return;
  vec3 c = C(40.,36.,58.);
  float band = floor(p.y*2.1 + h21(vec2(floor(p.x*1.3),1.))*.8);
  c += (h21(vec2(band, floor(p.x*.9+band*.37)))-.5)*.035;
  if(p.x - cliffL(p.y) < .2) c = C(84.,76.,116.);           // moonlit edge
  if(cliffT(p.x)-p.y < .09) c = C(108.,98.,140.);            // lit lip
  // rock faces: broad slanted buttresses, the seaward side of each catching the moon
  float k = p.x*.85 + p.y*.32 + (crag(p.x*1.4+p.y*.3)-.5)*.7;
  float f = fract(k), slab = h21(vec2(floor(k), 7.));
  if(p.x>2.2 && p.y < cliffT(p.x)-.15-slab*.9 && p.y > .35+slab*.8){
    c *= f < .3+slab*.2 ? 1.26 : .86 + slab*.14;
  }
  c = mix(c, C(25.,22.,38.), smoothstep(1.,0.,p.y)*.6);
  paint(col, c, d, px);
  // the stair, from the cave up to the keep
  vec2 pts0=vec2(1.62,.95), pts1=vec2(2.75,2.1), pts2=vec2(1.62,3.05), pts3=vec2(2.6,4.5);
  float st = min(min(seg(p,pts0,pts1), seg(p,pts1,pts2)), seg(p,pts2,pts3));
  if(st < .2){
    float tread = step(.5, fract(p.x*7.));
    paint(col, C(150.,139.,164.), st - .035 - tread*.028, px);
  }
  // the sea cave: the same arch as the door
  vec2 cp = p - vec2(1.12,0.);
  float cv = arch(cp, .46, .72);
  if(cv < px){
    vec3 inner = C(10.,9.,18.);
    float sw = sin(uTime*1.1)*.07;
    for(int i=0;i<3;i++){
      float yy = .14 + float(i)*.17 + sw*(1.-float(i)*.25);
      inner = mix(inner, C(108.,98.,140.), cov(abs(p.y-yy - sin(p.x*9.+uTime*1.6+float(i))*.018)-.012, px)*(.8-float(i)*.22));
    }
    paint(col, C(108.,98.,140.), cv-.055, px);
    paint(col, inner, cv, px);
  }
}

void window_(inout vec3 col, vec2 p, vec2 at, float on, float px){
  float d = arch(p-at, .085, .17);
  paint(col, mix(C(20.,18.,32.), C(229.,166.,59.), on), d, px);
}

void griffin(inout vec3 col, vec2 p, float px){
  vec2 g = (p - vec2(3.0, 6.75))/1.05;
  g.y -= uRear*.28;
  float a = uRear*.5; g = mat2(cos(a),-sin(a),sin(a),cos(a))*g;
  float pp = px/1.05;
  if(max(abs(g.x),abs(g.y-.4))>1.5) return;
  float flap = sin(uTime*1.25)*.5+.5;
  float lift = mix(.35 + flap*.18, 1.05 + sin(uTime*7.)*.18*uRear, uRear);
  vec3 body = C(214.,104.,71.), wing = C(242.,235.,224.);
  // far wing
  paint(col, C(166.,150.,160.), tri(g, vec2(-.02,.3), vec2(.34,.36), vec2(.62,.42+lift*.8)), pp);
  // tail
  paint(col, body, seg(g, vec2(.34,.12), vec2(.62,.02))-.035, pp);
  paint(col, body, seg(g, vec2(.62,.02), vec2(.74,.26+sin(uTime*.9)*.05))-.03, pp);
  paint(col, C(229.,166.,59.), length(g-vec2(.74,.3+sin(uTime*.9)*.05))-.065, pp);
  // haunch and chest
  paint(col, body, length((g-vec2(.14,.19))*vec2(.8,1.15))-.22, pp);
  paint(col, body, seg(g, vec2(.06,.2), vec2(-.26,.38))-.15, pp);
  // legs
  paint(col, C(229.,166.,59.), seg(g, vec2(-.24,.28), vec2(-.3,.0))-.038, pp);
  paint(col, C(229.,166.,59.), seg(g, vec2(.2,.1), vec2(.14,.0))-.042, pp);
  // eagle head, beak, eye
  vec2 hd = vec2(-.38,.62);
  paint(col, wing, seg(g, vec2(-.3,.42), hd)-.085, pp);
  paint(col, wing, length(g-hd)-.135, pp);
  paint(col, C(229.,166.,59.), tri(g, hd+vec2(-.1,.07), hd+vec2(-.31,-.04), hd+vec2(-.07,-.07)), pp);
  paint(col, C(27.,25.,23.), length(g-hd-vec2(-.035,.03))-.024, pp);
  paint(col, wing, tri(g, hd+vec2(.0,.1), hd+vec2(.1,.3), hd+vec2(.11,.04)), pp);
  // near wing: three straight feathers from the shoulder
  vec2 sh = vec2(-.1,.36);
  paint(col, wing, tri(g, sh, vec2(.2,.3), vec2(.36,.46+lift)), pp);
  paint(col, C(214.,205.,196.), tri(g, sh+vec2(.1,-.02), vec2(.36,.27), vec2(.66,.36+lift*.66)), pp);
  paint(col, C(166.,150.,160.), tri(g, sh+vec2(.18,-.05), vec2(.4,.22), vec2(.76,.27+lift*.34)), pp);
}

void keep(inout vec3 col, vec2 p, float px){
  p = vec2(3.0,4.5) + (p - vec2(3.0,4.5))/1.3; px /= 1.3;
  if(p.x<1.7 || p.x>5. || p.y<4.4 || p.y>9.4){ griffin(col,p,px); return; }
  vec3 wall = C(62.,55.,86.), lit = C(108.,98.,140.);
  float d = box(p, vec2(3.3,5.02), vec2(1.25,.52));
  for(int i=0;i<6;i++) d = min(d, box(p, vec2(2.18+float(i)*.45,5.62), vec2(.11,.11)));
  paint(col, wall, d, px);
  float tw = box(p, vec2(3.0,5.6), vec2(.52,.98));
  for(int i=0;i<3;i++) tw = min(tw, box(p, vec2(2.6+float(i)*.4,6.68), vec2(.11,.13)));
  paint(col, C(74.,66.,102.), tw, px);
  paint(col, lit, max(tw, p.x-2.6), px);
  paint(col, lit, max(d, p.x-2.14), px);
  window_(col, p, vec2(2.8,5.75), .35+.65*uLit, px);
  window_(col, p, vec2(3.2,5.75), smoothstep(.2,.6,uLit), px);
  window_(col, p, vec2(3.95,4.85), smoothstep(.4,.8,uLit), px);
  window_(col, p, vec2(2.35,4.85), smoothstep(.6,1.,uLit), px);
  // the griffin's chain
  float ch = seg(p, vec2(3.15,6.82), vec2(3.55,5.62));
  if(ch < .1) paint(col, C(145.,139.,128.), max(ch-.022, .5-fract(p.y*9.)-.2), px);
  griffin(col,p,px);
}

void headland(inout vec3 col, vec2 p, float px){
  if(uWorld < .5){
    float t = max(max(2.4 - abs(p.x+19.)*.42, 1.3 - abs(p.x+14.)*.5), .7 - abs(p.x+5.)*.55);
    paint(col, C(33.,29.,55.), max(p.y-t, -p.y), px);
  } else if(uWorld < 1.5){
    float t = 2.6 + 1.6*sin(p.x*.17+1.2) + .7*sin(p.x*.41);
    paint(col, C(110.,46.,52.), max(p.y-t,-p.y), px);
  } else {
    float t = 1.5 + 2.6*abs(fract(p.x*.09)-.5) + 1.2*abs(fract(p.x*.23+.3)-.5);
    paint(col, C(18.,48.,52.), max(p.y-t,-p.y), px);
  }
}

/* the dunes' stepped temple and the lake's towers take the cliff's place */
void temple(inout vec3 col, vec2 p, float px){
  float d = 1e3;
  for(int i=0;i<6;i++){
    float fi=float(i);
    d = min(d, box(p, vec2(2.7, .45+fi*.9), vec2(3.1-fi*.46, .45)));
  }
  paint(col, C(66.,30.,42.), d, px);
  if(d<px){
    paint(col, C(150.,70.,62.), max(d, p.x-(2.7 - 3.1 + floor(p.y/.9)*.46 + .34)), px);
    paint(col, C(214.,104.,71.), max(d, .86-mod(p.y,.9)), px);
  }
  float dr = arch(p-vec2(1.6,0.), .42, .75);
  paint(col, C(229.,166.,59.), dr-.07, px);
  paint(col, C(34.,16.,30.), dr, px);
  float st = box(p, vec2(1.6,.09), vec2(.8,.09));
  paint(col, C(229.,166.,59.), st, px);
  // a disc turning over the top step
  vec2 q = p - vec2(2.7, 6.5);
  float an = atan(q.y,q.x) + uSpin*.5;
  paint(col, C(242.,235.,224.), abs(length(q)-.55)-.05, px);
  paint(col, C(229.,166.,59.), max(length(q)-.36, -cos(an*4.)*.2), px);
}
void towers(inout vec3 col, vec2 p, float px){
  for(int i=0;i<4;i++){
    float fi=float(i);
    float x = .9 + fi*1.15 - step(2.5,fi)*.1;
    float hh = i==0?3.0 : i==1?6.4 : i==2?4.3 : 2.2;
    float w = .3;
    float d = arch(p-vec2(x,0.), w, hh);
    if(d>px) continue;
    vec3 c = C(27.,66.,70.);
    paint(col, c, d, px);
    paint(col, C(72.,150.,140.), max(d, p.x-(x-.17)), px);
    for(int j=0;j<5;j++){
      float wy = .8+float(j)*1.1;
      if(wy < hh-.4){
        float on = smoothstep(0.,1., uLit*2.2 - float(j)*.22 - fi*.1 + (h21(vec2(fi,float(j)))>.55?1.:0.));
        paint(col, mix(C(11.,28.,36.),C(229.,166.,59.),clamp(on,0.,1.)), box(p, vec2(x+.06,wy), vec2(.055,.14)), px);
      }
    }
  }
  // shards of glass, slowly turning above the towers
  for(int i=0;i<3;i++){
    float fi=float(i);
    vec2 q = p - vec2(1.0+fi*1.5, 7.4 - abs(fi-1.)*1.1 + sin(uTime*.5+fi*2.)*.18);
    float a = uSpin*(.3+fi*.1)+fi; q = mat2(cos(a),-sin(a),sin(a),cos(a))*q;
    paint(col, fi==1.?C(163.,144.,178.):C(92.,170.,158.), abs(q.x)+abs(q.y)*.6-.24, px);
  }
}

void posts(inout vec3 col, vec2 p, float x, float hh, float px){
  if(uWorld<.5){
    float d = box(p, vec2(x,hh*.5), vec2(.09,hh*.5));
    paint(col, C(30.,24.,32.), d, px);
    paint(col, C(128.,112.,128.), max(d, p.x-(x-.035)), px);
    paint(col, C(128.,112.,128.), box(p, vec2(x,hh), vec2(.12,.035)), px);
  } else if(uWorld<1.5){
    float d = max(abs(p.x-x)-(.2-p.y*.05), max(p.y-hh*1.5, -p.y));
    d = min(d, tri(p, vec2(x-.125,hh*1.5), vec2(x+.125,hh*1.5), vec2(x,hh*1.5+.3)));
    paint(col, C(52.,22.,34.), d, px);
    paint(col, C(214.,104.,71.), max(d, p.x-(x-.06)), px);
  } else {
    float yy = hh*.6 + sin(uTime*.7+x*3.)*.09;
    paint(col, C(92.,170.,158.), abs(p.x-x)+abs(p.y-yy)*.55-.17, px);
  }
}

void hookAt(inout vec3 col, vec2 p, float px){
  if(uHook < .001 || uTake > .97 || uWorld > .5) return;
  float up = uHook;
  vec2 q = p - vec2(uWrack.x, .07 + up*.27 + sin(uTime*.9)*.015*up - uTake*uTake*.5);
  float a = mix(1.52, 1.08 + sin(uTime*.6)*.03, up);
  q = mat2(cos(a),-sin(a),sin(a),cos(a))*q;
  float size = .8*(1.-uTake*.75);
  q /= size; px /= size;
  if(dot(q,q)>1.2) return;
  float d = seg(q, vec2(0.,-.62), vec2(0.,.48))-.028;
  float hk = max(abs(length(q-vec2(.13,.42))-.13)-.028, -(q.y-.42));
  hk = max(abs(length(q-vec2(.13,.42))-.13)-.028, .42-q.y);
  d = min(d, hk);
  d = min(d, tri(q, vec2(-.045,.46), vec2(.045,.46), vec2(0.,.72)));
  d = min(d, seg(q, vec2(.26,.42), vec2(.24,.31))-.022);
  col += C(70.,66.,104.)*exp(-max(d,0.)*30.)*.3*up*(1.-uTake);   // moonlight catching it
  paint(col, C(20.,18.,30.), d-.016, px);
  paint(col, C(158.,148.,176.), d, px);
  paint(col, C(232.,226.,238.), max(d, q.x-.004), px);
  paint(col, C(196.,94.,70.), box(q, vec2(0.,-.42), vec2(.036,.13)), px);
}

void birds(inout vec3 col, vec3 ro, vec3 rd, float tmax){
  for(int i=0;i<9;i++){
    vec4 b = uBird[i];
    float t = (b.z-ro.z)/rd.z;
    if(t<=0. || t>tmax) continue;
    vec2 p = ((ro+rd*t).xy - b.xy)*1.25;
    if(abs(p.x)>.5 || abs(p.y)>.5) continue;
    float px = 1.25*t*2.*uF/uRes.y;
    float fl = sin(b.w)*.1;
    p.x = abs(p.x);
    float d = min(seg(p, vec2(0.), vec2(.13,.05+fl*.6)), seg(p, vec2(.13,.05+fl*.6), vec2(.27,fl-.02))) - .02;
    paint(col, pick(C(214.,205.,196.), C(34.,16.,30.), C(242.,235.,224.)), d, px);
  }
}

/* everything above the ground, along one ray */
vec3 above(vec3 ro, vec3 rd, float tmax){
  vec3 col = sky(rd);
  float t, px; vec2 p;
  float K = 2.*uF/uRes.y;
  t = (48.-ro.z)/rd.z; if(t>0. && t<tmax){ p=(ro+rd*t).xy; headland(col,p,t*K); }
  t = (25.-ro.z)/rd.z; if(t>0. && t<tmax){ p=(ro+rd*t).xy; if(uWorld<.5) keep(col,p,t*K); }
  t = (24.-ro.z)/rd.z; if(t>0. && t<tmax){ p=(ro+rd*t).xy; px=t*K; if(uWorld<.5) cliff(col,p,px); else if(uWorld<1.5) temple(col,p,px); else towers(col,p,px); }
  birds(col, ro, rd, tmax);
  t = (19.-ro.z)/rd.z; if(t>0. && t<tmax) posts(col, (ro+rd*t).xy, -2.55, 1.05, t*K);
  t = (17.-ro.z)/rd.z; if(t>0. && t<tmax) posts(col, (ro+rd*t).xy, -1.75, 1.3, t*K);
  t = (15.3-ro.z)/rd.z; if(t>0. && t<tmax) posts(col, (ro+rd*t).xy, -2.05, .8, t*K);
  t = (uWrack.y-ro.z)/rd.z; if(t>0. && t<tmax) hookAt(col, (ro+rd*t).xy, t*K);
  return col;
}

float shore(float x){
  return 13.6 + .55*sin(x*.8+1.) + .25*sin(x*2.3) + .22*sin(uTime*.75 + x*.5);
}

vec2 ripples(vec2 P){
  vec2 g = vec2(0.);
  for(int i=0;i<10;i++){
    vec4 r = uRip[i];
    if(r.w <= 0.) continue;
    float age = uTime - r.z;
    if(age < 0. || age > 4.5) continue;
    vec2 d = P - r.xy; float l = max(length(d), .001);
    float w = l - age*2.3;
    float env = exp(-w*w*2.6) * exp(-age*.85) * r.w;
    g += d/l * cos(w*8.5) * env;
  }
  return g;
}

vec3 ground(vec3 ro, vec3 rd){
  float t = -ro.y/rd.y;
  vec3 P = ro + rd*t;
  float px = t*2.*uF/uRes.y;
  float fade = 1./(1.+t*t*.0018);
  float sh = shore(P.x);
  bool dune = uWorld>.5 && uWorld<1.5;
  if(dune){
    vec2 g = ripples(P.xz);
    float ridge = P.z*1.7 + sin(P.x*.55)*1.8 + sin(P.x*1.7+P.z*.4)*.4 + (g.x+g.y)*2.2 - uTime*.05;
    float f = fract(ridge);
    vec3 c = mix(C(124.,52.,52.), C(190.,88.,66.), smoothstep(.1,.75,f));
    c = mix(c, C(229.,166.,59.), smoothstep(.86,.9,f)*(1.-smoothstep(.94,.98,f))*.8);
    c = mix(C(160.,73.,63.), c, clamp(1.25 - px*24., 0., 1.)*fade);
    return mix(c, C(66.,30.,42.), smoothstep(9.,6.,P.z)*.5);
  }
  if(P.z > sh || uWorld>1.5){
    // water: a few crossing swells, and whatever a hand has started
    vec2 q = P.xz;
    float calm = uWorld>1.5 ? .22 : 1.;
    vec2 g = vec2(0.);
    g += vec2(.12,1.)*cos(dot(q,vec2(.3,2.4)) + uTime*1.3)*.026;
    g += vec2(-.5,.86)*cos(dot(q,vec2(-2.1,3.7)) + uTime*1.9)*.016;
    g += vec2(.8,.6)*cos(dot(q,vec2(5.3,4.1)) - uTime*2.3)*.009;
    g += vec2(.2,1.)*cos(dot(q,vec2(1.3,7.9)) + uTime*2.7 + sin(q.x*2.))*.011;
    g.y += sin(q.y*13. - uTime*2.1 + sin(q.x*1.7+q.y)*1.5)*.03/(1.+t*.03);
    g *= calm * (.35 + .65/(1.+t*.05));
    vec2 rg = ripples(q);
    g += rg*.58;
    vec3 n = normalize(vec3(-g.x, 1., -g.y));
    vec3 r = reflect(rd, n); r.y = abs(r.y)+.002;
    vec3 refl = above(P, r, 1e4);
    float fr = .42 + .55*pow(1.-clamp(-rd.y,0.,1.), 4.);
    vec3 deep = pick(C(20.,18.,38.), C(0.,0.,0.), C(9.,22.,30.));
    vec3 col = mix(deep, refl, fr);
    col += pick(C(52.,46.,92.), C(0.,0.,0.), C(30.,70.,72.)) * max(0., g.y)*1.6;
    // the crest of anything you start catches the moon
    col = mix(col, pick(C(178.,166.,206.), C(0.,0.,0.), C(120.,196.,182.)), smoothstep(.12,.5,abs(rg.y)+abs(rg.x)*.6)*.78*step(0., -rg.y));
    float foam = uWorld>1.5 ? 1. : abs(P.z - sh - .06);
    col = mix(col, C(178.,170.,198.), cov(foam-.018, px*2.)*.55);
    float foam2 = uWorld>1.5 ? 1. : abs(P.z - sh - .55 - .2*sin(uTime*.75+P.x*.5+1.6));
    col = mix(col, C(128.,112.,150.), cov(foam2-.015, px*2.)*.45*step(.35, h21(vec2(floor(P.x*3.),3.))));
    return col;
  }
  // shingle, wet and black under the stars: flat stones, each the nearest of its neighbours
  vec2 q = P.xz*vec2(5.4,7.4);
  vec2 cell = floor(q);
  float d1 = 9., d2 = 9.; vec2 id = cell, off = vec2(0.);
  for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){
    vec2 k = cell + vec2(x,y);
    vec2 v = k + vec2(h21(k+9.), h21(k+4.))*.9 + .05 - q;
    float dd = dot(v*vec2(.9,1.1),v*vec2(.9,1.1));
    if(dd<d1){ d2=d1; d1=dd; id=k; off=v; } else if(dd<d2) d2=dd;
  }
  float r = h21(id);
  vec3 stone = mix(C(27.,23.,35.), C(62.,54.,77.), r*r);
  if(r>.95) stone = C(108.,97.,124.);
  float edge = sqrt(d2)-sqrt(d1);
  float aa = px*5.5;
  vec3 c = mix(C(21.,18.,28.), stone, smoothstep(.05-aa, .05+aa+.06, edge));
  c = mix(c, stone*1.6+.035, smoothstep(.02,.4,-off.y)*step(.55,h21(id+6.))*smoothstep(.04,.14,edge)*.7);
  c = mix(C(34.,29.,44.), c, clamp(1.-px*3.,0.,1.));
  c = mix(c, C(96.,86.,130.), smoothstep(.7,0.,sh-P.z)*.45);      // the wet edge mirrors the sky
  // the wrack, and the glint in it
  vec2 w = P.xz - uWrack;
  float wd = length(w*vec2(.75,1.9));
  if(wd < 1.2){
    // a tangle of thin, wandering weed, heaviest in the middle
    for(int i=0;i<14;i++){
      float fi=float(i);
      vec2 a = vec2(h21(vec2(fi,1.))-.5, (h21(vec2(fi,2.))-.5)*.55)*1.25;
      vec2 b = a + vec2(h21(vec2(fi,3.))-.5, (h21(vec2(fi,4.))-.5)*.6)*.85;
      vec2 v = w + vec2(sin(w.y*17.+fi)*.05, sin(w.x*13.+fi*2.)*.055);
      float strand = seg(v, a, b) - (.008+.014*h21(vec2(fi,6.)));
      c = mix(c, mix(C(50.,96.,72.), C(132.,110.,62.), h21(vec2(fi,8.))), cov(strand,px*1.5));
    }
    if(uFound<.5){
      // only the end of the haft and the curl of the hook show above the weed
      float iron = min(seg(w, vec2(.05,.03), vec2(.34,.16))-.024, max(abs(length((w-vec2(.38,.1))*vec2(1.,1.5))-.085)-.02, .3-w.x));
      c = mix(c, C(158.,148.,176.), cov(iron, px*1.5));
      float gl = pow(max(0., sin(uTime*1.4)),6.);
      vec2 s = w - vec2(.34,.16);
      float star = min(max(abs(s.x)-.008, abs(s.y)-.025-.06*gl), max(abs(s.y)-.008, abs(s.x)-.025-.06*gl));
      c = mix(c, C(242.,210.,150.), cov(star, px*1.5));
    }
  }
  return c;
}

vec3 world(vec3 ro, vec3 rd){
  if(rd.y < 0.){
    float tg = -ro.y/rd.y;
    vec3 col = ground(ro, rd);
    // things standing nearer than the ground they hide
    float K = 2.*uF/uRes.y; float t;
    t = (25.-ro.z)/rd.z; if(uWorld<.5 && t>0. && t<tg) keep(col,(ro+rd*t).xy,t*K);
    t = (24.-ro.z)/rd.z; if(t>0. && t<tg){ vec2 p=(ro+rd*t).xy; if(uWorld<.5) cliff(col,p,t*K); else if(uWorld<1.5) temple(col,p,t*K); else towers(col,p,t*K); }
    t = (19.-ro.z)/rd.z; if(t>0. && t<tg) posts(col, (ro+rd*t).xy, -2.55, 1.05, t*K);
    t = (17.-ro.z)/rd.z; if(t>0. && t<tg) posts(col, (ro+rd*t).xy, -1.75, 1.3, t*K);
    t = (15.3-ro.z)/rd.z; if(t>0. && t<tg) posts(col, (ro+rd*t).xy, -2.05, .8, t*K);
    t = (uWrack.y-ro.z)/rd.z; if(t>0. && t<tg) hookAt(col, (ro+rd*t).xy, t*K);
    return col;
  }
  return above(ro, rd, 1e5);
}

/* ---------- the wall and the door ---------- */
// torchlight: two flames, each with its own unsteadiness
float torch(vec2 p, float x, float seed){
  float f = .9 + .07*sin(uTime*7.3+seed) + .05*sin(uTime*11.9+seed*2.);
  vec2 d = (p - vec2(x,2.55))*vec2(1.,.72);
  return f*exp(-dot(d,d)*1.15);
}
// dressed stone in the dark, seen only as far as the flames reach
vec3 masonry(vec3 col, vec2 p, float px){
  float lit = torch(p,-1.66,0.) + torch(p,1.66,2.6);
  if(lit < .004) return col;
  float row = floor(p.y/.34);
  float u = p.x/.7 + mod(row,2.)*.5 + h21(vec2(row,5.))*.12;
  vec2 f = vec2(fract(u)*.7, fract(p.y/.34)*.34);
  float edge = min(min(f.x, .7-f.x), min(f.y, .34-f.y));
  float n = h21(vec2(floor(u), row));
  vec3 stone = pick(C(96.,66.,62.), C(110.,62.,54.), C(40.,78.,78.)) * (.72+.5*n);
  stone *= 1. + .35*cov(abs(f.y-.31)-.016, px);
  vec3 c = mix(stone*.35, stone, smoothstep(.006, .03+px, edge));
  return mix(col, c, clamp(lit*.95,0.,.92));
}
vec3 page = vec3(27.,25.,23.)/255.;

vec3 frameCol(){ return pick(C(163.,144.,178.), C(229.,166.,59.), C(50.,138.,136.)); }
vec3 leafCol(){ return pick(C(66.,26.,40.), C(22.,51.,40.), C(29.,27.,58.)); }

vec3 leafPaint(float s, float y, float side){
  vec3 c = leafCol();
  float px = .012;
  // planks and two iron straps
  c += (h21(vec2(floor(s*5.7), side))-.5)*.045;
  c = mix(c, c*.55, cov(abs(fract(s*5.7)-.02)-.035, .03));
  float strap = min(abs(y-.7), abs(y-2.35))-.075;
  strap = max(strap, s-.86);
  paint(c, C(27.,25.,23.), strap, px);
  if(strap<0.) paint(c, C(145.,139.,128.), length(vec2(fract(s*4.6)/4.6-.109, min(abs(y-.7),abs(y-2.35))))-.026, px);
  paint(c, C(229.,166.,59.), abs(length(vec2(s-.86,y-1.5))-.09)-.022, px);
  return c;
}

float tongue(vec2 q, float h, float w, float sway, float seed){
  float t = q.y/h;
  float x = q.x - sway*t*t - sin(q.y*13. - uTime*8. + seed)*.022*clamp(t,0.,1.);
  float wide = w*1.95*sqrt(clamp(t+.14,0.,1.))*max(1.-t,0.);
  return max(abs(x)-wide, max(-t-.14, t-1.)*h);
}
vec3 flame(vec3 col, vec2 p, float x, float seed, float px){
  vec2 q = p - vec2(x,2.62);
  float beat = .92 + .08*sin(uTime*9.1+seed) + .05*sin(uTime*14.3+seed*3.);
  col += C(120.,58.,22.)*exp(-dot(q-vec2(0.,.14),q-vec2(0.,.14))*9.)*.55*beat;
  // the bracket, the wooden haft and the iron cup
  paint(col, C(70.,64.,66.), box(p, vec2(x,2.02), vec2(.13,.03)), px);
  float hw = .038 + (p.y-1.7)*.05;
  float haft = max(abs(p.x-x)-hw, abs(p.y-2.06)-.36);
  paint(col, C(92.,56.,40.), haft, px);
  paint(col, C(136.,86.,52.), max(haft, (x-p.x)*sign(-x)+.008), px);
  float cup = max(abs(p.x-x)-(.075+(p.y-2.42)*.45), abs(p.y-2.51)-.09);
  paint(col, C(58.,53.,56.), cup, px);
  paint(col, C(145.,129.,120.), box(p, vec2(x,2.6), vec2(.125,.018)), px);
  float sway = sin(uTime*2.3+seed)*.04 + sin(uTime*3.7+seed*2.)*.022;
  paint(col, C(196.,78.,56.), tongue(q, .5*beat, .14, sway, seed), px);
  paint(col, C(229.,146.,59.), tongue(q-vec2(.012,0.), .34*beat, .098, sway*.7, seed+2.), px);
  paint(col, C(252.,222.,150.), tongue(q-vec2(-.006,0.), .2*beat, .055, sway*.4, seed+4.), px);
  return col;
}

void main(){
  vec2 uv = (gl_FragCoord.xy - uPP*uRes) / uRes.y * 2.;
  vec3 ro = uCam;
  vec3 rd = vec3(uv*uF + uLook, 1.);
  rd = normalize(rd);
  vec3 col;
  float tw = (ZW - ro.z)/rd.z;
  if(ro.z >= ZW - .05){ col = world(ro, rd); }
  else {
    // the floor on this side
    float tf = rd.y<0. ? -ro.y/rd.y : 1e5;
    if(tf < tw){
      vec3 P = ro + rd*tf; float px = tf*2.*uF/uRes.y;
      col = page;
      // light from the other side, falling through the open door
      float open = clamp(uOpen,0.,1.);
      float k = (ZW-P.z)/ZW;
      float spill = smoothstep(.12,-.12, abs(P.x) - DW*open*(1.+k*.75)) * (1.-k*1.35);
      col = mix(col, frameCol()*.5, clamp(spill,0.,1.)*.55*open);
      // flagstones, warm where the flames reach them
      float warm = torch(vec2(P.x, 2.55-(ZW-P.z)*1.1),-1.66,0.) + torch(vec2(P.x, 2.55-(ZW-P.z)*1.1),1.66,2.6);
      vec2 g = vec2(P.x/.9 + floor(P.z/.6)*.37, P.z/.6);
      float joint = min(min(fract(g.x),1.-fract(g.x))*.9, min(fract(g.y),1.-fract(g.y))*.6);
      col = mix(col, C(92.,64.,58.)*(.7+.5*h21(floor(g))), clamp(warm*.55,0.,.6)*smoothstep(.004,.02+px,joint));
    } else {
      vec3 P = ro + rd*tw; float px = tw*2.*uF/uRes.y;
      float a = arch(P.xy, DW, DS);
      col = page;
      if(a > -px){
        col = masonry(col, P.xy, px);
        // wall
        float open = clamp(uOpen,0.,1.);
        float o = arch(P.xy, DW+.3, DS);
        col *= 1. - .5*(1.-smoothstep(0.,.16,o))*step(0.,o);
        paint(col, frameCol(), o, px);
        // voussoir joints
        if(o<0. && a>0.){
          vec2 v = P.xy - vec2(0.,DS);
          float j = v.y>0. ? abs(fract(atan(v.y,v.x)/.3927+.5)-.5)*.3927*length(v) : abs(fract(P.y/.62)-.5)*.62;
          col = mix(col, frameCol()*.68, cov(j-.011, px));
          col = mix(col, frameCol()*.68, cov(a-.055, px));
        }
        if(o<0.){
          float lit = torch(P.xy,-1.66,0.) + torch(P.xy,1.66,2.6);
          col *= .74 + clamp(lit,0.,1.)*vec3(.62,.42,.26);
        }
        col = flame(col, P.xy, -1.62, 0., px);
        col = flame(col, P.xy, 1.62, 2.6, px);
      }
      if(a < px){
        vec3 inner = vec3(0.); float hit = 1e5; vec3 lc = vec3(0.);
        float ang = uOpen*1.92;
        for(int i=0;i<2;i++){
          float side = i==0 ? -1. : 1.;
          float hx = side*DW;
          vec2 dir = vec2(-side*cos(ang), sin(ang));
          float zw = ZW + .28;
          float det = dir.x*rd.z - dir.y*rd.x;
          if(abs(det)<1e-5) continue;
          float t = (dir.x*(zw-ro.z) - dir.y*(hx-ro.x))/det;
          float s = (rd.x*(zw-ro.z) - rd.z*(hx-ro.x))/det;
          if(t<=0. || t>=hit || s<0. || s>DW) continue;
          float y = ro.y + rd.y*t;
          float x0 = hx - side*s;
          if(arch(vec2(x0,y), DW, DS) > 0.) continue;
          hit = t;
          lc = leafPaint(s, y, side) * (1. - .45*sin(min(ang,1.57)));
          lc = mix(lc, frameCol(), cov(DW - s - .035, .02)*.7*step(.02,ang));
        }
        if(hit < 1e5) inner = lc;
        else if(uOpen > .001) inner = world(ro, rd);
        // the seam of a closed door lets a line of the world through
        vec3 B = ro + rd*((ZW+.28-ro.z)/rd.z);
        if(uOpen < .04 && abs(B.x) < .016) inner = mix(inner, C(229.,166.,59.), cov(abs(B.x)-.008,px));
        // the wall is thick: the leaves sit back in it, and you see the side of the stone as you move
        float back = arch(B.xy, DW, DS);
        vec3 jamb = frameCol()*(.3 + .22*clamp(uOpen,0.,1.));
        jamb += C(90.,48.,20.)*(torch(B.xy,-1.66,0.)+torch(B.xy,1.66,2.6))*.7;
        inner = mix(inner, jamb, 1.-cov(back,px));
        col = mix(col, inner, cov(a,px));
      }
    }
  }
  if(ro.z < ZW - .05){
    // three solid steps built against the wall, each wider and lower than the one behind
    float near = 1e5; vec3 sc = vec3(0.);
    float tdoor = (ZW - ro.z)/rd.z;
    vec3 inv = 1./(rd + vec3(1e-5));
    for(int i=0;i<3;i++){
      float fi = float(i);
      vec3 lo = vec3(-1.16-fi*.2, 0., ZW-.34-fi*.34), hi = vec3(-lo.x, .18-fi*.06, ZW);
      vec3 t0 = (lo-ro)*inv, t1 = (hi-ro)*inv, mn = min(t0,t1), mx = max(t0,t1);
      float tn = max(max(mn.x,mn.y),mn.z), tx = min(min(mx.x,mx.y),mx.z);
      if(tn > tx || tn <= 0. || tn >= near || tn > tdoor) continue;
      near = tn;
      vec3 Q = ro + rd*tn; float px = tn*2.*uF/uRes.y;
      float warm = clamp(torch(vec2(Q.x,2.3),-1.66,0.) + torch(vec2(Q.x,2.3),1.66,2.6), 0., 1.);
      bool top = tn == mn.y, side = tn == mn.x;
      sc = top ? C(150.,104.,70.) : (side ? C(58.,38.,36.) : C(92.,60.,48.));
      sc *= .82 + warm*.45;
      if(top) sc = mix(sc, C(229.,172.,92.), cov(Q.z-lo.z-.035, px));      // the worn nosing
      else if(!side) sc *= .7 + .3*smoothstep(0., hi.y, Q.y);
      sc = mix(sc, sc*.55, cov(abs(fract((Q.x+fi*.31)/.62)-.5)*.62-.006, px));  // joints
    }
    if(near<1e5) col = sc;
  }
  // a whisper of grain, still, so the flats do not band
  col += (h21(gl_FragCoord.xy)-.5)/190.;
  gl_FragColor = vec4(col,1.);
}
`;

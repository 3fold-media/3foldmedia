/* "What drives us": four lines on the home page, each acted out by a small live 3D scene.
   Clarity = jargon written on a steamed-up window is wiped away. Systems = loose glass blocks lock into one shape.
   Partnership = a light that nobody caught is held by two ribbons. Measurement = darts miss in the dark, the light comes on, one hits.
   Scrolling plays them, scrolling back rewinds them, a finger plays with them. Without 3D only the words show. */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { reduced, renderer, studio } from "./cards.js";
import { unlock, awake, driveSound, warmDrives } from "./chime.js";
import { heroPictures, nz } from "./hero.js";
import { free, turn, breath } from "./turn.js";
import { SPARKS, LIGHT, quadV, blurF, compF, paint, follow, quality } from "./method.js";

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k, part = (x, a, b) => clamp((x - a) / (b - a)), soft = x => x * x * (3 - 2 * x), ss = (a, b, x) => soft(part(x, a, b));
const rnd = i => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5; return x - Math.floor(x); }, TAU = Math.PI * 2;
const M4 = new THREE.Matrix4(), Q1 = new THREE.Quaternion(), Q2 = new THREE.Quaternion(), E1 = new THREE.Euler(), V1 = new THREE.Vector3(), V2 = new THREE.Vector3(), UP = new THREE.Vector3(0, 0, 1);
const over = { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor };
const FONT = '"Space Grotesk", sans-serif';

/* ---------- blue glass: the ray goes through the block, bounces inside and shows the far edges ---------- */
const solidV = `varying vec3 vP,vL,vN;void main(){vL=position;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*w;}`;
const glassF = `precision highp float;varying vec3 vP,vL,vN;uniform vec3 eye,hs;uniform mat3 rot;uniform float lit,see,mirror;${LIGHT}
vec3 blue(vec3 c){float l=dot(c,vec3(.3,.45,.25));return l*vec3(.05,.34,1.35)+vec3(.55,.8,1.)*pow(min(l,2.4),2.4)*.16;}
float second(vec3 q){return max(min(q.x,q.y),min(max(q.x,q.y),q.z));}
void main(){vec3 v=normalize(vP-eye),n=normalize(vN);if(dot(n,v)>0.)n=-n;vec3 V=v*rot,N=n*rot,d=refract(V,N,.68),p=vL,c=vec3(0.),w=vec3(1.);
 for(int b=0;b<3;b++){vec3 g=vec3(d.x<0.?-1.:1.,d.y<0.?-1.:1.,d.z<0.?-1.:1.),t3=(g*hs-p)/(g*max(abs(d),vec3(1e-4)));float t=max(min(t3.x,min(t3.y,t3.z)),0.);vec3 m=t3.x<=t?vec3(g.x,0.,0.):t3.y<=t?vec3(0.,g.y,0.):vec3(0.,0.,g.z);
  p+=d*t;w*=exp(-t*vec3(.75,.34,.05));float e=second(abs(p)/hs);c+=w*(smoothstep(.9,.99,e)*vec3(.2,.55,1.3)*.75+vec3(0.,.035,.2)*(1.-e));
  vec3 x=refract(d,-m,1.47);float R=1.;if(dot(x,x)>.1){R=.08+.92*pow(1.-abs(dot(d,m)),4.);c+=w*(1.-R)*blue(b==0?split(normalize(rot*x),vec3(.04,-.03,.02)):env(rot*x));}w*=R;d=reflect(d,m);p-=m*.0005;}
 c+=w*blue(env(rot*d));vec3 r=reflect(v,n);float F=.045+.955*pow(1.-abs(dot(n,v)),5.);c+=env(r)*F*vec3(.75,.9,1.15);
 float e=second(abs(vL)/hs);c+=smoothstep(.86,.97,e)*(vec3(.1,.3,.75)+env(normalize(r+vec3(.2,.5,.2)))*vec3(.35,.5,.7))*(.35+.65*max(n.y,0.));
 c+=vec3(.0,.05,.26)*(.55+.45*n.y);c=c*(1.+lit*.9)+lit*(vec3(.1,.38,1.15)+vec3(.45,.55,.6)*smoothstep(.8,.97,e));
 float a=see;if(mirror>.5){a*=.34*smoothstep(-1.25,0.,vP.y);}gl_FragColor=vec4(c*a,a);}`;
let U = null;                                              // what every scene shares: the eye, the glass picture, the time
function glass(size, r, seg = 4) {
  const hs = new THREE.Vector3(...size), u = { ...U, hs: { value: hs }, rot: { value: new THREE.Matrix3() }, lit: { value: 0 }, see: { value: 1 }, mirror: { value: 0 } };
  const m = new THREE.Mesh(new RoundedBoxGeometry(hs.x * 2, hs.y * 2, hs.z * 2, seg, r), new THREE.ShaderMaterial({ vertexShader: solidV, fragmentShader: glassF, uniforms: u, ...over })); m.frustumCulled = false; m.u = u;
  m.settle = () => { m.updateWorldMatrix(true, false); u.rot.value.setFromMatrix4(M4.extractRotation(m.matrixWorld)); }; return m;
}
const view = (cam, high = 0, aim = 0) => { cam.position.set(0, Math.sin(high) * 12 + aim, Math.cos(high) * 12); cam.lookAt(0, aim, 0); };

/* ---------- 1. Clarity: the steamed-up window ---------- */
const JARGON = [["synergy", .23, .14], ["paradigm", .72, .13], ["leverage", .47, .3], ["KPI matrix", .23, .46], ["holistic", .78, .47], ["deep dive", .24, .74], ["ecosystem", .75, .72], ["growth-hack", .47, .89], ["ideate", .5, .6]];
const fogF = `precision highp float;varying vec2 u;uniform sampler2D pic,words,mask;uniform float asp,time,px;uniform vec4 bar;${LIGHT}
vec3 L(vec2 p,float l){return pow(textureLod(pic,p,l).rgb,vec3(2.2));}
vec3 blur(vec2 p){vec3 c=vec3(0.);for(int i=0;i<8;i++){float a=float(i)*2.4,r=.012+.0055*float(i);c+=L(p+vec2(cos(a),sin(a)*asp)*r,3.6);}return c*.125;}
// drops of water: xy = which way the drop bends the light, z = how much drop there is
vec3 drops(vec2 p,float s,float some,float run){vec2 g=p*vec2(asp,1.)*s;float col=floor(g.x);g.y+=run*time*(.2+.5*h3(vec3(col,3.,s)));vec2 i=floor(g),f=fract(g)-.5;float a=h3(vec3(i,s)),b=h3(vec3(i,s+7.)),c=h3(vec3(i,s+13.));
 if(a>some)return vec3(0.);vec2 o=f-(vec2(b,c)-.5)*.5;o.y*=.86;float r=.1+.2*h3(vec3(i,s+21.)),d=length(o)/r;return d>1.?vec3(0.):vec3(o/r*d,smoothstep(1.,.82,d));}
void main(){float m=texture2D(mask,u).r;m=smoothstep(.34,.62,m+(n3(vec3(u*vec2(asp,1.)*46.,1.))-.5)*.22);
 float edge=m*(1.-m)*4.;vec3 sharp=vec3(0.),foggy=vec3(0.);if(m>.002){sharp=L(u,0.)*1.75+L(u,3.)*.35+L(u,5.)*.4;
 // clean glass keeps a few drops, the wet rim has more
 vec3 a=drops(u,13.,.13,.0),b=drops(u,27.,.1+edge*.5,.0);vec3 dr=a.z>b.z?a:b;
 if(dr.z>0.){vec2 q=u-dr.xy*vec2(.2/asp,.2);vec3 w=L(q,1.5)*1.9+vec3(.01,.03,.09)+vec3(.8,.9,1.)*pow(max(dot(normalize(vec3(-dr.xy,.6)),normalize(vec3(.45,.65,.6))),0.),24.)*2.2;w*=1.-.55*smoothstep(.55,1.,length(dr.xy))*(1.-dr.y);sharp=mix(sharp,w,dr.z);}}
 if(m<.998){
 vec2 au=u*vec2(asp,1.);float n=n3(vec3(au*2.3,time*.06))*.6+n3(vec3(au*6.,time*.05+4.))*.3+n3(vec3(au*90.,2.))*.1;
 float wr=texture2D(words,u+vec2(n-.5,n-.5)*.004).r,wb=textureLod(words,u,3.).r;
 float fog=(.56+.42*n)*(1.-.88*wr)*(1.-.12*wb);vec3 back=blur(u);
 vec3 mist=vec3(.36,.45,.6)*(.75+.5*n)+back*.5;mist*=.86+.28*u.y;vec3 bead=drops(u,64.,.7,0.);mist+=bead.z*(dot(bead.xy,vec2(-.5,.8))*.13);vec3 big=drops(u,19.,.16,.05);
 foggy=mix(back*1.1+vec3(.004,.012,.035),mist,fog);if(big.z>0.){vec3 w=L(u-big.xy*vec2(.16/asp,.16),2.)*1.4+vec3(.05,.08,.15)+vec3(1.)*pow(max(dot(normalize(vec3(-big.xy,.6)),normalize(vec3(.45,.65,.6))),0.),24.)*1.6;foggy=mix(foggy,w,big.z*.85);}}
 vec3 c=mix(foggy,sharp,m);c+=edge*vec3(.12,.17,.26)*.55;
 // the wiper: a steel bar with a black rubber lip
 vec2 p=(u-bar.xy)*vec2(asp,1.);float h=bar.w;if(h>0.){float s=bar.z,x=p.x*s,y=abs(p.y);float sh=smoothstep(.06,0.,abs(x-.01))*smoothstep(h+.03,h-.02,y);c*=1.-.45*sh;
  float rub=smoothstep(px,-px,max(abs(x+.011)-.006,y-h));c=mix(c,vec3(.006,.008,.014),rub);
  float q=(x-.012)/.017,st=smoothstep(px,-px,max(abs(x-.012)-.017,y-h));vec3 nn=normalize(vec3(q*s,.12*p.y/h,sqrt(max(1.-q*q,.02))));vec3 me=env(reflect(vec3(0.,0.,-1.),nn))*.55+vec3(.16,.2,.28)*(.4+nn.x*nn.x)+vec3(1.1,1.2,1.4)*pow(max(1.-abs(q+.35)*2.2,0.),2.);c=mix(c,me,st);
  float ha=smoothstep(px,-px,max(abs(x-.045)-.03,abs(p.y)-.03));c=mix(c,vec3(.02,.12,.5)*(1.4-abs(p.y)*22.)+vec3(.3,.5,1.)*smoothstep(.012,.0,abs(p.y-.014))*.6,ha*(1.-st));}
 vec2 e=(u-.5)*2.;c*=1.-.28*dot(e,e)*.5;gl_FragColor=vec4(c,1.);}`;
function fog(it) {
  const scene = new THREE.Scene(), tex = () => { const c = document.createElement("canvas"), t = new THREE.CanvasTexture(c); t.anisotropy = 4; return { c, t, g: c.getContext("2d") }; };
  const pic = tex(), words = tex(), mask = tex(); pic.t.generateMipmaps = words.t.generateMipmaps = true; pic.t.minFilter = words.t.minFilter = THREE.LinearMipmapLinearFilter; mask.t.minFilter = THREE.LinearFilter; mask.t.generateMipmaps = false;
  const u = { ...U, pic: { value: pic.t }, words: { value: words.t }, mask: { value: mask.t }, asp: { value: 1 }, px: { value: .003 }, bar: { value: new THREE.Vector4(0, 0, 1, 0) } };
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ vertexShader: quadV, fragmentShader: fogF, uniforms: u, depthTest: false, depthWrite: false })); q.frustumCulled = false; scene.add(q);
  let W = 0, H = 0; it.marks = [];
  const size = (w, h) => {
    const k = Math.min(1280, w) / w, a = Math.round(w * k), b = Math.round(h * k); if (a === W && b === H) return; W = a; H = b; u.asp.value = a / b;
    for (const x of [pic, words, mask]) x.t.dispose(); pic.c.width = words.c.width = a; pic.c.height = words.c.height = b; mask.c.width = 320; mask.c.height = Math.round(320 * b / a);
    let g = pic.g; const bg = g.createRadialGradient(a * .5, b * .5, 0, a * .5, b * .5, a * .62); bg.addColorStop(0, "#0a4cc8"); bg.addColorStop(.55, "#072a72"); bg.addColorStop(1, "#04102e"); g.fillStyle = bg; g.fillRect(0, 0, a, b);
    for (let i = 0; i < 30; i++) { const x = rnd(i) * a, y = (rnd(i + 40) * 1.1 - .05) * b, r = (.018 + rnd(i + 80) ** 2 * .06) * a; g.globalAlpha = .1 + .2 * rnd(i + 11); g.fillStyle = ["#4aa3ff", "#9fd0ff", "#1f6cff", "#ffd9a8"][i % 7 === 3 ? 3 : i % 3]; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.globalAlpha *= .7; g.strokeStyle = "#dcecff"; g.lineWidth = r * .06; g.stroke(); } g.globalAlpha = 1;
    const say = ["We keep", "it simple."], f = Math.min(a / 5.6, b / 3); g.font = `700 ${f}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = "#4aa8ff"; g.shadowBlur = f * .3; g.fillStyle = "#fff"; say.forEach((s, i) => g.fillText(s, a / 2, b / 2 + (i - .46) * f * 1.02)); g.shadowBlur = 0;
    g = words.g; g.fillStyle = "#000"; g.fillRect(0, 0, a, b); g.fillStyle = g.strokeStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.lineCap = "round";
    JARGON.forEach(([s, x, y], i) => { const z = Math.min(a / 9.5, b / 7) * (.82 + .3 * rnd(i + 2)); g.save(); g.translate(x * a, y * b); g.rotate((rnd(i + 60) - .5) * .22); g.font = `500 ${z}px ${FONT}`; const l = g.measureText(s).width; g.fillText(s, 0, 0); for (let k = 0; k < 3; k++) { const dx = (rnd(i * 5 + k) - .5) * l * .85, d = z * (.35 + .9 * rnd(i * 9 + k)); g.lineWidth = z * .055; g.globalAlpha = .8; g.beginPath(); g.moveTo(dx, z * .3); g.lineTo(dx, z * .3 + d); g.stroke(); g.beginPath(); g.arc(dx, z * .3 + d, z * .055, 0, TAU); g.fill(); g.globalAlpha = 1; } g.restore(); });
    pic.t.needsUpdate = words.t.needsUpdate = true;
  };
  it.touch = (x, y, first) => { const l = it.last; if (l && !first) it.marks.push([l[0], l[1], x, y, it.t]); it.last = [x, y]; if (it.marks.length > 160) it.marks.shift(); };
  return { scene, Hu: 4, Wu: 1, glow: 0, whole: true, cues: [[.24, "wipe", .8]], pose(p, t, w, h) {
    size(w, h); const g = mask.g, a = mask.c.width, b = mask.c.height, rows = 3, k = ss(.24, .86, p), path = u01 => { const x = u01 * rows, r = Math.min(rows - 1, Math.floor(x)), f = x - r; return [(r % 2 ? 1 - f : f) * 1.16 - .08, (r + .5) / rows + Math.sin(f * 3.1) * .02, r]; };
    g.globalAlpha = 1; g.fillStyle = "#000"; g.fillRect(0, 0, a, b); g.lineCap = "butt"; g.lineJoin = "round"; g.strokeStyle = "#fff";
    if (k > 0) for (let r = 0; r < rows; r++) { const from = r / rows, to = Math.min(k, (r + 1) / rows); if (to <= from) break; g.lineWidth = b / rows * 1.16; g.beginPath(); for (let i = 0; i <= 24; i++) { const [x, y] = path(Math.min(from + (to - from) * i / 24, (r + 1) / rows - 1e-5)); i ? g.lineTo(x * a, y * b) : g.moveTo(x * a, y * b); } g.stroke(); }
    g.lineCap = "round"; it.marks = it.marks.filter(m => t - m[4] < 9); for (const m of it.marks) { g.globalAlpha = clamp((9 - (t - m[4])) / 3); g.lineWidth = b * .17; g.beginPath(); g.moveTo(m[0] * a, m[1] * b); g.lineTo(m[2] * a + .1, m[3] * b); g.stroke(); }
    mask.t.needsUpdate = true; const [x, y, r] = path(Math.min(k, .99999)); u.bar.value.set(x, 1 - y, r % 2 ? 1 : -1, k > 0 && k < 1 ? .5 / rows * 1.08 : 0); u.px.value = 1.2 / h;
  } };
}

/* ---------- 2. Systems: loose blocks lock into one shape ---------- */
function blocks(it) {
  const scene = new THREE.Scene(), all = new THREE.Group(), low = new THREE.Group(); low.scale.y = -1; scene.add(all, low);
  const cell = []; for (let y = 0; y < 3; y++) for (let x = 0; x < 3 - y; x++) for (let z = 0; z < 3 - y; z++) cell.push([x + y / 2 - 1, y + .5, z + y / 2 - 1]);
  const list = cell.map((h, i) => {
    const a = glass([.485, .485, .485], .06), b = glass([.485, .485, .485], .06); b.material.dispose(); b.material = a.material.clone(); b.material.uniforms = b.u = { ...a.u, mirror: { value: 1 } }; a.material.transparent = false; a.material.blending = THREE.NoBlending; b.renderOrder = 2; all.add(a); low.add(b);
    const inner = i < 5, an = inner ? i / 5 * TAU + .3 : (i - 5) / 9 * TAU + rnd(i) * .2, r = inner ? 1.45 : 2.95 + rnd(i + 4) * .25;
    return { a, b, h: new THREE.Vector3(...h), at: new THREE.Vector3(Math.cos(an) * r, .5, Math.sin(an) * r * .8), turn: rnd(i + 8) * 3, spin: [Math.round(rnd(i + 1) * 4 - 2) * Math.PI / 2 || Math.PI / 2, 0, Math.round(rnd(i + 2) * 4 - 2) * Math.PI / 2], late: rnd(i + 3) * .16, lit: 0 };
  });
  it.hit = -9; it.touch = (x, y, first) => { if (!first) return; it.hit = it.t; it.from = x; driveSound("blocks", "run", .8); };
  return { scene, Hu: 5.7, Wu: 7.2, glow: .75, high: .42, aim: .92, cues: [[.12, "tumble", .8], [.48, "snap", .9]], pose(p, t) {
    const done = ss(.86, .98, p), zoom = mix(.8, .94, ss(.45, .9, p)); all.scale.set(zoom, zoom, zoom); low.scale.set(zoom, -zoom, zoom);
    all.rotation.y = low.rotation.y = Math.PI / 4 * ss(.4, .9, p) + it.mx * .35 + Math.sin(t * .35) * .12 + it.spin;
    list.forEach((c, i) => {
      const f = part(p, .1 + c.late, .34 + c.late), k = part(p, .46 + i * .021, .6 + i * .021), e = soft(k), b = k <= 0 ? 0 : k >= 1 ? 1 : 1 + 1.9 * (k - 1) ** 3 + .9 * (k - 1) ** 2;
      const y = .5 + (f < .55 ? (1 - (f / .55) ** 2) * 6.5 : f < .85 ? Math.sin((f - .55) / .3 * Math.PI) * .75 : Math.sin((f - .85) / .15 * Math.PI) * .16);
      V1.copy(c.at); V1.y = y; V2.copy(c.h); V1.lerp(V2, b); V1.y += Math.sin(k * Math.PI) * 1.5;
      const s = 1 - ss(0, .85, f); Q1.setFromEuler(E1.set(c.spin[0] * s * 1.6, c.turn + s * 2, c.spin[2] * s * 1.6)); Q2.identity(); Q1.slerp(Q2, e);
      const wave = Math.exp(-(((t - it.hit) * 5.5 - V2.distanceTo(V1.set(...[it.from === undefined ? 0 : (it.from - .5) * 3, 0, 1.4]))) ** 2) * 1.6), snap = k > .8 && k < 1 ? 1 : 0; c.lit += (snap - c.lit) * .12;
      V1.copy(c.at); V1.y = y; V1.lerp(V2, b); V1.y += Math.sin(k * Math.PI) * 1.5;
      for (const m of [c.a, c.b]) { m.position.copy(V1); m.quaternion.copy(Q1); m.visible = f > 0; } c.a.u.lit.value = clamp(wave + c.lit * .7 + done * (.1 + .1 * Math.sin(t * 1.6 - i * .5)), 0, 1.2); c.a.settle();
    });
    it.glowNow = .5 + .5 * done;
  } };
}

/* ---------- 3. Partnership: two ribbons catch the light ---------- */
const ribV = `attribute vec2 q;uniform float side,wide,time,grown,ball;uniform vec3 mid;varying vec3 vP,vN;varying vec2 vQ;varying float vA;
vec3 C(float f,out vec3 rd){float x=(f-.5)*wide,near=exp(-pow((x-mid.x)/.95,2.)),th=(x-mid.x)*2.05*side*0.+x*2.3-time*.9+(side>0.?3.14159:0.);
 float r=mix(.3+.12*sin(x*1.1+time*.5),ball,near);vec2 ax=vec2(sin(x*.95+time*.45)*.42*(1.-near),0.)+vec2(mid.y,0.)*exp(-pow((x-mid.x)/2.2,2.));rd=vec3(0.,cos(th),sin(th));return vec3(x,ax.x,0.)+rd*r;}
void main(){vec3 r0,r1;float f=side<0.?q.x:1.-q.x;vec3 a=C(f,r0),b=C(f+.002,r1),T=normalize(b-a),w=normalize(cross(r0,T));float h=.27*(1.-.75*smoothstep(grown-.12,grown,q.x));
 vec3 p=a+w*q.y*h+r0*.05*(1.-q.y*q.y);vN=normalize(r0+w*q.y*.55);vP=p;vQ=q;vA=(f-.5)*wide;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`;
const ribF = `precision highp float;varying vec3 vP,vN;varying vec2 vQ;varying float vA;uniform float side,grown,time,flash;uniform vec3 eye;${LIGHT}
void main(){if(vQ.x>grown)discard;vec3 v=normalize(vP-eye),n=normalize(vN);bool inn=dot(n,v)>0.;if(inn)n=-n;
 vec3 base=side<0.?vec3(.015,.2,1.05):vec3(.5,.62,.95),hi=side<0.?vec3(.25,.65,1.5):vec3(1.05,1.12,1.3);float f=1.-abs(dot(n,v));
 float s=vQ.y*22.+sin(vQ.x*26.+side)*2.2,th=.5+.5*sin(s)*.6+.2*sin(s*2.7+vQ.x*60.);                         // fine threads of light along the ribbon
 vec3 r=reflect(v,normalize(n+vec3(0.,.12,0.)*sin(s)));float l=dot(env(r),vec3(.33));
 vec3 c=base*(.22+.55*th*(1.-f*.5))+hi*(min(l,2.2)*.42+pow(f,3.)*.55);c*=inn?.45:1.;
 float ed=smoothstep(.8,.97,abs(vQ.y));c+=hi*ed*.55;
 float run=exp(-pow((fract(vQ.x*1.2-time*.16)-.5)*9.,2.));c+=hi*run*(.25+.5*th);
 float head=exp(-(grown-vQ.x)*26.)*step(grown,.999);c+=hi*head*2.2;c*=1.+flash*1.1;
 float al=smoothstep(0.,.13,vQ.x)*smoothstep(1.,.87,vQ.x);gl_FragColor=vec4(c*al,al);}`;
const lightF = `precision highp float;varying vec3 vP,vL,vN;uniform vec3 eye;uniform float held,time;${LIGHT}
void main(){vec3 v=normalize(vP-eye),n=normalize(vN);float d=max(dot(n,-v),0.),f=1.-d;vec3 x=refract(v,n,.7);float s=n3(normalize(vL)*3.+vec3(0.,time*.4,0.)+x)*n3(normalize(vL)*7.-time*.3);
 vec3 c=mix(vec3(.05,.3,1.1),vec3(1.5,1.75,2.1),smoothstep(.15,.95,d))*(.55+held*.75);c+=vec3(.5,.8,1.5)*s*1.2+env(reflect(v,n))*(.05+.9*pow(f,4.))+vec3(.2,.55,1.4)*pow(f,2.5);gl_FragColor=vec4(c,1.);}`;
function ribbons(it) {
  const scene = new THREE.Scene(), n = 260, m = 10, P = [], Q = [], I = []; for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { P.push(0, 0, 0); Q.push(i / n, j / m * 2 - 1); if (i < n && j < m) { const a = i * (m + 1) + j; I.push(a, a + 1, a + m + 1, a + 1, a + m + 2, a + m + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("q", new THREE.Float32BufferAttribute(Q, 2)); g.setIndex(I);
  const S = { wide: { value: 8 }, grown: { value: 0 }, ball: { value: .9 }, mid: { value: new THREE.Vector3() }, flash: { value: 0 } }, rib = [-1, 1].map(s => { const o = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: ribV, fragmentShader: ribF, uniforms: { ...U, ...S, side: { value: s } }, side: THREE.DoubleSide, ...over })); o.frustumCulled = false; o.renderOrder = 6; scene.add(o); return o; });
  const lu = { ...U, held: { value: 0 } }, ball = new THREE.Mesh(new THREE.SphereGeometry(.5, 64, 48), new THREE.ShaderMaterial({ vertexShader: solidV, fragmentShader: lightF, uniforms: lu })); ball.frustumCulled = false; ball.renderOrder = 4; scene.add(ball);
  const pads = [[-2.05, .55], [0, .95], [1.95, .2]].map(([x, y]) => { const o = glass([.62, .085, .42], .05); o.position.set(x, y, 0); o.renderOrder = 3; scene.add(o); return o; });
  it.touch = (x, y, first) => { if (first) { driveSound("ribbons", "glint", .7); it.flash = 1; } it.tx = x * 2 - 1; it.ty = y * 2 - 1; it.hold = 1.4; }; it.flash = 0; it.X = it.Y = 0;
  return { scene, Hu: 4.4, Wu: 6, glow: .6, cues: [[.14, "bounce", .8], [.5, "twine", .85]], pose(p, t, w, h, dt) {
    const a = part(p, .12, .24), b = part(p, .24, .36), c = part(p, .36, .56), k = ss(.5, .92, p), top = i => pads[i].home + .085 + .3; pads.forEach((o, i) => { if (o.home === undefined) o.home = o.position.y; });
    let x, y; if (b <= 0) { x = mix(-2.05, 0, a); y = mix(top(0), top(1), a) + Math.sin(a * Math.PI) * .85; } else if (c <= 0) { x = mix(0, 1.62, b); y = mix(top(1), top(2) + .02, b) + Math.sin(b * Math.PI) * .75; } else { x = mix(1.62, .55, soft(c)) + Math.sin(c * Math.PI) * .5; y = mix(top(2), -1.75, c * c); }
    const hold = ss(.5, .8, p); x = mix(x, 0, hold); y = mix(y, 0, hold); it.hold = Math.max(0, (it.hold || 0) - dt); const E = 1 - Math.exp(-dt * 5); it.X += ((it.hold || it.over ? it.tx || 0 : 0) * 1.5 - it.X) * E; it.Y += ((it.hold || it.over ? -(it.ty || 0) : 0) * .8 - it.Y) * E; x += it.X * hold; y += it.Y * hold + Math.sin(t * 1.1) * .06 * hold;
    ball.position.set(x, y, 0); const z = mix(.6, 1.35, hold) * (1 + .03 * Math.sin(t * 2.2) * hold); ball.scale.setScalar(z); lu.held.value = hold + it.flash * .5;
    S.mid.value.set(x, y, 0); S.ball.value = .5 * z + .2; S.grown.value = k * 1.02; S.wide.value = Math.max(6.4, it.wide * 1.12); S.flash.value = it.flash; it.flash *= Math.exp(-dt * 2.4); rib.forEach(o => { o.visible = k > .002; });
    const gone = ss(.4, .56, p); pads.forEach((o, i) => { const at = [.12, .24, .36][i], d = p - at, push = d > 0 ? Math.exp(-d * 26) * Math.sin(d * 46) * .16 : 0; o.position.y = o.home - push - gone * .5; o.rotation.set(.32, it.mx * .2, (i === 2 ? -.3 * ss(.33, .4, p) : 0)); o.u.see.value = ss(0, .08, p) * (1 - gone); o.u.lit.value = Math.max(0, push) * 3; o.visible = o.u.see.value > .01; o.settle(); });
    it.glowNow = .35 + .75 * hold + it.flash * .5; it.gx = x; it.gy = y;
  } };
}

/* ---------- 4. Measurement: darts in the dark, then the light ---------- */
function dart(it) {
  const scene = new THREE.Scene(), world = new THREE.Group(); world.position.x = it.gx = -.2; scene.add(world); studio().then(t => { scene.environment = t; });
  const pbr = (c, r, m, k = 1) => new THREE.MeshPhysicalMaterial({ color: c, roughness: r, metalness: m, clearcoat: k, clearcoatRoughness: .08 });
  const blue = pbr("#0b5cf5", .32, .1), white = pbr("#eef3fb", .4, 0), red = pbr("#ff4a38", .3, 0), dark = pbr("#070b16", .5, .3), R0 = [1.5, 1.2, .9, .6, .3, 0], paint4 = [blue, white, red, dark].map(m => [m, m.color.clone()]);
  for (let i = 0; i < 5; i++) { const s = new THREE.Shape(); s.absarc(0, 0, R0[i] - .025, 0, TAU); if (R0[i + 1]) { const h = new THREE.Path(); h.absarc(0, 0, R0[i + 1] + .02, 0, TAU, true); s.holes.push(h); } const g = new THREE.ExtrudeGeometry(s, { depth: .12, bevelEnabled: true, bevelThickness: .03, bevelSize: .022, bevelSegments: 3, curveSegments: 72 }), o = new THREE.Mesh(g, i === 4 ? red : i % 2 ? white : blue); o.position.z = -.15 + (i === 4 ? .015 : 0); o.castShadow = o.receiveShadow = true; world.add(o); }
  const back = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, .2, 96), dark); back.rotation.x = Math.PI / 2; back.position.z = -.17; back.castShadow = true; back.receiveShadow = true; world.add(back);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(14, 10), new THREE.ShadowMaterial({ opacity: 0 })); wall.position.z = -.34; wall.receiveShadow = true; wall.renderOrder = -1; world.add(wall);
  // one dart, pointing away from the eye, drawn many times
  const lathe = (pts, seg = 28) => { const g = new THREE.LatheGeometry(pts.map(q => new THREE.Vector2(q[0], q[1])), seg); g.rotateX(Math.PI / 2); return g; }, grip = [[0, .3], [.03, .3]]; for (let i = 0; i <= 16; i++) { const y = .34 + i * .03; grip.push([.062 + (i % 2 ? .0 : .013) + .012 * Math.sin(i / 16 * Math.PI), y]); } grip.push([.05, .86], [.03, .9], [0, .9]);
  const fl = new THREE.Shape(); fl.moveTo(.012, 1.18); fl.lineTo(.25, 1.36); fl.quadraticCurveTo(.3, 1.4, .3, 1.47); fl.lineTo(.29, 1.66); fl.quadraticCurveTo(.28, 1.72, .22, 1.71); fl.lineTo(.012, 1.64); const wing = new THREE.ExtrudeGeometry(fl, { depth: .008, bevelEnabled: false, curveSegments: 8 }); wing.rotateX(Math.PI / 2);
  const wings = []; for (let i = 0; i < 4; i++) { const w = wing.clone(); w.rotateZ(i * Math.PI / 2 + .4); wings.push(w); } const P = [], N = []; for (const w of wings) { const q = w.index ? w.toNonIndexed() : w; P.push(...q.attributes.position.array); N.push(...q.attributes.normal.array); } const four = new THREE.BufferGeometry(); four.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); four.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3));
  const fly = pbr("#1c7bff", .35, 0); fly.side = THREE.DoubleSide; const steel = pbr("#d4dbe8", .22, 1), stem = pbr("#0a1f56", .3, .2), MAX = 14;
  const parts = [[lathe([[0, 0], [.012, .04], [.02, .16], [.022, .32]]), steel], [lathe(grip), steel], [lathe([[.026, .88], [.03, 1.0], [.022, 1.24], [.02, 1.66], [0, 1.67]]), stem], [four, fly]].map(([g, m]) => { const o = new THREE.InstancedMesh(g, m, MAX); o.castShadow = true; o.receiveShadow = true; o.frustumCulled = false; world.add(o); return o; });
  const key = new THREE.DirectionalLight("#ffffff", 0); key.position.set(-3.4, 5, 6.5); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 5; key.shadow.bias = -.0008; key.shadow.normalBias = .02; Object.assign(key.shadow.camera, { left: -4.5, right: 4.5, top: 3.4, bottom: -3.4, near: 1, far: 16 }); scene.add(key);
  const night = new THREE.DirectionalLight("#4a86ff", .9); night.position.set(5, 2, 2.5); scene.add(night);
  const miss = [[-1.78, 1], [1.62, .45], [-1.84, -.9], [1.5, -1.05], [.98, 1.27]], more = []; it.touch = (x, y, first) => { if (!first || it.p < .62) return; const i = it.thrown = (it.thrown || 0) + 1, a = i * 2.4, r = .1 + .6 * rnd(i) ** 1.5; more.push({ x: (x * 2 - 1) * it.wide / 2 + .2, y: -(y * 2 - 1) * it.tall / 2, a: Math.cos(a) * r, b: Math.sin(a) * r, t: it.t }); if (more.length > 6) more.shift(); driveSound("dart", "throw", .85); };
  const tail = new THREE.Vector3(.62, .46, 1).normalize(); let count = 0;
  const put = (x, y, z, f, sx, sy, shake = 0) => { const e = 1 - f; V1.set(x + (tail.x * 7 + (sx || 0)) * e, y + (tail.y * 7 - 1.2 + (sy || 0)) * e + Math.sin(e * Math.PI) * .5, z + tail.z * 9 * e); V2.copy(tail); V2.y += shake - e * .2; Q1.setFromUnitVectors(UP, V2.normalize()); Q2.setFromAxisAngle(UP, e * 7 + x); Q1.multiply(Q2); M4.compose(V1, Q1, V2.setScalar(1)); parts.forEach(o => o.setMatrixAt(count, M4)); count++; };
  return { scene, Hu: 4.5, Wu: 5.2, glow: .1, cues: [[.12, "miss", .8], [.48, "light", .8], [.74, "bull", 1]], ring: .82, pose(p, t) {
    const on = part(p, .48, .6), l = on > 0 && on < 1 ? soft(on) * (.55 + .45 * Math.sin(on * 38)) : on, hit = part(p, .74, .82); world.rotation.set(it.my * .14, it.mx * .26 + Math.sin(t * .5) * .04, 0);
    key.intensity = 3.3 * l; scene.environmentIntensity = .05 + .62 * l; night.intensity = .75 + .3 * l; wall.material.opacity = .55 * l; it.glowNow = .06 + .85 * l; const X = clamp(it.wide / 5.45, .95, 1.3), Y = clamp(it.tall / 4.5, .95, 1.1), dim = mix(.07, 1, l); paint4.forEach(([m, c]) => m.color.copy(c).multiplyScalar(dim)); count = 0;
    miss.forEach(([x, y], i) => { const f = soft(part(p, .1 + i * .055, .18 + i * .055)), d = p - .18 - i * .055, s = d > 0 ? Math.exp(-d * 60) * Math.sin(d * 260) * .2 : 0; if (f > 0) put(x * X, y * Y, -.3, f, 0, 0, s); });
    if (hit > 0) { const d = p - .82, s = d > 0 ? Math.exp(-d * 40) * Math.sin(d * 200) * .16 : 0; put(0, 0, -.02, soft(hit), 0, 0, s); }
    for (const m of more) { const e = t - m.t, f = clamp(e / .24); put(m.a, m.b, -.02, f, (m.x - m.a) * .5 - tail.x * 5, (m.y - m.b) * .5 - tail.y * 5, e > .24 ? Math.exp(-(e - .24) * 7) * Math.sin((e - .24) * 48) * .14 : 0); if (e > .24 && !m.done) { m.done = 1; it.ring = .02; } }
    parts.forEach(o => { o.count = count; o.instanceMatrix.needsUpdate = true; });
  } };
}

/* ---------- the four together ---------- */
const MAKE = { fog, blocks, ribbons, dart }; let items = null, G = null;
export function initDrives() {
  const list = [...document.querySelectorAll(".dv-one")]; if (!list.length || items || reduced.matches || document.querySelector(".cc-hero.no-3d")) return;
  items = list.map(el => {
    const cv = document.createElement("canvas"), tip = document.createElement("p"); cv.setAttribute("aria-hidden", "true"); tip.className = "dv-tip"; tip.textContent = el.dataset.tip; tip.setAttribute("aria-hidden", "true"); el.prepend(cv); el.append(tip);
    const it = { el, cv, cx: cv.getContext("2d"), kind: el.dataset.drive, lose: el.querySelector(".dv-lose"), p: -1, t: 0, mx: 0, my: 0, tx: 0, ty: 0, spin: 0, wide: 6, tall: 4, ring: 0 };
    const at = e => { const r = cv.getBoundingClientRect(); return [clamp((e.clientX - r.left) / r.width), clamp((e.clientY - r.top) / r.height)]; }, look = ([x, y]) => { it.wx = x * 2 - 1; it.wy = y * 2 - 1; };
    cv.addEventListener("pointerdown", e => { unlock(); const q = at(e); it.over = true; look(q); it.last = null; if (it.touch) it.touch(q[0], q[1], true); if (it.kind === "fog") { it.touch(q[0] + .001, q[1]); driveSound("fog", "squeak", .5); it.rub = it.t; } });
    cv.addEventListener("pointermove", e => { const q = at(e); it.over = true; look(q); if (it.kind === "fog" || it.kind === "ribbons") it.touch(q[0], q[1], false); if (it.kind === "fog" && it.t - (it.rub || 0) > .45 && Math.abs(e.movementX) + Math.abs(e.movementY) > 5) { it.rub = it.t; driveSound("fog", "squeak", .35); } });
    for (const n of ["pointerleave", "pointercancel", "pointerup"]) cv.addEventListener(n, e => { if (n === "pointerup" && e.pointerType === "mouse") return; it.over = false; it.last = null; it.wx = it.wy = 0; });
    return it;
  });
}
function begin() {
  U = { nz, eye: { value: new THREE.Vector3() }, orb: { value: heroPictures.orb }, time: { value: 0 } };
  const opt = { type: THREE.HalfFloatType, depthBuffer: false }, rt = () => new THREE.WebGLRenderTarget(4, 4, opt), full = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType }), b1 = rt(), b2 = rt(), b3 = rt(), b4 = rt(), v = x => ({ value: x });
  const B = { nz, pic: v(full.texture), b1: v(b2.texture), b2: v(b4.texture), step1: v(new THREE.Vector2()), ctr: v(new THREE.Vector2(.5, .5)), asp: v(1), unit: v(.2), time: U.time, glow: v(0), plan: v(0), launch: v(0), lift: v(0), ring: v(0), pr: v(.001), fx: v(1), sp: v(SPARKS) };
  const mat = (f, u) => new THREE.ShaderMaterial({ vertexShader: quadV, fragmentShader: f, uniforms: u, depthTest: false, depthWrite: false }), blur = mat(blurF, { t: v(null), d: v(new THREE.Vector2()) }), comp = mat(compF.replace("mix(vec3(.42,.24,.95),vec3(.1,.4,1.),launch)", "vec3(.06,.3,1.)"), B);
  const qs = new THREE.Scene(), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), comp); quad.frustumCulled = false; qs.add(quad);
  G = { full, b1, b2, b3, b4, B, qs, qc: new THREE.Camera(), quad, blur, comp, cam: new THREE.PerspectiveCamera(24, 1, 1, 60), scene: null };
}
function sounds(it, was) {
  if (awake()) warmDrives(); if (Math.abs(it.p - was) > .5) return;
  for (const [at, kind, v] of it.s.cues) if (was < at && it.p >= at) driveSound(it.kind, kind, v);
}
// built and its shaders prepared in the background, one scene at a time
function prepare(it) {
  it.load = true; turn(async () => {
    try {
      await studio(); if (!G) begin(); await breath(); const s = MAKE[it.kind](it); await breath(); const R = renderer(), all = [];
      R.setRenderTarget(G.full); all.push(R.compileAsync(s.scene, G.cam)); G.quad.material = G.blur; all.push(R.compileAsync(G.qs, G.qc)); R.setRenderTarget(null); G.quad.material = G.comp; all.push(R.compileAsync(G.qs, G.qc));
      await Promise.all(all); it.s = s;
    } catch (e) { console.warn("3d", e); items.forEach(o => { o.cv.remove(); o.el.querySelector(".dv-tip").remove(); o.lose.style.removeProperty("--x"); }); items = null; }
  });
}
const flush = (list, D) => { for (const [it, x, y, w, h] of list) it.cx.drawImage(D, x, D.height - y - h, w, h, 0, 0, w, h); list.length = 0; };
export function drivesFrame(dt) {
  if (!items || document.hidden || !heroPictures.orb.image) return 0; const H = innerHeight, D = renderer().domElement, copies = []; let drawn = 0, X = 0, Y = 0, row = 0;
  // when more scenes are on screen than this graphics chip can draw in one go, they take turns
  const most = quality > 2 ? 4 : quality >= 1.5 ? 2 : 1, on = items.filter(it => { it.due = Math.min(.1, (it.due || 0) + dt); const r = it.cv.getBoundingClientRect(); return it.ready && r.bottom > 0 && r.top < H; }).sort((a, b) => b.due - a.due).slice(0, most);
  for (const it of items) {
    const r = it.cv.getBoundingClientRect(), near = r.bottom > -H * .6 && r.top < H * 1.8, show = r.bottom > 0 && r.top < H;
    if (!it.s) { if (!it.load && !(it.kind === "fog" && document.fonts && document.fonts.status === "loading") && free(near)) prepare(it); continue; }
    if (!show && it.ready) continue;                       // once ahead of time, so everything is on the graphics chip before it is seen
    if (it.ready && !on.includes(it)) { drawn++; continue; }
    const dt = it.due; it.due = 0;
    const s = it.s, goal = clamp((H * .97 - r.top) / (H * .52 + r.height * .5)); it.t += dt; if (it.p < 0) it.p = goal; const was = it.p; [it.p, it.v] = follow(it.p, it.v || 0, goal, .3, 1.1, dt); if (show) sounds(it, was);
    if (s.ring && was < s.ring && it.p >= s.ring) it.ring = .02; if (it.ring > 0) it.ring = it.ring > 1 ? 0 : it.ring + dt * 1.1;
    const E = 1 - Math.exp(-dt * 4); it.mx += ((it.wx || 0) - it.mx) * E; it.my += ((it.wy || 0) - it.my) * E; it.lose.style.setProperty("--x", ss(.8, .98, it.p).toFixed(3));
    const R = renderer(), cw = it.cv.clientWidth, ch = it.cv.clientHeight, d = Math.min(devicePixelRatio || 1, 2), lim = Math.min(1, Math.sqrt(1.9e6 / Math.max(1, cw * ch * d * d))), w = Math.round(cw * d * lim), h = Math.round(ch * d * lim); if (!w || !h) continue;
    if (it.cv.width !== w || it.cv.height !== h) { it.cv.width = w; it.cv.height = h; }
    // the pictures lie side by side on one drawing surface and are copied out together at the end: one copy instead of four
    const wide = Math.max(D.width, 2048, w); if (X + w > wide) { X = 0; Y += row; row = 0; } if (D.width < wide || D.height < Y + h) { flush(copies, D); X = Y = row = 0; R.setPixelRatio(1); R.setSize(wide, Math.max(D.height, innerHeight > 500 && w * 2 <= wide ? h * 2 : h), false); }
    const unit = Math.min(ch / s.Hu, cw / s.Wu), cam = G.cam, B = G.B; it.wide = cw / unit; it.tall = ch / unit; view(cam, s.high, s.aim); cam.aspect = w / h; cam.fov = 2 * Math.atan(it.tall / 2 / 12) * 180 / Math.PI; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); U.eye.value.copy(cam.position); U.time.value = it.t;
    s.pose(it.p, it.t, w, h, dt);
    B.ctr.value.set(.5 + (it.gx || 0) / it.wide, .5 + (it.gy || 0) / it.tall); B.asp.value = w / h; B.unit.value = 1 / it.tall; B.pr.value = 1.1 / ch; B.glow.value = s.glow * (it.glowNow === undefined ? 1 : it.glowNow) * 1.25; B.ring.value = it.ring;
    G.scene = s.scene; paint(R, G, w, h, 1.35, X, Y); copies.push([it, X, Y, w, h]); X += w; row = Math.max(row, h); it.ready = true; if (show) drawn++;
  }
  flush(copies, D);
  return drawn;
}
window.__drives = { get items() { return items; } };

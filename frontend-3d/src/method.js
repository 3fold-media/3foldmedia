/* "From ambition to execution": one stone goes through the five stages as you scroll.
   Discover = a light searches the rough stone. Strategy = glowing lines map the cut.
   Design = the stone falls away, a coloured crystal is left. Build = the crystal opens and its pieces lock into the 3F.
   Launch = the 3F lights up and lifts off. Without WebGL or with reduced motion the plain list stays. */
import * as THREE from "three";
import { reduced, renderer } from "./cards.js";
import { NOISE, MARK3F } from "./hero.js";

const clamp = x => Math.max(0, Math.min(1, x)), ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const BG = "vec3(.0667,.0667,.0941)";                      // the section's own colour, so the picture has no edges

/* the cut of the crystal: one slice of an eight-fold brilliant, [turn, tilt, distance], the rest is mirrored */
const R2 = Math.PI / 180, K = Math.PI / 8, CUT = [[0, 90, .4], [0, 52, .616], [K, 68, .52], [K / 2, 45, .722], [K / 2, 0, .985], [0, -47, .682], [K / 2, -50, .672]]
  .map(([a, e, d]) => [Math.cos(e * R2) * Math.cos(a), Math.sin(e * R2), Math.cos(e * R2) * Math.sin(a), d]);
const fold = (x, z) => { const l = Math.hypot(x, z), f = Math.atan2(z, x), w = Math.round(f / (2 * K)), a = Math.abs(f - w * 2 * K); return [l * Math.cos(a), l * Math.sin(a), w, f - w * 2 * K < 0 ? -1 : 1]; };
function cutAt(x, y, z) {
  const [u, v, w, s] = fold(x, z); let r = 9, b = 0;
  CUT.forEach((p, i) => { const k = p[0] * u + p[1] * y + p[2] * v; if (k > .01 && p[3] / k < r) { r = p[3] / k; b = i; } });
  const p = CUT[b], a = w * 2 * K, c = Math.cos(a), n = Math.sin(a), pz = p[2] * s; return [r, p[0] * c - pz * n, p[1], p[0] * n + pz * c];
}
function stoneGeometry() {
  let sd = 5; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647;
  const flats = []; for (let i = 0; i < 30; i++) { const y = 1 - 2 * (i + .5) / 30, a = i * 2.39996 + rnd() * .5, l = Math.sqrt(1 - y * y); flats.push([l * Math.cos(a), y, l * Math.sin(a), .93 + rnd() * .27]); }
  const bump = (x, y, z) => Math.sin(x * 5 + y * 3) * Math.sin(y * 6 - z * 4) * Math.sin(z * 5 + x * 2);
  const g = new THREE.IcosahedronGeometry(1, 38), P = g.attributes.position, n = P.count, rk = new Float32Array(n), ct = new Float32Array(n), fc = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const l = Math.hypot(P.getX(i), P.getY(i), P.getZ(i)), x = P.getX(i) / l, y = P.getY(i) / l, z = P.getZ(i) / l; P.setXYZ(i, x, y, z);
    let r = 9; for (const f of flats) { const k = f[0] * x + f[1] * y + f[2] * z; if (k > .01) r = Math.min(r, f[3] / k); } rk[i] = Math.min(r, 1.35) * (1.02 + .035 * bump(x * 2, y * 2, z * 2)); ct[i] = cutAt(x, y, z)[0] * 1.12;
  }
  for (let i = 0; i < n; i += 3) { let x = 0, y = 0, z = 0; for (let k = 0; k < 3; k++) { x += P.getX(i + k); y += P.getY(i + k); z += P.getZ(i + k); } const c = cutAt(x / 3, y / 3, z / 3); for (let k = 0; k < 3; k++) fc.set(c.slice(1), (i + k) * 3); }
  g.deleteAttribute("uv"); g.deleteAttribute("normal"); g.setAttribute("aRock", new THREE.BufferAttribute(rk, 1)); g.setAttribute("aCut", new THREE.BufferAttribute(ct, 1)); g.setAttribute("aF", new THREE.BufferAttribute(fc, 3)); return g;
}
const f1 = x => x.toFixed(5), planes = CUT.map((p, i) => `t(vec3(${p.slice(0, 3).map(f1)}),${f1(p[3])},${i}.);` + (p[2] > .001 ? `t(vec3(${f1(p[0])},${f1(p[1])},${f1(-p[2])}),${f1(p[3])},-9.);` : "")).join("\n");
const stoneV = `attribute float aRock,aCut;attribute vec3 aF;uniform float cut,burst;varying vec3 vP,vL,vO;varying float vH;
void main(){float h=fract(sin(dot(aF,vec3(12.98,78.2,37.7)))*4375.5);vec3 p=position*mix(aRock,aCut,cut);vO=p;vL=position;vH=h;
 vec3 f=normalize(aF);p+=f*burst*burst*(1.6+2.6*h)+vec3(0.,burst*burst*(h-.4)*1.2,0.);
 vec4 w=modelMatrix*vec4(p,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const LAMP = `vec3 lamp(vec3 d){return room(d)*.62+vec3(.8,.88,1.)*(1.7*box(d,vec3(-.4,.7,.6),.74,.86)+1.1*box(d,vec3(.7,-.2,.7),.8,.9)+1.*box(d,vec3(.1,.5,-.9),.7,.9)+.7*box(d,vec3(-.8,-.5,-.3),.75,.9));}`;
const stoneF = `precision highp float;varying vec3 vP,vL,vO;varying float vH;uniform vec3 eye;uniform float cut,burst,scan,seek,lines,draw,time,back;uniform mat3 rot;${NOISE}${LAMP}
float m1,m2,id;vec3 N,D;
void t(vec3 n,float d,float i){float r=dot(n,D);if(r<.01)return;r=d/r;if(r<m1){m2=m1;m1=r;N=n;id=i;}else if(r<m2)m2=r;}
void main(){vec3 v=normalize(vP-eye),l=normalize(vL);
 float k=.392699,a=atan(l.z,l.x),w=floor(a/(2.*k)+.5),b=a-w*2.*k,s=b<0.?-1.:1.,q=length(l.xz);D=vec3(q*cos(b),l.y,q*sin(b)*s);m1=m2=9.;N=vec3(0.,1.,0.);id=0.;
 ${planes}
 if(id<0.){s=-s;}float ca=cos(w*2.*k),sa=sin(w*2.*k);vec3 nc=vec3(N.x,N.y,N.z*s);nc=normalize(rot*vec3(nc.x*ca-nc.z*sa,nc.y,nc.x*sa+nc.z*ca));
 float e=m2-m1;                                              // distance to the nearest edge of the future cut
 // rough stone
 vec3 nr=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(nr,v)>0.)nr=-nr;
 float g1=n3(vO*7.),g2=n3(vO*19.),g3=n3(vO*46.);nr=normalize(nr+(vec3(g1,g2,n3(vO*13.+5.))-.5)*.5+(vec3(g3,n3(vO*40.+9.),n3(vO*52.+3.))-.5)*.35);
 float key=max(dot(nr,normalize(vec3(-.55,.75,.6))),0.),rim=pow(1.-abs(dot(nr,v)),3.);
 vec3 stone=mix(vec3(.17,.15,.2),vec3(.34,.3,.36),g1*.6+g2*.4)*(.16+1.25*key)+vec3(.5,.3,1.)*rim*.5+vec3(1.,.4,.45)*.16*max(dot(nr,normalize(vec3(.8,-.3,.35))),0.);
 stone*=.72+.5*g3;
 // the searching light, and the crystal it finds inside
 float y=vO.y-scan,band=exp(-y*y*60.),near=exp(-y*y*5.),ve=abs(n3(vO*2.6+3.)-.5)+.35*abs(n3(vO*6.)-.5),vein=smoothstep(.085,.0,ve);
 vec3 vc=mix(vec3(.55,.3,1.),vec3(.2,.95,.85),n3(vO*1.7+8.));
 stone+=seek*(vec3(.75,.62,1.)*band*.85*(.35+.65*g2)+vc*vein*(near*2.4+.16))+vc*vein*lines*.35;
 // the plan: lines of the future cut, drawn from the top down
 float px=fwidth(e)+.0006,on=smoothstep(draw+.05,draw-.05,-vO.y),ln=(1.-smoothstep(px*.5,px*1.5,e))*on,halo=exp(-e*26.)*on;
 float tip=exp(-pow((-vO.y-draw)*14.,2.));
 stone=mix(stone,stone*.34,lines)+lines*(vec3(.8,.74,1.)*ln*2.6+vec3(.45,.25,1.)*halo*.8+vec3(.9,.8,1.)*tip*.25);
 // cut crystal
 if(back>.5)nc=-nc;float f=1.-abs(dot(nc,v)),F=.06+.94*pow(f,4.);vec3 j=vec3(h3(vec3(w+8.,s,id+2.)),h3(vec3(w+3.,s*2.,id+7.)),h3(vec3(w+5.,s*3.,id+4.)))-.5;
 vec3 r=reflect(v,nc),x=refract(v,normalize(nc+j*.2),.42),m=normalize(rot*vec3(cos(w*.785+j.x*3.),.62,sin(w*.785+j.y*3.))),x2=reflect(x,-m),x3=reflect(x2,normalize(rot*(j+vec3(0.,.8,0.))));
 vec3 c=vec3(lamp(x2+.035).r,lamp(x2).g,lamp(x2-.035).b)*1.1+vec3(lamp(x3-.04).r,lamp(x3).g,lamp(x3+.04).b)*.75;
 float tq=clamp(.5+l.y*.55+(j.x+j.z)*.42,0.,1.)*3.,val=dot(c,vec3(.33));
 vec3 hue=mix(mix(vec3(.05,.5,.75),vec3(.06,.2,1.),clamp(tq,0.,1.)),mix(vec3(.36,.1,1.),vec3(1.,.22,.6),clamp(tq-2.,0.,1.)),clamp(tq-1.,0.,1.));
 val=val*val*.16+val*.07;float ramp=.35+.65*clamp(dot(l,normalize(vec3(-.5,.7,0.)*rot))*.6+.5+j.y*.7,0.,1.);
 val=min(val,1.6);c=hue*(.05+val*.95*ramp+.22*ramp*ramp)+c*.006+vec3(.9,.95,1.)*pow(val*.72,4.)*.4+lamp(r)*(.03+F*.16);
 c+=mix(hue,vec3(1.),.5)*(1.-smoothstep(px*.5,px*1.6,e))*.4;c+=vec3(1.)*pow(max(dot(r,normalize(vec3(-.4,.7,.6))),0.),70.)*1.6;
 float show=smoothstep(.02,.0,vH*.0+.0),al=mix(.9,.7,back);c*=mix(1.,.45,back);
 // from stone to crystal along an uneven, glowing front
 float fr=cut*1.5-.25-(n3(vO*2.4+2.)*.55+(.5-l.y*.5)*.45),mx=smoothstep(-.02,.02,fr);if(back>.5&&mx<.5)discard;
 if(e<.017*smoothstep(0.,.03,burst))discard;vec3 o=mix(stone,c,mx)+vec3(1.,.6,.95)*exp(-fr*fr*900.)*1.3*step(.001,cut)*step(cut,.999);
 float gone=1.-smoothstep(.45,1.,burst);al=mix(1.,al,mx)*gone;if(al<.01)discard;
 o*=mix(.5,1.,mx);o=o*(2.51*o+.03)/(o*(2.43*o+.59)+.14);gl_FragColor=vec4(pow(clamp(o,0.,1.),vec3(1./2.2))*al,al);}`;
// the pieces of the 3F: white glass on the left, blue on the right, like the logo
const pieceV = `varying vec3 vP,vL,vN;void main(){vL=position;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}`;
const pieceF = `precision highp float;varying vec3 vP,vL,vN;uniform vec3 eye;uniform float back,flare,alpha,blue,time;${NOISE}${LAMP}
void main(){vec3 v=normalize(vP-eye),n=normalize(vN);if(dot(n,v)>0.)n=-n;
 vec2 g=vL.xy*4.6+vL.z*3.,q=vec2(g.x+g.y*.577,g.y*1.155),i=floor(q),f=fract(q);float up=step(1.,f.x+f.y);vec3 id=vec3(i,up*3.+back*9.),j=vec3(h3(id+.5),h3(id+5.5),h3(id+9.5))-.5;
 vec3 m=normalize(n+j*.5),r=reflect(v,normalize(n+j*.1)),x=refract(v,m,.42),t=reflect(x,normalize(j+vec3(0.,0.,-.6)));
 vec3 c=vec3(lamp(x+.03).r,lamp(x).g,lamp(x-.03).b)+vec3(lamp(t+.03).r,lamp(t).g,lamp(t-.03).b)*.7;float F=.06+.94*pow(1.-abs(dot(n,v)),4.),k=dot(c,vec3(.33));
 vec3 base=mix(vec3(.8,.86,1.),vec3(.03,.2,1.),blue);float cutv=clamp(.5+j.y*1.1,0.,1.);k=min(k*k*.1+k*.12,1.5);
 c=base*(.05+k*.8+.75*cutv*cutv*cutv)+mix(c*.05,c*vec3(.005,.02,.06),blue)+lamp(r)*mix(vec3(.6),vec3(.2,.4,.9),blue)*(.06+F*.6);
 c+=pow(max(dot(r,normalize(vec3(-.3,.6,.8))),0.),60.)*2.5;
 float sw=exp(-pow((vL.x*.8+vL.y*.6-fract(time*.16)*4.+2.)*4.5,2.));c+=sw*.5*mix(vec3(1.),vec3(.4,.7,1.),blue);
 c*=(.52+flare*.4)*mix(1.,.45,back);c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(1./2.2))*alpha,alpha);}`;
const chipF = `precision highp float;varying vec3 vP;uniform vec3 eye;uniform float alpha;void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP))),v=normalize(vP-eye);if(dot(n,v)>0.)n=-n;
 vec3 c=vec3(.42,.38,.5)*(.25+1.2*max(dot(n,normalize(vec3(-.55,.75,.6))),0.))+vec3(.5,.3,1.)*pow(1.-abs(dot(n,v)),3.)*.6;gl_FragColor=vec4(pow(c,vec3(.6))*alpha,alpha);}`;
const chipV = `varying vec3 vP;void main(){vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
// everything behind the stone: glow, plan circles, launch light and rising sparks
const backF = `precision highp float;varying vec2 u;uniform vec2 ctr;uniform float asp,unit,time,glow,plan,launch,lift,ring,pr;${NOISE}
float ln(float d,float w){return 1.-smoothstep(w*.5,w*1.6,abs(d));}
void main(){vec2 p=(u-ctr)*vec2(asp,1.)/unit;float r=length(p),px=pr/unit;vec3 c=vec3(0.);
 vec3 tone=mix(vec3(.42,.24,.95),vec3(.1,.4,1.),launch);c+=tone*glow*exp(-r*r*.7)*.42;
 if(plan>.001){float a=atan(p.y,p.x)+time*.08,da=smoothstep(.3,.5,abs(fract(a*9.549)-.5));vec3 k=vec3(.77,.71,.99);
  c+=k*plan*(ln(r-1.62,px)*.55+ln(r-1.78,px)*da*.4*step(1.7,r)+smoothstep(.93,.96,abs(fract(a*5.73)-.5)*2.)*smoothstep(.0,.01,.05-abs(r-1.67))*.55);
  float ax=smoothstep(2.05,1.9,r)*step(.5,fract(r*9.));c+=k*plan*.26*ax*(ln(p.x,px)+ln(p.y,px));
  float s=time*.5;vec2 d1=vec2(cos(s),sin(s))*1.62,d2=-vec2(cos(s*.7+1.),sin(s*.7+1.))*1.78;c+=vec3(1.)*plan*(smoothstep(.05,.03,length(p-d1))+smoothstep(.04,.025,length(p-d2)));}
 if(launch>.001){float y=p.y-lift,b=exp(-p.x*p.x*(3.5+3.*smoothstep(-2.,0.,y)))*smoothstep(.2,-.5,y);c+=vec3(.2,.5,1.)*launch*b*.5*(.75+.25*n3(vec3(p.x*5.,y*2.+time*5.,time)));c+=vec3(.75,.9,1.)*launch*exp(-p.x*p.x*55.)*smoothstep(.0,-.6,y)*.4;
  for(int i=0;i<16;i++){float f=float(i),h=h3(vec3(f,3.,1.)),k=fract(h+time*(.12+.2*h3(vec3(f,5.,2.))));vec2 s=vec2((h3(vec3(f,7.,4.))-.5)*3.6*(1.-.35*k),-2.3+4.6*k);c+=mix(vec3(.45,.7,1.),vec3(1.),h)*launch*smoothstep(.03+.02*h,.0,length((p-s)*vec2(1.,.45)))*sin(k*3.14);}}
 if(ring>0.&&ring<1.){float R=ring*3.;c+=vec3(.5,.6,1.)*exp(-pow((r-R)*9.,2.))*(1.-ring)*.7;}
 vec2 e=min(u,1.-u);c*=smoothstep(0.,.3,e.x)*smoothstep(0.,.12,e.y);
 gl_FragColor=vec4(1.-(1.-${BG})*exp(-c*1.1)+(fract(sin(dot(u,vec2(12.9,78.2))*917.)*43758.5)-.5)/255.,1.);}`;
const css = `
 .fm-process.is-journey{overflow:clip}.is-journey header{position:relative;z-index:1;pointer-events:none}.fm-journey{position:relative;margin-top:-56px;height:calc(100vh + 270vh)}
 .fm-process.is-journey{padding-bottom:0!important}
 .fm-pin{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden}
 .fm-stage{position:absolute;inset:0;width:100%;height:100%;touch-action:pan-y;cursor:grab}.fm-stage:active{cursor:grabbing}
 .is-journey .fm-steps{margin:0!important;border:0}.is-journey .fm-step{border:0;opacity:1!important;transform:none!important;visibility:visible!important}.is-journey .fm-plus{display:none}
 .fm-bar{position:absolute;display:flex;gap:6px}.fm-bar i{flex:1;height:3px;border-radius:3px;background:#ffffff26;overflow:hidden}.fm-bar i::after{content:"";display:block;height:100%;background:linear-gradient(90deg,#854dff,#c4b5fd);transform:scaleX(var(--k,0));transform-origin:0 50%}
 @media(max-width:1024px){
  .fm-stage{height:calc(100% - 215px)}
  .is-journey .fm-steps{position:absolute;left:0;right:0;bottom:0;height:240px;pointer-events:none}
  .is-journey .fm-step{position:absolute;inset:26px 0 auto;opacity:0!important;transform:translateY(18px)!important;transition:opacity .35s,transform .5s cubic-bezier(.2,.7,.2,1)!important}
  .is-journey .fm-step.is-past{transform:translateY(-18px)!important}.is-journey .fm-step.is-now{opacity:1!important;transform:none!important;transition-delay:.08s!important}
  .is-journey .fm-step summary{display:block;padding:0;font-size:clamp(2rem,9vw,3.2rem);letter-spacing:-.045em;line-height:1.08}.is-journey .fm-number{display:block;margin-bottom:8px;letter-spacing:.1em}
  .is-journey .fm-step p{padding:0 76px 0 0;margin:10px 0 0;font-size:1rem;line-height:1.55}.fm-bar{left:0;right:0;bottom:242px}
  .is-journey .fm-pin>.fm-in{position:absolute;inset:0;pointer-events:none;width:100%;margin:0 auto}
 }
 @media(min-width:1025px){
  .fm-journey{margin-top:min(0px,max(-190px,calc(244px - 50vh)))}
  .fm-pin>.fm-in{position:absolute;inset:0;display:flex;align-items:center;pointer-events:none}.is-journey .fm-steps{width:min(41%,560px);pointer-events:auto}
  .is-journey .fm-step{border-top:1px solid #ffffff1f;transition:opacity .4s!important;opacity:.42!important}.is-journey .fm-step.is-now{opacity:1!important}.is-journey .fm-step:hover{opacity:.8!important}.is-journey .fm-step.is-now:hover{opacity:1!important}
  .is-journey .fm-step summary{padding:18px 0;font-size:clamp(1.5rem,2.3vw,2.3rem);grid-template-columns:3rem 1fr}
  .is-journey .fm-step p{max-height:0;margin:0;overflow:hidden;opacity:0;padding-left:4rem;transition:max-height .5s cubic-bezier(.2,.7,.2,1),opacity .4s,margin .5s}.is-journey .fm-step.is-now p{max-height:90px;opacity:1;margin:-4px 0 20px}
  .fm-bar{display:none}.fm-stage{left:36%;width:64%}
 }`;

let S = null, quality = 2;
export function setMethodQuality(q) { quality = q; }
export function initMethod() {
  const sec = document.querySelector(".fm-process"), steps = sec && sec.querySelector(".fm-steps"); if (!steps || S || reduced.matches || document.querySelector(".cc-hero.no-3d")) return;
  const st = document.createElement("style"); st.textContent = css; document.head.append(st);
  const wrap = steps.parentElement, road = document.createElement("div"), pin = document.createElement("div"), box = document.createElement("div"), cv = document.createElement("canvas"), bar = document.createElement("div");
  road.className = "fm-journey"; pin.className = "fm-pin"; box.className = "fm-wrap fm-in"; cv.className = "fm-stage"; cv.setAttribute("aria-hidden", "true"); bar.className = "fm-bar"; bar.setAttribute("aria-hidden", "true"); bar.innerHTML = "<i></i><i></i><i></i><i></i><i></i>";
  const inner = document.createElement("div"); inner.style.cssText = "position:relative;width:100%;height:100%;display:flex;align-items:center"; inner.append(steps, bar); box.append(inner); pin.append(cv, box); road.append(pin); wrap.after(road); sec.classList.add("is-journey");
  const items = [...steps.querySelectorAll(".fm-step")]; items.forEach((d, i) => { d.open = true; d.querySelector("summary").addEventListener("click", e => { e.preventDefault(); const r = road.getBoundingClientRect(); scrollTo({ top: scrollY + r.top + (r.height - innerHeight) * (i + .5) / 5, behavior: "smooth" }); }); });
  S = { road, pin, cv, cx: cv.getContext("2d"), items, bars: [...bar.children], p: -1, now: -1, t: 0, yaw: 0, vy: 0, tilt: 0, tx: 0, ty: 0, mx: 0, my: 0, ring: 0, G: null };
  let px = null; cv.addEventListener("pointerdown", e => { px = [e.clientX, e.clientY]; try { cv.setPointerCapture(e.pointerId); } catch (_) { } });
  cv.addEventListener("pointermove", e => { if (!px) return; const d = (e.clientX - px[0]) * .011; S.yaw += d; S.vy = d * 40; S.tilt = Math.max(-.5, Math.min(.5, S.tilt + (e.clientY - px[1]) * .004)); px = [e.clientX, e.clientY]; });
  for (const n of ["pointerup", "pointercancel"]) cv.addEventListener(n, () => { px = null; });
  if (matchMedia("(hover:hover)").matches) pin.addEventListener("pointermove", e => { S.tx = e.clientX / innerWidth * 2 - 1; S.ty = e.clientY / innerHeight * 2 - 1; }, { passive: true });
}
function build() {
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(24, 1, 1, 60); cam.position.set(0, 0, 12);
  const eye = { value: cam.position }, blend = { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor };
  const U = { eye, cut: { value: 0 }, burst: { value: 0 }, scan: { value: 0 }, seek: { value: 1 }, lines: { value: 0 }, draw: { value: -2 }, time: { value: 0 }, rot: { value: new THREE.Matrix3() } };
  const geo = stoneGeometry(), stone = new THREE.Group(); scene.add(stone);
  for (const back of [1, 0]) { const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({ vertexShader: stoneV, fragmentShader: stoneF, side: back ? THREE.BackSide : THREE.FrontSide, depthWrite: !back, uniforms: { ...U, back: { value: back } }, ...blend })); m.renderOrder = 6 - back; m.frustumCulled = false; stone.add(m); }
  const mark = new THREE.Group(), pieces = []; scene.add(mark); let sd = 9; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647;
  const P = { flare: { value: 0 }, alpha: { value: 0 } };
  MARK3F.forEach((a, i) => {
    const cx = a.reduce((s, q) => s + q[0], 0) / a.length, cy = a.reduce((s, q) => s + q[1], 0) / a.length, k = 270;
    const g = new THREE.ExtrudeGeometry(new THREE.Shape(a.map(([x, y]) => new THREE.Vector2((x - cx) / k, (cy - y) / k))), { depth: .3, bevelEnabled: true, bevelThickness: .1, bevelSize: .055, bevelOffset: -.055, bevelSegments: 1, steps: 1 }); g.translate(0, 0, -.15); g.computeVertexNormals();
    const G = new THREE.Group(); for (const back of [1, 0]) { const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: pieceV, fragmentShader: pieceF, side: back ? THREE.BackSide : THREE.FrontSide, depthWrite: !back, uniforms: { eye, time: U.time, ...P, blue: { value: i > 2 ? 1 : 0 }, back: { value: back } }, ...blend })); m.renderOrder = 9 - back; m.frustumCulled = false; G.add(m); }
    const h = new THREE.Vector3((cx - 790) / k, (434 - cy) / k, 0), an = i * 1.2566 + .6; pieces.push({ G, h, f: new THREE.Vector3(Math.cos(an) * 2.1, Math.sin(an) * 1.7, .8 - rnd() * 1.6), r: [rnd() * 5 - 2.5, rnd() * 6 - 3, rnd() * 5 - 2.5], d: i * .09 }); mark.add(G);
  });
  const N = 46, chipM = new THREE.ShaderMaterial({ vertexShader: chipV, fragmentShader: chipF, uniforms: { eye, alpha: { value: 1 } }, side: 2, ...blend }), chips = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1, 0), chipM, N); chips.frustumCulled = false; chips.renderOrder = 8; scene.add(chips);
  const cd = []; for (let i = 0; i < N; i++) { const y = 1 - 2 * (i + .5) / N, a = i * 2.4, l = Math.sqrt(1 - y * y); cd.push({ d: new THREE.Vector3(l * Math.cos(a), y, l * Math.sin(a)), s: .045 + rnd() * rnd() * .2, w: rnd() * 6, k: rnd() }); }
  const B = { ctr: { value: new THREE.Vector2(.5, .5) }, asp: { value: 1 }, unit: { value: .2 }, time: U.time, glow: { value: .5 }, plan: { value: 0 }, launch: { value: 0 }, lift: { value: 0 }, ring: { value: 0 }, pr: { value: .001 } };
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ vertexShader: `varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`, fragmentShader: backF, uniforms: B, depthTest: false, depthWrite: false })); quad.renderOrder = -1; quad.frustumCulled = false; scene.add(quad);
  return { scene, cam, U, B, P, stone, mark, pieces, chips, chipM, cd };
}
const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E3 = new THREE.Euler(), V = new THREE.Vector3(), V2 = new THREE.Vector3();
function pose(p, dt) {                                        // p: 0 Discover, 1 Strategy, 2 Design, 3 Build, 4 Launch
  const { U, B, P, stone, mark, pieces, chips, chipM, cd } = S.G, t = S.t, cut = ss(1.3, 1.95, p), burst = ss(2.3, 3.02, p), join = clamp((p - 2.42) / .62), launch = ss(3.3, 3.95, p);
  U.time.value = t; U.cut.value = cut; U.burst.value = burst; U.scan.value = Math.sin(t * 1.15) * 1.15; U.seek.value = 1 - ss(.45, .9, p); U.lines.value = ss(.4, .8, p) * (1 - ss(1.5, 1.8, p)); U.draw.value = -1.4 + 2.9 * ss(.42, 1.02, p);
  const face = ss(2.35, 3, p); stone.visible = burst < 1; stone.children[1].material.depthWrite = burst < .12; stone.rotation.set(.34 + S.tilt + S.my * .12 + Math.sin(t * .6) * .03, S.yaw + S.mx * .3, .1 * Math.sin(t * .4)); stone.position.y = Math.sin(t * .9) * .05; stone.scale.setScalar(1.18 + .05 * Math.sin(Math.PI * ss(1.6, 2.05, p)));
  stone.updateMatrixWorld(); U.rot.value.setFromMatrix4(M.extractRotation(stone.matrixWorld));
  mark.visible = join > 0; const lift = launch * .42; mark.rotation.set(S.tilt * .7 + S.my * .12, Math.sin(t * .7) * .34 * (.4 + .6 * face) + S.mx * .22 + (S.turn || 0), 0); mark.position.y = lift + Math.sin(t * .9) * .05 + launch * Math.sin(t * 1.7) * .04; mark.scale.setScalar(.88 + .05 * launch);
  P.alpha.value = ss(0, .1, join) * .96; P.flare.value = .15 + launch * (.8 + .15 * Math.sin(t * 3)) + .9 * Math.exp(-Math.pow((p - 3.02) * 9, 2));
  for (const c of pieces) { const k = clamp((join - c.d * .75) / .66), e = 1 - k, h = e * e * e, o = Math.sin(Math.PI * clamp(k * 1.02)) * .55; c.G.position.copy(c.h).multiplyScalar(1 - .75 * h).addScaledVector(c.f, o * .8 + h * .08); c.G.rotation.set(c.r[0] * h, c.r[1] * h, c.r[2] * h); c.G.scale.setScalar(.28 + .72 * (1 - h)); }
  const ch = clamp((p - 1.32) / .72); chips.visible = ch > 0 && ch < 1; if (chips.visible) { chipM.uniforms.alpha.value = ss(0, .06, ch) * (1 - ss(.55, .95, ch)); cd.forEach((c, i) => { const k = clamp(ch * 1.3 - c.k * .3), q = 1 - (1 - k) * (1 - k); V.copy(c.d).applyEuler(stone.rotation).multiplyScalar(1.2 + q * 2.1); V.y -= k * k * 1.7; M.compose(V, Q.setFromEuler(E3.set(c.w + k * 5, c.w * 2 + k * 4, 0)), V2.set(c.s, c.s * .7, c.s * .85)); chips.setMatrixAt(i, M); }); chips.instanceMatrix.needsUpdate = true; }
  B.glow.value = .35 + .35 * cut + .3 * launch; B.plan.value = ss(.45, .95, p) * (1 - ss(1.5, 1.85, p)); B.launch.value = launch; B.lift.value = lift; B.ring.value = S.ring;
}
export function methodFrame(dt) {
  if (!S) return 0; const r = S.road.getBoundingClientRect(), H = innerHeight;
  if (r.bottom < -H * .5 || r.top > H * 2 || document.hidden) return 0;
  if (!S.G) { try { const a = performance.now(); S.G = build(); S.built = performance.now() - a; } catch (e) { S = null; throw e; } }
  if (r.bottom < 0 || r.top > H) return 0;
  const travel = Math.max(1, r.height - S.pin.clientHeight), x = clamp(-r.top / travel) * 5, i = Math.min(4, Math.floor(x)), f = x - i, goal = Math.max(0, Math.min(4, i - .5 + ss(-.02, .42, f) * .5 + ss(.58, 1.02, f) * .5));
  if (S.p < 0) S.p = goal; const was = S.p; S.p += (goal - S.p) * (1 - Math.exp(-dt * 7)); if (was < 3.01 && S.p >= 3.01) S.ring = .02; if (S.ring > 0) S.ring = S.ring > 1 ? 0 : S.ring + dt * .9;
  if (i !== S.now) { S.now = i; S.items.forEach((e, k) => { e.classList.toggle("is-now", k === i); e.classList.toggle("is-past", k < i); }); }
  S.bars.forEach((b, k) => b.style.setProperty("--k", clamp(x - k).toFixed(3)));
  const E = k => 1 - Math.exp(-dt * k); S.t += dt; S.yaw += (.28 + S.vy) * dt; S.turn = (S.turn || 0) + S.vy * dt; S.turn += (Math.round(S.turn / 6.2832) * 6.2832 - S.turn) * E(1.6); S.vy *= Math.exp(-dt * 2); S.tilt *= Math.exp(-dt * .8); S.mx += (S.tx - S.mx) * E(4); S.my += (S.ty - S.my) * E(4);
  pose(S.p, dt);
  const R = renderer(), d = Math.min(devicePixelRatio || 1, quality), cw = S.cv.clientWidth, chh = S.cv.clientHeight, lim = Math.min(1, Math.sqrt(2.2e6 / Math.max(1, cw * chh * d * d))), w = Math.round(cw * d * lim), h = Math.round(chh * d * lim); if (!w || !h) return 0;
  if (S.cv.width !== w || S.cv.height !== h) { S.cv.width = w; S.cv.height = h; }
  const D = R.domElement; if (D.width < w || D.height < h) { R.setPixelRatio(1); R.setSize(Math.max(D.width, w), Math.max(D.height, h), false); }
  const { scene, cam, B } = S.G, phone = innerWidth <= 1024, top = phone ? 96 : 40, use = chh - top - (phone ? 14 : 20), cy = top + use / 2, unit = Math.min(use / 3.9, cw / (phone ? 3.75 : 4.3));   // pixels per 3D unit
  cam.aspect = w / h; cam.fov = 2 * Math.atan(chh / unit / 2 / 12) * 180 / Math.PI; cam.updateProjectionMatrix(); cam.projectionMatrix.elements[9] = -(1 - 2 * cy / chh);
  B.ctr.value.set(.5, 1 - cy / chh); B.asp.value = w / h; B.unit.value = unit / chh; B.pr.value = 1.1 / chh;
  R.setViewport(0, 0, w, h); R.setScissor(0, 0, w, h); R.setScissorTest(true); R.clear(); R.render(scene, cam); S.cx.drawImage(D, 0, D.height - h, w, h, 0, 0, w, h);
  return 1;
}
window.__method = { get S() { return S; }, pose };

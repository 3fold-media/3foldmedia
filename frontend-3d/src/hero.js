/* The glass knot and glowing sphere at the top of the home page, live in 3D.
   Drag turns it, a tap makes the sphere flare, scrolling down opens the rings. */
import * as THREE from "three";
import { reduced } from "./cards.js";
import { chime, unlock, strike, brush, shower, hush, background, awake, prepareOpening, openingReady, openingSound, soundClock, quietOpening } from "./chime.js";
import { picture } from "./turn.js";

/* Soft random patterns. They used to be worked out for every pixel, which a laptop could not keep up with (180 ms a picture);
   now they are read from one small block of 64x64x64 dots. red = n3(x), green = n3(x+7), blue = n3(x+13), alpha = n3(x+20) */
export const nz = (() => {
  const n = 64, f = Math.fround, fr = x => x - Math.floor(x), one = new Uint8Array(n ** 3), a = i => f(f(fr(f(f(i * f(.3183099)) + f(.1)))) * 17), c = Array.from({ length: n }, (_, i) => a(i < 32 ? i : i - 64));
  for (let z = 0, k = 0; z < n; z++) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) one[k++] = fr(f(f(f(c[x] * c[y]) * c[z]) * f(c[x] + c[y] + c[z]))) * 255;
  const d = new Uint8Array(n ** 3 * 4), at = (x, y, z, o) => one[((z + o & 63) * n + (y + o & 63)) * n + (x + o & 63)];
  for (let z = 0, k = 0; z < n; z++) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) for (const o of [0, 7, 13, 20]) d[k++] = at(x, y, z, o);
  const t = new THREE.Data3DTexture(d, n, n, n); t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.unpackAlignment = 1; t.needsUpdate = true; return { value: t };
})();
export const NOISE = `
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
uniform highp sampler3D nz;
vec4 n4(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return texture(nz,(i+f+.5)/64.);}
float n3(vec3 x){return n4(x).r;}
// studio lights: a few soft boxes in a black room
float box(vec3 d,vec3 c,float a,float b){return smoothstep(a,b,dot(d,normalize(c)));}
float strip(vec3 d,vec3 n,float w,float s){return smoothstep(w+s,w,abs(dot(d,normalize(n))));}
vec3 room(vec3 d){vec3 c=vec3(0.);
 c+=vec3(1.,.42,.12)*2.6*box(d,vec3(-.35,.9,.35),.62,.9);
 c+=vec3(.42,.12,1.)*2.4*box(d,vec3(-1.,-.1,.25),.55,.92);
 c+=vec3(.1,.95,.82)*2.*box(d,vec3(1.,-.35,.3),.6,.93);
 c+=vec3(1.,.25,.75)*1.5*box(d,vec3(.1,-1.,.3),.6,.95);
 c+=vec3(.2,.45,1.)*1.6*box(d,vec3(.5,.35,-.9),.55,.95);
 return c;}
vec3 glint(vec3 d){return vec3(1.,.93,.98)*(3.2*strip(d,vec3(.55,.75,-.12),.025,.06)*box(d,vec3(-.3,.3,1.),.1,.6)+2.6*box(d,vec3(-.45,.75,.6),.955,.975)+2.2*box(d,vec3(.8,.35,.5),.965,.985));}
`;
// colour lives in the room, not on the glass: orange on top, violet left, teal right
const TINT = `
vec3 tint(vec3 p){float a=atan(p.y,p.x);vec3 c=vec3(.95,.25,.95);
 c=mix(c,vec3(1.,.45,.13),smoothstep(1.05,.15,abs(a-1.9)));
 c=mix(c,vec3(.42,.16,1.),smoothstep(1.3,.1,min(abs(a-3.3),abs(a+2.98))));
 c=mix(c,vec3(.12,.9,.82),smoothstep(.85,.1,abs(a+.42)));
 c=mix(c,vec3(.45,.35,1.),smoothstep(.6,0.,abs(a-.75)));return c*c;}
`;
// opening: every piece of glass flies in, turning, and lands in its place. Colours are worked out for the final place, so nothing jumps
const glassV = `varying vec3 vN,vP;varying vec2 vU;varying vec3 vO;attribute vec2 q;attribute vec3 aC;attribute vec4 aR;uniform float born,sway,side;
vec3 spinV(vec3 v,vec3 k,float a){float c=cos(a),s=sin(a);return v*c+cross(k,v)*s+k*dot(k,v)*(1.-c);}
void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vec3 n=mat3(modelMatrix)*normal;vU=q;vO=vec3(0.,0.,1.);
 if(born<1.){vec3 c=(modelMatrix*vec4(aC,1.)).xyz,ax=normalize(aR.xyz+vec3(.001,.002,.003));
  float late=.68*(.5+.5*cos(atan(c.y,c.x)-2.2))+.32*aR.w,x=born*1.5-late*.5,k=clamp(x,0.,1.),e=1.-k;e=e*e*e*(1.+.6*k);   // they land one after another, in a wave round the shape
  float turn=e*(2.6+sway*(.35+.5*aR.w));vec3 o=spinV((w.xyz-c)*(1.-.3*e),ax,turn);n=spinV(n,ax,turn);
  vec3 far=normalize(vec3(c.xy,0.)+aR.xyz*1.2)*(4.2+3.3*abs(aR.y))+vec3(0.,0.,aR.z*3.);
  c=spinV(c+far*e,vec3(0.,0.,1.),e*(1.9+sway*.09));w=vec4(c+o,1.);vO=vec3(e,smoothstep(.8,1.,x)*smoothstep(1.34,1.,x),smoothstep(0.,.1,born));}
 vN=normalize(n);gl_Position=projectionMatrix*viewMatrix*w;
 if(vP.z*side<-.16)gl_Position=vec4(3.,3.,3.,1.);}`;      // the half that is not wanted now is dropped before any pixel is worked out
// cut a grid surface into irregular pieces: each triangle joins the nearest of a set of scattered seeds
function shatter(g, cols, cu, cv, wrap) {
  let sd = 11; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647, ix = g.index.array, P = g.attributes.position.array, W = cols + 1, rows = P.length / 3 / W - 1;
  const J = []; for (let i = 0; i < cu * cv; i++) J.push([rnd() * .9 + .05, rnd() * .9 + .05]);
  const names = Object.keys(g.attributes), out = {}, map = new Map(), ni = new Uint32Array(ix.length), sum = new Float32Array(cu * cv * 4), owner = []; for (const n of names) out[n] = [];
  for (let t = 0; t < ix.length; t += 3) {
    let a = 0, b = 0; for (let k = 0; k < 3; k++) { a += Math.floor(ix[t + k] / W); b += ix[t + k] % W; } a = a / 3 / rows * cu; b = b / 3 / cols * cv;
    const fa = Math.floor(a), fb = Math.floor(b); let best = 1e9, id = 0;
    for (let y = -1; y < 2; y++) for (let x = -1; x < 2; x++) { let ca = fa + y, cb = fb + x; const wa = wrap ? (ca + cu) % cu : Math.max(0, Math.min(cu - 1, ca)), wb = (cb + cv) % cv; if (!wrap && wa !== ca) continue; const j = J[wa * cv + wb], d = (ca + j[0] - a) ** 2 + (cb + j[1] - b) ** 2; if (d < best) { best = d; id = wa * cv + wb; } }
    for (let k = 0; k < 3; k++) { const v = ix[t + k], key = id * 1e6 + v; let m = map.get(key); if (m === undefined) { m = owner.length; map.set(key, m); owner.push(id); for (const n of names) { const A = g.attributes[n], z = A.itemSize; for (let c = 0; c < z; c++) out[n].push(A.array[v * z + c]); } for (let c = 0; c < 3; c++) sum[id * 4 + c] += P[v * 3 + c]; sum[id * 4 + 3]++; } ni[t + k] = m; }
  }
  const r = new THREE.BufferGeometry(), C = new Float32Array(owner.length * 3), Q = new Float32Array(owner.length * 4), R = J.map(() => [rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1, rnd()]);
  owner.forEach((id, i) => { for (let c = 0; c < 3; c++) C[i * 3 + c] = sum[id * 4 + c] / sum[id * 4 + 3]; for (let c = 0; c < 4; c++) Q[i * 4 + c] = R[id][c]; });
  for (const n of names) r.setAttribute(n, new THREE.Float32BufferAttribute(out[n], g.attributes[n].itemSize)); r.setAttribute("aC", new THREE.BufferAttribute(C, 3)); r.setAttribute("aR", new THREE.BufferAttribute(Q, 4)); r.setIndex(new THREE.BufferAttribute(ni, 1)); g.dispose(); return r;
}
const glassF = `precision highp float;varying vec3 vN,vP,vO;varying vec2 vU;uniform float side,back,flare,time;uniform vec3 eye;uniform sampler2D film;vec3 shot(vec2 p){return pow(texture2D(film,vec2(.4964+p.x*.16345,.511+p.y*.1628)).rgb,vec3(2.2));}${NOISE}${TINT}
void main(){ if((vP.z)*side<0.)discard; vec3 v=normalize(vP-eye),n=normalize(vN);if(dot(n,v)>0.)n=-n;
 float f=1.-abs(dot(n,v)),F=.05+.95*pow(f,4.);
 vec3 t=refract(v,normalize(n+.22*(n4(vP*1.6).rgb-.5)),.69),r=reflect(v,n);
 vec2 ua=vec2(cos(vU.x*6.2832),sin(vU.x*6.2832)); float flow=n3(vec3(ua*1.5+4.,vU.y*1.2+vP.z*.8));
 vec3 T=tint(vP+vec3(flow-.5)*.9); float e=abs(vU.y),sg=vU.y<0.?-1.:1.;
 vec3 lit=room(r);
 // what you see through the glass is the film's own picture, bent by the surface
 vec2 look=vP.xy*vec2(1.,.97)+t.xy*.32+n.xy*.16; look*=min(1.,2.75/max(length(look),.001));
 vec3 g=shot(look);g=g*g*1.1+g*.45;
#ifdef INSIDE
 vec3 c=g*1.35+g*g*.4+T*(.06+.12*flow)+lit*lit*F*.2+T*F*.35;     // the inner wall is only seen through the outer one
#else
 vec3 g2=shot(vP.xy*.86-n.xy*.55+vec2(flow-.5)*.7),sheen=.5+.5*cos(6.283*(f*1.35+flow*.35+vec3(0.,.33,.67)));
 float w1=fract(n3(vec3(ua*1.35+9.+t.xy*.6,vU.y*1.1+t.z))*2.6+vU.y*.25),fold=pow(w1,3.)*smoothstep(1.,.955,w1);
 vec3 c=g*1.35+g2*g2*.5+T*(.015+.4*fold)+lit*lit*F*.2+glint(r)*(.05+F*.6)+T*sheen*F*.7;
#endif
 c*=1.-.6*smoothstep(.6,.74,e)*smoothstep(.93,.86,e);
 // the bright line along the edge never gets thinner than a pixel, so it stays a clean line
 float lw=max(.035,fwidth(vU.y)*1.3),ln=smoothstep(lw,0.,abs(e-.93))*sqrt(.035/lw),spark=n3(vec3(ua*4.,vP.y));
 c+=(mix(T*2.,vec3(1.,.65,.65),.45)*(.14+1.05*spark)+mix(T*2.,vec3(1.,.7,.75),.5)*(.19+1.2*spark))*ln;
 float rim=smoothstep(.72,1.,f);c+=mix(T,vec3(1.,.8,.9),.35)*rim*.5;
 c+=(T*.35+vec3(.16,.3,1.)*.5)*vO.x*(.25+1.6*f*f)+mix(T,vec3(.6,.8,1.),.6)*vO.y*(.35+1.4*rim+1.6*ln);   // flying pieces glow, and each one flashes softly as it lands
 float d=length(vP);c+=vec3(.55,.75,1.)*flare*.4*exp(-d*d*.7)*(.35+.65*abs(dot(n,normalize(vP))));
 float a=mix(.72,.45,back)+.25*F;c*=mix(1.,.42,back);if(side<0.){c*=.6;}
 c=c/(1.+.05*max(c.r,max(c.g,c.b)));
 // the outline fades over one pixel, which keeps it smooth without costly multisampling
 float nv=abs(dot(n,v));gl_FragColor=vec4(c,a)*vO.z*smoothstep(0.,max(fwidth(nv)*1.6,.0001),nv);}`;
const ballF = `precision highp float;varying vec3 vN,vP,vO;uniform float flare,time;uniform vec3 eye;uniform mat3 spin;uniform sampler2D film;${NOISE}
void main(){vec3 v=normalize(vP-eye),n=normalize(vN);float k=abs(dot(n,v)),f=1.-k;
 vec3 t=refract(v,n,.72),r=reflect(v,n),q=spin*n;
 float w=n3(q*3.+time*.1); vec2 d=q.xy/max(length(q),1.)+vec2(w-.5,n3(q*3.+20.-time*.1)-.5)*.12; d*=min(1.,.93/max(length(d),.001));
 vec3 c=pow(texture2D(film,d*.5+.5).rgb,vec3(2.4))*1.6;
 c+=vec3(1.,.85,1.)*box(r,vec3(-.35,.8,.55),.88,.98)*.35+vec3(1.,.22,.04)*pow(f,3.)*smoothstep(.3,-.6,n.y)+vec3(.35,.15,1.)*pow(f,3.)*smoothstep(-.4,.5,n.y);
 // flare: white core with a bright bar, blue-white edge
 float bar=exp(-pow(dot(n.xy,normalize(vec2(.45,.9)))*3.2,2.));
 c+=flare*(vec3(.85,.7,1.)*(.18*k+1.3*bar*k)+vec3(.55,.85,1.)*2.6*pow(f,3.));
 c*=1.-.8*smoothstep(.42,.9,k);   // the middle is clear, so the 3F inside can be seen
 c+=vec3(.3,.45,1.)*(vO.x*.35+vO.y*.5)*(.2+f);gl_FragColor=vec4(c,mix(.82,.96,f))*vO.z*smoothstep(0.,max(fwidth(k)*1.6,.0001),k);}`;
// the 3F inside the sphere, cut like a diamond: every small facet bends the studio lights its own way
const gemV = `varying vec3 vP,vL,vN;void main(){vL=position;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}`;
const gemF = `precision highp float;varying vec3 vP,vL,vN;uniform vec3 eye;uniform float flare,back;${NOISE}
vec3 lamp(vec3 d){return room(d)*.55+vec3(.75,.88,1.)*(1.6*box(d,vec3(-.4,.7,.6),.72,.86)+1.2*box(d,vec3(.7,-.2,.7),.78,.9)+1.1*box(d,vec3(.1,.5,-.9),.7,.9)+.8*box(d,vec3(-.8,-.5,-.3),.75,.9));}
void main(){vec3 v=normalize(vP-eye),n=normalize(vN);if(dot(n,v)>0.)n=-n;
 vec2 g=vL.xy*13.+vL.z*7.,s=vec2(g.x+g.y*.577,g.y*1.155),i=floor(s),f=fract(s);float up=step(1.,f.x+f.y);
 vec3 id=vec3(i,up*3.+back*9.),j=vec3(h3(id+.5),h3(id+5.5),h3(id+9.5))-.5;
 vec3 m=normalize(n+j*.55),r=reflect(v,normalize(n+j*.12));
 vec3 c=vec3(lamp(refract(v,m,.44)).r,lamp(refract(v,m,.415)).g,lamp(refract(v,m,.39)).b);
 vec3 t=reflect(refract(v,m,.415),normalize(j+vec3(0.,0.,-.6)));c+=vec3(lamp(t+.03).r,lamp(t).g,lamp(t-.03).b)*.7;
 float F=.06+.94*pow(1.-abs(dot(n,v)),4.),cut=.5+.5*j.y*2.;
 vec3 pr=.62+.5*cos(6.283*(j.x*1.4+vN.x*.6+vP.x*.5+vec3(0.,.33,.67)));c*=mix(vec3(1.),pr,.6);c=c*(.12+1.25*cut*cut)+vec3(.13,.19,.4)*(.25+.75*cut)+lamp(r)*(.2+F);
 c+=vec3(1.,.97,1.)*pow(max(dot(r,normalize(vec3(-.3,.6,.8))),0.),60.)*3.;
 c*=1.28+flare*.9;gl_FragColor=vec4(c*mix(1.,.5,back),mix(.86,.6,back));}`;
export const MARK3F = [[[504,213],[1238,213],[1157,305],[421,305]],[[604,362],[790,362],[708,454],[519,454]],[[799,378],[857,474.5],[723,633.5],[342,633.5],[431,536.5],[684,536.5],[742,472]],[[838.5,362],[1158,362],[1079,454],[893.5,454]],[[905.5,474],[1029,474],[873,655.5],[824.5,570]]];
const rockF = `precision highp float;varying vec3 vN,vP;uniform vec3 eye;${NOISE}
void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));vec3 v=normalize(vP-eye);if(dot(n,v)>0.)n=-n;float f=1.-abs(dot(n,v));vec3 r=reflect(v,n);
 vec3 c=vec3(.75,.5,.85)*(.1+.5*pow(f,2.))+room(r)*.3+vec3(1.,.8,.95)*smoothstep(.5,.95,n3(n*3.+vP*.4))*.8;gl_FragColor=vec4(c,.8);}`;
const quadV = `varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`;

function ribbon(curve, half, thick, twist, N = 320, M = 14) {
  const P = [], q = [], ix = [], pts = [], up = new THREE.Vector3(0, 0, 1);
  for (let i = 0; i <= N; i++) {
    const t = i / N * Math.PI * 2, c = curve(t), T = curve(t + .004).sub(curve(t - .004)).normalize();
    const side = new THREE.Vector3().crossVectors(up, T).normalize(), dep = new THREE.Vector3().crossVectors(T, side).normalize(), a = twist(t), ca = Math.cos(a), sa = Math.sin(a);
    const W = dep.clone().multiplyScalar(ca).addScaledVector(side, sa), H = side.clone().multiplyScalar(ca).addScaledVector(dep, -sa);
    for (let j = 0; j <= M; j++) {
      const b = j / M * Math.PI * 2, e = x => Math.sign(x) * Math.pow(Math.abs(x), .55), x = e(Math.cos(b)) * half, y = e(Math.sin(b)) * thick * (1 - .35 * (1 - Math.pow(Math.abs(Math.cos(b)), 2)));
      P.push(c.x + W.x * x + H.x * y, c.y + W.y * x + H.y * y, c.z + W.z * x + H.z * y); q.push(i / N, x / half);
      if (i && j) { const k = i * (M + 1) + j; ix.push(k, k - 1, k - M - 2, k, k - M - 2, k - M - 1); }
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("q", new THREE.Float32BufferAttribute(q, 2)); g.setIndex(ix); g.computeVertexNormals();
  const n = g.attributes.normal, set = (a, b) => { const x = n.getX(a) + n.getX(b), y = n.getY(a) + n.getY(b), z = n.getZ(a) + n.getZ(b), l = Math.hypot(x, y, z) || 1; n.setXYZ(a, x / l, y / l, z / l); n.setXYZ(b, x / l, y / l, z / l); };
  for (let i = 0; i <= N; i++) set(i * (M + 1), i * (M + 1) + M); for (let j = 0; j <= M; j++) set(j, N * (M + 1) + j);
  return g;
}

let S = null;
export const heroPictures = {};
const ctxReady = f => setTimeout(f, 30);
export function initHero() {
  const hero = document.querySelector(".cc-hero"), media = hero && hero.querySelector(".cc-hero__media"); if (!media || S) return; if (reduced.matches) return hero.classList.add("no-3d");
  const cv = document.createElement("canvas"); cv.className = "cc-hero__3d";
  let R; try { R = new THREE.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: "high-performance" }); } catch (e) { hero.classList.add("no-3d"); return; }
  R.debug.checkShaderErrors = false; R.autoClear = false; R.outputColorSpace = THREE.LinearSRGBColorSpace;
  const st = document.createElement("style");
  st.textContent = `.cc-hero__3d{position:absolute;inset:0;z-index:-3;width:100%;height:100%;pointer-events:none;opacity:0;transition:opacity .25s}.cc-hero.is-3d{background:#000!important}.cc-hero.is-3d .cc-hero__media{display:none}.cc-hero.is-3d .cc-hero__bottom{border-top-color:transparent}.cc-hero.is-3d .cc-hero__overlay{background:linear-gradient(90deg,rgba(0,0,0,.75),rgba(0,0,0,.35) 40%,transparent 60%)}@media(min-width:1025px),(max-width:640px){.cc-hero.is-3d .cc-hero__overlay{background:none}}@media(max-width:640px){.cc-hero__3d{height:556px;bottom:auto}}.cc-hero__3d.is-on{opacity:1}.cc-hero.is-3d{touch-action:pan-y}.cc-hero.is-3d .cc-hero__video{display:none}.cc-hero.is-near{cursor:none}.cc-hero.is-3d .cc-hero__inner{pointer-events:none}.cc-hero.is-3d .cc-hero__inner :is(a,button,h1,p,.cc-hero__stats){pointer-events:auto}
    .cc-hero__tip,.cc-hero__badge,.cc-hero__label{position:absolute;left:0;top:0;pointer-events:none;opacity:0;z-index:2}
    .cc-hero__tip{width:46px;height:46px;margin:-23px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.95) 0 22%,rgba(214,196,255,.55) 42%,rgba(150,110,255,.12) 68%,transparent 72%);box-shadow:0 0 26px 6px rgba(190,160,255,.55)}
    .cc-hero__label{transform:translate(-50%,-50%);white-space:nowrap;padding:7px 15px;border-radius:99px;background:rgba(20,18,34,.82);border:1px solid rgba(255,255,255,.18);color:#f5f3ef;font:500 13px/1.3 Inter,sans-serif;transition:opacity .7s}.cc-hero__label.is-on{opacity:1}
    .cc-hero__badge{display:grid;place-items:center;width:78px;height:78px;margin:-39px;border-radius:50%;background:rgba(14,12,26,.55);border:1px solid rgba(255,255,255,.5);color:#fff;font:600 13px Inter,sans-serif;transition:opacity .25s}.cc-hero__badge.is-on{opacity:1}
    @media(max-width:640px){.cc-hero.is-3d .cc-hero__inner{padding-top:420px}}.cc-hero.is-drag,.cc-hero.is-drag *{cursor:none!important;user-select:none;-webkit-user-select:none}.cc-hero.no-badge.is-near{cursor:grab}.cc-hero.no-badge.is-drag,.cc-hero.no-badge.is-drag *{cursor:grabbing!important}`;
  document.head.append(st);
  const v = media.querySelector("video"); if (v) { v.pause(); v.removeAttribute("data-src"); v.removeAttribute("autoplay"); }
  media.after(cv); hero.classList.add("is-3d");
  const old = hero.querySelector(".cc-hero__controls"), first = old && old.querySelector("button");
  if (first) {                                          // keep a Pause button; the film's sound button has nothing to control now
    const box = old.cloneNode(false), b = first.cloneNode(false); old.style.display = "none"; box.hidden = false; box.classList.add("is-3d-controls"); b.removeAttribute("id"); b.textContent = "Pause";
    b.addEventListener("click", () => { S.paused = !S.paused; b.textContent = S.paused ? "Play" : "Pause"; }); box.append(b);
    const m = b.cloneNode(false); m.textContent = "Sound on"; m.setAttribute("aria-pressed", "true"); m.addEventListener("click", () => { chime.on = !chime.on; m.textContent = chime.on ? "Sound on" : "Sound off"; m.setAttribute("aria-pressed", String(chime.on)); if (!chime.on) quietOpening(); if (chime.on) { unlock(); strike(.5, .6); } }); box.append(m); old.after(box);
  }

  const cam = new THREE.PerspectiveCamera(26, 16 / 9, 1, 60); cam.position.set(0, .1, 13); const eye = { value: cam.position };
  let waiting = 2; const tex = (u, p) => { const t = new THREE.Texture(); picture((window.HERO_TEX || {})[p] || u).then(o => { t.image = o.image; t.flipY = o.flipY; t.needsUpdate = true; waiting--; }, () => waiting--); t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 8; return { value: t }; };
  const film = tex("/static/Assets/Images/Chromatic/chromatic-knot.webp?v=1", "film"), orb = tex("/static/Assets/Images/Chromatic/chromatic-orb.webp?v=2", "orb");
  heroPictures.orb = orb.value;
  const born = { value: 0 }, sway = { value: 0 }, U = { nz, born, sway, flare: { value: 0 }, time: { value: 0 }, eye }, scene = new THREE.Scene(), pivot = new THREE.Group(), A = new THREE.Group(), B = new THREE.Group(), C = new THREE.Group(), D = new THREE.Group(); scene.add(pivot); pivot.add(A, B, C, D);
  const blend = { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor };
  const loop = a => { const c = new THREE.CatmullRomCurve3(a.map(p => new THREE.Vector3(...p)), true, "centripetal"); c.arcLengthDivisions = 900; return t => c.getPointAt((t / (Math.PI * 2) % 1 + 1) % 1); };
  const shapes = [
    [A, loop([[.1, 2.42, 0], [.85, 1.75, .15], [1.7, .4, .3], [2.4, -.85, .35], [2.5, -1.75, .35], [1.75, -2.02, .5], [.6, -1.5, .6], [-.5, -1.12, .25], [-1.2, -.35, -.4], [-1.12, .75, -.55], [-.72, 1.85, -.3]]), .4, .085, t => 1 + .42 * Math.sin(2 * t + 2.4), 22, 3],
    [D, loop([[-.25, 1.22, .75], [-1.35, .72, .65], [-2.35, -.05, .45], [-2.82, -.95, .15], [-2.25, -1.62, -.05], [-.9, -1.75, -.2], [.5, -1.72, -.4], [1.5, -1.3, -.7], [1.6, -.2, -1.05], [1.15, .8, -.85], [.5, 1.32, -.1]]), .37, .08, t => .85 + .5 * Math.sin(2 * t + .6), 20, 3],
    [B, t => { const r = 2.3 + .14 * Math.cos(3 * t + .4); return new THREE.Vector3(r * Math.cos(t), r * Math.sin(t), .2 * Math.sin(3 * t)); }, .2, .05, t => .35 + .5 * Math.sin(2 * t), 18, 2]];
  const parts = [], whole = g => { const n = g.attributes.position.count; g.setAttribute("aC", new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute("aR", new THREE.BufferAttribute(new Float32Array(n * 4), 4)); return g; };
  B.rotation.order = 'ZXY';
  for (const [G, curve, half, thick, twist, cu, cv2] of shapes) { const g = shatter(ribbon(curve, half, thick, twist, 420, 24), 24, cu, cv2, true), calm = whole(ribbon(curve, half, thick, twist)); for (const side of [-1, 1]) for (const back of [1, 0]) {
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: glassV, fragmentShader: glassF, defines: back ? { INSIDE: 1 } : {}, side: back ? THREE.BackSide : THREE.FrontSide, depthWrite: !back, uniforms: { ...U, film, side: { value: side }, back: { value: back } }, ...blend }));
    m.renderOrder = (side < 0 ? 0 : 10) + (back ? 0 : 1); m.frustumCulled = false; G.add(m); parts.push([m, g, calm]);
  } }
  const spin = { value: new THREE.Matrix3() }, ballG = shatter(new THREE.SphereGeometry(.98, 96, 72), 96, 6, 9, false), ball = new THREE.Mesh(ballG, new THREE.ShaderMaterial({ vertexShader: glassV, fragmentShader: ballF, uniforms: { ...U, spin, film: orb }, ...blend })); ball.renderOrder = 5; scene.add(ball); parts.push([ball, ballG, whole(new THREE.SphereGeometry(.98, 72, 48))]);
  const gemG = new THREE.ExtrudeGeometry(MARK3F.map(a => new THREE.Shape(a.map(([x, y]) => new THREE.Vector2((x - 790) / 900, (434 - y) / 900)))), { depth: .1, bevelEnabled: true, bevelThickness: .045, bevelSize: .026, bevelOffset: -.026, bevelSegments: 1, steps: 1 }); gemG.translate(0, 0, -.05); gemG.computeVertexNormals();
  const gem = new THREE.Group(); scene.add(gem);
  for (const back of [1, 0]) { const m = new THREE.Mesh(gemG, new THREE.ShaderMaterial({ vertexShader: gemV, fragmentShader: gemF, side: back ? THREE.BackSide : THREE.FrontSide, depthWrite: !back, uniforms: { ...U, back: { value: back } }, ...blend })); m.renderOrder = 7 - back; m.frustumCulled = false; if (back) m.onBeforeRender = () => R.clearDepth(); gem.add(m); }
  const rockG = new THREE.OctahedronGeometry(1, 0), rockM = new THREE.ShaderMaterial({ vertexShader: glassV, fragmentShader: rockF, uniforms: { ...U, born: { value: 1 } }, side: 2, ...blend }), rocks = [];
  let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (const [x, y, z, s] of [[2.75, 1.65, .8, .4], [-2.45, 1.4, .4, .3], [-3, .35, -.3, .2], [3.55, -1.35, .2, .19], [.55, -2.45, 1.2, .34], [-1.6, -2.2, -2, .2], [1.8, 2.3, -2.2, .22], [-1.2, 2.2, -2.4, .2], [2.6, -.2, -2.8, .24], [-2.6, -.9, 2.2, .18]]) {
    const m = new THREE.Mesh(rockG, rockM); m.scale.set(s * .42, s, s * .36); m.rotation.set(rnd() * 6, rnd() * 6, -.7 + rnd()); m.renderOrder = z < 0 ? 2 : 12; m.userData = { h: new THREE.Vector3(x, y, z), w: .2 + rnd() * .5, o: rnd() * 6 }; rocks.push(m); C.add(m);
  }
  // cheap bloom + floor reflection
  const opt = { type: THREE.HalfFloatType, depthBuffer: false }, small = { format: THREE.RGBFormat, type: THREE.UnsignedInt101111Type }, full = new THREE.WebGLRenderTarget(4, 4, { ...small, samples: 0 }); Object.assign(opt, small); const b1 = new THREE.WebGLRenderTarget(4, 4, opt), b2 = new THREE.WebGLRenderTarget(4, 4, opt), b3 = new THREE.WebGLRenderTarget(4, 4, opt), b4 = new THREE.WebGLRenderTarget(4, 4, opt);
  const qs = new THREE.Scene(), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), qc = new THREE.Camera(); quad.frustumCulled = false; qs.add(quad);
  const mat = (f, u) => new THREE.ShaderMaterial({ vertexShader: quadV, fragmentShader: "precision highp float;varying vec2 u;" + f, uniforms: u, depthTest: false, depthWrite: false });
  const blur = mat(`uniform sampler2D t;uniform vec2 d;void main(){vec4 c=texture2D(t,u)*.204;c+=(texture2D(t,u+d*1.407)+texture2D(t,u-d*1.407))*.304;c+=(texture2D(t,u+d*3.294)+texture2D(t,u-d*3.294))*.094;gl_FragColor=vec4(min(c.rgb,vec3(6.)),1.);}`, { t: { value: null }, d: { value: new THREE.Vector2() } });
  const comp = mat(`uniform sampler2D a,b,c;uniform vec4 m;uniform vec2 ctr;uniform float flare,ring,asp,soft;uniform vec2 px;
   vec3 T(vec2 o){vec3 c=texture2D(a,u+o*px).rgb;return c/(1.+max(c.r,max(c.g,c.b)));}
   float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
   float Y(vec3 c){return dot(c,vec3(.3,.59,.11));}
   void main(){vec3 g1=texture2D(b,u).rgb,g2=texture2D(c,u).rgb;
   if(max(g1.r+g1.g+g1.b,g2.r+g2.g+g2.b)<.0015&&ring<.001&&flare<.01){gl_FragColor=vec4(0.,0.,0.,1.);return;}      // most of the screen is plain black
   // smooth out stair steps along edges, then sharpen a little
   vec3 k=T(vec2(0.)),nw=T(vec2(-.5,.5)*soft),ne=T(vec2(.5,.5)*soft),sw=T(vec2(-.5,-.5)*soft),se=T(vec2(.5,-.5)*soft);float a1=Y(nw),a2=Y(ne),a3=Y(sw),a4=Y(se),ym=Y(k),lo=min(ym,min(min(a1,a2),min(a3,a4))),hi=max(ym,max(max(a1,a2),max(a3,a4)));
   if(hi-lo>.06*soft&&soft>.5){vec2 d=vec2((a3+a4)-(a1+a2),(a1+a3)-(a2+a4));d=clamp(d/(min(abs(d.x),abs(d.y))+max((a1+a2+a3+a4)*.03,.008)),-4.,4.);vec3 q1=.5*(T(d*-.167)+T(d*.167)),q2=q1*.5+.25*(T(d*-.5)+T(d*.5));float y2=Y(q2);k=(y2<lo||y2>hi)?q1:q2;}
   else{vec3 wd=(nw+ne+sw+se)*.25;k=clamp(k+(k-wd)*.55,0.,.93);}
   k=min(k,.93);vec3 s=k/(1.-max(k.r,max(k.g,k.b)))+g1*.08+g2*.035;
   vec2 p=(u-ctr)*vec2(asp,1.);float r=length(p);
   s+=vec3(.12,.2,1.)*flare*(exp(-abs(p.y)*90.)*exp(-abs(p.x)*2.2)*.35+exp(-r*7.)*.07);
   s+=vec3(.45,.55,1.)*exp(-pow((r-ring*1.1)*22.,2.))*.35*smoothstep(1.,.05,ring)*step(.001,ring);
   // soft pool of light underneath, with no edge anywhere
   float dy=(m.x-m.y*.12-u.y)/m.y; float pool=exp(-dy*dy*22.)*exp(-pow((u.x-ctr.x)*asp/m.y,2.)*.9);if(pool>.02){vec3 q=vec3(0.);for(int i=-3;i<=3;i++){q+=texture2D(c,vec2(u.x,m.x+m.y*(.35+float(i)*.09))).rgb;}
   s+=q/7.*.05*pool;}
   s*=.46;s=clamp(s*(2.51*s+.03)/(s*(2.43*s+.59)+.14),0.,1.);s=pow(s,vec3(1./2.2));s*=smoothstep(0.,.07,u.y);
   s=max(s-.012,0.)/.988;   // true black around the shape
   gl_FragColor=vec4(s+(h(u*917.)-.5)/255.,1.);}`,
    { a: { value: full.texture }, b: { value: b2.texture }, c: { value: b4.texture }, m: { value: new THREE.Vector4() }, ctr: { value: new THREE.Vector2() }, flare: U.flare, ring: { value: 0 }, asp: { value: 1 }, px: { value: new THREE.Vector2() }, soft: { value: 1 } });
  const pass = (m, to) => { quad.material = m; R.setRenderTarget(to); R.render(qs, qc); };

  const add = (c, t) => { const e = document.createElement("div"); e.className = c; e.textContent = t; e.setAttribute("aria-hidden", "true"); hero.append(e); return e; };
  const tip = add("cc-hero__tip", ""), label = add("cc-hero__label", "Drag to turn · Tap to light up"), badge = add("cc-hero__badge", "Drag");
  const move = (e, x, y, k) => { e.style.transform = `translate3d(${x}px,${y}px,0) scale(${k})`; }, ss = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  // the hint: a fingertip swipes the shape round, taps it, and leaves; shown once; everything about it is gone 5 seconds after it appears, or at the first touch
  const hint = { shows: [.7], from: 0, t: -1, prev: 0, tapped: false, done: false, stop() { if (hint.done) return; hint.done = true; hint.t = -1; tip.style.transition = "opacity .25s"; tip.style.opacity = 0; label.classList.remove("is-on"); },
    step(dt) {
      if (hint.done || !S.px) return; if (hint.from && S.time - hint.from > 5) return hint.stop(); const [cx, cy, R0] = S.px;
      if (hint.t < 0) { if (hint.shows.length && S.time > hint.shows[0] && S.open < .1) { hint.shows.shift(); hint.from = S.time; hint.t = 0; hint.prev = 0; hint.tapped = false; label.classList.add("is-on"); } else return; }
      hint.t += dt; const t = hint.t, sw = ss(.5, 1.75, t), back = ss(1.95, 2.5, t), x = cx + R0 * (-.42 + .95 * sw - .5 * back), y = cy + R0 * (.12 - .14 * Math.sin(sw * 3.14) - .1 * back), press = ss(2.6, 2.75, t) * (1 - ss(2.8, 3, t));
      S.yaw += (sw - hint.prev) * 1.5; hint.prev = sw; tip.style.opacity = ss(0, .4, t) * (1 - ss(3.1, 3.7, t)); move(tip, x, y, 1 - .3 * press - .12 * ss(.35, .5, t) * (1 - ss(1.75, 1.95, t)));
      if (t > 2.78 && !hint.tapped) { hint.tapped = true; S.target = 1.5; S.ring = .02; S.next = S.time + 9; } if (t > 3.8) { hint.t = -1; }
    } };
  addEventListener("pointerup", unlock, { passive: true }); addEventListener("keydown", unlock, { once: true });
  S = { budget: 1.7e6, hero, media, cv, hint, chime, bx: 0, by: 0, bk: 1, R, w: 0, h: 0, q: 2, yaw: 0, pitch: 0, vy: 0, vx: 0, mx: 0, my: 0, tx: 0, ty: 0, open: 0, flare: 0, target: 0, ring: 0, next: 9, time: 0, born: 0, wait: 0, gy: 0, drag: null, on: true, paused: false, ctr: comp.uniforms.ctr.value,
    size() {
      const w = cv.clientWidth, h = cv.clientHeight, d = Math.min(devicePixelRatio || 1, 2, Math.sqrt(3.7e6 / Math.max(1, w * h))), vw = innerWidth; if (!w || !h || (S.w === w * d && S.h === h * d && S.at === S.budget)) return; S.w = w * d; S.h = h * d; S.at = S.budget;
      // the picture on the page always has every pixel of the screen; only the drawing behind it gets finer or coarser
      const W = Math.round(w * d), H = Math.round(h * d); if (cv.width !== W || cv.height !== H) { R.setPixelRatio(1); R.setSize(W, H, false); } const ss = Math.min(2, Math.max(.62, Math.sqrt(S.budget / (W * H)))); full.setSize(Math.round(W * ss), Math.round(H * ss)); comp.uniforms.px.value.set(1 / full.width, 1 / full.height); const a = Math.ceil(W / 4), b = Math.ceil(H / 4); b1.setSize(a, b); b2.setSize(a, b); b3.setSize(a >> 2, b >> 2); b4.setSize(a >> 2, b >> 2);
      // centre and radius of the shape, in pixels; the whole shape stays below the menu
      if (S.vw !== vw) { const nav = document.querySelector(".site-header"); S.vw = vw; S.nav = Math.max(72, Math.min(130, nav ? nav.getBoundingClientRect().bottom + 18 : 104)); } const top = S.nav, room = h - top - 26;
      const [cx, cy, rad] = vw <= 640 ? [w * .5, 240, Math.min(w * .41, 160)] : vw <= 1024 ? [w * .74, Math.max(h * .46, top + Math.min(w * .23, h * .36) * 1.06), Math.min(w * .23, h * .36)] : [w * .715, top + room * .5, Math.min(room * .47, w * .245)];
      const k = rad / 335, fw = 1280 * k, fh = 720 * k; cam.aspect = 16 / 9; cam.setViewOffset(fw, fh, fw / 2 - cx, fh / 2 - cy, w, h);
      S.ctr.set(cx / w, 1 - cy / h); comp.uniforms.asp.value = w / h; comp.uniforms.m.value.set(1 - (cy + rad * .84) / h, rad / h, 0, 0); S.px = [cx, cy, rad]; label.style.left = cx + 'px'; label.style.top = Math.min(cy + rad * (vw <= 640 ? 1 : 1.02), h - 24) + 'px'; label.style.transform = '';
    },
    frame(dt) {
      const r = hero.getBoundingClientRect(); background(S.paused || document.hidden ? 0 : Math.max(0, Math.min(1, r.bottom / (r.height * .6) - .25)), dt); if (r.bottom < 0 || r.top > innerHeight || document.hidden) return 0; S.size(); if (!S.w) return 0;
      if (S.born === 0 && waiting > 0 && (S.wait += dt) < 2.5) return 0;   // the pictures it is coloured with come first
      if (!ready) prepare(); if (ready < 2) return 0;
      const go = S.paused ? 0 : 1; if (S.born < 1 && go) { opening(dt); if (S.born === 1) { if (!S.again) S.time = 0; S.next = S.time + 9; S.target = 1.7; S.ring = .02; S.again = false; } }
      born.value = S.born; sway.value += dt * go; if (S.born === 1 && !S.calm) { S.calm = true; if (S.full) S.budget = S.full; parts.forEach(([m, , c]) => { m.geometry = c; }); } else if (S.born < 1 && S.calm) { S.calm = false; if (S.power < 3) { S.full = S.budget; S.budget = Math.min(S.full, 9e5); } parts.forEach(([m, g]) => { m.geometry = g; }); } const inn = 1 - S.born, late = 1 - ss(.55, .95, S.born); if (S.born === 1 || S.again) S.time += dt * go; else S.time = -inn * 2.6; const E = k => 1 - Math.exp(-dt * k); if (go && S.born === 1) hint.step(dt); S.bk += ((S.drag ? .72 : 1) - S.bk) * E(12); if (S.cur) { S.bx += (S.cur[0] - S.bx) * E(22); S.by += (S.cur[1] - S.by) * E(22); move(badge, S.bx, S.by, S.bk); }
      if (!S.drag) { S.yaw += (S.vy + .32 * go) * dt; S.pitch += S.vx * dt; S.vy *= Math.exp(-dt * 1.6); S.vx *= Math.exp(-dt * 1.6); S.pitch += (0 - S.pitch) * E(1.1); }
      S.mx += (S.tx - S.mx) * E(5); S.my += (S.ty - S.my) * E(5);
      const op = Math.max(0, Math.min(1, -r.top / (hero.clientHeight * .7))); S.open += (op * op * (3 - 2 * op) - S.open) * E(7); const o = S.open;
      if (go && S.born === 1 && S.time > S.next) { S.next = S.time + 9; S.target = Math.max(S.target, .6); }
      S.target *= Math.exp(-dt * 1.5); S.flare += (S.target - S.flare) * E(9); U.flare.value = S.flare; U.time.value = S.time; if (S.ring > 0) S.ring = S.ring > 1 ? 0 : S.ring + dt * .85; comp.uniforms.ring.value = S.ring;
      pivot.rotation.set(S.pitch + S.my * .3 + Math.sin(S.time * .5) * .04, S.yaw + S.mx * .45 - inn * inn * 1.4, 0); pivot.position.y = .07 + Math.sin(S.time * .8) * .05; pivot.scale.setScalar(.95 - o * .2); ball.position.y = pivot.position.y;
      A.rotation.set(o * .9, 0, -o * .5); A.scale.setScalar(1 + o * .42); D.rotation.set(-o * .7, o * .8, o * .6); D.scale.setScalar(1 + o * .3); B.rotation.set(-1.17 - o * .7, o * .6, .42 + Math.sin(S.time * .35) * .06 - o * 1.3); B.scale.setScalar(1 + o * .12); C.scale.setScalar(1 + o * .5);
      if (!S.drag) { S.gy += S.vy * dt; const to = Math.round(S.gy / (Math.PI * 2)) * Math.PI * 2; if (Math.abs(S.vy) < 1.5) S.gy += (to - S.gy) * E(1.6); }   // always comes back to face you, so it reads 3F
      gem.position.copy(ball.position); gem.rotation.set(S.pitch * .8 + S.my * .2 + Math.sin(S.time * .7) * .1, S.gy + Math.sin(S.time * .55) * .5 + S.mx * .3, 0); gem.scale.setScalar(Math.max(.001, 1.6 * (1 - late) * (1 + S.flare * .05 + o * .12))); gem.visible = late < .999; gem.rotation.y += late * 5;
      ball.scale.setScalar(1 + S.flare * .035 + o * .12); spin.value.setFromMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(-S.pitch * .6, -S.yaw * .6, 0)));
      for (const m of rocks) { const u = m.userData; m.rotation.y += dt * u.w * go; m.rotation.x += dt * u.w * .4 * go; m.position.copy(u.h); m.position.y += Math.sin(S.time * u.w + u.o) * .12; m.position.multiplyScalar(1 + inn * inn * inn * 3); }
      draw(); cv.classList.add("is-on"); S.pace(); return 1;
    },
    // keeps every picture on time: a little less detail when frames come late, more again when there is room
    pace() {
      const now = performance.now(), ms = now - (S.seen || now); S.seen = now; if (S.born < 1 || !ms || ms > 120 || S.again) { S.held = now; return; } S.ms = (S.ms || 16) + (ms - (S.ms || 16)) * .05;
      if (S.ms > 21 && now - S.held > 1200 && S.budget > S.least) { if (S.rose) S.top = S.budget * .9; S.budget = Math.max(S.least, S.budget * .72); S.held = now; S.ms = 16; S.rose = false; }
      else if (S.ms < 17.4 && now - S.held > 5000 && S.budget * 1.3 < (S.top || 6.2e6) && S.budget < S.w * S.h * 4) { S.budget *= 1.3; S.held = now; S.rose = true; }
    }
  };
  const draw = () => {
    R.setRenderTarget(full); R.setClearColor(0, 1); R.clear(); R.render(scene, cam);
    const B1 = blur.uniforms, run = (src, dst, x, y) => { B1.t.value = src.texture; B1.d.value.set(x / dst.width, y / dst.height); pass(blur, dst); };
    run(full, b1, .6, 0); run(b1, b2, 0, 1); run(b2, b3, .8, 0); run(b3, b4, 0, 1); run(b4, b3, 1.6, 0); run(b3, b4, 0, 1.6); pass(comp, null);
  };
  /* Before anything moves: prepare every shader in the background, then draw a few hidden pictures and time them,
     so the opening already runs at a detail this graphics chip can keep up with. */
  let ready = 0; const prepare = () => {
    ready = 1; S.size(); R.setRenderTarget(full);
    const go = () => {
      const g = R.getContext(), px = new Uint8Array(4), time = b => { S.budget = b; S.size(); const one = () => { draw(); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); }; one(); const t = performance.now(); one(); one(); return (performance.now() - t) / 2; };
      born.value = 1; gem.visible = true; try { const lo = 5e5, hi = 1.7e6, a = time(lo), b = a > 28 ? a * 2 : time(hi), per = Math.max(1e-7, (b - a) / (hi - lo)); S.test = [+a.toFixed(1), +b.toFixed(1)]; S.power = b < 4.5 ? 3 : a < 24 ? 2 : a < 45 ? 1.5 : 1; const dots = S.w * S.h; S.least = S.power >= 2 ? Math.min(dots, 2.2e6) * .8 : 5e5; S.budget = Math.max(S.power >= 2 ? Math.min(dots * 1.25, 2.6e6) : 5e5, Math.min(6.2e6, lo + (11 - a) / per)); if (S.power < 3) { S.full = S.budget; S.budget = Math.min(S.full, 9e5); }        /* fast pieces need speed more than detail; the finished shape gets every dot */ if (b < 4.5) { full.samples = 4; full.dispose(); S.budget = Math.min(S.budget, 4.5e6); } } catch (e) { S.budget = 1e6; } ready = 2;
    };
    const t = setTimeout(go, 4000); R.compileAsync(scene, cam).then(() => { clearTimeout(t); if (ready === 1) go(); }, () => { clearTimeout(t); if (ready === 1) go(); });
  };
  /* The opening and its sound. Browsers keep a page silent until the visitor taps, so: if sound is allowed it plays straight away;
     if not, the pieces float for a moment with a "Tap for sound" note, and a tap anywhere brings them together with the sound.
     Nobody has to tap: after three seconds, or at the first scroll, they come together by themselves. */
  const LAST = 2.6, FLOAT = .3; let state = "", since = 0, zero = 0, breaking = false, pace = 0, from = 0, clock = 0; const words = label.textContent;
  const run3 = () => { state = "run"; label.classList.remove("is-on"); from = S.born; clock = 0; zero = openingSound("form", S.born * LAST); if (zero) S.heard = true; };
  // the speed itself changes gently, so the pieces never jerk when one part of the opening goes over into the next
  const glide = (want, k, dt) => { pace += (want - pace) * (1 - Math.exp(-dt * k)); return S.born + pace * dt; };
  const opening = dt => {
    if (breaking) { S.born = Math.max(FLOAT, glide(-1.5, 9, dt)); if (S.born === FLOAT) { breaking = false; run3(); } return; }
    if (!state) { if (awake()) { if (openingReady() || (since += dt) > .8) run3(); else return; } else { state = "in"; since = 0; pace = .5 / LAST; } }
    if ((state === "in" || state === "float") && awake() && openingReady()) run3();
    if (state === "in") { S.born = Math.min(FLOAT, glide(Math.max(.014, (FLOAT - S.born) * 1.5), 5, dt)); if (S.born > FLOAT - .012) { state = "float"; since = performance.now(); } if (S.born > .1) { label.textContent = "Tap for sound"; label.style.marginTop = -S.px[2] + "px"; label.classList.add("is-on"); } }
    else if (state === "float") { S.born = Math.min(FLOAT + .05, glide(.012, 5, dt)); if (performance.now() - since > 2000 || scrollY > 40) run3(); }
    else if (state === "run") {
      clock += dt; if (zero && awake()) clock += (soundClock() - zero - from * LAST - clock) * (1 - Math.exp(-dt * 2));      // follows the sound without copying its tiny jumps
      const left = (1 - from) * LAST - clock; S.born = Math.min(1, glide(Math.max(.1, Math.min(1.7 / LAST, (1 - S.born) / Math.max(left, .12))), 4.5, dt));
    }
    if (S.born > .9996) { S.born = 1; pace = 0; state = "done"; label.classList.remove("is-on"); setTimeout(() => { label.textContent = words; label.style.marginTop = ""; }, 700); }
  };
  const wake = () => { if (state !== "in" && state !== "float") return; unlock(); const t0 = performance.now(), look = () => { if (state !== "in" && state !== "float") return; if (awake() && openingReady() || performance.now() - t0 > 900) run3(); else setTimeout(look, 25); }; look(); };
  addEventListener("pointerup", wake); addEventListener("keydown", wake); addEventListener("pointercancel", () => { if (state === "in" || state === "float") run3(); });
  // whoever missed the sound: the first tap on the sphere breaks it and lets it come together again, now with sound
  S.replay = () => { if (S.heard || S.born < 1 || !chime.on || !openingReady()) return false; const go2 = () => { S.again = true; S.heard = true; breaking = true; S.born = .999; pace = 0; openingSound("burst", 0, .8); hint.stop(); }; if (awake()) go2(); else setTimeout(() => awake() && go2(), 150); return true; };
  prepareOpening();
  window.__hero = S; S.phase = () => state;
  cv.addEventListener("webglcontextlost", () => { S.frame = () => 0; cv.remove(); hero.classList.remove("is-3d"); hero.classList.add("no-3d"); });
  const link = e => e.target.closest("a,button,input,textarea,select"), near = e => { if (!S.px) return false; const m = cv.getBoundingClientRect(); return Math.hypot(e.clientX - m.left - S.px[0], e.clientY - m.top - S.px[1]) < S.px[2] * 1.1; };
  hero.addEventListener("pointerdown", e => { if (e.button || link(e) || !near(e)) return; S.drag = { x: e.clientX, y: e.clientY, X: e.clientX, Y: e.clientY, t: e.timeStamp, id: e.pointerId }; S.vy = S.vx = 0; S.turn = 0; if (e.pointerType === "mouse") unlock(); if (e.pointerType === "mouse") { e.preventDefault(); hero.classList.add("is-drag"); } });
  addEventListener("pointermove", e => {
    if (e.pointerType === "mouse") { S.tx = e.clientX / innerWidth * 2 - 1; S.ty = e.clientY / innerHeight * 2 - 1; const on = !!S.drag || hero.contains(e.target) && !link(e) && near(e), m = hero.getBoundingClientRect(); S.cur = [e.clientX - m.left, e.clientY - m.top]; if (on && !hero.classList.contains("is-near")) { S.bx = S.cur[0]; S.by = S.cur[1]; } hero.classList.toggle("is-near", on); if (on && !S.badge) S.badge = setTimeout(() => { S.badge = -1; badge.classList.remove("is-on"); hero.classList.add("no-badge"); }, 5000); badge.classList.toggle("is-on", on && S.badge !== -1); }
    const d = S.drag; if (!d || d.id !== e.pointerId) return; const k = 3.2 / S.px[2] / 1.6, dx = (e.clientX - d.x) * k, dy = (e.clientY - d.y) * k, dt = Math.max((e.timeStamp - d.t) / 1000, .004);
    hint.stop(); S.turn += Math.abs(dx) + Math.abs(dy); if (S.turn > .05) { S.turn = 0; brush(.5 + (e.clientX - cv.getBoundingClientRect().left - S.px[0]) / S.px[2] * .5, Math.hypot(dx, dy) / dt); }
    S.yaw += dx; S.gy += dx; S.pitch = Math.max(-1.1, Math.min(1.1, S.pitch + dy * .7)); S.vy += (Math.max(-9, Math.min(9, dx / dt)) - S.vy) * .4; S.vx += (dy * .7 / dt - S.vx) * .3; d.x = e.clientX; d.y = e.clientY; d.t = e.timeStamp;
  }, { passive: true });
  const up = e => { const d = S.drag; if (!d || d.id !== e.pointerId) return; S.drag = null; hero.classList.remove("is-drag"); if (e.timeStamp - d.t > 90) S.vy = S.vx = 0; if (e.type === "pointerup" && Math.hypot(e.clientX - d.X, e.clientY - d.Y) < 7) { unlock(); if (S.born < 1 || S.replay()) return; S.target = 1.7; S.ring = .02; S.next = S.time + 9; hint.stop(); const p = .5 + (e.clientX - cv.getBoundingClientRect().left - S.px[0]) / S.px[2] * .5; ctxReady(() => shower(p)); } };
  addEventListener("pointerup", up); addEventListener("pointercancel", up);
}
export const heroFrame = dt => S ? S.frame(dt) : 0;
export const heroPower = () => S && S.power || 2;            // 3 = strong graphics chip, 2 = a normal laptop or phone, less = weak
export const heroCalm = () => !S || S.born === 1 || scrollY > innerHeight * .25;       // nothing else is built while the sphere comes together

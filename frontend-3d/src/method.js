/* "From ambition to execution": one stone goes through the five stages as you scroll.
   Discover = a light searches the rough stone. Strategy = glowing lines map the cut.
   Design = the stone falls away, a coloured crystal is left. Build = the crystal opens and its pieces lock into the 3F.
   Launch = the 3F lights up and lifts off. Without WebGL or with reduced motion the plain list stays. */
import * as THREE from "three";
import { reduced, renderer } from "./cards.js";
import { chime, unlock, awake, stageSound, warmSounds, hushStage } from "./chime.js";
import { NOISE, MARK3F, heroPictures, nz } from "./hero.js";
import { free, turn, breath } from "./turn.js";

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
async function stoneGeometry() {
  let t0 = performance.now(); const rest = async () => { if (performance.now() - t0 > 6) { await breath(); t0 = performance.now(); } };       // in small bites, so the page keeps moving
  let sd = 5; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647;
  const flats = []; for (let i = 0; i < 30; i++) { const y = 1 - 2 * (i + .5) / 30, a = i * 2.39996 + rnd() * .5, l = Math.sqrt(1 - y * y); flats.push([l * Math.cos(a), y, l * Math.sin(a), .93 + rnd() * .27]); }
  await breath();
  const bump = (x, y, z) => Math.sin(x * 5 + y * 3) * Math.sin(y * 6 - z * 4) * Math.sin(z * 5 + x * 2);
  const g = new THREE.IcosahedronGeometry(1, 38), P = g.attributes.position, n = P.count, rk = new Float32Array(n), ct = new Float32Array(n), fc = new Float32Array(n * 3);
  await breath();
  for (let i = 0; i < n; i++) {
    if (!(i % 400)) await rest(); const l = Math.hypot(P.getX(i), P.getY(i), P.getZ(i)), x = P.getX(i) / l, y = P.getY(i) / l, z = P.getZ(i) / l; P.setXYZ(i, x, y, z);
    let r = 9; for (const f of flats) { const k = f[0] * x + f[1] * y + f[2] * z; if (k > .01) r = Math.min(r, f[3] / k); } rk[i] = Math.min(r, 1.35) * (1.02 + .035 * bump(x * 2, y * 2, z * 2)); ct[i] = cutAt(x, y, z)[0] * 1.12;
  }
  for (let i = 0; i < n; i += 3) { if (!(i % 600)) await rest(); let x = 0, y = 0, z = 0; for (let k = 0; k < 3; k++) { x += P.getX(i + k); y += P.getY(i + k); z += P.getZ(i + k); } const c = cutAt(x / 3, y / 3, z / 3); for (let k = 0; k < 3; k++) fc.set(c.slice(1), (i + k) * 3); }
  g.deleteAttribute("uv"); g.deleteAttribute("normal"); g.setAttribute("aRock", new THREE.BufferAttribute(rk, 1)); g.setAttribute("aCut", new THREE.BufferAttribute(ct, 1)); g.setAttribute("aF", new THREE.BufferAttribute(fc, 3)); return g;
}
/* every facet of the crystal as its own solid piece of glass, with exact edges and some thickness */
const S1 = 1.12, PLANES = (() => { const o = []; for (let w = 0; w < 8; w++) CUT.forEach((p, i) => { if (!i) { if (!w) o.push([0, 1, 0, p[3] * S1]); return; } const a = w * 2 * K, c = Math.cos(a), n = Math.sin(a); for (const m of p[2] > .001 && i !== 2 ? [1, -1] : [1]) o.push([p[0] * c - p[2] * m * n, p[1], p[0] * n + p[2] * m * c, p[3] * S1, i]); }); return o; })();
function shardGeometry() {
  const P = [], N = [], C = [], E = [], F = [], v = (a, b = 0, c = 0) => new THREE.Vector3(a, b, c);
  let sd = 3; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647;
  for (const p of PLANES) {
    const n = v(p[0], p[1], p[2]), u = v(-n.z || 1, 0, n.x || 0).normalize(), w = v().crossVectors(n, u), o = n.clone().multiplyScalar(p[3]);
    let poly = [[-4, -4], [4, -4], [4, 4], [-4, 4]].map(([a, b]) => o.clone().addScaledVector(u, a).addScaledVector(w, b));
    for (const q of PLANES) if (q !== p) { const d = x => q[0] * x.x + q[1] * x.y + q[2] * x.z - q[3], out = []; poly.forEach((a, i) => { const b = poly[(i + 1) % poly.length], da = d(a), db = d(b); if (da <= 1e-6) out.push(a); if ((da < -1e-6 && db > 1e-6) || (da > 1e-6 && db < -1e-6)) out.push(a.clone().lerp(b, da / (da - db))); }); poly = out; if (poly.length < 3) break; }
    if (poly.length < 3) continue; poly = poly.filter((a, i) => a.distanceTo(poly[(i + 1) % poly.length]) > 1e-3); if (poly.length < 3) continue;
    const c = poly.reduce((s, a) => s.add(a), v(0)).divideScalar(poly.length), size = Math.max(...poly.map(a => a.distanceTo(c))), r = [rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1, rnd()];
    if (v().crossVectors(poly[1].clone().sub(poly[0]), poly[2].clone().sub(poly[0])).dot(n) < 0) poly.reverse();
    const inn = poly.map(a => c.clone().addScaledVector(a.clone().sub(c), .7).addScaledVector(n, -Math.min(.2, size * .42))), ci = c.clone().addScaledVector(n, -Math.min(.2, size * .42) * 1.5);
    const tri = (a, b, d, e, side) => { const m = side ? v().crossVectors(b.clone().sub(a), d.clone().sub(a)).normalize() : n; [a, b, d].forEach((x, k) => { P.push(x.x, x.y, x.z); N.push(m.x, m.y, m.z); C.push(c.x, c.y, c.z); E.push(e[k], side); F.push(...r); }); };
    poly.forEach((a, k) => { const b = poly[(k + 1) % poly.length], ai = inn[k], bi = inn[(k + 1) % poly.length], h = v().crossVectors(b.clone().sub(a), c.clone().sub(a)).length() / b.distanceTo(a); tri(a, b, c, [0, 0, h], 0); tri(b, a, ai, [0, 0, .08], 1); tri(b, ai, bi, [0, .08, .08], 1); tri(bi, ai, ci, [.0, .0, .2], 1); });
  }
  const g = new THREE.BufferGeometry(), set = (n, a, k) => g.setAttribute(n, new THREE.Float32BufferAttribute(a, k)); set("position", P, 3); set("normal", N, 3); set("aC", C, 3); set("aE", E, 2); set("aR", F, 4); return g;
}
const f1 = x => x.toFixed(5), planes = CUT.map((p, i) => `t(vec3(${p.slice(0, 3).map(f1)}),${f1(p[3])},${i}.);` + (p[2] > .001 ? `t(vec3(${f1(p[0])},${f1(p[1])},${f1(-p[2])}),${f1(p[3])},-9.);` : "")).join("\n");
const TRACE = PLANES.filter(p => !p[4] || p[4] === 1 || p[4] === 2 || p[4] === 5), NT = TRACE.length;
/* the light of the opening: its own glass picture wrapped round the room, plus white studio strips */
export const LIGHT = `${NOISE}uniform sampler2D orb;
vec3 env(vec3 d){vec2 q=d.xy*.455;if(d.z<0.)q=vec2(-q.x,q.y)*.92;vec3 c=pow(texture2D(orb,q+.5).rgb,vec3(2.7))*1.35;return c+vec3(1.,.95,1.)*(2.6*box(d,vec3(-.45,.78,.5),.93,.965)+1.6*box(d,vec3(.8,.3,.55),.955,.98)+1.3*strip(d,vec3(.55,.75,-.12),.02,.05)*box(d,vec3(-.3,.3,1.),.2,.7));}
vec3 split(vec3 d,vec3 a){return vec3(env(normalize(d+a)).r,env(d).g,env(normalize(d-a)).b);}`;
/* a real cut stone: the ray goes in, bounces off the back facets and comes out in colours */
const GEM = `uniform vec4 PL[${NT}];uniform mat3 rot;
vec3 gem(vec3 o,vec3 n,vec3 v,float e,float wide){vec3 V=v*rot,d=refract(V,n,.455),c=vec3(0.),w=vec3(1.),r=reflect(V,n);float F=.05+.95*pow(1.-max(dot(-V,n),0.),5.);
 vec3 p=o-n*.002;
 for(int b=0;b<3;b++){float t=9.;vec3 m=vec3(0.,1.,0.);for(int i=0;i<${NT};i++){float k=dot(d,PL[i].xyz);if(k>1e-4){float q=(PL[i].w-dot(p,PL[i].xyz))/k;if(q>1e-4&&q<t){t=q;m=PL[i].xyz;}}}
  if(t>8.)t=.5;p+=d*t;w*=exp(-t*vec3(.16,.26,.04));vec3 x=refract(d,-m,2.2);float R=1.;if(dot(x,x)>.1){R=.1+.9*pow(1.-abs(dot(d,m)),3.);c+=w*(1.-R)*(b==0?split(rot*x,vec3(.05,-.03,.02)):env(rot*x));}w*=R;d=reflect(d,m);p-=m*.001;}
 c+=w*env(rot*d)*.9;
 c=mix(vec3(dot(c,vec3(.33))),c,1.12);c=max(c,0.)*.92+vec3(.012,.006,.04);c+=env(rot*r)*(F*1.1+.05);
 float bev=1.-smoothstep(0.,wide,e);c+=(env(normalize(rot*(r+vec3(.25,.5,.1))))*.6+vec3(.22,.18,.36))*bev*.6;return c;}`;
const stoneV = `attribute float aRock,aCut;uniform float cut;varying vec3 vP,vL,vO;
void main(){vec3 p=position*mix(aRock,aCut,cut);vO=p;vL=position;vec4 w=modelMatrix*vec4(p,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const stoneF = `precision highp float;varying vec3 vP,vL,vO;uniform vec3 eye;uniform float cut,scan,seek,lines,draw,time;${LIGHT}${GEM}
float m1,m2,id;vec3 N,D;
void t(vec3 n,float d,float i){float r=dot(n,D);if(r<.01)return;r=d/r;if(r<m1){m2=m1;m1=r;N=n;id=i;}else if(r<m2)m2=r;}
float hill(vec3 p){float a=n3(p*3.),b=1.-abs(n3(p*7.+3.)*2.-1.),c=n3(p*17.),d=n3(p*41.),e=1.-abs(n3(p*90.)*2.-1.);return a*.5+b*b*.32+c*.17+d*.085+e*.035;}
void main(){vec3 v=normalize(vP-eye),l=normalize(vL);
 float k=.392699,a=atan(l.z,l.x),w=floor(a/(2.*k)+.5),b=a-w*2.*k,s=b<0.?-1.:1.,q=length(l.xz);D=vec3(q*cos(b),l.y,q*sin(b)*s);m1=m2=9.;N=vec3(0.,1.,0.);id=0.;
 ${planes}
 if(id<0.){s=-s;}float ca=cos(w*2.*k),sa=sin(w*2.*k);vec3 nc=vec3(N.x,N.y,N.z*s);nc=normalize(vec3(nc.x*ca-nc.z*sa,nc.y,nc.x*sa+nc.z*ca));
 float e=m2-m1,fr=cut*1.5-.25-(n3(vO*2.4+2.)*.55+(.5-l.y*.5)*.45),mx=smoothstep(-.012,.012,fr);vec3 o=vec3(0.);
 if(mx<1.){                                                  // the rough stone: dark, sharp grain, wet highlights
  vec3 g=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(g,v)>0.)g=-g;vec3 G=g*rot;
  vec3 X=normalize(cross(G,vec3(.31,.9,.3))),Y=cross(G,X);float z=.012,h0=hill(vO),hx=hill(vO+X*z)-h0,hy=hill(vO+Y*z)-h0;vec3 n=normalize(rot*normalize(G-(X*hx+Y*hy)/z*.3));
  float dif=max(dot(n,normalize(vec3(-.55,.75,.6))),0.),f=1.-abs(dot(n,v)),cav=smoothstep(.3,.72,h0);vec3 r=reflect(v,n);
  vec3 c=mix(vec3(.018,.014,.03),vec3(.11,.085,.15),cav)*(.25+2.6*dif)+env(r)*(.035+.5*pow(f,3.))*(.35+.65*cav)+vec3(1.,.42,.16)*.1*max(dot(n,normalize(vec3(.8,-.45,.3))),0.);
  c+=vec3(1.,.95,1.)*pow(max(dot(r,normalize(vec3(-.45,.7,.6))),0.),34.)*.5*cav;
  float sp=h3(floor(vO*70.));c+=step(.985,sp)*pow(max(sin(sp*900.+time*1.3+dot(v,vO)*18.),0.),8.)*vec3(1.3,1.1,1.6)*dif*2.;   // tiny grains that glitter
  // cracks open onto glass: the searching light wakes them up
  float ve=abs(n3(vO*2.3+3.)-.5)+.22*abs(n3(vO*8.)-.5),y=vO.y-scan,near=exp(-y*y*7.),band=exp(-y*y*420.),core=smoothstep(.052,.018,ve),lip=smoothstep(.085,.05,ve)-core;
  vec3 in1=env(normalize(refract(v,n,.7)+l*.5+(n3(vO*9.)-.5)*.5));float wake=seek*(near*1.6+.22)+lines*.12;
  c=mix(c,(in1*1.6+vec3(.3,.12,.8)*.5)*wake*1.8,core);c+=lip*vec3(.75,.55,1.)*wake*.16;
  c+=seek*(vec3(.9,.8,1.)*band*(.5+1.6*cav)*.8+vec3(.55,.35,1.)*exp(-y*y*26.)*(.05+.5*dif)*.5);
  // the plan: hair-thin lines of the future cut
  float px=fwidth(e)+.0004,on=smoothstep(draw+.03,draw-.03,-vO.y),ln=(1.-smoothstep(px*.6,px*1.5,min(e,.2)))*on,hal=exp(-e*34.)*on,tip=exp(-pow((-vO.y-draw)*22.,2.));
  c=mix(c,c*.55,lines)+lines*(vec3(.86,.78,1.)*ln*3.4+vec3(.42,.2,1.)*hal*.42+vec3(.8,.7,1.)*tip*(.15+.8*cav)*.6);
  o=c;}
 if(mx>0.){vec3 c=gem(m1*l*${f1(S1)},nc,v,e,.011);o=mix(o,c,mx);}
 o+=(vec3(1.,.55,.95)*exp(-fr*fr*2600.)*3.+vec3(.8,.25,1.)*exp(-fr*fr*160.)*.35)*step(.001,cut)*step(cut,.999);
 gl_FragColor=vec4(o,1.);}`;
const shardV = `attribute vec3 aC;attribute vec4 aR;attribute vec2 aE;uniform float burst;varying vec3 vP,vO,vN;varying vec2 vE;varying mat3 vT;
vec3 spinV(vec3 v,vec3 k,float a){float c=cos(a),s=sin(a);return v*c+cross(k,v)*s+k*dot(k,v)*(1.-c);}
void main(){vE=aE;vO=position;float b=burst*burst,a=b*(3.+5.*aR.w);vec3 k=normalize(aR.xyz+vec3(.01,.02,.03)),d=normalize(aC);
 vec3 p=aC+spinV(position-aC,k,a)*(1.-.35*b)+d*b*(1.5+2.4*aR.w)+vec3(0.,b*(aR.x)*.9,0.);vN=spinV(normal,k,a);vT=mat3(spinV(vec3(1.,0.,0.),k,a),spinV(vec3(0.,1.,0.),k,a),spinV(vec3(0.,0.,1.),k,a));
 vec4 w=modelMatrix*vec4(p,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const shardF = `precision highp float;varying vec3 vP,vO,vN;varying vec2 vE;varying mat3 vT;uniform vec3 eye;uniform float burst;${LIGHT}${GEM}
void main(){if(vE.y>.5&&burst<.004)discard;vec3 v=normalize(vP-eye),n=normalize(vN);vec3 W=rot*n;float al=1.-smoothstep(.4,.86,burst);if(al<.01)discard;
 vec3 whole=vec3(0.),alone=vec3(0.);float u=smoothstep(.0,.12,burst);
 if(u<1.)whole=gem(vO,normalize(n*vT),v*mat3(1.),vE.x,.011);
 if(u>0.){if(dot(W,v)>0.)W=-W;float f=1.-abs(dot(W,v)),F=.06+.94*pow(f,4.);vec3 x=refract(v,W,.62),r=reflect(v,W);vec3 c=split(normalize(x+vO*.45),vec3(.05,-.04,0.))*1.05+split(normalize(reflect(x,normalize(vO+vec3(.1,.3,.2)))),vec3(.04))*.45;
  alone=c*(.28+.5*min(dot(c,vec3(.33)),1.4))*vec3(.92,.84,1.15)+env(r)*F+vec3(.018,.008,.06);alone+=(env(normalize(r+vec3(.2,.5,.1)))+vec3(.4,.32,.7))*(1.-smoothstep(0.,.014,vE.x))*.5;}
 vec3 o=mix(whole,alone,u);float a=mix(1.,.82,u)*al;gl_FragColor=vec4(o*a,a);}`;
// the pieces of the 3F: solid cut glass, clear on the left and blue on the right, like the logo
const pieceV = `attribute float aB;varying vec3 vP,vL,vN;varying float vB;void main(){vL=position;vB=aB;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}`;
const pieceF = `precision highp float;varying vec3 vP,vL,vN;varying float vB;uniform vec3 eye;uniform float flare,alpha,blue,time;uniform mat3 turn;uniform vec3 home;${LIGHT}
// triangular facets on the back wall; e = distance to the nearest cut line
vec3 cell(vec2 p,float s,out float e){vec2 g=p*s,q=vec2(g.x+g.y*.577,g.y*1.155),i=floor(q),f=fract(q);float up=step(1.,f.x+f.y);vec3 b=up>.5?vec3(1.-f.x,1.-f.y,f.x+f.y-1.):vec3(f.x,f.y,1.-f.x-f.y);e=min(b.x,min(b.y,b.z))/s;vec3 k=vec3(i,up*3.);return vec3(h3(k+.5),h3(k+5.5),h3(k+9.5))-.5;}
void main(){vec3 v=normalize(vP-eye),n=normalize(vN);if(dot(n,v)>0.)n=-n;float f=1.-abs(dot(n,v)),F=.05+.95*pow(f,5.);
 vec3 V=v*turn,M=n*turn,x=refract(V,M,.64);float e1,e2;vec2 pb=vL.xy+home.xy+x.xy/max(-x.z,.35)*(vL.z+.3);vec3 j=cell(pb,1.75,e1),j2=cell(pb*mat2(.8,.6,-.6,.8)+x.xy*.5,3.1,e2);
 vec3 m=normalize(vec3(j.xy*1.25,1.)),r1=reflect(x,m),m2=normalize(vec3(j2.xy*1.1,-1.)),r2=reflect(r1,m2),o1=normalize(turn*r1),o2=normalize(turn*r2);
 vec3 c=split(o1,vec3(.05,-.03,.02))*.85+split(o2,vec3(-.04,.05,0.))*.6;float lum=dot(c,vec3(.3,.5,.2));
 vec3 clear=mix(vec3(lum),c,.34)*vec3(.94,1.04,1.2)*(.5+.45*min(lum,1.6))+vec3(.075,.09,.14)*(.7+j.z),bl=lum*vec3(.0,.24,1.5)+vec3(.0,.045,.5)*(.8+j.z*1.3)+vec3(.12,.35,.7)*pow(min(lum,2.),3.)*.1;
 c=mix(clear,bl,blue);float px=fwidth(e1)+.0005;c+=(1.-smoothstep(px*.5,px*1.8,e1))*mix(vec3(.6,.62,.8),vec3(.15,.4,1.1),blue)*.35;
 vec3 r=reflect(v,n);c+=env(r)*mix(vec3(1.),vec3(.2,.45,1.1),blue)*(F+.05);
 float rim=1.-smoothstep(0.,.035,vB);c+=rim*mix(vec3(.9,.9,1.15),vec3(.2,.55,1.5),blue)*(.25+.7*max(n.y,0.));
 float sw=exp(-pow((vL.x+home.x+(vL.y+home.y)*.5-(fract(time*.14)*7.-3.5))*3.2,2.));c+=sw*(.12+.9*j.x*j.x*3.)*mix(vec3(1.),vec3(.1,.4,1.3),blue);
 c*=1.+flare*.35;c+=flare*mix(vec3(.2,.22,.32),vec3(.0,.09,.6),blue)*.3;gl_FragColor=vec4(c*alpha,alpha);}`;
const chipV = `varying vec3 vP,vI;void main(){vI=position+vec3(float(gl_InstanceID)*1.7);vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const chipF = `precision highp float;varying vec3 vP,vI;uniform vec3 eye;uniform float alpha;${LIGHT}void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP))),v=normalize(vP-eye);if(dot(n,v)>0.)n=-n;
 float a=n3(vI*5.),b=n3(vI*13.);n=normalize(n+(vec3(a,b,n3(vI*9.+4.))-.5)*.55);float d=max(dot(n,normalize(vec3(-.55,.75,.6))),0.);vec3 r=reflect(v,n);
 vec3 c=mix(vec3(.03,.024,.045),vec3(.13,.1,.17),a)*(.25+2.6*d)+env(r)*(.05+.5*pow(1.-abs(dot(n,v)),3.));gl_FragColor=vec4(c*alpha,alpha);}`;
// glow, plan circles, launch light and rising sparks, then the picture itself: soft bloom, film tones, a little sharpening
export const quadV = `varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`;
export const blurF = `precision highp float;varying vec2 u;uniform sampler2D t;uniform vec2 d;void main(){vec4 c=texture2D(t,u)*.204;c+=(texture2D(t,u+d*1.407)+texture2D(t,u-d*1.407))*.304;c+=(texture2D(t,u+d*3.294)+texture2D(t,u-d*3.294))*.094;gl_FragColor=vec4(min(c.rgb,vec3(6.)),1.);}`;
export const compF = `precision highp float;varying vec2 u;uniform sampler2D pic,b1,b2;uniform vec2 ctr,step1;uniform float asp,unit,time,glow,plan,launch,lift,ring,pr,fx;uniform vec4 sp[22];${NOISE}
float Y(vec4 c){return dot(c,vec4(.3,.59,.11,.35));}
float ln(float d,float w){return 1.-smoothstep(w*.35,w*1.35,abs(d));}
vec4 T(vec2 o){vec4 c=texture2D(pic,u+o*step1);return vec4(c.rgb/(1.+max(c.r,max(c.g,c.b))),c.a);}
void main(){vec2 p=(u-ctr)*vec2(asp,1.)/unit;float r=length(p),px=pr/unit;vec3 c=vec3(0.);
 vec3 tone=mix(vec3(.42,.24,.95),vec3(.1,.4,1.),launch);c+=tone*glow*exp(-r*r*.7)*.42;
 if(plan>.001){float a=atan(p.y,p.x)+time*.08,da=smoothstep(.3,.5,abs(fract(a*9.549)-.5));vec3 k=vec3(.77,.71,.99);
  c+=k*plan*(ln(r-1.62,px)*.75+exp(-abs(r-1.62)*26.)*.12+ln(r-1.78,px)*da*.5*step(1.7,r)+smoothstep(.94,.955,abs(fract(a*5.73)-.5)*2.)*smoothstep(.0,.008,.05-abs(r-1.67))*.6);
  float ax=smoothstep(2.05,1.9,r)*step(.5,fract(r*9.));c+=k*plan*.3*ax*(ln(p.x,px)+ln(p.y,px));
  float s=time*.5;vec2 d1=vec2(cos(s),sin(s))*1.62,d2=-vec2(cos(s*.7+1.),sin(s*.7+1.))*1.78;c+=plan*(smoothstep(.042,.03,length(p-d1))+smoothstep(.034,.024,length(p-d2))+vec3(.5,.35,1.)*(exp(-length(p-d1)*16.)+exp(-length(p-d2)*18.))*.6)*1.6;}
 if(launch>.001){float y=p.y-lift,b=exp(-p.x*p.x*(3.5+3.*smoothstep(-2.,0.,y)))*smoothstep(.2,-.5,y),st=n3(vec3(p.x*9.,y*.9+time*2.6,time*.4))*n3(vec3(p.x*26.,y*.6+time*4.,3.));c+=vec3(.12,.42,1.)*launch*b*(.22+1.3*st);c+=vec3(.7,.88,1.)*launch*(exp(-p.x*p.x*900.)*.9+exp(-p.x*p.x*70.)*.28)*smoothstep(.0,-.6,y);
  for(int i=0;i<22;i++){vec2 s=p-sp[i].xy;if(abs(s.x)<.12&&abs(s.y)<.12){float z=sp[i].z,l=length(s);c+=mix(vec3(.3,.6,1.),vec3(1.),fract(float(i)*.37))*launch*sp[i].w*(smoothstep(z,z*.4,length(s*vec2(1.,.3)))+exp(-l*34.)*.4*smoothstep(.12,.06,l));}}}
 if(ring>0.&&ring<1.){float R=ring*3.2;c+=vec3(.5,.6,1.)*(exp(-pow((r-R)*30.,2.))+.35*exp(-pow((r-R)*7.,2.)))*(1.-ring);}
 vec2 e=min(u,1.-u);float ed=smoothstep(0.,.3,e.x)*smoothstep(0.,.12,e.y);c*=ed;
 vec4 m=T(vec2(0.)),q=m,w=m;vec4 nw=T(vec2(-.5,.5)),ne=T(vec2(.5)),sw=T(vec2(-.5)),se=T(vec2(.5,-.5));
 float a1=Y(nw),a2=Y(ne),a3=Y(sw),a4=Y(se),ym=Y(m),lo=min(ym,min(min(a1,a2),min(a3,a4))),hi=max(ym,max(max(a1,a2),max(a3,a4)));vec3 k;
 if(fx>.5&&hi-lo>.06){vec2 g=vec2((a3+a4)-(a1+a2),(a1+a3)-(a2+a4));g=clamp(g/(min(abs(g.x),abs(g.y))+max((a1+a2+a3+a4)*.03,.008)),-4.,4.);vec4 q1=.5*(T(g*-.167)+T(g*.167)),q2=q1*.5+.25*(T(g*-.5)+T(g*.5));float y2=Y(q2);q=(y2<lo||y2>hi)?q1:q2;k=q.rgb;}
 else{w=(nw+ne+sw+se)*.25;if(fx<.5)q=(m+w)*.5;k=q.rgb+(m.rgb-w.rgb)*.55;}
 k=clamp(k,0.,.93);vec3 s=k/(1.-max(k.r,max(k.g,k.b)))+(texture2D(b1,u).rgb*.1+texture2D(b2,u).rgb*.075)*ed;
 s*=.5;s=clamp(s*(2.51*s+.03)/(s*(2.43*s+.59)+.14),0.,1.);s=pow(s,vec3(1./2.2));
 vec3 back=1.-(1.-${BG})*exp(-c*1.1);gl_FragColor=vec4(back*(1.-q.a)*(1.-s*(1.-q.a))+s+(fract(sin(dot(u,vec2(12.9,78.2))*917.)*43758.5)-.5)/255.,1.);}`;
const css = `
 .fm-process.is-journey{overflow:clip}.is-journey header{position:relative;z-index:1;pointer-events:none}.fm-journey{position:relative;margin-top:-56px;height:calc(100vh + 270vh)}
 .fm-process.is-journey{padding-bottom:0!important}
 .fm-pin{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden}
 .fm-stage{position:absolute;inset:0;width:100%;height:100%;touch-action:pan-y;cursor:grab}.fm-stage:active{cursor:grabbing}
 .is-journey .fm-steps{margin:0!important;border:0}.is-journey .fm-step{border:0;opacity:1!important;transform:none!important;visibility:visible!important}.is-journey .fm-plus{display:none}
 .fm-sound{position:absolute;z-index:2;top:104px;right:0;display:inline-flex;align-items:center;gap:8px;height:44px;padding:0 15px;border-radius:99px;border:1px solid #ffffff2e;background:#191922b3;color:#f5f3ef;font:500 13px/1 Inter,sans-serif;pointer-events:auto;cursor:pointer}.fm-sound:hover{border-color:#c4b5fd}.fm-sound:focus-visible{outline:2px solid #c4b5fd;outline-offset:3px}.fm-sound svg{width:17px;height:17px;flex:none}@media(max-width:1024px) and (max-height:700px){.fm-sound{width:44px;padding:0;justify-content:center}.fm-sound span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}.fm-sound.is-off .fm-waves{display:none}.fm-sound:not(.is-off) .fm-cross{display:none}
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

let S = null;
export let quality = 2; export const SPARKS = Array.from({ length: 22 }, () => new THREE.Vector4());
export function setMethodQuality(q) { quality = q; }
export function initMethod() {
  const sec = document.querySelector(".fm-process"), steps = sec && sec.querySelector(".fm-steps"); if (!steps || S || reduced.matches || document.querySelector(".cc-hero.no-3d")) return;
  const st = document.createElement("style"); st.textContent = css; document.head.append(st);
  const wrap = steps.parentElement, road = document.createElement("div"), pin = document.createElement("div"), box = document.createElement("div"), cv = document.createElement("canvas"), bar = document.createElement("div");
  road.className = "fm-journey"; pin.className = "fm-pin"; box.className = "fm-wrap fm-in"; cv.className = "fm-stage"; cv.setAttribute("aria-hidden", "true"); bar.className = "fm-bar"; bar.setAttribute("aria-hidden", "true"); bar.innerHTML = "<i></i><i></i><i></i><i></i><i></i>";
  const inner = document.createElement("div"); inner.style.cssText = "position:relative;width:100%;height:100%;display:flex;align-items:center"; const snd = document.createElement("button"); snd.type = "button"; snd.className = "fm-sound is-off"; snd.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path class="fm-waves" d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/><path class="fm-cross" d="m16 9.500 5 5m0-5-5 5"/></svg><span></span>';
  const word = snd.lastElementChild, label = () => { const live = chime.on && awake(), t = live ? "Sound on" : chime.on ? "Tap for sound" : "Sound off"; if (word.textContent !== t) { word.textContent = t; snd.classList.toggle("is-off", !live); snd.setAttribute("aria-pressed", String(live)); } };
  snd.addEventListener("click", () => { const first = document.querySelector(".is-3d-controls button:last-child"); if (!snd.dataset.live) { unlock(); if (!chime.on && first) first.click(); setTimeout(() => stageSound(["scan", "plan", "cut", "lock", "launch"][Math.max(0, S.now)], .8), 120); } else { if (first) first.click(); else chime.on = !chime.on; if (!chime.on) hushStage(); } setTimeout(label, 200); });
  snd.addEventListener("pointerdown", () => { snd.dataset.live = chime.on && awake() ? "1" : ""; }); snd.addEventListener("keydown", () => { snd.dataset.live = chime.on && awake() ? "1" : ""; });
  inner.append(steps, bar, snd); box.append(inner); pin.append(cv, box); road.append(pin); wrap.after(road); sec.classList.add("is-journey");
  const items = [...steps.querySelectorAll(".fm-step")]; items.forEach((d, i) => { d.open = true; d.querySelector("summary").addEventListener("click", e => { e.preventDefault(); const r = road.getBoundingClientRect(); scrollTo({ top: scrollY + r.top + (r.height - innerHeight) * (i + .5) / 5, behavior: "smooth" }); }); });
  S = { road, pin, cv, cx: cv.getContext("2d"), items, bars: [...bar.children], p: -1, now: -1, t: 0, yaw: 0, vy: 0, tilt: 0, tx: 0, ty: 0, mx: 0, my: 0, ring: 0, G: null, label, warm: false };
  let px = null; cv.addEventListener("pointerdown", e => { px = [e.clientX, e.clientY]; try { cv.setPointerCapture(e.pointerId); } catch (_) { } });
  cv.addEventListener("pointermove", e => { if (!px) return; const d = (e.clientX - px[0]) * .011; S.yaw += d; S.vy = d * 40; S.tilt = Math.max(-.5, Math.min(.5, S.tilt + (e.clientY - px[1]) * .004)); px = [e.clientX, e.clientY]; });
  for (const n of ["pointerup", "pointercancel"]) cv.addEventListener(n, () => { px = null; });
  if (matchMedia("(hover:hover)").matches) pin.addEventListener("pointermove", e => { S.tx = e.clientX / innerWidth * 2 - 1; S.ty = e.clientY / innerHeight * 2 - 1; }, { passive: true });
}
async function build() {
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(24, 1, 1, 60); cam.position.set(0, 0, 12);
  const eye = { value: cam.position }, orb = { value: heroPictures.orb }, blend = { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor };
  const U = { nz, eye, orb, PL: { value: TRACE.map(p => new THREE.Vector4(p[0], p[1], p[2], p[3])) }, cut: { value: 0 }, burst: { value: 0 }, scan: { value: 0 }, seek: { value: 1 }, lines: { value: 0 }, draw: { value: -2 }, time: { value: 0 }, rot: { value: new THREE.Matrix3() } };
  const stone = new THREE.Group(); scene.add(stone);
  const rough = new THREE.Mesh(await stoneGeometry(), new THREE.ShaderMaterial({ vertexShader: stoneV, fragmentShader: stoneF, uniforms: U })), shards = new THREE.Mesh(shardGeometry(), new THREE.ShaderMaterial({ vertexShader: shardV, fragmentShader: shardF, uniforms: U, side: THREE.DoubleSide, ...blend }));
  for (const m of [rough, shards]) { m.frustumCulled = false; m.renderOrder = 5; stone.add(m); }
  const mark = new THREE.Group(), pieces = []; scene.add(mark); let sd = 9; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647;
  const P = { flare: { value: 0 }, alpha: { value: 0 } };
  MARK3F.forEach((a, i) => {
    const cx = a.reduce((s, q) => s + q[0], 0) / a.length, cy = a.reduce((s, q) => s + q[1], 0) / a.length, k = 270, flat = a.map(([x, y]) => [(x - cx) / k, (cy - y) / k]);
    const g = new THREE.ExtrudeGeometry(new THREE.Shape(flat.map(q => new THREE.Vector2(...q))), { depth: .3, bevelEnabled: true, bevelThickness: .1, bevelSize: .055, bevelOffset: -.055, bevelSegments: 1, steps: 1 }); g.translate(0, 0, -.15); g.computeVertexNormals();
    // how far every corner is from the outline of its own face, so the rims can shine
    const V0 = g.attributes.position, N0 = g.attributes.normal, B = new Float32Array(V0.count); for (let q = 0; q < V0.count; q++) B[q] = Math.abs(N0.getZ(q)) > .95 ? .2 : V0.getZ(q) > .2 || V0.getZ(q) < -.2 ? 0 : .06; g.setAttribute("aB", new THREE.BufferAttribute(B, 1));
    const h = new THREE.Vector3((cx - 790) / k, (434 - cy) / k, 0), turn = { value: new THREE.Matrix3() };
    const G = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: pieceV, fragmentShader: pieceF, uniforms: { nz, eye, orb, time: U.time, ...P, turn, home: { value: h }, blue: { value: i > 2 ? 1 : 0 } }, ...blend })); G.renderOrder = 9; G.frustumCulled = false;
    const an = i * 1.2566 + .6; pieces.push({ G, h, turn, f: new THREE.Vector3(Math.cos(an) * 2.1, Math.sin(an) * 1.7, .8 - rnd() * 1.6), r: [rnd() * 5 - 2.5, rnd() * 6 - 3, rnd() * 5 - 2.5], d: i * .09 }); mark.add(G);
  });
  const N = 90, chipM = new THREE.ShaderMaterial({ vertexShader: chipV, fragmentShader: chipF, uniforms: { nz, eye, orb, alpha: { value: 1 } }, side: 2, ...blend }), cg = new THREE.IcosahedronGeometry(1, 1), cp = cg.attributes.position; for (let i = 0; i < cp.count; i++) { const x = cp.getX(i), y = cp.getY(i), z = cp.getZ(i), k = .78 + .4 * Math.abs(Math.sin(x * 7.3 + y * 4.1) * Math.cos(z * 6.7 - y * 3.3)); cp.setXYZ(i, x * k, y * k, z * k); }
  const chips = new THREE.InstancedMesh(cg, chipM, N); chips.frustumCulled = false; chips.renderOrder = 8; scene.add(chips);
  const cd = []; for (let i = 0; i < N; i++) { const y = 1 - 2 * (i + .5) / N, a = i * 2.4, l = Math.sqrt(1 - y * y); cd.push({ d: new THREE.Vector3(l * Math.cos(a), y, l * Math.sin(a)), s: .018 + rnd() ** 3 * .2, w: rnd() * 6, k: rnd() }); }
  const opt = { type: THREE.HalfFloatType, depthBuffer: false }, full = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType }), b1 = new THREE.WebGLRenderTarget(4, 4, opt), b2 = new THREE.WebGLRenderTarget(4, 4, opt), b3 = new THREE.WebGLRenderTarget(4, 4, opt), b4 = new THREE.WebGLRenderTarget(4, 4, opt);
  const B = { nz, pic: { value: full.texture }, b1: { value: b2.texture }, b2: { value: b4.texture }, step1: { value: new THREE.Vector2() }, ctr: { value: new THREE.Vector2(.5, .5) }, asp: { value: 1 }, unit: { value: .2 }, time: U.time, glow: { value: .5 }, plan: { value: 0 }, launch: { value: 0 }, lift: { value: 0 }, ring: { value: 0 }, pr: { value: .001 }, fx: { value: 1 }, sp: { value: SPARKS } };
  const mat = (f, u) => new THREE.ShaderMaterial({ vertexShader: quadV, fragmentShader: f, uniforms: u, depthTest: false, depthWrite: false }), blur = mat(blurF, { t: { value: null }, d: { value: new THREE.Vector2() } }), comp = mat(compF, B);
  const qs = new THREE.Scene(), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), comp), qc = new THREE.Camera(); quad.frustumCulled = false; qs.add(quad);
  return { scene, cam, U, B, P, stone, rough, shards, mark, pieces, chips, chipM, cd, full, b1, b2, b3, b4, qs, qc, quad, blur, comp };
}
// one finished picture, w by h pixels, in the bottom left of the shared drawing surface
// walks towards "to" like something with weight: starts softly, never faster than "most", stops softly. Scroll steps of a mouse wheel do not show
export function follow(x, v, to, time, most, dt) {
  const w = 2 / time, k = w * dt, e = 1 / (1 + k + .48 * k * k + .235 * k * k * k), d = Math.max(-most * time, Math.min(most * time, x - to)), t = (v + w * d) * dt; let y = x - d + (d + t) * e, n = (v - w * t) * e;
  if ((to - x > 0) === (y > to)) { y = to; n = 0; } return [y, n];
}
export function paint(R, G, w, h, most = 1.6, x = 0, y = 0) {
  // strong graphics chips draw more dots and smooth every edge 4 times, the others draw one dot per pixel and the edges are smoothed afterwards
  const rich = quality > 2, ss = rich ? Math.min(most, Math.max(1, Math.sqrt(3e6 / (w * h)))) : quality >= 2 ? 1 : quality >= 1.5 ? .86 : .72, W = Math.round(w * ss), H = Math.round(h * ss), a = Math.ceil(w / 4), b = Math.ceil(h / 4);
  if (G.full.samples !== (rich ? 4 : 0)) { G.full.samples = rich ? 4 : 0; G.full.dispose(); } G.B.fx.value = rich ? 0 : 1;
  if (G.full.width !== W || G.full.height !== H) { G.full.setSize(W, H); G.b1.setSize(a, b); G.b2.setSize(a, b); G.b3.setSize(Math.ceil(a / 4), Math.ceil(b / 4)); G.b4.setSize(Math.ceil(a / 4), Math.ceil(b / 4)); G.B.step1.value.set(1 / w, 1 / h); }
  R.setScissorTest(false); R.setClearColor(0, 0); R.setRenderTarget(G.full); R.clear(); R.render(G.scene, G.cam);
  const U = G.blur.uniforms, run = (s, d, x, y) => { U.t.value = s.texture; U.d.value.set(x / d.width, y / d.height); G.quad.material = G.blur; R.setRenderTarget(d); R.render(G.qs, G.qc); };
  run(G.full, G.b1, .6, 0); run(G.b1, G.b2, 0, 1); run(G.b2, G.b3, .8, 0); run(G.b3, G.b4, 0, 1); run(G.b4, G.b3, 1.6, 0); run(G.b3, G.b4, 0, 1.6);
  G.quad.material = G.comp; R.setRenderTarget(null); R.setViewport(x, y, w, h); R.setScissor(x, y, w, h); R.setScissorTest(true); R.render(G.qs, G.qc);
}
// everything is prepared before it is seen, so nothing stutters
function prepare() {
  S.load = true; turn(async () => {
    try {
      const R = renderer(), G = await build(), all = [], see = [G.rough, G.shards, G.mark, G.chips]; await breath();
      R.setRenderTarget(G.full); all.push(R.compileAsync(G.scene, G.cam)); G.quad.material = G.blur; all.push(R.compileAsync(G.qs, G.qc)); R.setRenderTarget(null); G.quad.material = G.comp; all.push(R.compileAsync(G.qs, G.qc));
      await Promise.all(all); await breath(); see.forEach(o => { o.visible = true; }); G.P.alpha.value = 1; G.cam.aspect = 1; G.cam.updateProjectionMatrix(); if (R.domElement.width < 64) R.setSize(64, 64, false); paint(R, G, 64, 64); S.G = G;
    } catch (e) { console.warn("3d", e); }
  });
}
const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E3 = new THREE.Euler(), V = new THREE.Vector3(), V2 = new THREE.Vector3();
function pose(p, dt) {                                        // p: 0 Discover, 1 Strategy, 2 Design, 3 Build, 4 Launch
  const { U, B, P, stone, rough, shards, mark, pieces, chips, chipM, cd } = S.G, t = S.t, cut = ss(1.3, 1.95, p), burst = ss(2.3, 3.02, p), join = clamp((p - 2.42) / .62), launch = ss(3.3, 3.95, p);
  U.time.value = t; U.cut.value = cut; U.burst.value = burst; U.scan.value = Math.sin(t * 1.15) * 1.15; U.seek.value = 1 - ss(.45, .9, p); U.lines.value = ss(.4, .8, p) * (1 - ss(1.5, 1.8, p)); U.draw.value = -1.4 + 2.9 * ss(.42, 1.02, p);
  const face = ss(2.35, 3, p); rough.visible = cut < 1; shards.visible = cut >= 1 && burst < 1; shards.material.depthWrite = burst < .12; stone.rotation.set(.34 + S.tilt + S.my * .12 + Math.sin(t * .6) * .03, S.yaw + S.mx * .3, .1 * Math.sin(t * .4)); stone.position.y = Math.sin(t * .9) * .05; stone.scale.setScalar(1.18 + .05 * Math.sin(Math.PI * ss(1.6, 2.05, p)));
  stone.updateMatrixWorld(); U.rot.value.setFromMatrix4(M.extractRotation(stone.matrixWorld));
  mark.visible = join > 0; const lift = launch * .42; mark.rotation.set(S.tilt * .7 + S.my * .12, Math.sin(t * .7) * .34 * (.4 + .6 * face) + S.mx * .22 + (S.turn || 0), 0); mark.position.y = lift + Math.sin(t * .9) * .05 + launch * Math.sin(t * 1.7) * .04; mark.scale.setScalar(.88 + .05 * launch);
  P.alpha.value = ss(0, .08, join); P.flare.value = .15 + launch * (.8 + .15 * Math.sin(t * 3)) + .9 * Math.exp(-Math.pow((p - 3.02) * 9, 2));
  for (const c of pieces) { const k = clamp((join - c.d * .75) / .66), e = 1 - k, h = e * e * e, o = Math.sin(Math.PI * clamp(k * 1.02)) * .55; c.G.position.copy(c.h).multiplyScalar(1 - .75 * h).addScaledVector(c.f, o * .8 + h * .08); c.G.rotation.set(c.r[0] * h, c.r[1] * h, c.r[2] * h); c.G.scale.setScalar(.28 + .72 * (1 - h)); c.G.updateWorldMatrix(true, false); c.turn.value.setFromMatrix4(M.extractRotation(c.G.matrixWorld)); }
  const ch = clamp((p - 1.32) / .72); chips.visible = ch > 0 && ch < 1; if (chips.visible) { chipM.uniforms.alpha.value = ss(0, .06, ch) * (1 - ss(.55, .95, ch)); cd.forEach((c, i) => { const k = clamp(ch * 1.3 - c.k * .3), q = 1 - (1 - k) * (1 - k); V.copy(c.d).applyEuler(stone.rotation).multiplyScalar(1.2 + q * 2.1); V.y -= k * k * 1.7; M.compose(V, Q.setFromEuler(E3.set(c.w + k * 5, c.w * 2 + k * 4, 0)), V2.set(c.s, c.s * .7, c.s * .85)); chips.setMatrixAt(i, M); }); chips.instanceMatrix.needsUpdate = true; }
  if (launch > 0) SPARKS.forEach((s, i) => { const h = k => { const x = Math.sin(i * 12.9 + k * 78.2) * 43758.5; return x - Math.floor(x); }, k = (h(1) + t * (.1 + .2 * h(2))) % 1; s.set((h(3) - .5) * 3.8 * (1 - .35 * k), -2.3 + 4.6 * k, .006 + .009 * h(4), Math.sin(k * 3.14) * 1.3); });
  B.glow.value = .35 + .35 * cut + .3 * launch; B.plan.value = ss(.45, .95, p) * (1 - ss(1.5, 1.85, p)); B.launch.value = launch; B.lift.value = lift; B.ring.value = S.ring;
}
// going down, every change has its own sound; going back up, one soft chime
const CUES = [[.45, "plan", .75], [1.36, "cut", .9], [2.34, "open", .85], [2.93, "lock", 1], [3.3, "launch", .9]];
function sounds(was, here) {
  S.label(); if (awake() && !S.warm) { S.warm = true; warmSounds(); }
  if (!here) { S.here = false; return; } if (!S.here) { S.here = true; if (S.p < .3) stageSound("scan", .8); return; } if (Math.abs(S.p - was) > .7) return;
  for (const [at, kind, v] of CUES) if (was < at && S.p >= at) stageSound(kind, v);
  for (const at of [.5, 1.5, 2.5, 3.5]) if (was >= at && S.p < at) stageSound("back", .6);
}
export function methodFrame(dt) {
  if (!S) return 0; const r = S.road.getBoundingClientRect(), H = innerHeight;
  if (document.hidden) return 0; if (!S.G) { if (!S.load && heroPictures.orb.image && free(r.bottom > -H * .5 && r.top < H * 2)) prepare(); return 0; }
  if (r.bottom < 0 || r.top > H) return 0;
  const travel = Math.max(1, r.height - S.pin.clientHeight), x = clamp(-r.top / travel) * 5, i = Math.min(4, Math.floor(x)), f = x - i, goal = Math.max(0, Math.min(4, i - .5 + ss(-.02, .42, f) * .5 + ss(.58, 1.02, f) * .5));
  if (S.p < 0) S.p = goal; const was = S.p; [S.p, S.v] = follow(S.p, S.v || 0, goal, .2, 3, dt); if (was < 3.01 && S.p >= 3.01) S.ring = .02; sounds(was, r.top < H * .35); if (S.ring > 0) S.ring = S.ring > 1 ? 0 : S.ring + dt * .9;
  if (i !== S.now) { S.now = i; S.items.forEach((e, k) => { e.classList.toggle("is-now", k === i); e.classList.toggle("is-past", k < i); }); }
  S.bars.forEach((b, k) => b.style.setProperty("--k", clamp(x - k).toFixed(3)));
  const E = k => 1 - Math.exp(-dt * k); S.t += dt; S.yaw += (.28 + S.vy) * dt; S.turn = (S.turn || 0) + S.vy * dt; S.turn += (Math.round(S.turn / 6.2832) * 6.2832 - S.turn) * E(1.6); S.vy *= Math.exp(-dt * 2); S.tilt *= Math.exp(-dt * .8); S.mx += (S.tx - S.mx) * E(4); S.my += (S.ty - S.my) * E(4);
  pose(S.p, dt);
  const R = renderer(), d = Math.min(devicePixelRatio || 1, 2), cw = S.cv.clientWidth, chh = S.cv.clientHeight, lim = Math.min(1, Math.sqrt(3.2e6 / Math.max(1, cw * chh * d * d))), w = Math.round(cw * d * lim), h = Math.round(chh * d * lim); if (!w || !h) return 0;
  if (S.cv.width !== w || S.cv.height !== h) { S.cv.width = w; S.cv.height = h; }
  const D = R.domElement; if (D.width < w || D.height < h) { R.setPixelRatio(1); R.setSize(Math.max(D.width, w), Math.max(D.height, h), false); }
  const { cam, B } = S.G, phone = innerWidth <= 1024, top = phone ? 96 : 40, use = chh - top - (phone ? 14 : 20), cy = top + use / 2, unit = Math.min(use / 3.9, cw / (phone ? 3.75 : 4.3));   // pixels per 3D unit
  cam.aspect = w / h; cam.fov = 2 * Math.atan(chh / unit / 2 / 12) * 180 / Math.PI; cam.updateProjectionMatrix(); cam.projectionMatrix.elements[9] = -(1 - 2 * cy / chh);
  B.ctr.value.set(.5, 1 - cy / chh); B.asp.value = w / h; B.unit.value = unit / chh; B.pr.value = 1.1 / chh;
  paint(R, S.G, w, h); S.cx.drawImage(D, 0, D.height - h, w, h, 0, 0, w, h);
  return 1;
}
window.__method = { get S() { return S; }, pose, q: setMethodQuality };

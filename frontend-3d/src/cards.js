/* Nine live 3D scenes for the service cards. They play slowly by themselves;
   scrolling down speeds them up, scrolling up plays them backwards. */
import * as THREE from "three";
import { free, turn, breath, picture as unpack } from "./turn.js";

export const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const BASE = window.SCENE_BASE || "/static/Assets/Images/Services/scenes/", PACKS = window.SCENE_PACKS, V = "4";
const SCENES = {
  "branding-design": "branding", "web-development": "web", "social-media": "social", "paid-advertising": "ads",
  "video-editing": "content", "seo": "seo", "lead-generation": "leads", "analytics": "analytics", "ai-automation": "ai"
};
/* view limits left, right, bottom, top over the whole animation */
const FIT = { branding: [-0.192, 0.214, -0.093, 0.131], web: [-0.157, 0.211, -0.128, 0.119], social: [-0.208, 0.204, -0.105, 0.108], ads: [-0.184, 0.256, -0.117, 0.15], content: [-0.156, 0.218, -0.113, 0.135], seo: [-0.255, 0.256, -0.114, 0.137], leads: [-0.217, 0.238, -0.111, 0.129], analytics: [-0.264, 0.163, -0.094, 0.096], ai: [-0.191, 0.198, -0.095, 0.104] };
const SECONDS = 9, HOLD = .7, FADE = .7;                // one play-through at normal speed
const css = `
  .cc-eco-card__visual.is-scene::after{background:none!important}
  .cc-eco-card .cc-eco-card__visual.is-scene{height:290px!important;margin-top:12px}
  .cc-eco-branding-design .cc-eco-card__visual.is-scene,.cc-eco-web-development .cc-eco-card__visual.is-scene{height:380px!important}
  .cc-eco-card:has(.is-scene) .cc-eco-card__top{padding-top:14px}
  .cc-eco-card:has(.is-scene) .cc-eco-card__body{padding-block:16px 18px}.cc-eco-card:has(.is-scene) .cc-eco-card__body h3{margin-bottom:6px}.cc-eco-card:has(.is-scene) .cc-eco-card__body p{margin-bottom:10px;line-height:1.55}
  @media(max-width:1024px){.cc-eco-card .cc-eco-card__visual.is-scene{height:300px!important}}
  @media(max-width:640px){.cc-eco-card .cc-eco-card__visual.is-scene{height:270px!important}}
  @media(min-width:641px){.cc-eco-ai-automation .cc-eco-card .cc-eco-card__visual.is-scene{height:100%!important;min-height:380px}}
  .cc-eco-card__visual.is-scene img,.cc-eco-card__visual.is-scene canvas{position:absolute;inset:0;width:100%;height:100%;display:block;object-fit:cover;object-position:50% 50%;transform:none!important}
  .sd-scene canvas{opacity:0;transition:opacity .35s}.sd-scene canvas.is-on{opacity:1}
  .cc-eco-card__visual.is-scene canvas{opacity:0;transition:opacity .35s}.cc-eco-card__visual.is-scene canvas.is-on{opacity:1}`;

let R = null, env = null, light = null, quality = 2, cards = [];
export function renderer() {
  if (R) return R;
  R = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  R.domElement.addEventListener('webglcontextlost', () => { cards.forEach(c => c.cv.remove()); cards = []; });
  R.debug.checkShaderErrors = false; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.autoClear = false;
  return R;
}
/* The studio light all scenes stand in. It is worked out once beforehand (window.__bake) and only loaded here,
   because working it out takes a laptop up to a second. The old way stays as the spare. */
function makeLight() {
  const s = new THREE.Scene(), glow = (x, y, z, w, h, k) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k, k), side: 2 }));
    m.position.set(x, y, z); m.lookAt(0, 0, 1.4); s.add(m);
  };
  s.background = new THREE.Color(.62, .62, .62);
  glow(-6.5, -5, 8.5, 3.4, 3.4, 13); glow(8, -4, 5, 2, 7, 4.5); glow(0, 3, 10, 9, 2.4, 4);
  const p = new THREE.PMREMGenerator(R); const t = p.fromScene(s, .012); p.dispose(); return t;
}
window.__bake = () => {
  renderer(); const o = makeLight().texture, n = o.image ? o.image.width || o.image[0].width : 256, out = [], q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: { t: { value: o }, f: { value: 0 }, l: { value: 0 } }, vertexShader: "varying vec2 u;void main(){u=uv*2.-1.;gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader: "varying vec2 u;uniform samplerCube t;uniform int f;uniform float l;void main(){vec3 d=f==0?vec3(1.,-u.y,-u.x):f==1?vec3(-1.,-u.y,u.x):f==2?vec3(u.x,1.,u.y):f==3?vec3(u.x,-1.,-u.y):f==4?vec3(u.x,-u.y,1.):vec3(-u.x,-u.y,-1.);gl_FragColor=textureLod(t,d,l);}" })); q.frustumCulled = false;
  for (let l = 0; l < o.mipmaps.length; l++) for (let f = 0; f < 6; f++) { const m = n >> l, t = new THREE.WebGLRenderTarget(m, m, { type: THREE.HalfFloatType }), a = new Uint16Array(m * m * 4); q.material.uniforms.f.value = f; q.material.uniforms.l.value = l; R.setRenderTarget(t); R.render(q, new THREE.Camera()); R.readRenderTargetPixels(t, 0, 0, m, m, a); out.push(a); t.dispose(); }
  return { n, levels: o.mipmaps.length, out };
};
export const studio = () => light = light || (async () => {
  renderer();
  try {
    if (PACKS || !window.DecompressionStream) throw 0; const r = await fetch(`${BASE}studio.bin?v=1`); if (!r.ok) throw r.status;
    const b = new Uint32Array(await new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()), [n, levels] = b, sides = []; let at = 2;
    for (let l = 0; l < levels; l++) { const m = n >> l, six = []; for (let f = 0; f < 6; f++, at += m * m) { const t = new THREE.DataTexture(b.subarray(at, at + m * m), m, m, THREE.RGBFormat, THREE.UnsignedInt5999Type); six.push(t); } sides.push(six); }
    const t = new THREE.CubeTexture(sides[0], THREE.CubeReflectionMapping, THREE.ClampToEdgeWrapping, THREE.ClampToEdgeWrapping, THREE.LinearFilter, THREE.LinearMipmapLinearFilter, THREE.RGBFormat, THREE.UnsignedInt5999Type);
    t.mipmaps = sides.slice(1).map(image => ({ image })); t.generateMipmaps = false; t.isPMREMTexture = true; t.needsUpdate = true; env = t;
  } catch (e) { env = makeLight().texture; }
  return env;
})();
async function bytes(name) {
  if (PACKS) return Uint8Array.from(atob(PACKS[name]), c => c.charCodeAt(0)).buffer;
  const r = await fetch(`${BASE}${name}.bin?v=${V}`); if (!r.ok) throw new Error(r.status); return r.arrayBuffer();
}
const picture = name => unpack(PACKS ? window.SCENE_TEX[name] : `${BASE}${name}.tex.webp?v=${V}`).then(t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; });

async function build(name) {
  const buf = await bytes(name), len = new DataView(buf).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, len))), at = 4 + len;
  await studio(); await breath();
  const scene = new THREE.Scene(), geos = new Map(), mats = new Map(), moving = [];
  scene.environment = env; scene.environmentIntensity = .6;
  const col = new THREE.Color().setRGB(...H.c, THREE.LinearSRGBColorSpace);
  for (const o of H.o) {
    const g = o.g, gk = g.p; let geo = geos.get(gk);
    if (!geo) {
      geo = new THREE.BufferGeometry();
      const q = new THREE.InterleavedBuffer(new Int16Array(buf, at + g.p, g.nv * 4), 4), n = new THREE.InterleavedBuffer(new Int8Array(buf, at + g.n, g.nv * 4), 4);
      geo.setAttribute("position", new THREE.InterleavedBufferAttribute(q, 3, 0, true)); geo.setAttribute("normal", new THREE.InterleavedBufferAttribute(n, 3, 0, true));
      if (g.u >= 0) geo.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(buf, at + g.u, g.nv * 2), 2));
      geo.setIndex(new THREE.BufferAttribute(g.big ? new Uint32Array(buf, at + g.i, g.ni) : new Uint16Array(buf, at + g.i, g.ni), 1));
      geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1.8); geos.set(gk, geo);
    }
    const m = o.mat, mk = JSON.stringify(m) + (o.o === undefined ? "" : "f" + o.k); let mat = mats.get(mk);
    if (!mat) {
      const c = new THREE.Color().setRGB(...m.c, THREE.LinearSRGBColorSpace);
      mat = m.t ? new THREE.MeshBasicMaterial({ map: await picture(m.t) }) :
        new THREE.MeshPhysicalMaterial({ color: c, roughness: Math.max(m.r, .12), metalness: m.m, clearcoat: m.k, clearcoatRoughness: .06, emissive: m.e ? c : 0, emissiveIntensity: Math.min(m.e, 1) });
      mat.side = THREE.DoubleSide; if (o.o !== undefined) mat.transparent = true; mats.set(mk, mat);
    }
    const mesh = new THREE.Mesh(geo, mat); mesh.castShadow = !m.t && o.o === undefined; mesh.receiveShadow = !m.t; mesh.frustumCulled = false;
    const k = new Float32Array(buf, at + o.k, o.nk * 10), it = { mesh, k, n: o.nk, s: g.s, o: o.o === undefined ? null : new Float32Array(buf, at + o.o, H.n) };
    place(it, 0); if (o.nk > 1 || it.o) moving.push(it); scene.add(mesh);
  }
  // seamless studio backdrop
  const prof = [[-14, 0], [5, 0]]; for (let i = 1; i <= 16; i++) { const a = Math.PI / 2 * i / 16; prof.push([5 + 3 * Math.sin(a), 3 - 3 * Math.cos(a)]); } prof.push([8, 24]);
  const v = [], ix = []; prof.forEach(([y, z], i) => { v.push(-40, y, z, 40, y, z); if (i) { const b = i * 2; ix.push(b - 2, b - 1, b + 1, b - 2, b + 1, b); } });
  const bg = new THREE.BufferGeometry(); bg.setAttribute("position", new THREE.Float32BufferAttribute(v, 3)); bg.setIndex(ix); bg.computeVertexNormals();
  const wall = new THREE.Mesh(bg, new THREE.MeshStandardMaterial({ color: col, roughness: .85, emissive: col, emissiveIntensity: 0 })); wall.receiveShadow = true; scene.add(wall);
  const key = new THREE.DirectionalLight(0xffffff, 1.75); key.position.set(-6.5, -5, 8.5).multiplyScalar(1.4); key.target.position.set(0, 0, 1); key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 9; key.shadow.intensity = .5; key.shadow.bias = -.0006; key.shadow.normalBias = .03;
  Object.assign(key.shadow.camera, { left: -7, right: 7, top: 6, bottom: -6, near: 1, far: 34 }); scene.add(key, key.target, new THREE.AmbientLight(col, 1.05));
  const cam = new THREE.PerspectiveCamera(20, 1, 5, 60); cam.up.set(0, 0, 1); cam.position.set(0, -19, 5.6); cam.lookAt(0, 0, H.z);
  return { scene, moving, cam, H, place, dist: Math.hypot(19, 5.6 - H.z) };
}
const qa = new THREE.Quaternion(), qb = new THREE.Quaternion();
function place(it, t) {
  const { k, n, mesh } = it, x = t * (n - 1), i = Math.min(Math.floor(x), Math.max(n - 2, 0)), f = n > 1 ? x - i : 0, a = i * 10, b = n > 1 ? a + 10 : a, L = j => k[a + j] + (k[b + j] - k[a + j]) * f;
  mesh.position.set(L(0), L(1), L(2)); mesh.quaternion.copy(qa.fromArray(k, a + 3)).slerp(qb.fromArray(k, b + 3), f); mesh.scale.set(L(7), L(8), L(9)).multiplyScalar(it.s);
  if (it.o) { const y = t * (it.o.length - 1), c = Math.min(Math.floor(y), it.o.length - 2); mesh.material.opacity = it.o[c] + (it.o[c + 1] - it.o[c]) * (y - c); mesh.visible = mesh.material.opacity > .01; }
}

function setup(el, idx) {
  const name = el.dataset.scene || SCENES[(el.getAttribute("href") || "").split(/[#/]/).pop().replace(/^service-|\.html$/g, "")], box = el.dataset.scene ? el : el.querySelector(".cc-eco-card__visual");
  if (!name || !box || box.classList.contains("is-scene")) return;
  let img = box.querySelector("img"); if (!img) { img = new Image(); img.alt = ""; box.replaceChildren(img); }
  img.src = PACKS ? window.SCENE_POSTERS[name] : `${BASE}${name}.webp?v=${V}`; box.classList.add("is-scene");
  if (reduced.matches) return;
  const cv = document.createElement("canvas"); box.append(cv);
  const c = { box, name, cv, cx: cv.getContext("2d"), t: 0, wait: 0, fade: 0, seen: false, near: false, s: null, old: null, idx };
  cards.push(c); io.observe(box);
}
const io = new IntersectionObserver(es => es.forEach(e => {
  const c = cards.find(c => c.box === e.target); c.near = e.isIntersecting;
}), { rootMargin: "60% 0px" });

function draw(c, w, h, x = 0, y = 0) {
  // frame everything the scene ever shows, in the middle of the card
  const { s } = c, a = w / h, B = FIT[c.name], hw = (B[1] - B[0]) / 2 * 1.13, hh = (B[3] - B[2]) / 2 * 1.2, tall = Math.max(hh, hw / a);
  s.cam.fov = 2 * Math.atan(tall) * 180 / Math.PI; s.cam.aspect = a; s.cam.updateProjectionMatrix();
  s.cam.projectionMatrix.elements[8] = (B[0] + B[1]) / 2 / (tall * a); s.cam.projectionMatrix.elements[9] = (B[2] + B[3]) / 2 / tall;
  for (const m of s.moving) place(m, c.t);
  R.setRenderTarget(null); R.setViewport(x, y, w, h); R.setScissor(x, y, w, h); R.setScissorTest(true); R.clear(); R.render(s.scene, s.cam);
}
// one scene at a time, and every shader is ready before it is shown, so building them is never felt while scrolling
function next() {
  const near = cards.find(c => c.near && !c.s && !c.load), c = near || (quality >= 1.5 && cards.find(c => !c.s && !c.load)); if (!c || !free(near)) return; c.load = true;
  turn(async () => { try { const s = await build(c.name); await breath(); renderer().setRenderTarget(null); await renderer().compileAsync(s.scene, s.cam); c.s = s; } catch (e) { console.warn("scene", c.name, e); } });
}
export function cardsFrame(dt, speed) {
  let active = 0; const todo = []; next();
  for (const c of cards) {
    if (!c.near || !c.s) continue;
    const r = c.box.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) continue; active++; c.due = (c.due || 0) + dt;
    const end = speed >= 0 ? 1 : 0;
    if (c.t !== end) { c.t = Math.max(0, Math.min(1, c.t + dt * speed / SECONDS)); c.wait = 0; }
    else if ((c.wait += dt * Math.max(Math.abs(speed), .5)) > HOLD) {     // melt the last picture into the next round, in either direction
      c.old = c.old || document.createElement("canvas"); c.old.width = c.cv.width; c.old.height = c.cv.height; c.old.getContext("2d").drawImage(c.cv, 0, 0);
      c.t = 1 - end; c.wait = 0; c.fade = 1;
    }
    const d = Math.min(devicePixelRatio || 1, 2, quality < 1.5 ? 1.25 : 2), w = Math.round(c.box.clientWidth * d), h = Math.round(c.box.clientHeight * d); if (!w || !h) continue;
    if (c.cv.width !== w || c.cv.height !== h) { c.cv.width = w; c.cv.height = h; c.drawn = -1; }
    if (c.drawn === c.t && !(c.fade > 0)) continue;                       // nothing moved, the picture is still right
    if (c.drawn >= 0 && Math.min(r.bottom, innerHeight) - Math.max(r.top, 0) < r.height * .08) continue;      // only a sliver is on screen
    todo.push([c, w, h]);
  }
  // a normal laptop draws three cards in each picture and takes turns when more are on screen, so scrolling always stays smooth
  const most = quality > 2 ? 9 : quality >= 2 ? 3 : quality >= 1.5 ? 2 : 1; if (todo.length > most) { todo.sort((a, b) => (b[0].drawn < 0) - (a[0].drawn < 0) || b[0].due - a[0].due); todo.length = most; }
  if (!todo.length) return active;
  // all cards on screen are drawn side by side in one go and then copied out: one copy instead of one for each
  const wide = Math.max(R.domElement.width, 2048, ...todo.map(t => t[1])); let x = 0, y = 0, row = 0;
  for (const t of todo) { if (x + t[1] > wide) { x = 0; y += row; row = 0; } t.push(x, y); x += t[1]; row = Math.max(row, t[2]); }
  const D = R.domElement, tall = y + row; if (D.width < wide || D.height < tall) { R.setPixelRatio(1); R.setSize(Math.max(D.width, wide), Math.max(D.height, tall), false); }
  for (const [c, w, h, x, y] of todo) draw(c, w, h, x, y);
  for (const [c, w, h, x, y] of todo) {
    c.cx.globalAlpha = 1; c.cx.drawImage(D, x, D.height - y - h, w, h, 0, 0, w, h);
    if (c.fade > 0) { c.fade = Math.max(0, c.fade - c.due / FADE); c.cx.globalAlpha = c.fade * c.fade * (3 - 2 * c.fade); c.cx.drawImage(c.old, 0, 0, w, h); }
    c.cv.classList.add("is-on"); c.drawn = c.t; c.due = 0;
  }
  return active;
}
export function setQuality(q) { quality = q; }
export function scanCards() { document.querySelectorAll(".cc-eco-card, [data-scene]").forEach(setup); }
window.__drawCard = (c, w, h) => { R.setSize(w, h, false); draw(c, w, h); return R.domElement.toDataURL('image/webp', .9); };
export function initCards() { const s = document.createElement("style"); s.textContent = css; document.head.append(s); }
window.__cards = cards;

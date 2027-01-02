/* Who may prepare something next. Scenes are prepared one at a time and ahead of time, in the quiet moments after the opening,
   so nothing has to be built while the visitor is scrolling. */
import * as THREE from "three";
let busy = false, next = 0, calm = () => true, moved = 0;
addEventListener("scroll", () => { moved = performance.now(); }, { passive: true });
export const whenCalm = f => { calm = f; };
export const free = near => { if (busy || document.hidden) return false; if (!calm()) { next = performance.now() + 900; return false; } const t = performance.now(); return near ? t > next - 800 : t > next && t - moved > 300; };
export async function turn(f) { busy = true; try { return await f(); } finally { busy = false; next = performance.now() + 220; } }
export const breath = () => new Promise(ok => setTimeout(ok, 24));       // lets the page draw a few pictures in between

/* a picture that is unpacked in the background, so putting it on the graphics chip does not hold up the page */
export async function picture(url) {
  try {
    const r = await fetch(url); if (!r.ok) throw new Error(r.status);
    const t = new THREE.Texture(await createImageBitmap(await r.blob(), { imageOrientation: "flipY", premultiplyAlpha: "none", colorSpaceConversion: "none" })); t.flipY = false; t.needsUpdate = true; return t;
  } catch (e) { return new THREE.TextureLoader().loadAsync(url); }
}

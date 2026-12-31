import { initCards, scanCards, cardsFrame, setQuality } from "./cards.js";
import { initFormula, scanFormula, formulaFrame } from "./formula.js";

import { initMethod, methodFrame, setMethodQuality } from "./method.js";
import { initHero, heroFrame, heroQuality } from "./hero.js";

let failed = null, last = 0, lastY = scrollY, vel = 0, speed = 1, slow = 0, q = 2;
function tick(now) {
  const raw = (now - last) / 1000, dt = Math.max(.001, Math.min(raw || .016, .05)); last = now;
  const y = scrollY; vel += ((y - lastY) / innerHeight / dt - vel) * (1 - Math.exp(-dt * 9)); lastY = y;   // screens per second
  const goal = vel > 0 ? 1 + Math.min(vel * 2.4, 5) : 1 + Math.max(vel * 3.4, -6);
  speed += (goal - speed) * (1 - Math.exp(-dt * 6));
  requestAnimationFrame(tick);
  let active = 0; for (const f of [() => { active += heroFrame(dt); }, () => { active += cardsFrame(dt, speed); }, () => { active += methodFrame(dt); }, () => formulaFrame(dt)]) try { f(); } catch (e) { if (!failed) console.warn("3d", failed = e); }
  if (active && raw < .2) { slow += ((raw > .024 ? 1 : 0) - slow) * .03; if (slow > .6 && q > .75) { q -= q > 1 ? .5 : .25; setQuality(Math.max(q, 1)); heroQuality(q); setMethodQuality(Math.max(q, 1)); slow = 0; } }   // weaker phones: fewer pixels, same smoothness
}
function scan() { scanCards(); scanFormula(); }
function start() {
  // one part failing on some device must never stop the others
  for (const f of [initCards, initFormula, scan, initHero, initMethod]) try { f(); } catch (e) { console.warn("3d", e); }
  let p = 0;
  new MutationObserver(() => { p = p || requestAnimationFrame(() => { p = 0; scan(); }); }).observe(document.body, { childList: true, subtree: true });
  requestAnimationFrame(tick);
}
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", start) : start();

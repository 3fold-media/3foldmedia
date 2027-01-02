import { initCards, scanCards, cardsFrame, setQuality } from "./cards.js";
import { initFormula, scanFormula, formulaFrame } from "./formula.js";

import { initMethod, methodFrame, setMethodQuality } from "./method.js";
import { initDrives, drivesFrame } from "./drives.js";
import { whenCalm } from "./turn.js";
import { initHero, heroFrame, heroCalm, heroPower } from "./hero.js";

let failed = null, last = 0, lastY = scrollY, vel = 0, speed = 1, slow = 0, q = 2;
let easy = 0, tries = 1, best = 0;
whenCalm(() => heroCalm());
const apply = () => { setQuality(Math.max(q, 1)); setMethodQuality(Math.max(q, 1)); };
function tick(now) {
  const raw = (now - last) / 1000, dt = Math.max(.001, Math.min(raw || .016, .05)); last = now;
  const y = scrollY; vel += ((y - lastY) / innerHeight / dt - vel) * (1 - Math.exp(-dt * 9)); lastY = y;   // screens per second
  const goal = vel > 0 ? 1 + Math.min(vel * 2.4, 5) : 1 + Math.max(vel * 3.4, -6);
  speed += (goal - speed) * (1 - Math.exp(-dt * 6));
  requestAnimationFrame(tick);
  let active = 0; for (const f of [() => { heroFrame(dt); }, () => { active += cardsFrame(dt, speed); }, () => { active += drivesFrame(dt); }, () => { active += methodFrame(dt); }, () => formulaFrame(dt)]) try { f(); } catch (e) { if (!failed) console.warn("3d", failed = e); }
  if (!best && heroCalm()) { q = best = heroPower(); apply(); }      // the opening already measured how strong this graphics chip is
  if (now < 4500) slow = 0;                       // the page is still loading, that says nothing about the phone
  if (active && raw < .2) { slow += ((raw > .024 ? 1 : 0) - slow) * .03; if (slow > .6 && q > .75) { q -= q > 1 ? .5 : .25; apply(); slow = 0; easy = 0; } if (slow < .04 && q < best && tries > 0) { if ((easy += raw) > 5) { q = best; tries--; easy = 0; apply(); } } else easy = 0; }   // weaker phones: fewer pixels, same smoothness
}
function scan() { scanCards(); scanFormula(); }
function start() {
  // one part failing on some device must never stop the others
  for (const f of [initCards, initFormula, scan, initHero, initMethod, initDrives]) try { f(); } catch (e) { console.warn("3d", e); }
  let p = 0;
  new MutationObserver(() => { p = p || requestAnimationFrame(() => { p = 0; scan(); }); }).observe(document.body, { childList: true, subtree: true });
  requestAnimationFrame(tick);
}
window.__parts = { setQ: v => { q = v; apply(); }, get q() { return q; }, heroFrame, cardsFrame, drivesFrame, methodFrame };
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", start) : start();

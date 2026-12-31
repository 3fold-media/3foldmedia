/* Three circles that slide together into the 3F mark as you scroll. */
import { reduced } from "./cards.js";
const clamp = x => Math.max(0, Math.min(1, x));
const ease = (p, a, b) => { const x = clamp((p - a) / (b - a)); return x * x * x * (x * (6 * x - 15) + 10); };
const items = [];
const NS = "http://www.w3.org/2000/svg", CORE = [230, 172];
const M = [                                          // the 3F mark in three pieces, one per circle
  ["M504 213H1238L1157 305H421Z"],
  ["M604 362H790L708 454H519Z", "M799 378L857 474.500 723 633.500H342L431 536.500H684L742 472Z"],
  ["M838.500 362H1158L1079 454H893.500Z", "M905.500 474H1029L873 655.500 824.500 570Z"]
];
const MID = [[829.5, 259], [605, 498], [998, 509]], MARK = [790, 434];
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const blend = (a, b, k) => `rgb(${hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * k)).join()})`;

function formula(box) {
  const svg = box.querySelector(".ai-diagram-svg"), nodes = [...box.querySelectorAll(".ai-diagram-node")];
  const core = box.querySelector(".ai-diagram-core");
  if (!svg || nodes.length !== 3 || !core || box.classList.contains("is-formula")) return;
  box.classList.add("is-formula");
  const make = (t, a) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); return n; };
  const ring = make("circle", { cx: CORE[0], cy: CORE[1], r: 40, fill: "none", stroke: "#1670FF", "stroke-width": 2, opacity: 0 });
  svg.insertBefore(ring, core); core.setAttribute("r", 42);
  const col = ["#854DFF", "#FFA51F", "#1FC9AE"], end = ["#FFFFFF", "#FFFFFF", "#2E80FF"];
  const pieces = M.map(ds => { const g = make("g", {}); ds.forEach(d => g.append(make("path", { d }))); svg.append(g); return g; });
  const home = nodes.map(n => { const c = n.querySelector("circle"); return [+c.getAttribute("cx"), +c.getAttribute("cy")]; });
  const labels = nodes.map(n => n.querySelector("text"));
  [-9, 9, 0].forEach((d, i) => labels[i].setAttribute("dx", d));
  const paint = p => {
    const c = ease(p, 0, .72), th = (1 - c) * -1.15, k = 1 + (1 - c) * .7;
    const lock = ease(p, .42, .84), pop = ease(p, .36, .7), done = ease(p, .8, 1);
    nodes.forEach((n, i) => {
      const x = home[i][0] - CORE[0], y = home[i][1] - CORE[1];
      const X = CORE[0] + k * (x * Math.cos(th) - y * Math.sin(th)), Y = CORE[1] + k * (x * Math.sin(th) + y * Math.cos(th));
      n.setAttribute("transform", `translate(${X - home[i][0]} ${Y - home[i][1]})`);
      labels[i].style.opacity = done; n.style.opacity = pieces[i].style.opacity = ease(p, 0, .22);
      const s = .165 + (.074 - .165) * lock;         // big inside its own circle, small inside the mark
      const ax = MID[i][0] + (MARK[0] - MID[i][0]) * lock, ay = MID[i][1] + (MARK[1] - MID[i][1]) * lock;
      const px = X + (CORE[0] - X) * lock, py = Y + (CORE[1] - Y) * lock;
      pieces[i].setAttribute("transform", `translate(${px} ${py}) rotate(${(1 - lock) * (i - 1) * 14}) scale(${s}) translate(${-ax} ${-ay})`);
      pieces[i].setAttribute("fill", blend(col[i], end[i], ease(p, .6, .84)));
    });
    const b = pop + .16 * Math.sin(Math.PI * ease(p, .72, .92));
    core.setAttribute("transform", `translate(${CORE}) scale(${b}) translate(${-CORE[0]} ${-CORE[1]})`);
    ring.setAttribute("r", 42 + 78 * done); ring.setAttribute("opacity", done > 0 ? (1 - done) * .7 : 0);
  };
  if (reduced.matches) {                                // no motion: the finished mark, placed without transforms because the site turns those off
    paint(1); pieces.forEach((g, i) => { const v = make("svg", { x: CORE[0] - (MARK[0] - 342) * .074, y: CORE[1] - (MARK[1] - 213) * .074, width: 896 * .074, height: 443 * .074, viewBox: "342 213 896 443" }); g.removeAttribute("transform"); v.append(g); svg.append(v); });
    return;
  }
  paint(0);
  items.push({ el: svg, cur: -1, paint });
}

export function initFormula() {
  const s = document.createElement("style");
  s.textContent = `.ai-section{overflow-x:clip}
    .ai-diagram.is-formula{border:0;border-radius:0;background:none;box-shadow:none;padding-inline:0;overflow:visible}
    .is-formula .ai-diagram-svg{max-width:540px;margin-block:28px}.is-formula .ai-core-label{display:none}`;
  document.head.append(s);
}
export function scanFormula() { document.querySelectorAll(".ai-diagram").forEach(formula); }
export function formulaFrame(dt) {
  for (const it of items) {
    const r = it.el.getBoundingClientRect(); if (r.bottom < -innerHeight || r.top > innerHeight * 1.5) continue;
    const goal = clamp((.95 - (r.top + r.height / 2) / innerHeight) / .45);
    if (it.cur === goal) continue;
    it.cur = it.cur < 0 || Math.abs(goal - it.cur) < .0003 ? goal : it.cur + (goal - it.cur) * (1 - Math.exp(-dt * 8)); it.paint(it.cur);
  }
}

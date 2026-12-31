/* The sounds of the five stages, made from scratch in code and tuned to the film's own swell (A flat).
   make(kind, rate) returns left and right samples. */
const KEY = [103.83, 116.54, 130.81, 155.56, 174.61], hz = (i, o) => KEY[(i % 5 + 5) % 5] * 2 ** (o + Math.floor(i / 5));
export const KINDS = { scan: 2.6, plan: 2.4, cut: 3, open: 2.8, lock: 3.4, launch: 3.6, back: 1.6 };
// the opening: pieces of glass rush in for 2.6 seconds and lock; burst is the sphere breaking apart again
export const OPENING = { form: 5.6, burst: .9 };
// the four scenes of "What drives us"
export const DRIVES = { wipe: 1.9, squeak: .4, tumble: 1.8, snap: 2.3, run: 1.5, bounce: 1.5, twine: 2.6, glint: 1.2, miss: 1.1, light: 1.5, bull: 2.2, throw: 1.1 };
const LONG = { ...KINDS, ...OPENING, ...DRIVES };
export function make(kind, rate) {
  const n = Math.round(LONG[kind] * rate), L = new Float32Array(n), R = new Float32Array(n); let sd = 77 + kind.length * 131 + kind.charCodeAt(0); const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647, T = Math.PI * 2;
  // a small piece of glass being touched
  const tink = (t, f, a, d, pan) => { const s = Math.floor(t * rate), l = Math.cos((pan + 1) * Math.PI / 4), r = Math.sin((pan + 1) * Math.PI / 4), e = Math.min(n, s + Math.floor(d * 5 * rate)); for (let i = Math.max(0, s); i < e; i++) { const x = (i - s) / rate, v = a * Math.min(1, x * 900) * (Math.sin(T * f * x) * Math.exp(-x / d) + .42 * Math.sin(T * f * 2.756 * x) * Math.exp(-x / d * 2.1) + .2 * Math.sin(T * f * 5.404 * x) * Math.exp(-x / d * 4.2)); L[i] += v * l; R[i] += v * r; } };
  // air: noise through a moving band, env(x) gives [loudness, pitch, width], x 0..1
  const air = (t, d, env) => { const s = Math.floor(t * rate), m = Math.floor(d * rate); for (const o of [L, R]) { let a = 0, b = 0; for (let i = 0; i < m && s + i < n; i++) { const [g, f, q] = env(i / m), k = 2 * Math.sin(Math.PI * Math.min(f, rate / 7) / rate); const h = rnd() * 2 - 1 - a - q * b; b += k * h; a += k * b; o[s + i] += b * g; } } };
  const thump = (t, a, f0, f1, d) => { const s = Math.floor(t * rate); let p = 0; for (let i = s; i < Math.min(n, s + d * 5 * rate); i++) { const x = (i - s) / rate; p += T * (f1 + (f0 - f1) * Math.exp(-x * 22)) / rate; const v = a * Math.min(1, x * 400) * Math.sin(p) * Math.exp(-x / d); L[i] += v; R[i] += v; } };
  const hum = (t, d, f, a, env) => { const s = Math.floor(t * rate), m = Math.floor(d * rate); let p = 0; for (let i = 0; i < m && s + i < n; i++) { const x = i / m; p += T * f(x) / rate; const v = a * env(x) * (Math.sin(p) + .3 * Math.sin(p * 2.003)); L[s + i] += v * (.8 + .2 * Math.sin(x * 9)); R[s + i] += v * (.8 - .2 * Math.sin(x * 9)); } };
  const bell = x => Math.sin(Math.PI * x) ** 2;
  if (kind === "scan") { air(0, 2.2, x => [.16 * bell(x), 900 + 4200 * x, .22]); hum(0, 2.2, () => hz(0, 1), .04, bell); [[.5, 5], [.95, 7], [1.35, 8], [1.6, 10]].forEach(([t, i], k) => tink(t, hz(i, 3), .1, .34, k % 2 ? .5 : -.5)); }
  if (kind === "plan") { for (let i = 0; i < 11; i++) tink(.05 + i * .115, hz(i, 3), .13 + .01 * i, .1 + .02 * i, Math.sin(i * 1.9) * .7); hum(0, 1.7, x => hz(0, 2) * 2 ** x, .055, bell); tink(1.4, hz(10, 3), .2, .5, 0); }
  if (kind === "cut") { thump(0, .6, 120, 48, .16); air(0, .5, x => [.85 * Math.exp(-x * 7), 1500 - 1000 * x, .7]); for (let i = 0; i < 20; i++) { const t = .05 + 1.1 * rnd() ** 1.4; air(t, .05 + .07 * rnd(), x => [.4 * (1 - t * .7) * Math.exp(-x * 5), 500 + 1500 * rnd() * .02 + 700, .5]); } [0, 2, 3, 5, 7].forEach((k, i) => tink(.5 + i * .07, hz(k + 5, 2), .2, .75, (i - 2) * .3)); }
  if (kind === "open") { air(0, .28, x => [.75 * Math.exp(-x * 6), 6200, .5]); for (let i = 0; i < 46; i++) { const t = .015 + 1.7 * rnd() ** 2.1; tink(t, hz(Math.floor(rnd() * 11), 4) * (.985 + .03 * rnd()), .15 * (1 - t * .42), .05 + .2 * rnd(), rnd() * 1.8 - .9); } air(.1, 1.8, x => [.1 * (1 - x) ** 2, 5200, .4]); }
  if (kind === "lock") { for (let i = 0; i < 5; i++) { tink(i * .075, hz(i * 2 + 3, 3), .2, .16, i * .4 - .8); air(i * .075, .03, x => [.5 * Math.exp(-x * 5), 3800, .6]); } thump(.42, .75, 150, 52, .3); [0, 3, 5, 7, 10].forEach((k, i) => tink(.42 + i * .008, hz(k, 2), .25, 1, (i - 2) * .28)); air(.42, 1.4, x => [.12 * (1 - x) ** 3, 4500, .4]); }
  if (kind === "launch") { air(0, 1.5, x => [.55 * x ** 2.4, 260 + 3200 * x * x, .5]); air(1.5, 1.9, x => [.55 * (1 - x) ** 3, 3400 - 2700 * x, .5]); hum(0, 3.2, x => hz(0, 0) * 2 ** Math.min(1, x * 2.1), .24, x => Math.min(1, x * 2.6) * (1 - x) ** 1.2); thump(1.45, .5, 110, 46, .45); [0, 2, 3, 5, 7, 8, 10].forEach((k, i) => tink(1.45 + i * .09, hz(k + 3, 3), .16, .8, Math.sin(i * 2) * .7)); }
  if (kind === "form") {
    air(0, 2.62, x => [.62 * x ** 2.3, 420 + 5200 * x ** 1.7, .42]); hum(0, 2.62, x => hz(0, 1) * 2 ** x, .1, x => x * x);
    for (let i = 0; i < 84; i++) { const u = rnd() ** .5, t = 2.56 * u; tink(t, hz(Math.floor(rnd() * 6 + u * 6), 3) * (.99 + .02 * rnd()), .05 + .13 * u * u, .05 + .16 * rnd(), (rnd() * 2 - 1) * (1 - u * .75)); }
    thump(2.6, .85, 150, 51.9, .5); [0, 3, 5, 7, 10].forEach((k, i) => tink(2.6 + i * .006, hz(k, 2), .3, 1.25, (i - 2) * .3)); air(2.6, 2, x => [.14 * (1 - x) ** 3, 5200, .4]); for (let i = 0; i < 9; i++) tink(2.8 + i * .13, hz(12 - i, 3), .09 * (1 - i * .08), .5, Math.sin(i * 2.2) * .8);
  }
  if (kind === "burst") { air(0, .25, x => [.7 * Math.exp(-x * 6), 5600, .5]); for (let i = 0; i < 24; i++) { const t = .01 + .5 * rnd() ** 1.8; tink(t, hz(Math.floor(rnd() * 10), 4), .15 * (1 - t), .05 + .1 * rnd(), rnd() * 1.8 - .9); } }
  // a small rubber squeak on wet glass, a glass block landing, a dart going into cork
  const rub = (t, d, f, a) => { hum(t, d, x => f * (1 + .22 * Math.sin(x * 7) + .1 * x), a, bell); air(t, d, x => [a * 1.6 * bell(x), f * 2.4, .3]); };
  const knock = (t, a, i, pan) => { tink(t, hz(i, 2), a, .09, pan); tink(t, hz(i + 3, 3), a * .5, .06, pan); thump(t, a * 1.3, 170, 80, .05); air(t, .03, x => [a * 1.6 * Math.exp(-x * 5), 2600, .6]); };
  const thud = (t, a) => { thump(t, a, 210, 70, .06); air(t, .05, x => [a * 1.2 * Math.exp(-x * 6), 900, .7]); for (let i = 0; i < 4; i++) tink(t + .02 + i * .035, 190 - i * 8, a * .22 * (1 - i * .2), .03, 0); };
  const whoosh = (t, d, a) => air(t, d, x => [a * x ** 1.6 * (1 - x) ** .4 * 1.6, 700 + 2600 * x, .4]);
  if (kind === "wipe") { rub(0, .55, 520, .07); rub(.6, .55, 610, .07); rub(1.2, .5, 560, .06); air(0, 1.7, x => [.2 * bell(x), 2400 + 900 * Math.sin(x * 11), .35]); tink(1.45, hz(8, 3), .12, .35, .2); }
  if (kind === "squeak") rub(0, .32, 720, .1);
  if (kind === "tumble") for (let i = 0; i < 14; i++) knock(.04 + 1.3 * (i / 14) ** 1.15 + .04 * rnd(), .3 * (1 - i * .035), Math.floor(rnd() * 6), rnd() * 1.6 - .8);
  if (kind === "snap") { for (let i = 0; i < 9; i++) knock(i * .1, .2 + i * .012, i, Math.sin(i * 2) * .5); thump(1, .5, 140, 52, .28); [0, 3, 5, 7, 10].forEach((k, i) => tink(1 + i * .008, hz(k, 2), .22, .8, (i - 2) * .28)); }
  if (kind === "run") for (let i = 0; i < 10; i++) tink(i * .055, hz(i + 2, 3), .16, .3, i * .18 - .8);
  if (kind === "bounce") { [[0, 3], [.42, 5], [.84, 2]].forEach(([t, i]) => { knock(t, .26, i, i * .3 - 1); }); hum(.95, .5, x => 620 * 2 ** (-1.6 * x), .07, bell); }
  if (kind === "twine") { air(0, 1.5, x => [.3 * x ** 1.5 * (1 - x * .5), 900 + 3200 * x, .3]); hum(0, 2.4, x => hz(0, 1) * 2 ** Math.min(1, x * 1.7), .08, bell); hum(0, 2.4, x => hz(3, 1) * 2 ** Math.min(1, x * 1.7), .06, bell); for (let i = 0; i < 12; i++) tink(.15 + i * .095, hz(i, 3), .1, .3, i % 2 ? .6 - i * .05 : -.6 + i * .05); [0, 3, 7].forEach(k => tink(1.35, hz(k + 5, 2), .2, 1, 0)); }
  if (kind === "glint") [7, 9, 12].forEach((k, i) => tink(i * .07, hz(k, 3), .16, .4, i * .4 - .4));
  if (kind === "miss") { for (let i = 0; i < 4; i++) { whoosh(i * .2, .16, .22); thud(i * .2 + .16, .3); } }
  if (kind === "light") { thump(0, .5, 320, 120, .03); air(0, .04, x => [.8 * Math.exp(-x * 5), 3200, .6]); hum(.05, 1.3, () => hz(0, 1), .1, x => Math.min(1, x * 6) * (1 - x)); hum(.05, 1.3, () => hz(3, 2), .05, x => Math.min(1, x * 6) * (1 - x)); }
  if (kind === "bull") { whoosh(0, .2, .35); thud(.2, .6); [0, 3, 5, 8, 10].forEach((k, i) => tink(.24 + i * .06, hz(k + 5, 2), .2, .7, (i - 2) * .3)); }
  if (kind === "throw") { whoosh(0, .24, .3); thud(.24, .5); tink(.26, hz(8, 3), .1, .3, 0); }
  if (kind === "back") { tink(0, hz(7, 3), .13, .4, -.3); tink(.1, hz(5, 3), .13, .45, .3); air(0, .9, x => [.09 * bell(x), 4200 - 2800 * x, .4]); }
  // a small bright room round it all, then an even level and a clean end
  for (const [o, ds] of [[L, [.0297, .0371, .0411, .0437]], [R, [.0307, .0353, .0423, .0451]]]) { const dry = o.slice(); for (const d of ds) { const k = Math.floor(d * rate), b = new Float32Array(k); let lp = 0; for (let i = 0; i < n; i++) { const y = b[i % k]; lp += (y - lp) * .55; b[i % k] = dry[i] + lp * .8; o[i] += y * .085; } } }
  let pk = 0; for (let i = 0; i < n; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i])); const g = .5 / pk, f = Math.floor(rate * .25); for (let i = 0; i < n; i++) { const e = g * Math.min(1, (n - i) / f); L[i] *= e; R[i] *= e; } return [L, R];
}

/* node tools/stage-sounds.mjs OUT.js [opening|drives] : one sound file with everything in it, loaded only once sound is on (needs ffmpeg) */
if (process.argv[2]) {
  const fs = await import("fs"), { execFileSync } = await import("child_process"), rate = 32000, at = {}, parts = [], which = process.argv[3], set = { opening: OPENING, drives: DRIVES }[which] || KINDS; let pos = 0;
  for (const k in set) { const [l, r] = make(k, rate), m = l.length, b = new Float32Array((m + rate * .25) * 2); for (let i = 0; i < m; i++) { b[i * 2] = l[i]; b[i * 2 + 1] = r[i]; } at[k] = [+pos.toFixed(3), set[k]]; pos += b.length / 2 / rate; parts.push(Buffer.from(b.buffer)); }
  const mp3 = execFileSync("ffmpeg", ["-v", "error", "-f", "f32le", "-ar", rate, "-ac", "2", "-i", "-", "-b:a", "64k", "-f", "mp3", "-"], { input: Buffer.concat(parts), maxBuffer: 1e8 });
  fs.writeFileSync(process.argv[2], `// ${{ opening: "the sound of the opening", drives: "the sounds of What drives us" }[which] || "the sounds of the five stages"}, made by frontend-3d/tools/stage-sounds.mjs
window.${{ opening: "OPENING_SOUND", drives: "DRIVE_SOUNDS" }[which] || "STAGE_SOUNDS"}=${JSON.stringify({ at, mp3: mp3.toString("base64") })};\n`); console.log(at, mp3.length);
}

/* The sphere's sound, cut from the original film: a deep swell with glassy air on top.
   It plays softly by itself like the film did, one swell every eight seconds, once the browser allows sound
   (after the first touch, click or key). A tap adds a full swell, dragging makes the hum louder and brighter. */
import { TAP, LOOP } from "./sounds.js";
const PAD = .25, LENGTH = 5;                            // the loop file repeats a little at both ends, so it has no seam
let ctx = null, out = null, tap = null, hum = null, humGain = null, tone = null, waiting = null, last = null, quiet = 0, base = 0, busy = false, clock = 6.5, music = null;
export const chime = { on: true, count: 0 };
const data = s => { const b = atob(s), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a.buffer; };
const decode = s => new Promise((ok, no) => ctx.decodeAudioData(data(s), ok, no));
export function unlock() {
  try {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)(); out = ctx.createGain(); out.gain.value = .9;
      const lim = ctx.createDynamicsCompressor(); out.connect(lim); lim.connect(ctx.destination);
      Promise.all([decode(TAP), decode(LOOP)]).then(([a, b]) => {
        tap = a; humGain = ctx.createGain(); humGain.gain.value = 0; tone = ctx.createBiquadFilter(); tone.type = "lowpass"; tone.frequency.value = 900;
        hum = ctx.createBufferSource(); hum.buffer = b; hum.loop = true; hum.loopStart = PAD; hum.loopEnd = PAD + LENGTH; hum.connect(tone); tone.connect(humGain); humGain.connect(out); hum.start(0, PAD);
        if (waiting && performance.now() - waiting.at < 700) shower(waiting.pos); waiting = null;
      }).catch(() => {});
    }
    if (ctx.state === "suspended") ctx.resume();
  } catch (e) { ctx = null; }
}
// one full swell; pos 0..1 is where the sphere was touched, left to right
export function shower(pos = .5, vel = 1) {
  if (!chime.on || !ctx) return; if (!tap) { waiting = { pos, at: performance.now() }; return; }
  const t = ctx.currentTime, s = ctx.createBufferSource(), g = ctx.createGain(), p = ctx.createStereoPanner ? ctx.createStereoPanner() : ctx.createGain(); chime.count++; clock = 0;
  if (last) { last.gain.cancelScheduledValues(t); last.gain.setTargetAtTime(0, t, .18); }      // the one before makes room
  s.buffer = tap; s.playbackRate.value = .94 + .14 * Math.max(0, Math.min(1, pos)); g.gain.value = vel; if (p.pan) p.pan.value = Math.max(-.5, Math.min(.5, pos - .5)); s.connect(g); g.connect(p); p.connect(out); s.start(t); last = g;
}
export function strike(pos, vel = .5) { shower(pos, vel); }
// called while the sphere is being turned
export function brush(pos, vel) {
  if (!chime.on || !hum) return; const t = ctx.currentTime, v = Math.min(1, vel / 7); chime.count++;
  humGain.gain.cancelScheduledValues(t); humGain.gain.setTargetAtTime(.25 + .75 * v, t, .09); tone.frequency.setTargetAtTime(700 + 12000 * v * v + 1800 * v, t, .12); hum.playbackRate.setTargetAtTime(.86 + .34 * v, t, .15);
  busy = true; clearTimeout(quiet); quiet = setTimeout(hush, 140);
}
export function hush() { busy = false; if (humGain) { const t = ctx.currentTime; humGain.gain.cancelScheduledValues(t); humGain.gain.setTargetAtTime(base * HUM, t, .35); tone.frequency.setTargetAtTime(700, t, .4); hum.playbackRate.setTargetAtTime(.86, t, .5); } }
// the background: called every frame with how much of the sphere is on screen, 0..1
const HUM = .2, EVERY = 7.93;                            // the film is 7.93 seconds long and starts over
export function background(seen, dt) {
  if (!hum || ctx.state !== "running") return; const want = chime.on ? Math.round(seen * 20) / 20 : 0, t = ctx.currentTime;
  if (want !== base) { base = want; if (!busy) hush(); if (music) music.gain.setTargetAtTime(base * .5, t, .3); if (!chime.on && last) last.gain.setTargetAtTime(0, t, .1); }
  if (!base || (clock += dt) < EVERY) return; clock = 0;
  const s = ctx.createBufferSource(); music = ctx.createGain(); music.gain.value = base * .5; s.buffer = tap; s.connect(music); music.connect(out); s.start(t);
}
export const meter = () => ({ state: ctx && ctx.state, ready: !!tap, hum: humGain && +humGain.gain.value.toFixed(3), base, clock: +clock.toFixed(1) });
document.addEventListener("visibilitychange", () => { if (ctx) document.hidden ? ctx.suspend() : chime.on && ctx.resume(); });
chime.meter = meter;
// the sounds of the five stages further down the page, fetched only once sound is allowed
let fx = null, sheet = null, asked = false, next = null;
export const awake = () => !!ctx && ctx.state === "running";
export function warmSounds() {
  if (asked || !ctx) return; asked = true; const s = document.createElement("script"); s.src = "/static/design/js/stage-sounds.js?v=1"; document.head.append(s);
  s.onload = () => decode(window.STAGE_SOUNDS.mp3).then(b => { sheet = b; if (next && performance.now() - next[2] < 1500) stageSound(next[0], next[1]); }).catch(() => {});
}
export function stageSound(kind, vol = 1) {
  if (!chime.on || !awake()) return; if (!sheet) { next = [kind, vol, performance.now()]; return warmSounds(); }
  const t = ctx.currentTime, [at, long] = window.STAGE_SOUNDS.at[kind]; if (fx) fx.gain.setTargetAtTime(0, t, .22);      // the one before makes room
  const s = ctx.createBufferSource(); fx = ctx.createGain(); fx.gain.value = vol; s.buffer = sheet; s.connect(fx); fx.connect(out); s.start(t, at, long + .1); (chime.stages = chime.stages || []).push(kind);
}
export function hushStage() { if (fx && ctx) fx.gain.setTargetAtTime(0, ctx.currentTime, .08); }

// the four scenes of "What drives us": each scene has its own voice, so two next to each other never cut each other off
let drives = null, wanted = false, early = null; const voices = {};
export function warmDrives() {
  if (wanted || !ctx) return; wanted = true; const s = document.createElement("script"); s.src = "/static/design/js/drive-sounds.js?v=1"; document.head.append(s);
  s.onload = () => decode(window.DRIVE_SOUNDS.mp3).then(b => { drives = b; if (early && performance.now() - early[3] < 1200) driveSound(...early); early = null; }).catch(() => {});
}
export function driveSound(who, kind, vol = 1) {
  if (!chime.on || !awake()) return; if (!drives) { early = [who, kind, vol, performance.now()]; return warmDrives(); }
  const t = ctx.currentTime, [at, long] = window.DRIVE_SOUNDS.at[kind], s = ctx.createBufferSource(), g = ctx.createGain(); if (voices[who]) voices[who].gain.setTargetAtTime(0, t, .15);
  voices[who] = g; g.gain.value = vol; s.buffer = drives; s.connect(g); g.connect(out); s.start(t, at, long + .05); (chime.drives = chime.drives || []).push(kind);
}

// the opening: made ready before anyone touches the page, so it can start the moment the browser allows sound
let glass = null, playing = null;
export function prepareOpening() {
  unlock(); if (!ctx) return; const s = document.createElement("script"); s.src = "/static/design/js/opening-sound.js?v=1"; document.head.append(s);
  s.onload = () => decode(window.OPENING_SOUND.mp3).then(b => { glass = b; }).catch(() => {});
}
export const openingReady = () => !!glass;
export function openingSound(kind, from = 0, vol = 1) {          // returns the moment on the sound's clock when "from" was 0
  if (!chime.on || !glass || !awake()) return 0; const t = ctx.currentTime + .01, [at, long] = window.OPENING_SOUND.at[kind], s = ctx.createBufferSource(), g = ctx.createGain();
  if (playing) playing.gain.setTargetAtTime(0, t, .05); playing = g; s.buffer = glass; s.connect(g); g.connect(out); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .06); s.start(t, at + from, long - from); (chime.opening = chime.opening || []).push(kind + "@" + from.toFixed(2)); clock = -2; return t - from;
}
export const soundClock = () => ctx ? ctx.currentTime : 0;
export const quietOpening = () => { if (playing && ctx) playing.gain.setTargetAtTime(0, ctx.currentTime, .08); };

/* Mouse wheel scrolling that glides instead of jumping from step to step.
   Touch screens, touchpads, the keyboard and the scroll bar stay exactly as the browser does them. */
(() => {
    "use strict";

    const mouse = matchMedia("(hover: hover) and (pointer: fine)");
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    const SETTLE = .2;                      // seconds, higher = softer

    let goal = 0, now = 0, speed = 0, last = 0, moving = false;
    let late = 0, off = false;

    const root = document.scrollingElement || document.documentElement;
    const end = () => root.scrollHeight - innerHeight;

    // something under the pointer that scrolls by itself keeps its own scrolling
    function inside(node, way) {
        for (; node && node !== document.body && node !== root; node = node.parentElement) {
            if (node.scrollHeight <= node.clientHeight + 1) continue;
            if (!/auto|scroll/.test(getComputedStyle(node).overflowY)) continue;
            if (way > 0 ? node.scrollTop + node.clientHeight < node.scrollHeight - 1 : node.scrollTop > 0) return true;
        }
        return false;
    }

    function step(time) {
        if (!moving) return;

        // the page was moved by something else (a picture above just loaded, a key, the scroll bar): go along with it
        const moved = scrollY - now;
        if (Math.abs(moved) > innerHeight) { moving = false; return; }
        if (Math.abs(moved) > 3) { now += moved; goal = Math.max(0, Math.min(end(), goal + moved)); }

        const raw = (time - last) / 1000;
        const dt = Math.max(.001, Math.min(.05, raw));
        last = time;

        // a device that can't keep up scrolls better in the browser's own way
        if (raw < .5) late += ((raw > .034 ? 1 : 0) - late) * .04;
        if (late > .6) { off = true; moving = false; scrollTo({ top: goal, behavior: "instant" }); return; }

        // a soft spring: speeds up and slows down without a jerk
        const w = 2 / SETTLE, x = w * dt;
        const fade = 1 / (1 + x + .48 * x * x + .235 * x * x * x);
        const gap = now - goal, pull = (speed + w * gap) * dt;
        speed = (speed - w * pull) * fade;
        now = goal + (gap + pull) * fade;

        if (Math.abs(goal - now) < .4 && Math.abs(speed) < 12) { now = goal; moving = false; }

        scrollTo({ top: now, behavior: "instant" });
        now = Math.abs(scrollY - now) < 2 ? now : scrollY;
        if (moving) requestAnimationFrame(step);
    }

    addEventListener("wheel", event => {
        if (off || event.defaultPrevented || event.ctrlKey || event.shiftKey || event.altKey || event.metaKey) return;
        if (!mouse.matches || calm.matches || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;

        // only real wheel clicks: a touchpad already glides
        const clicks = event.deltaMode === 1 || (event.deltaMode === 0 && event.wheelDeltaY && event.wheelDeltaY % 120 === 0 && Math.abs(event.deltaY) >= 50);
        if (!clicks) { moving = false; return; }

        const amount = event.deltaMode === 1 ? event.deltaY * 33 : event.deltaY;
        if (getComputedStyle(document.body).overflowY === "hidden" || getComputedStyle(root).overflowY === "hidden" || inside(event.target, amount)) return;

        event.preventDefault();
        if (!moving || Math.abs(scrollY - now) > 3) { now = goal = scrollY; speed = 0; }
        goal = Math.max(0, Math.min(end(), goal + amount));
        if (!moving) { moving = true; last = performance.now(); requestAnimationFrame(step); }
    }, { passive: false });

    addEventListener("pointerdown", () => { moving = false; }, { passive: true });
})();

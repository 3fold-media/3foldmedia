/* Home page, "Selected work": the brand slides drift sideways by themselves.
   A swipe, a drag or a sideways scroll moves them faster, and the last
   direction is the one they keep drifting in. The page background fades
   between the brands. With reduced motion they start paused. */
(() => {
    "use strict";

    const strip = document.getElementById("selectedStrip");
    if (!strip) return;

    const section = strip.closest(".sw");
    const label = document.getElementById("selectedName");
    const stop = document.getElementById("selectedStop");
    const previous = document.getElementById("selectedPrev");
    const next = document.getElementById("selectedNext");
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const slides = [...strip.children].map(node => ({
        node,
        name: node.dataset.name,
        back: node.dataset.back.split(",").map(Number),
        box: node.querySelector(".sw-picture"),
        picture: node.querySelector(".sw-picture img"),
        text: node.querySelector(".sw-text"),
        // not .sw-text itself: a moved box would shrink the link inside it
        words: node.querySelectorAll(".sw-text span, .sw-text p"),
        post: node.querySelector(".sw-post"),
        insta: node.querySelector(".sw-insta")
    }));

    const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
    const wrap = (value, size) => ((value % size) + size) % size;

    let width = 0, view = 0, boxWidth = 0;
    let offset = 0;            // how far the strip has travelled, in pixels
    let speed = 0;             // pixels a second
    let direction = 1;
    let goal = null;           // where the arrows want to go
    let paused = calm;
    let held = false, dragging = false;
    let pressX = 0, lastX = 0, lastTime = 0;
    let current = -1, color = "";
    let visible = false, running = false, before = 0;

    function measure() {
        const slide = width ? offset / width : 0;
        width = slides[0].node.offsetWidth;
        view = strip.clientWidth;
        boxWidth = slides[0].box.offsetWidth;
        offset = slide * width;
        goal = null;
        draw();
    }

    function draw() {
        const total = slides.length * width;
        const lead = (view - width) / 2;
        const mix = [0, 0, 0];
        let sum = 0, best = 0, bestWeight = -1;

        slides.forEach((slide, index) => {
            const x = wrap(index * width - offset + lead + width, total) - width;
            const away = (x + width / 2 - view / 2) / width;   // 0 = in the middle
            const near = calm ? 0 : clamp(away, -1.4, 1.4);

            slide.node.style.transform = `translate3d(${x}px,0,0)`;

            if (x < view) {
                // the picture lags behind, the two small ones run ahead
                slide.picture.style.transform =
                    `translate3d(${-clamp(near, -1.05, 1.05) * boxWidth * .065}px,0,0)`;
                slide.words.forEach(word => {
                    word.style.transform = `translate3d(${near * 14}px,0,0)`;
                });
                slide.post.style.transform =
                    `translate3d(${near * width * .09}px,0,0) rotate(${4 + near * 5}deg)`;
                slide.insta.style.transform =
                    `translate3d(${near * width * .06}px,0,0) rotate(${-4 + near * 3}deg)`;
            }

            const weight = Math.max(0, 1 - Math.abs(away)) ** 2;
            sum += weight;
            slide.back.forEach((part, at) => { mix[at] += part * weight; });

            if (weight > bestWeight) {
                bestWeight = weight;
                best = index;
            }
        });

        const shade = `rgb(${mix.map(part => Math.round(part / (sum || 1)))})`;

        if (shade !== color) {
            color = shade;
            section.style.backgroundColor = shade;
        }

        if (best !== current) {
            current = best;
            label.textContent = slides[best].name;
        }
    }

    function frame(time) {
        if (!visible) {
            running = false;
            return;
        }

        const step = Math.min(.05, (time - before) / 1000);
        before = time;

        if (!dragging) {
            if (goal !== null) {
                const gap = goal - offset;
                offset += gap * (1 - Math.exp(-step * 7));

                if (Math.abs(gap) < .6) {
                    offset = goal;
                    goal = null;
                    speed = 0;
                }
            } else {
                const drift = paused || held
                    ? 0 : direction * Math.max(34, width * .085);
                const ease = paused
                    ? 6 : Math.abs(speed) > Math.abs(drift) ? 1.5 : 3;

                speed += (drift - speed) * (1 - Math.exp(-step * ease));
                offset += speed * step;
            }
        }

        draw();
        requestAnimationFrame(frame);
    }

    function start() {
        if (running || !visible) return;
        running = true;
        before = performance.now();
        requestAnimationFrame(frame);
    }

    function push() {
        speed = clamp(speed, -4200, 4200);
        if (Math.abs(speed) > 60) direction = Math.sign(speed);
    }

    function go(way) {
        direction = way;
        goal = (Math.round((goal === null ? offset : goal) / width) + way) * width;
    }

    // swipe and drag
    strip.addEventListener("pointerdown", event => {
        if (event.button) return;
        held = true;
        dragging = false;
        goal = null;
        speed = 0;
        pressX = lastX = event.clientX;
        lastTime = event.timeStamp;
    });

    addEventListener("pointermove", event => {
        if (!held) return;

        if (!dragging && Math.abs(event.clientX - pressX) > 7) {
            dragging = true;
            lastX = event.clientX;
            strip.classList.add("is-held");
            try { strip.setPointerCapture(event.pointerId); } catch { /* gone */ }
        }

        if (dragging) {
            const moved = (lastX - event.clientX) * 1.25;
            const seconds = Math.max(4, event.timeStamp - lastTime) / 1000;
            offset += moved;
            speed = speed * .6 + moved / seconds * .4;
            lastX = event.clientX;
            lastTime = event.timeStamp;
        }
    });

    function release(event) {
        if (!held) return;
        held = false;
        strip.classList.remove("is-held");

        if (dragging) {
            if (event.timeStamp - lastTime > 90) speed = 0;
            speed *= 1.15;
            push();
            setTimeout(() => { dragging = false; });
        }
    }

    addEventListener("pointerup", release);
    addEventListener("pointercancel", release);

    // the end of a drag is not a tap on the slide
    strip.addEventListener("click", event => {
        if (!dragging) return;
        event.preventDefault();
        event.stopPropagation();
    }, true);

    // sideways wheel or touchpad, or Shift + wheel
    strip.addEventListener("wheel", event => {
        const shifted = event.shiftKey && !event.deltaX;
        const amount = shifted ? event.deltaY : event.deltaX;
        if (Math.abs(amount) <= (shifted ? 0 : Math.abs(event.deltaY))) return;

        event.preventDefault();
        goal = null;
        speed += amount * 9;
        push();
    }, { passive: false });

    next.addEventListener("click", () => go(1));
    previous.addEventListener("click", () => go(-1));

    strip.addEventListener("keydown", event => {
        const way = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
        if (!way) return;
        event.preventDefault();
        go(way);
    });

    // tabbing to a slide brings it to the middle
    strip.addEventListener("focusin", event => {
        const index = slides.findIndex(slide => slide.text.contains(event.target));
        if (index < 0 || !event.target.matches(":focus-visible")) return;
        const total = slides.length * width;
        goal = offset + wrap(index * width - offset + total / 2, total) - total / 2;
    });

    strip.addEventListener("scroll", () => { strip.scrollLeft = 0; });

    function showPause() {
        stop.querySelector("path").setAttribute("d", paused
            ? "M5 3l10 6-10 6z" : "M4 3h3v12H4zM11 3h3v12h-3z");
        stop.setAttribute("aria-label", paused ? "Play the slides" : "Pause the slides");
    }

    stop.addEventListener("click", () => {
        paused = !paused;
        showPause();
    });

    strip.classList.add("is-live");
    [previous, stop, next].forEach(button => { button.hidden = false; });
    showPause();

    new ResizeObserver(measure).observe(strip);
    new IntersectionObserver(entries => {
        visible = entries[entries.length - 1].isIntersecting;
        start();
    }, { rootMargin: "120px" }).observe(section);
})();

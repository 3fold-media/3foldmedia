/* Small interactive touches used on every public page.
   - cards lean towards the pointer and carry a soft light under it
   - big buttons pull slightly towards the pointer
   - the 3F mark in each page header follows the pointer, or the scroll on phones
   - on phones, the card in the middle of the screen lights up by itself
   Nothing runs when the visitor asked for reduced motion. */
(() => {
    "use strict";

    const CARDS = [
        ".division-card", ".work-card", ".value-card", ".founder-card",
        ".location-card", ".custom-quote", ".sd-notes > div",
        ".sd-next li > a", ".work-cta", ".contact__form-wrap",
        ".ai-principle"
    ].join(",");

    // big panels only get the light, not the lean
    const FLAT = ".location-card,.custom-quote,.work-cta,.contact__form-wrap";
    const BUTTONS = ".btn--primary, .btn--lg, .work-cta a, .cc-btn";
    const HEROES = ".page-hero, .work-hero";

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(hover: hover) and (pointer: fine)");

    const moving = new Set();
    let running = false;

    // eases every active element towards its goal, then stops by itself
    function step() {
        moving.forEach(item => {
            let left = 0;

            for (const key in item.goal) {
                const gap = item.goal[key] - item.now[key];
                item.now[key] += gap * 0.16;
                left = Math.max(left, Math.abs(gap));
            }

            if (left < 0.01) {
                Object.assign(item.now, item.goal);
                moving.delete(item);
            }

            item.paint(item.now, !moving.has(item));
        });

        running = moving.size > 0;
        if (running) requestAnimationFrame(step);
    }

    function go(item) {
        moving.add(item);
        if (!running) {
            running = true;
            requestAnimationFrame(step);
        }
    }

    const items = new WeakMap();

    function item(element, start, paint) {
        if (!items.has(element)) {
            items.set(element, {
                now: { ...start },
                goal: { ...start },
                paint
            });
        }
        return items.get(element);
    }

    const card = element => item(element, { x: 0, y: 0 }, (now, done) => {
        const flat = !now.x && !now.y;
        element.style.transform = done && flat
            ? ""
            : `perspective(900px) rotateX(${now.x.toFixed(2)}deg) rotateY(${now.y.toFixed(2)}deg)`;
    });

    const button = element => item(element, { x: 0, y: 0 }, now => {
        element.style.translate = now.x || now.y
            ? `${now.x.toFixed(1)}px ${now.y.toFixed(1)}px`
            : "";
    });

    const hero = element => item(element, { x: 0, y: 0 }, now => {
        element.style.setProperty("--tx", now.x.toFixed(3));
        element.style.setProperty("--ty", now.y.toFixed(3));
    });

    let lastCard = null;
    let lastButton = null;

    function set(it, x, y) {
        it.goal.x = x;
        it.goal.y = y;
        go(it);
    }

    function pointer(event) {
        if (event.pointerType !== "mouse" || !fine.matches || reduced.matches) return;

        const target = event.target instanceof Element ? event.target : null;
        const over = target && target.closest(CARDS);
        const press = target && target.closest(BUTTONS);
        const header = target && target.closest(HEROES);

        if (lastCard && lastCard !== over) {
            lastCard.classList.remove("is-lit");
            set(card(lastCard), 0, 0);
        }

        if (over) {
            const box = over.getBoundingClientRect();
            const x = (event.clientX - box.left) / box.width;
            const y = (event.clientY - box.top) / box.height;

            over.classList.add("has-touch", "is-lit");
            over.style.setProperty("--lx", `${(x * 100).toFixed(1)}%`);
            over.style.setProperty("--ly", `${(y * 100).toFixed(1)}%`);

            if (!over.matches(FLAT)) set(card(over), (0.5 - y) * 5, (x - 0.5) * 6);
        }

        if (lastButton && lastButton !== press) set(button(lastButton), 0, 0);

        if (press) {
            const box = press.getBoundingClientRect();
            const now = button(press).now;

            set(
                button(press),
                (event.clientX - now.x - box.left - box.width / 2 + now.x) * 0.16,
                (event.clientY - now.y - box.top - box.height / 2 + now.y) * 0.26
            );
        }

        if (header) {
            const box = header.getBoundingClientRect();
            set(
                hero(header),
                (event.clientX - box.left) / box.width - 0.5,
                (event.clientY - box.top) / box.height - 0.5
            );
        }

        lastCard = over;
        lastButton = press;
    }

    function touchScreens() {
        if (fine.matches || !("IntersectionObserver" in window)) return;

        const middle = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                entry.target.classList.add("has-touch");
                entry.target.classList.toggle("is-lit", entry.isIntersecting);
            });
        }, { rootMargin: "-42% 0px -42% 0px" });

        document.querySelectorAll(CARDS).forEach(element => middle.observe(element));

        const header = document.querySelector(HEROES);

        if (header) {
            addEventListener("scroll", () => {
                const y = Math.min(1, scrollY / header.offsetHeight);
                if (y < 1) set(hero(header), -y * 0.6, y);
            }, { passive: true });
        }
    }

    // contact page: tap pictures, and the message writes itself
    function quickPicks() {
        const form = document.getElementById("contactForm");
        const store = document.getElementById("picks");
        const bubble = document.getElementById("chatPreview");
        const picks = [...document.querySelectorAll(".quick-pick")];

        if (!form || !store || !bubble || !picks.length) return;

        const list = words => words.length < 2
            ? words.join("")
            : `${words.slice(0, -1).join(", ")} and ${words[words.length - 1]}`;

        function write() {
            const words = picks
                .filter(pick => pick.getAttribute("aria-pressed") === "true")
                .map(pick => pick.dataset.words);
            const name = form.elements.name.value.trim();
            const own = form.elements.message.value.trim();
            const need = words.length ? `I need ${list(words)}.` : "";

            store.value = need;

            const text = [name ? `Hi 3FoldMedia, I'm ${name}.` : "Hi 3FoldMedia!", need, own]
                .filter(Boolean).join(" ");

            if (text !== bubble.textContent) bubble.textContent = text;

            const status = form.querySelector(".form__status.is-error");
            if (status) status.textContent = "";
        }

        picks.forEach(pick => pick.addEventListener("click", () => {
            const on = pick.getAttribute("aria-pressed") !== "true";
            pick.setAttribute("aria-pressed", String(on));
            write();
            if (on && !reduced.matches && bubble.animate) {
                bubble.animate(
                    [{ scale: .96 }, { scale: 1.025 }, { scale: 1 }],
                    { duration: 320, easing: "ease-out" }
                );
            }
        }));

        // arriving from a service page: that picture is already chosen
        const asked = new URLSearchParams(location.search).get("service");
        const match = asked && picks.find(pick => pick.dataset.service === asked);
        if (match) {
            match.setAttribute("aria-pressed", "true");
            const notice = document.getElementById("selectionNotice");
            if (notice) notice.style.display = "none";
        }

        form.addEventListener("input", write);
        form.addEventListener("reset", () => {
            picks.forEach(pick => pick.setAttribute("aria-pressed", "false"));
            setTimeout(write);
        });
        write();
    }

    function init() {
        quickPicks();
        if (reduced.matches) return;
        document.documentElement.classList.add("has-touches");
        document.addEventListener("pointermove", pointer, { passive: true });
        document.documentElement.addEventListener("pointerleave", () => {
            if (lastCard) {
                lastCard.classList.remove("is-lit");
                set(card(lastCard), 0, 0);
            }
            if (lastButton) set(button(lastButton), 0, 0);
            lastCard = lastButton = null;
        });
        touchScreens();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init, { once: true });
    } else {
        init();
    }
})();

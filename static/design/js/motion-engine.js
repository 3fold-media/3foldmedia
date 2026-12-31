
(() => {
    "use strict";

    const presets = {
        "fade-up": { opacity: 0, y: 28 },
        "fade-down": { opacity: 0, y: -28 },
        "fade-left": { opacity: 0, x: -28 },
        "fade-right": { opacity: 0, x: 28 },
        "scale-in": { opacity: 0, scale: 0.96 },
        "fade": { opacity: 0 }
    };

    function init() {
        const gsap = window.gsap;

        if (!gsap) return;

        const reduced = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        let seen = new WeakSet();
        let active = new Set();
        let observer = null;
        let frame = 0;

        function number(value, fallback, min, max) {
            if (
                value === undefined ||
                value === "" ||
                !Number.isFinite(Number(value))
            ) {
                return fallback;
            }

            return Math.max(
                min,
                Math.min(max, Number(value))
            );
        }

        function scan() {
            if (reduced.matches || !observer) return;

            document
                .querySelectorAll("[data-motion]")
                .forEach(element => {
                    if (!seen.has(element)) {
                        seen.add(element);
                        observer.observe(element);
                    }
                });
        }

        function setup() {
            observer?.disconnect();
            observer = null;

            active.forEach(tween => tween.revert());
            active.clear();

            seen = new WeakSet();

            if (
                reduced.matches ||
                !("IntersectionObserver" in window)
            ) {
                return;
            }

            observer = new IntersectionObserver(
                entries => {
                    entries.forEach(entry => {
                        if (!entry.isIntersecting) return;

                        const element = entry.target;

                        observer.unobserve(element);

                        const isStagger =
                            element.dataset.motion === "stagger";

                        const preset = isStagger
                            ? presets["fade-up"]
                            : presets[element.dataset.motion];

                        if (!preset) return;

                        if (
                            element.contains(document.activeElement)
                        ) {
                            return;
                        }

                        const targets = isStagger
                            ? [...element.children]
                            : [element];

                        if (!targets.length) return;

                        const tween = gsap.from(targets, {
                            ...preset,

                            duration: number(
                                element.dataset.motionDuration,
                                0.8,
                                0.1,
                                3
                            ),

                            delay: number(
                                element.dataset.motionDelay,
                                0,
                                0,
                                2
                            ),

                            stagger: isStagger
                                ? number(
                                    element.dataset.motionStagger,
                                    0.12,
                                    0,
                                    0.5
                                )
                                : 0,

                            ease: "power3.out",

                            clearProps: "opacity,transform",

                            onComplete() {
                                active.delete(tween);
                            }
                        });

                        active.add(tween);
                    });
                },
                {
                    rootMargin: "0px 0px -8% 0px",
                    threshold: 0
                }
            );

            scan();
        }

        const mutations = new MutationObserver(() => {
            if (frame) return;

            frame = requestAnimationFrame(() => {
                frame = 0;
                scan();
            });
        });

        mutations.observe(document.body, {
            childList: true,
            subtree: true
        });

        reduced.addEventListener("change", setup);

        setup();

        window.ThreeFoldMotion = {
            refresh: scan,
            presets: [
                ...Object.keys(presets),
                "stagger"
            ]
        };
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            init,
            { once: true }
        );
    } else {
        init();
    }
})();

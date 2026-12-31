(() => {
    "use strict";

    function initEcosystem() {

        const cards = document.querySelectorAll(
            ".cc-eco-card"
        );

        const reduced = matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        const pointer = matchMedia(
            "(hover: hover) and (pointer: fine)"
        );

        cards.forEach(card => {

            card.classList.add("has-spotlight");

            card.addEventListener(
                "pointermove",
                event => {

                    if (
                        reduced.matches ||
                        !pointer.matches
                    ) return;

                    const rect =
                        card.getBoundingClientRect();

                    card.style.setProperty(
                        "--mx",
                        `${event.clientX - rect.left}px`
                    );

                    card.style.setProperty(
                        "--my",
                        `${event.clientY - rect.top}px`
                    );

                },
                { passive: true }
            );

        });

    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initEcosystem
        );
    } else {
        initEcosystem();
    }

})();

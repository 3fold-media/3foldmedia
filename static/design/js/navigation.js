
(() => {
    "use strict";

    function initNavigation() {

        const header = document.getElementById("siteHeader");
        const toggle = document.getElementById("navToggle");
        const nav = document.getElementById("primaryNav");

        if (!header || !toggle || !nav) return;

        const mobile = matchMedia("(max-width: 1100px)");

        function updateScroll() {
            header.classList.toggle(
                "cc-nav-scrolled",
                window.scrollY > 24
            );
        }

        function closeMenu() {
            if (toggle.getAttribute("aria-expanded") === "true") {
                toggle.click();
            }
        }

        window.addEventListener(
            "scroll",
            updateScroll,
            { passive: true }
        );

        document.addEventListener("keydown", event => {

            if (
                event.key === "Escape" &&
                toggle.getAttribute("aria-expanded") === "true"
            ) {
                closeMenu();
                toggle.focus();
            }

        });

        document.addEventListener("click", event => {

            if (
                mobile.matches &&
                !header.contains(event.target)
            ) {
                closeMenu();
            }

        });

        mobile.addEventListener("change", () => {
            if (!mobile.matches) {
                closeMenu();
            }
        });

        updateScroll();
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initNavigation
        );
    } else {
        initNavigation();
    }

})();

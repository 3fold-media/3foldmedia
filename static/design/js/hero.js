(() => {
    "use strict";

    const init = () => {

        const hero = document.getElementById("chromaticHero");
        const video = document.getElementById("chromaticVideo");
        const playback = document.getElementById("chromaticPlayback");
        const sound = document.getElementById("chromaticSound");

        if (!hero || !video || !playback || !sound) return;

        const controls = hero.querySelector(".cc-hero__controls");
        const media = hero.querySelector(".cc-hero__media");
        const reduced = matchMedia("(prefers-reduced-motion: reduce)");
        const pointer = matchMedia("(pointer: fine)");

        let userPaused = reduced.matches;
        let visible = true;

        video.muted = true;
        controls.hidden = false;

        function syncControls() {
            playback.textContent = video.paused ? "Play" : "Pause";

            sound.textContent = video.muted ? "Sound off" : "Sound on";

            sound.setAttribute(
                "aria-pressed",
                String(!video.muted)
            );
        }

        async function playVideo() {

            /* the film is only for devices that cannot show the live 3D sphere */
            if (!hero.classList.contains("no-3d")) return;

            if (!video.getAttribute("src")) {
                video.src = video.dataset.src;
            }

            try {
                await video.play();
            } catch {
                userPaused = true;
            }

            syncControls();
        }

        function updatePlayback() {

            if (userPaused || !visible || document.hidden) {
                video.pause();
            } else {
                playVideo();
            }

            syncControls();
        }

        video.addEventListener("playing", () => {
            hero.classList.add("is-video-ready");
            syncControls();
        });

        video.addEventListener("pause", syncControls);
        video.addEventListener("volumechange", syncControls);

        video.addEventListener("error", () => {
            hero.classList.remove("is-video-ready");
            controls.hidden = true;
        });

        playback.addEventListener("click", () => {

            userPaused = !video.paused;

            if (userPaused) {
                video.pause();
            } else {
                playVideo();
            }

            syncControls();
        });

        sound.addEventListener("click", () => {
            video.muted = !video.muted;
            syncControls();
        });

        document.addEventListener(
            "visibilitychange",
            updatePlayback
        );

        reduced.addEventListener("change", () => {

            if (reduced.matches) {
                userPaused = true;
                video.pause();
                media.style.transform = "";
            }

            syncControls();
        });

        if ("IntersectionObserver" in window) {

            const observer = new IntersectionObserver(
                ([entry]) => {
                    visible = entry.isIntersecting;
                    updatePlayback();
                },
                { threshold: 0.1 }
            );

            observer.observe(hero);

        } else {
            updatePlayback();
        }

        window.addEventListener("load", updatePlayback);

        // Cinematic entrance

        if (window.gsap && !reduced.matches) {

            gsap.fromTo(
                hero.querySelectorAll(
                    ".cc-hero__eyebrow, .cc-hero__title, " +
                    ".cc-hero__description, .cc-hero__actions, " +
                    ".cc-hero__location"
                ),
                {
                    opacity: 0,
                    y: 24
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1.1,
                    stagger: 0.13,
                    ease: "power3.out"
                }
            );

        }

        // Subtle desktop parallax

        hero.addEventListener("pointermove", event => {

            if (
                !pointer.matches ||
                reduced.matches ||
                !window.gsap ||
                event.pointerType === "touch"
            ) return;

            const bounds = hero.getBoundingClientRect();

            const x = (
                (event.clientX - bounds.left) /
                bounds.width - 0.5
            ) * 14;

            const y = (
                (event.clientY - bounds.top) /
                bounds.height - 0.5
            ) * 10;

            gsap.to(media, {
                x,
                y,
                scale: 1.035,
                duration: 0.8,
                overwrite: "auto",
                ease: "power2.out"
            });

        });

        hero.addEventListener("pointerleave", () => {

            if (!window.gsap || reduced.matches) return;

            gsap.to(media, {
                x: 0,
                y: 0,
                duration: 0.8,
                overwrite: "auto"
            });

        });

        syncControls();

    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }

})();

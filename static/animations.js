
document.addEventListener("DOMContentLoaded", () => {

    // Respect accessibility preferences.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    // Keep the website functional if GSAP fails to load.
    if (typeof gsap === "undefined") {
        return;
    }

    // Cinematic hero image entrance.
    const heroImage = document.querySelector(".hero__image");

    if (heroImage) {
        gsap.fromTo(
            heroImage,
            {
                opacity: 0,
                scale: 0.96
            },
            {
                opacity: 1,
                scale: 1,
                duration: 1.4,
                ease: "power3.out",
                clearProps: "opacity,transform"
            }
        );
    }

});

// Cinematic hero video management

document.addEventListener("DOMContentLoaded", () => {

    const video = document.querySelector(".hero__video");

    if (!video) return;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    video.muted = true;

    video.addEventListener("playing", () => {
        if (!reducedMotion.matches) {
            video.classList.add("is-playing");
        }
    });

    video.addEventListener("error", () => {
        video.classList.remove("is-playing");
    });

    function updatePlayback() {
        if (reducedMotion.matches) {
            video.pause();
            video.classList.remove("is-playing");
        } else {
            video.play().catch(() => {
                video.classList.remove("is-playing");
            });
        }
    }

    reducedMotion.addEventListener("change", updatePlayback);

    updatePlayback();

});

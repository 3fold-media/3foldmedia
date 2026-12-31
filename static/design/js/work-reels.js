/* Work page: swipe a brand picture from right to left and its reel plays, swipe back and it stops.
   The button does the same without a swipe. A film is only downloaded once someone swipes to it. */
(() => {
    "use strict";

    const all = [];

    document.querySelectorAll(".work-strip").forEach(strip => {
        const box = strip.parentElement;
        const video = strip.querySelector("video");
        const button = box.parentElement.querySelector(".work-play");
        const word = button.lastElementChild;
        const icon = button.querySelector("path");
        const PLAY = "M4 2.200v11.600L13.500 8z";
        const PAUSE = "M4 2.500h3v11H4zM9 2.500h3v11H9z";
        const reel = { stop: () => video.pause() };
        let open = false, wanted = false;

        const load = () => {
            if (video.src) return;
            video.poster = video.dataset.poster;
            video.src = video.dataset.src;
        };

        const label = () => {
            const silent = open && video.muted && !video.paused;
            word.textContent = !open ? (matchMedia("(hover: hover)").matches ? "Play the reel" : "Swipe to play")
                : silent ? "Tap for sound" : video.paused ? "Play" : "Pause";
            video.parentElement.classList.toggle("is-silent", silent);
            icon.setAttribute("d", open && !silent && !video.paused ? PAUSE : PLAY);
        };

        const play = () => {
            load();
            wanted = true;
            all.forEach(other => { if (other !== reel) other.stop(); });
            video.muted = false;
            video.play().catch(error => {
                // some browsers only allow sound after a tap, so it starts silent and offers the sound
                if (!wanted || !error || error.name !== "NotAllowedError") return;
                video.muted = true;
                video.play().catch(() => {});
            });
        };

        const look = () => {
            const share = strip.scrollLeft / Math.max(1, strip.clientWidth);
            if (share > .06) load();
            const now = open ? share > .4 : share > .6;
            if (now === open) return;
            open = now;
            box.classList.toggle("is-reel", open);
            if (open) play();
            else { wanted = false; video.pause(); video.currentTime = 0; }
            label();
        };

        const press = () => {
            if (!open) { play(); strip.scrollTo({ left: strip.clientWidth, behavior: "smooth" }); }
            else if (video.muted && !video.paused) { video.muted = false; }
            else if (video.paused) play();
            else { wanted = false; video.pause(); }
            label();
        };

        strip.addEventListener("scroll", look, { passive: true });
        button.addEventListener("click", press);
        video.addEventListener("click", press);
        ["play", "pause", "volumechange"].forEach(name => video.addEventListener(name, label));
        video.addEventListener("ended", () => { strip.scrollTo({ left: 0, behavior: "smooth" }); });

        // keep the strip on the same picture when the phone is turned
        new ResizeObserver(() => { if (open) strip.scrollLeft = strip.clientWidth; }).observe(strip);

        // out of sight means out of mind: scrolling on stops the reel
        new IntersectionObserver(([entry]) => {
            if (open && !entry.isIntersecting && !video.paused) { wanted = false; video.pause(); }
        }, { threshold: .15 }).observe(box);

        label();
        all.push(reel);
    });
})();

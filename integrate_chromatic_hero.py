
from pathlib import Path
from datetime import datetime
import shutil
import re

ROOT = Path(__file__).resolve().parent

INDEX = ROOT / "templates" / "index.html"
BASE = ROOT / "templates" / "base.html"

CSS = ROOT / "static" / "design" / "css" / "hero.css"
JS = ROOT / "static" / "design" / "js" / "hero.js"

IMAGE = ROOT / "static/Assets/Images/Chromatic/chromatic-hero.webp"
VIDEO_DIR = ROOT / "static/Assets/Videos/Chromatic"
VIDEO = VIDEO_DIR / "chromatic-hero.mp4"

# ==========================================
# VALIDATION
# ==========================================

if not IMAGE.is_file():
    raise SystemExit("ERROR: Hero WebP image missing.")

video_matches = [
    p for p in VIDEO_DIR.iterdir()
    if p.name.lower() == "chromatic-hero.mp4"
]

if len(video_matches) != 1:
    raise SystemExit("ERROR: Expected exactly one hero video.")

index = INDEX.read_text(encoding="utf-8")
base = BASE.read_text(encoding="utf-8")

if 'id="chromaticHero"' in index:
    raise SystemExit("Hero already integrated.")

if CSS.exists() or JS.exists():
    raise SystemExit("Hero CSS or JS already exists. Inspect before continuing.")

pattern = r'<section class="hero">.*?</section>'

if len(re.findall(pattern, index, flags=re.S)) != 1:
    raise SystemExit("ERROR: Original hero section not uniquely identified.")

if base.count("</head>") != 1 or base.count("</body>") != 1:
    raise SystemExit("ERROR: Unexpected base template structure.")

# ==========================================
# NEW HERO HTML
# ==========================================

hero = """
<section class="cc-hero" id="chromaticHero"
         aria-labelledby="chromaticTitle">

    <div class="cc-hero__media" aria-hidden="true">

        <img
            class="cc-hero__poster"
            src="{{ url_for('static', filename='Assets/Images/Chromatic/chromatic-hero.webp') }}"
            alt=""
            fetchpriority="high"
        >

        <video
            id="chromaticVideo"
            class="cc-hero__video"
            muted
            loop
            playsinline
            preload="none"
            poster="{{ url_for('static', filename='Assets/Images/Chromatic/chromatic-hero.webp') }}"
            data-src="{{ url_for('static', filename='Assets/Videos/Chromatic/chromatic-hero.mp4') }}"
            disablepictureinpicture
        ></video>

    </div>

    <div class="cc-hero__overlay"></div>

    <div class="cc-container cc-hero__inner">

        <div class="cc-hero__content">

            <div class="cc-hero__eyebrow cc-label">
                <span class="cc-hero__indicator"></span>
                Independent creative &amp; technology studio
            </div>

            <h1 class="cc-hero__title cc-display"
                id="chromaticTitle">

                We don't<br>
                follow the fold.<br>

                <span class="cc-spectrum-text cc-animated-spectrum">
                    We redefine it.
                </span>

            </h1>

            <p class="cc-hero__description">
                Strategy, creativity and technology.
                Folded into extraordinary digital experiences
                for ambitious brands.
            </p>

            <div class="cc-cluster cc-hero__actions">

                <a class="cc-button cc-button--primary"
                   href="{{ url_for('contact') }}">
                    Start a project
                    <span aria-hidden="true">&#8599;</span>
                </a>

                <a class="cc-button cc-button--outline"
                   href="{{ url_for('work') }}">
                    Explore our work
                </a>

            </div>

            <div class="cc-hero__location cc-label">
                Ajman, UAE / Est. 2026
            </div>

        </div>

        <div class="cc-hero__bottom">

            <div class="cc-hero__stats">

                <div class="cc-hero__stat">
                    <strong>09</strong>
                    <span>Service divisions</span>
                </div>

                <div class="cc-hero__stat">
                    <strong>03</strong>
                    <span>Founders</span>
                </div>

                <div class="cc-hero__stat">
                    <strong>01</strong>
                    <span>Unified vision</span>
                </div>

            </div>

            <div class="cc-hero__controls" hidden>

                <button type="button"
                        id="chromaticPlayback"
                        class="cc-hero__control">
                    Play
                </button>

                <button type="button"
                        id="chromaticSound"
                        class="cc-hero__control"
                        aria-pressed="false">
                    Sound off
                </button>

            </div>

        </div>

        <p class="cc-hero__signature cc-label">
            The Chromatic Paradox / 001
        </p>

    </div>

</section>
"""

# ==========================================
# HERO CSS
# ==========================================

css = """
/* CHROMATIC CINEMA — SIGNATURE HERO */

.cc-hero {
    position: relative;
    isolation: isolate;
    display: flex;
    min-height: 820px;
    min-height: max(820px, 100svh);
    overflow: hidden;
    background: #09090f;
    color: #f5f3ef;
}

.cc-hero__media,
.cc-hero__overlay {
    position: absolute;
    inset: 0;
    pointer-events: none;
}

.cc-hero__media {
    z-index: -3;
    transform: scale(1.035);
}

.cc-hero__poster,
.cc-hero__video {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
}

.cc-hero__video {
    opacity: 0;
    transition: opacity 800ms ease;
}

.cc-hero.is-video-ready .cc-hero__video {
    opacity: 1;
}

.cc-hero__overlay {
    z-index: -2;
    background:
        linear-gradient(
            90deg,
            rgba(9,9,15,.98) 0%,
            rgba(9,9,15,.88) 27%,
            rgba(9,9,15,.48) 48%,
            transparent 78%
        ),
        linear-gradient(
            0deg,
            #09090f 0%,
            transparent 30%
        );
}

.cc-hero__inner {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-width: 0;
    padding-top: 140px;
    padding-bottom: 38px;
}

.cc-hero__content {
    position: relative;
    max-width: 850px;
    margin-block: auto;
    padding-block: 48px;
}

.cc-hero__eyebrow {
    display: flex;
    align-items: center;
    gap: 12px;
    color: #c4b5fd;
    margin-bottom: 28px;
}

.cc-hero__indicator {
    width: 8px;
    height: 8px;
    flex-shrink: 0;
    border-radius: 50%;
    background: #b9ff39;
    box-shadow: 0 0 18px #b9ff3970;
}

.cc-hero__title {
    margin: 0 0 30px;
    font-size: clamp(3rem, 6.1vw, 6.5rem);
    line-height: 1.02;
    letter-spacing: -.065em;
    color: #f5f3ef;
}

.cc-hero__description {
    max-width: 490px;
    color: #c4c4ce;
    font-size: clamp(1rem, 1.5vw, 1.15rem);
    line-height: 1.8;
    margin-bottom: 32px;
}

.cc-hero__actions {
    margin-bottom: 32px;
}

.cc-hero__location {
    color: #a1a1aa;
}

.cc-hero__bottom {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 24px;
    padding-top: 28px;
    border-top: 1px solid rgba(255,255,255,.15);
}

.cc-hero__stats {
    display: flex;
    flex-wrap: wrap;
    gap: clamp(24px, 5vw, 72px);
}

.cc-hero__stat {
    display: flex;
    flex-direction: column;
    gap: 5px;
}

.cc-hero__stat strong {
    font-family: var(--cc-font-display);
    font-size: clamp(2rem, 3vw, 3.5rem);
    font-weight: 600;
    letter-spacing: -.06em;
    line-height: 1;
    color: #f5f3ef;
}

.cc-hero__stat span {
    font-size: .8rem;
    color: #a1a1aa;
}

.cc-hero__controls {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
}

.cc-hero__controls[hidden] {
    display: none;
}

.cc-hero__control {
    min-height: 44px;
    padding: 10px 18px;
    border: 1px solid rgba(255,255,255,.22);
    border-radius: 999px;
    background: rgba(20,20,30,.8);
    backdrop-filter: blur(16px);
    color: #f5f3ef;
    font: inherit;
    font-size: .8rem;
    cursor: pointer;
}

.cc-hero__control:hover {
    border-color: #c4b5fd;
}

.cc-hero__control:focus-visible {
    outline: 3px solid #c4b5fd;
    outline-offset: 4px;
}

.cc-hero__signature {
    margin-top: 26px;
    color: #a1a1aa;
    font-size: .65rem;
}

/* TABLETS */

@media (max-width: 1024px) {

    .cc-hero__title {
        font-size: clamp(3rem, 7.5vw, 5.5rem);
    }

    .cc-hero__poster,
    .cc-hero__video {
        object-position: 65% center;
    }
}

/* MOBILE */

@media (max-width: 640px) {

    .cc-hero {
        min-height: auto;
    }

    .cc-hero__inner {
        padding-top: 320px;
        padding-bottom: 32px;
    }

    .cc-hero__media {
        height: 400px;
        bottom: auto;
        transform: none;
    }

    .cc-hero__poster,
    .cc-hero__video {
        object-position: 80% center;
    }

    .cc-hero__overlay {
        background: linear-gradient(
            180deg,
            rgba(9,9,15,.15) 0,
            rgba(9,9,15,.05) 170px,
            #09090f 390px
        );
    }

    .cc-hero__content {
        padding-block: 0 36px;
    }

    .cc-hero__title {
        font-size: clamp(2.5rem, 9.8vw, 4rem);
    }

    .cc-hero__eyebrow {
        font-size: .65rem;
        margin-bottom: 20px;
    }

    .cc-hero__actions {
        align-items: stretch;
        flex-direction: column;
    }

    .cc-hero__actions .cc-button {
        width: 100%;
        box-sizing: border-box;
    }

    .cc-hero__stats {
        width: 100%;
        display: grid;
        grid-template-columns: repeat(3, minmax(0,1fr));
        gap: 12px;
    }

    .cc-hero__stat span {
        font-size: .72rem;
    }
}

/* ACCESSIBILITY */

@media (prefers-reduced-motion: reduce) {

    .cc-hero__media {
        transform: none !important;
    }

    .cc-hero__video {
        transition: none;
    }

    .cc-hero__title .cc-animated-spectrum {
        animation: none;
    }
}
"""

# ==========================================
# HERO JAVASCRIPT
# ==========================================

js = """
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
"""

# ==========================================
# PREPARE TEMPLATE CHANGES
# ==========================================

new_index = re.sub(
    pattern,
    lambda match: hero.strip(),
    index,
    count=1,
    flags=re.S
)

new_base = base.replace(
    "</head>",
    """
  <!-- Chromatic Cinema Hero -->
  {% if request.endpoint == 'home' %}
  <link rel="stylesheet"
        href="{{ url_for('static', filename='design/css/hero.css') }}">
  {% endif %}

</head>""",
    1
)

new_base = new_base.replace(
    "</body>",
    """
  {% if request.endpoint == 'home' %}
  <script defer
          src="{{ url_for('static', filename='design/js/hero.js') }}">
  </script>
  {% endif %}

</body>""",
    1
)

# Remove duplicate viewport metadata

new_base = new_base.replace(
    '  <meta name="viewport" content="width=device-width, initial-scale=1.0">\\n',
    "",
    1
)

new_base = new_base.replace(
    'content="#05080E"',
    'content="#09090F"',
    1
)

# ==========================================
# BACKUP
# ==========================================

backup = ROOT / "backups" / (
    "chromatic-hero-" +
    datetime.now().strftime("%Y%m%d-%H%M%S")
)

backup.mkdir(parents=True, exist_ok=False)

shutil.copy2(INDEX, backup / "index.html")
shutil.copy2(BASE, backup / "base.html")

# Normalize video filename for Linux hosting

original_video = video_matches[0]

if original_video.name != VIDEO.name:

    temporary = VIDEO_DIR / "chromatic-rename-temp.mp4"

    if temporary.exists():
        raise SystemExit("ERROR: Temporary video already exists.")

    original_video.rename(temporary)
    temporary.rename(VIDEO)

    print("FIXED: Video filename capitalization")

# ==========================================
# APPLY CHANGES
# ==========================================

CSS.parent.mkdir(parents=True, exist_ok=True)
JS.parent.mkdir(parents=True, exist_ok=True)

CSS.write_text(css.strip() + "\\n", encoding="utf-8")
JS.write_text(js.strip() + "\\n", encoding="utf-8")

INDEX.write_text(new_index, encoding="utf-8")
BASE.write_text(new_base, encoding="utf-8")

print()
print("====================================")
print("CHROMATIC HERO INTEGRATED")
print("====================================")
print("UPDATED: templates/index.html")
print("UPDATED: templates/base.html")
print("CREATED: static/design/css/hero.css")
print("CREATED: static/design/js/hero.js")
print(f"BACKUP: {backup.relative_to(ROOT)}")
print("====================================")


from pathlib import Path
from datetime import datetime
import shutil
import re

ROOT = Path(__file__).resolve().parent

INDEX = ROOT / "templates/index.html"
BASE = ROOT / "templates/base.html"
CSS = ROOT / "static/design/css/homepage.css"
JS = ROOT / "static/design/js/homepage.js"

index = INDEX.read_text(encoding="utf-8")
base = BASE.read_text(encoding="utf-8")

# ==========================================
# VALIDATION
# ==========================================

if 'id="chromaticHero"' not in index:
    raise SystemExit("ERROR: Chromatic hero not found.")

if 'class="cc-ecosystem"' in index:
    raise SystemExit("ERROR: Ecosystem already integrated.")

for path in (CSS, JS):
    if path.exists() and path.read_text(
        encoding="utf-8"
    ).strip():
        raise SystemExit(
            f"ERROR: {path.name} is not empty."
        )

pattern = (
    r'<section\s+class="section"\s+'
    r'id="services-preview">.*?</section>'
)

if len(re.findall(pattern, index, re.S)) != 1:
    raise SystemExit(
        "ERROR: Services section not uniquely identified."
    )

assets = [
    "branding-design",
    "web-development",
    "social-media",
    "paid-advertising",
    "video-editing",
    "seo",
    "ai-automation"
]

for slug in assets:
    path = ROOT / (
        f"static/Assets/Images/Services/{slug}.webp"
    )

    if not path.is_file():
        raise SystemExit(f"ERROR: Missing {path.name}")

if base.count("</head>") != 1:
    raise SystemExit("ERROR: Unexpected head structure.")

if base.count("</body>") != 1:
    raise SystemExit("ERROR: Unexpected body structure.")

# ==========================================
# SERVICES ECOSYSTEM
# ==========================================

html = """
<section class="cc-ecosystem"
         id="services-preview"
         aria-labelledby="ecosystemTitle">

    <div class="cc-container">

        <header class="cc-eco-header">

            <div>
                <p class="cc-label cc-eco-kicker">
                    <span></span>
                    02 / The creative ecosystem
                </p>

                <h2 class="cc-heading"
                    id="ecosystemTitle">
                    Nine disciplines.<br>
                    Endless possibilities.
                </h2>
            </div>

            <div class="cc-eco-intro">
                <p>
                    Everything your brand needs to move
                    forward. Connected by one strategy,
                    delivered by one integrated team.
                </p>

                <a href="{{ url_for('services') }}"
                   class="cc-eco-textlink">
                    Explore all services
                    <span aria-hidden="true">&#8599;</span>
                </a>
            </div>

        </header>

        {% set divisions = [

            (
                "branding-design",
                "Identity",
                "Branding & Design",
                "Create a brand that is unmistakably yours.",
                true
            ),

            (
                "web-development",
                "Digital",
                "Web Development",
                "Digital experiences built to perform.",
                true
            ),

            (
                "social-media",
                "Connection",
                "Social Media Management",
                "Turn attention into meaningful connections.",
                true
            ),

            (
                "paid-advertising",
                "Reach",
                "Paid Advertising",
                "Reach the right people with the right message.",
                true
            ),

            (
                "video-editing",
                "Motion",
                "Creative & Content Production",
                "Stories designed to make people stop and look.",
                true
            ),

            (
                "seo",
                "Discovery",
                "SEO & Organic Growth",
                "Become easier to find and harder to ignore.",
                true
            ),

            (
                "lead-generation",
                "Conversion",
                "Lead Generation & Sales",
                "Build a repeatable customer acquisition system.",
                false
            ),

            (
                "analytics",
                "Intelligence",
                "Analytics & Business Intelligence",
                "Turn complex data into confident decisions.",
                false
            ),

            (
                "ai-automation",
                "The future",
                "AI & Business Automation",
                "Build smarter workflows and more efficient businesses.",
                true
            )

        ] %}

        <ul class="cc-eco-grid">

            {% for slug, category, title, description, has_image in divisions %}

            <li class="cc-eco-item cc-eco-{{ slug }}">

                <a class="cc-eco-card"
                   href="{{ url_for('services') }}#{{ slug }}">

                    <div class="cc-eco-card__top">

                        <span class="cc-eco-card__number">
                            {{ "%02d"|format(loop.index) }}
                            / {{ category }}
                        </span>

                        <span class="cc-eco-card__arrow"
                              aria-hidden="true">
                            &#8599;
                        </span>

                    </div>

                    <div class="cc-eco-card__visual"
                         aria-hidden="true">

                        {% if has_image %}

                        <img
                            src="{{ url_for('static', filename='Assets/Images/Services/' ~ slug ~ '.webp') }}"
                            alt=""
                            loading="lazy"
                            decoding="async"
                        >

                        {% elif slug == "lead-generation" %}

                        <svg viewBox="0 0 320 200"
                             class="cc-eco-graphic">

                            <g fill="none"
                               stroke="currentColor"
                               stroke-width="1.5">

                                <circle cx="160" cy="100" r="78"
                                        opacity=".18"/>
                                <circle cx="160" cy="100" r="58"
                                        opacity=".35"/>
                                <circle cx="160" cy="100" r="38"
                                        opacity=".6"/>
                                <circle cx="160" cy="100" r="18"/>

                                <path d="M20 100H140"/>
                                <path d="M280 100H180"/>
                                <path d="M160 10V80"/>
                                <path d="M160 190V120"/>

                            </g>

                            <g fill="currentColor">
                                <circle cx="160" cy="100" r="8"/>
                                <circle cx="70" cy="100" r="5"/>
                                <circle cx="250" cy="100" r="5"/>
                                <circle cx="160" cy="42" r="5"/>
                                <circle cx="160" cy="158" r="5"/>
                            </g>

                        </svg>

                        {% else %}

                        <svg viewBox="0 0 320 200"
                             class="cc-eco-graphic">

                            <g fill="none"
                               stroke="currentColor"
                               opacity=".2">

                                <path d="M30 40H290"/>
                                <path d="M30 80H290"/>
                                <path d="M30 120H290"/>
                                <path d="M30 160H290"/>

                            </g>

                            <g fill="currentColor">

                                <rect x="45" y="120"
                                      width="30" height="45"
                                      rx="5" opacity=".3"/>

                                <rect x="95" y="90"
                                      width="30" height="75"
                                      rx="5" opacity=".45"/>

                                <rect x="145" y="105"
                                      width="30" height="60"
                                      rx="5" opacity=".6"/>

                                <rect x="195" y="65"
                                      width="30" height="100"
                                      rx="5" opacity=".8"/>

                                <rect x="245" y="30"
                                      width="30" height="135"
                                      rx="5"/>

                            </g>

                            <path d="M60 100L110 70L160 85L210 45L260 10"
                                  stroke="currentColor"
                                  stroke-width="3"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                  fill="none"/>

                        </svg>

                        {% endif %}

                    </div>

                    <div class="cc-eco-card__body">

                        <h3>{{ title }}</h3>

                        <p>{{ description }}</p>

                        <span class="cc-eco-card__link">
                            Explore division
                            <span aria-hidden="true">&#8594;</span>
                        </span>

                    </div>

                </a>

            </li>

            {% endfor %}

        </ul>

        <footer class="cc-eco-footer">

            <p>
                Nine specialist divisions.
                One connected growth system.
            </p>

            <a href="{{ url_for('contact') }}"
               class="cc-eco-cta">
                Build your custom solution
                <span aria-hidden="true">&#8599;</span>
            </a>

        </footer>

    </div>

</section>
"""

# ==========================================
# HOMEPAGE STYLESHEET
# ==========================================

css = """
/* ========================================
   CHROMATIC CINEMA — CREATIVE ECOSYSTEM
   ======================================== */

.cc-ecosystem {
    background: #f5f3ef;
    color: #141419;
    padding-block: clamp(72px, 9vw, 140px);
    overflow: clip;
    scroll-margin-top: 100px;
}

.cc-ecosystem *,
.cc-ecosystem *::before,
.cc-ecosystem *::after {
    box-sizing: border-box;
}

.cc-eco-header {
    display: grid;
    grid-template-columns: 1.5fr 1fr;
    align-items: end;
    gap: clamp(24px, 5vw, 80px);
    margin-bottom: 56px;
}

.cc-eco-kicker {
    display: flex;
    align-items: center;
    gap: 10px;
    color: #62626c;
    margin-bottom: 24px;
}

.cc-eco-kicker span {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #854dff;
}

.cc-eco-header h2 {
    color: #141419;
    font-size: clamp(2.6rem, 5.2vw, 5.4rem);
    line-height: 1.02;
    margin: 0;
}

.cc-eco-intro p {
    color: #62626c;
    font-size: 1.05rem;
    line-height: 1.8;
    max-width: 420px;
    margin-bottom: 20px;
}

.cc-eco-textlink {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    color: #141419;
    font-weight: 600;
    text-decoration: none;
    border-bottom: 1px solid #141419;
    padding-bottom: 5px;
}

/* BENTO GRID */

.cc-eco-grid {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: 18px;
    list-style: none;
    margin: 0;
    padding: 0;
}

.cc-eco-item {
    grid-column: span 4;
    min-width: 0;
    display: flex;
}

.cc-eco-branding-design {
    --eco-accent: #ff5470;
    grid-column: span 7;
}

.cc-eco-web-development {
    --eco-accent: #2563eb;
    grid-column: span 5;
}

.cc-eco-social-media {
    --eco-accent: #f472b6;
}

.cc-eco-paid-advertising {
    --eco-accent: #ff6534;
}

.cc-eco-video-editing {
    --eco-accent: #854dff;
}

.cc-eco-seo {
    --eco-accent: #b9ff39;
}

.cc-eco-lead-generation {
    --eco-accent: #ffb547;
}

.cc-eco-analytics {
    --eco-accent: #5eead4;
}

.cc-eco-ai-automation {
    --eco-accent: #c4b5fd;
    grid-column: span 12;
}

/* SERVICE CARD */

.cc-eco-card {
    position: relative;
    isolation: isolate;
    display: flex;
    flex-direction: column;
    width: 100%;
    min-width: 0;
    min-height: 360px;
    overflow: hidden;
    border-radius: 24px;
    background: #111118;
    border: 1px solid #ffffff14;
    color: #f5f3ef;
    text-decoration: none;

    transition:
        transform 350ms ease,
        box-shadow 350ms ease,
        border-color 350ms ease;
}

.cc-eco-card:hover {
    color: #f5f3ef;
}

.cc-eco-card__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 22px 24px 0;
    position: relative;
    z-index: 2;
}

.cc-eco-card__number {
    color: var(--eco-accent);
    font-family: var(--cc-font-mono);
    font-size: .72rem;
    letter-spacing: .08em;
    text-transform: uppercase;
}

.cc-eco-card__arrow {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--eco-accent);
    color: #141419;
    font-size: 1.3rem;
    transition: transform 350ms ease;
}

/* VISUAL AREA */

.cc-eco-card__visual {
    position: relative;
    height: 200px;
    margin-top: 12px;
    overflow: hidden;
}

.cc-eco-card__visual::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
        0deg,
        #111118,
        transparent 40%
    );
    pointer-events: none;
}

.cc-eco-card__visual img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    transition: transform 700ms ease;
}

.cc-eco-graphic {
    display: block;
    width: 100%;
    height: 100%;
    color: var(--eco-accent);
    padding: 12px;
    transition: transform 700ms ease;
}

/* CARD COPY */

.cc-eco-card__body {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    flex: 1;
    padding: 10px 24px 26px;
}

.cc-eco-card__body h3 {
    font-family: var(--cc-font-display);
    font-size: clamp(1.3rem, 2.2vw, 2rem);
    font-weight: 600;
    line-height: 1.15;
    letter-spacing: -.035em;
    color: #f5f3ef;
    margin: 0 0 12px;
}

.cc-eco-card__body p {
    font-size: .9rem;
    line-height: 1.7;
    color: #b5b5c0;
    margin: 0 0 20px;
}

.cc-eco-card__link {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    margin-top: auto;
    color: var(--eco-accent);
    font-size: .8rem;
    font-weight: 600;
}

/* FEATURED CARDS */

.cc-eco-branding-design .cc-eco-card__visual,
.cc-eco-web-development .cc-eco-card__visual {
    height: 270px;
}

.cc-eco-branding-design h3,
.cc-eco-web-development h3 {
    font-size: clamp(1.6rem, 3vw, 2.8rem);
}

.cc-eco-ai-automation .cc-eco-card {
    display: grid;
    grid-template-columns: 1fr 1.2fr;
    grid-template-rows: auto 1fr;
    min-height: 340px;
}

.cc-eco-ai-automation .cc-eco-card__top {
    grid-column: 1 / -1;
}

.cc-eco-ai-automation .cc-eco-card__visual {
    grid-column: 2;
    grid-row: 2;
    height: 100%;
    min-height: 260px;
    margin: 0;
}

.cc-eco-ai-automation .cc-eco-card__body {
    grid-column: 1;
    grid-row: 2;
    justify-content: center;
    padding: 32px;
}

.cc-eco-ai-automation h3 {
    font-size: clamp(2rem, 4vw, 4rem);
}

.cc-eco-ai-automation .cc-eco-card__link {
    margin-top: 12px;
}

.cc-eco-ai-automation .cc-eco-card__visual::after {
    background: linear-gradient(
        90deg,
        #111118,
        transparent 45%
    );
}

/* INTERACTIONS */

@media (hover: hover) and (pointer: fine) {

    .cc-eco-card:hover {
        transform: translateY(-6px);
        border-color: var(--eco-accent);
        box-shadow: 0 20px 40px #14141920;
    }

    .cc-eco-card:hover img,
    .cc-eco-card:hover .cc-eco-graphic {
        transform: scale(1.055);
    }

    .cc-eco-card:hover .cc-eco-card__arrow {
        transform: rotate(12deg);
    }

    .cc-eco-card.has-spotlight::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 1;
        pointer-events: none;
        opacity: 0;
        background: radial-gradient(
            300px circle at var(--mx, 50%) var(--my, 50%),
            #ffffff12,
            transparent 80%
        );
        transition: opacity 300ms ease;
    }

    .cc-eco-card.has-spotlight:hover::before {
        opacity: 1;
    }
}

.cc-ecosystem a:focus-visible {
    outline: 3px solid #6335db;
    outline-offset: 4px;
}

/* SECTION FOOTER */

.cc-eco-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 24px;
    padding-top: 40px;
}

.cc-eco-footer p {
    color: #62626c;
    font-size: .9rem;
    margin: 0;
}

.cc-eco-cta {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 14px;
    min-height: 54px;
    padding: 14px 24px;
    background: #141419;
    color: #f5f3ef;
    border-radius: 100px;
    text-decoration: none;
    font-weight: 600;
    font-size: .9rem;
}

.cc-eco-cta:hover {
    background: #6335db;
    color: #fff;
}

/* TABLETS */

@media (max-width: 1024px) {

    .cc-eco-header {
        grid-template-columns: 1fr;
        gap: 24px;
    }

    .cc-eco-item {
        grid-column: span 6;
    }

    .cc-eco-ai-automation {
        grid-column: span 12;
    }

    .cc-eco-branding-design .cc-eco-card__visual,
    .cc-eco-web-development .cc-eco-card__visual {
        height: 220px;
    }
}

/* PHONES */

@media (max-width: 640px) {

    .cc-ecosystem {
        padding-block: 64px;
    }

    .cc-eco-header {
        margin-bottom: 32px;
    }

    .cc-eco-header h2 {
        font-size: clamp(2rem, 9vw, 3.5rem);
    }

    .cc-eco-grid {
        grid-template-columns: minmax(0, 1fr);
        gap: 16px;
    }

    .cc-eco-item {
        grid-column: 1 / -1;
    }

    .cc-eco-card {
        border-radius: 20px;
        min-height: 0;
    }

    .cc-eco-card__top {
        padding: 18px 20px 0;
    }

    .cc-eco-card__visual,
    .cc-eco-branding-design .cc-eco-card__visual,
    .cc-eco-web-development .cc-eco-card__visual {
        height: 190px;
    }

    .cc-eco-card__body {
        padding: 12px 20px 24px;
    }

    .cc-eco-card__body h3 {
        font-size: 1.6rem;
    }

    .cc-eco-ai-automation .cc-eco-card {
        display: flex;
        min-height: 0;
    }

    .cc-eco-ai-automation .cc-eco-card__visual {
        height: 190px;
        min-height: 0;
        margin-top: 12px;
    }

    .cc-eco-ai-automation .cc-eco-card__visual::after {
        background: linear-gradient(
            0deg,
            #111118,
            transparent 40%
        );
    }

    .cc-eco-ai-automation .cc-eco-card__body {
        padding: 12px 20px 24px;
    }

    .cc-eco-footer {
        align-items: stretch;
        flex-direction: column;
    }

    .cc-eco-cta {
        width: 100%;
        text-align: center;
    }
}

/* ACCESSIBILITY */

@media (prefers-reduced-motion: reduce) {

    .cc-eco-card,
    .cc-eco-card *,
    .cc-eco-card::before {
        transition: none !important;
        animation: none !important;
        transform: none !important;
    }

    .cc-eco-card::before {
        display: none;
    }
}
"""

# ==========================================
# HOMEPAGE JAVASCRIPT
# ==========================================

js = """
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
"""

# ==========================================
# PREPARE CHANGES
# ==========================================

new_index = re.sub(
    pattern,
    lambda match: html.strip(),
    index,
    count=1,
    flags=re.S
)

new_base = base

if "design/css/homepage.css" not in new_base:

    new_base = new_base.replace(
        "</head>",
        """
  {% if request.endpoint == 'home' %}
  <link rel="stylesheet"
        href="{{ url_for('static', filename='design/css/homepage.css') }}">
  {% endif %}
</head>""",
        1
    )

if "design/js/homepage.js" not in new_base:

    new_base = new_base.replace(
        "</body>",
        """
  {% if request.endpoint == 'home' %}
  <script defer
          src="{{ url_for('static', filename='design/js/homepage.js') }}">
  </script>
  {% endif %}
</body>""",
        1
    )

# ==========================================
# BACKUP
# ==========================================

backup = ROOT / "backups" / (
    "homepage-ecosystem-" +
    datetime.now().strftime("%Y%m%d-%H%M%S")
)

backup.mkdir(parents=True, exist_ok=False)

shutil.copy2(INDEX, backup / "index.html")
shutil.copy2(BASE, backup / "base.html")

for path in (CSS, JS):
    if path.exists():
        shutil.copy2(path, backup / path.name)

# ==========================================
# APPLY
# ==========================================

CSS.parent.mkdir(parents=True, exist_ok=True)
JS.parent.mkdir(parents=True, exist_ok=True)

CSS.write_text(
    css.strip() + chr(10),
    encoding="utf-8"
)

JS.write_text(
    js.strip() + chr(10),
    encoding="utf-8"
)

INDEX.write_text(new_index, encoding="utf-8")
BASE.write_text(new_base, encoding="utf-8")

print()
print("======================================")
print("CREATIVE ECOSYSTEM INTEGRATED")
print("======================================")
print("9 service divisions")
print("7 optimized service images")
print("2 original SVG illustrations")
print("Responsive bento grid")
print("Interactive spotlight effects")
print("Existing hero preserved")
print("Existing navigation preserved")
print(f"Backup: {backup.relative_to(ROOT)}")
print("======================================")

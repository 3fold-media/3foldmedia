
from pathlib import Path

ROOT = Path(__file__).resolve().parent
CSS = ROOT / "static" / "design" / "css"
JS = ROOT / "static" / "design" / "js"

CSS.mkdir(parents=True, exist_ok=True)
JS.mkdir(parents=True, exist_ok=True)

files = {

    CSS / "tokens.css": """
/* CHROMATIC CINEMA — DESIGN TOKENS */

:root {

    /* Brand colours */

    --cc-obsidian: #09090F;
    --cc-ivory: #F5F3EF;
    --cc-violet: #854DFF;
    --cc-blue: #2563EB;
    --cc-coral: #FF5470;
    --cc-amber: #FFB547;
    --cc-mint: #5EEAD4;
    --cc-lavender: #C4B5FD;
    --cc-lime: #B9FF39;
    --cc-silver: #A1A1AA;

    /* Dark surfaces */

    --cc-surface: #111118;
    --cc-surface-raised: #191922;
    --cc-text: #F5F3EF;
    --cc-muted: #A1A1AA;
    --cc-border: rgba(255, 255, 255, 0.12);

    /* Light surfaces */

    --cc-light-bg: #F5F3EF;
    --cc-light-text: #141419;
    --cc-light-muted: #62626C;

    /* Service accents */

    --cc-branding: #FF5470;
    --cc-web: #2563EB;
    --cc-social: #F472B6;
    --cc-advertising: #FF6534;
    --cc-production: #854DFF;
    --cc-seo: #B9FF39;
    --cc-leads: #FFB547;
    --cc-analytics: #5EEAD4;
    --cc-ai: #C4B5FD;

    /* Typography */

    --cc-font-display: "Space Grotesk", sans-serif;
    --cc-font-body: "Inter", sans-serif;
    --cc-font-mono: "IBM Plex Mono", monospace;

    /* Gradients */

    --cc-gradient-spectrum: linear-gradient(
        110deg,
        #854DFF,
        #2563EB,
        #5EEAD4,
        #FFB547,
        #FF5470
    );

    --cc-gradient-primary: linear-gradient(
        135deg,
        #854DFF,
        #6335DB
    );

    --cc-gradient-dark: linear-gradient(
        145deg,
        #09090F,
        #171022,
        #09090F
    );

    /* Layout */

    --cc-container: 1440px;
    --cc-gutter: clamp(20px, 5vw, 80px);
    --cc-section-space: clamp(72px, 10vw, 160px);

    /* Border radius */

    --cc-radius-sm: 10px;
    --cc-radius-md: 20px;
    --cc-radius-lg: 32px;
    --cc-radius-pill: 999px;

    /* Glass */

    --cc-glass: rgba(255, 255, 255, 0.06);
    --cc-glass-border: rgba(255, 255, 255, 0.14);
    --cc-glass-blur: 20px;

    /* Motion */

    --cc-ease: cubic-bezier(0.22, 1, 0.36, 1);
    --cc-fast: 180ms;
    --cc-normal: 350ms;
    --cc-slow: 700ms;

}
""",

    CSS / "typography.css": """
/* CHROMATIC CINEMA — TYPOGRAPHY */

.cc-display {

    font-family: var(--cc-font-display);
    font-size: clamp(3rem, 7vw, 7.5rem);
    font-weight: 700;
    line-height: 0.98;
    letter-spacing: -0.065em;
    overflow-wrap: anywhere;

}

.cc-heading {

    font-family: var(--cc-font-display);
    font-size: clamp(2.25rem, 5vw, 5rem);
    font-weight: 700;
    line-height: 1.05;
    letter-spacing: -0.05em;

}

.cc-subheading {

    font-family: var(--cc-font-display);
    font-size: clamp(1.4rem, 2.5vw, 2rem);
    font-weight: 600;
    line-height: 1.2;
    letter-spacing: -0.03em;

}

.cc-body {

    font-family: var(--cc-font-body);
    font-size: clamp(1rem, 1.3vw, 1.125rem);
    line-height: 1.75;

}

.cc-label {

    font-family: var(--cc-font-mono);
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.12em;
    line-height: 1.5;
    text-transform: uppercase;

}

.cc-spectrum-text {

    color: var(--cc-lavender);

}

@supports (background-clip: text) {

    .cc-spectrum-text {

        background: var(--cc-gradient-spectrum);
        background-clip: text;
        -webkit-background-clip: text;
        color: transparent;

    }

}
""",

    CSS / "components.css": """
/* CHROMATIC CINEMA — COMPONENTS */

.cc-glass {

    background: var(--cc-surface-raised);
    border: 1px solid var(--cc-glass-border);
    border-radius: var(--cc-radius-md);

}

@supports (backdrop-filter: blur(20px)) {

    .cc-glass {

        background: var(--cc-glass);
        backdrop-filter: blur(var(--cc-glass-blur));
        -webkit-backdrop-filter: blur(var(--cc-glass-blur));

    }

}

.cc-button {

    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 12px;

    min-height: 52px;
    padding: 14px 26px;

    border: 1px solid transparent;
    border-radius: var(--cc-radius-pill);

    font-family: var(--cc-font-body);
    font-size: 0.9rem;
    font-weight: 600;

    text-decoration: none;
    cursor: pointer;

    transition:
        transform var(--cc-normal) var(--cc-ease),
        background var(--cc-normal) var(--cc-ease),
        border-color var(--cc-normal) var(--cc-ease);

}

.cc-button--primary {

    background: var(--cc-ivory);
    color: var(--cc-obsidian);

}

.cc-button--outline {

    background: transparent;
    color: var(--cc-text);
    border-color: var(--cc-border);

}

.cc-button--accent {

    background: #6335DB;
    color: #ffffff;

}

.cc-button:focus-visible {

    outline: 3px solid var(--cc-lavender);
    outline-offset: 5px;

}

@media (hover: hover) {

    .cc-button:hover {

        transform: translateY(-3px);

    }

    .cc-button--primary:hover {

        background: var(--cc-lavender);

    }

    .cc-button--outline:hover {

        border-color: var(--cc-lavender);

    }

}

.cc-card {

    position: relative;
    min-width: 0;
    padding: clamp(24px, 4vw, 48px);
    border: 1px solid var(--cc-border);
    border-radius: var(--cc-radius-lg);
    background: var(--cc-surface);
    color: var(--cc-text);

}

.cc-pill {

    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 14px;
    border: 1px solid var(--cc-border);
    border-radius: var(--cc-radius-pill);
    font-family: var(--cc-font-mono);
    font-size: 0.75rem;

}
""",

    CSS / "layout.css": """
/* CHROMATIC CINEMA — LAYOUT */

.cc-container {

    width: 100%;
    max-width: var(--cc-container);
    padding-inline: var(--cc-gutter);
    margin-inline: auto;
    box-sizing: border-box;

}

.cc-section {

    position: relative;
    padding-block: var(--cc-section-space);

}

.cc-section--dark {

    background: var(--cc-obsidian);
    color: var(--cc-text);

}

.cc-section--light {

    background: var(--cc-light-bg);
    color: var(--cc-light-text);

    --cc-text: #141419;
    --cc-muted: #62626C;
    --cc-border: rgba(20, 20, 25, 0.16);
    --cc-surface: #FFFFFF;

}

.cc-grid {

    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: clamp(16px, 2vw, 32px);

}

.cc-span-12 { grid-column: span 12; }
.cc-span-8  { grid-column: span 8; }
.cc-span-6  { grid-column: span 6; }
.cc-span-4  { grid-column: span 4; }
.cc-span-3  { grid-column: span 3; }

.cc-stack {

    display: flex;
    flex-direction: column;
    gap: 24px;

}

.cc-cluster {

    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 16px;

}
""",

    CSS / "motion.css": """
/* CHROMATIC CINEMA — MOTION */

@keyframes cc-float {

    0%, 100% {

        transform: translateY(0);

    }

    50% {

        transform: translateY(-12px);

    }

}

@keyframes cc-spectrum {

    0%, 100% {

        background-position: 0% 50%;

    }

    50% {

        background-position: 100% 50%;

    }

}

.cc-float {

    animation: cc-float 7s ease-in-out infinite;

}

.cc-animated-spectrum {

    background-size: 200% 200%;
    animation: cc-spectrum 9s ease infinite;

}

@media (prefers-reduced-motion: reduce) {

    .cc-float,
    .cc-animated-spectrum {

        animation: none;

    }

    .cc-button {

        transition: none;

    }

    .cc-button:hover {

        transform: none;

    }

}
""",

    CSS / "responsive.css": """
/* CHROMATIC CINEMA — RESPONSIVE */

@media (max-width: 1024px) {

    .cc-span-8,
    .cc-span-4,
    .cc-span-3 {

        grid-column: span 6;

    }

}

@media (max-width: 640px) {

    .cc-grid {

        grid-template-columns: minmax(0, 1fr);

    }

    .cc-grid > * {

        grid-column: 1 / -1;
        min-width: 0;

    }

    .cc-display {

        font-size: clamp(2.75rem, 11vw, 4.5rem);

    }

    .cc-card {

        border-radius: var(--cc-radius-md);

    }

}
"""

}

created = 0
skipped = 0

for path, content in files.items():

    if path.exists():

        print(f"SKIPPED: {path.relative_to(ROOT)}")
        skipped += 1
        continue

    path.write_text(
        content.strip() + "\n",
        encoding="utf-8"
    )

    print(f"CREATED: {path.relative_to(ROOT)}")
    created += 1

print()
print("-------------------------------")
print("CHROMATIC CINEMA DESIGN SYSTEM")
print(f"Created: {created}")
print(f"Skipped: {skipped}")
print("-------------------------------")

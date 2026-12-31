
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent

templates = ROOT / "templates"
images = ROOT / "static/Assets/Images/Services"

services = [
    ("web-development", "Web Development"),
    ("social-media", "Social Media Management"),
    ("seo", "Search Engine Optimization"),
    ("paid-advertising", "Paid Advertising"),
    ("video-editing", "Video Editing"),
    ("ai-automation", "AI Automation"),
    ("branding-design", "Branding and Graphic Design")
]

# Verify all seven images exist.

for slug, title in services:
    if not (images / f"{slug}.webp").is_file():
        raise SystemExit(f"Missing image: {slug}.webp")

index_path = templates / "index.html"
services_path = templates / "services.html"

index_original = index_path.read_text(encoding="utf-8")
services_original = services_path.read_text(encoding="utf-8")

index_html = index_original
services_html = services_original

if 'class="service-visual"' in index_html:
    raise SystemExit("Homepage visuals already integrated.")

if 'class="pricing-service-visual"' in services_html:
    raise SystemExit("Pricing visuals already integrated.")

# Update homepage service cards.

for slug, title in services:

    image = f"""
        <div class="service-visual">
            <img src="{{{{ url_for('static', filename='Assets/Images/Services/{slug}.webp') }}}}"
                 alt="{title}"
                 loading="lazy"
                 decoding="async">
        </div>
"""

    pattern = (
        r'(<li class="service-card reveal">)'
        r'(.*?</li>)'
    )

    matches = list(re.finditer(
        pattern,
        index_html,
        re.DOTALL
    ))

    matching = [
        match for match in matches
        if f"#tab-{slug}" in match.group(0)
    ]

    if len(matching) != 1:
        raise SystemExit(
            f"Could not identify homepage card: {slug}"
        )

    match = matching[0]

    card = match.group(0)

    card = card.replace(
        '<li class="service-card reveal">',
        '<li class="service-card reveal">' + image,
        1
    )

    # Restore database-driven starting prices.

    card = re.sub(
        r'(From AED )\d[\d,]*',
        lambda m: m.group(1)
        + "{{ starting_prices['"
        + slug
        + "'] }}",
        card
    )

    index_html = (
        index_html[:match.start()]
        + card
        + index_html[match.end():]
    )

    print(f"Homepage updated: {title}")

# Update service pricing panels.

for slug, title in services:

    pattern = (
        r'(<div class="service-panel[^"]*"'
        r'\s+id="panel-' + re.escape(slug) + r'"'
        r'[^>]*>.*?</header>)'
    )

    image = f"""

      <div class="pricing-service-visual">
          <img src="{{{{ url_for('static', filename='Assets/Images/Services/{slug}.webp') }}}}"
               alt="{title}"
               loading="lazy"
               decoding="async">
      </div>
"""

    services_html, count = re.subn(
        pattern,
        lambda m: m.group(0) + image,
        services_html,
        count=1,
        flags=re.DOTALL
    )

    if count != 1:
        raise SystemExit(
            f"Could not identify pricing panel: {slug}"
        )

    print(f"Pricing page updated: {title}")

# Back up the original templates outside the project.

backup = Path.home() / "3FoldMedia-backups" / "mission-010"
backup.mkdir(parents=True, exist_ok=True)

for filename, content in [
    ("index.html", index_original),
    ("services.html", services_original)
]:
    destination = backup / filename

    if not destination.exists():
        destination.write_text(content, encoding="utf-8")

# Save updated templates.

index_path.write_text(index_html, encoding="utf-8")
services_path.write_text(services_html, encoding="utf-8")

print("\nIntegration completed successfully!")
print("Homepage images: 7")
print("Pricing images: 7")
print(f"Original files backed up to: {backup}")

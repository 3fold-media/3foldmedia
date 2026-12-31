
from pathlib import Path
from PIL import Image

folder = (
    Path(__file__).resolve().parent
    / "static/Assets/Images/Services"
)

names = [
    "web-development",
    "social-media",
    "seo",
    "paid-advertising",
    "video-editing",
    "ai-automation",
    "branding-design"
]

total_before = 0
total_after = 0
converted = 0

for name in names:

    source = folder / f"{name}.png"
    destination = folder / f"{name}.webp"

    if not source.exists():
        print(f"MISSING: {source.name}")
        continue

    with Image.open(source) as image:

        image = image.convert("RGB")

        image.thumbnail(
            (1200, 1200),
            Image.Resampling.LANCZOS
        )

        image.save(
            destination,
            "WEBP",
            quality=85,
            method=6
        )

    before = source.stat().st_size
    after = destination.stat().st_size

    total_before += before
    total_after += after
    converted += 1

    print(
        f"{source.name}: "
        f"{before / 1024:.0f} KB -> "
        f"{after / 1024:.0f} KB"
    )

print("\nOptimization complete!")
print(f"Converted: {converted}/7")
print(f"Original: {total_before / 1024:.0f} KB")
print(f"Optimized: {total_after / 1024:.0f} KB")

if total_before:
    reduction = (
        1 - total_after / total_before
    ) * 100

    print(f"Size reduction: {reduction:.1f}%")

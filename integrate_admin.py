
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent
TEMPLATES = ROOT / "templates"
STATIC = ROOT / "static"

MODULES = [
    (
        "admin_portfolio.html",
        "Portfolio Management",
        "Portfolio",
        "portfolio.css",
        "cms-module"
    ),
    (
        "project_form.html",
        "Project Editor",
        "Project Editor",
        "portfolio.css",
        "cms-module"
    ),
    (
        "admin_blog.html",
        "Blog Management",
        "Blog",
        "portfolio.css",
        "cms-module"
    ),
    (
        "article_form.html",
        "Article Editor",
        "Article Editor",
        "portfolio.css",
        "cms-module"
    ),
    (
        "admin_pricing.html",
        "Pricing Management",
        "Pricing",
        "pricing.css",
        "pricing-module"
    )
]


def prepare_template(
    filename,
    title,
    page_title,
    stylesheet,
    wrapper
):

    path = TEMPLATES / filename
    original = path.read_text(encoding="utf-8-sig")

    if "extends" in original and "admin_base.html" in original:
        raise ValueError(
            f"{filename} is already integrated."
        )

    match = re.search(
        r"<main\b([^>]*)>(.*?)</main>",
        original,
        flags=re.DOTALL | re.IGNORECASE
    )

    if not match:
        raise ValueError(
            f"Main content not found in {filename}"
        )

    attributes = match.group(1)
    content = match.group(2).strip()

    class_match = re.search(
        r'class="([^"]*)"',
        attributes
    )

    original_classes = (
        class_match.group(1)
        if class_match else ""
    )

    if filename == "admin_pricing.html":

        content = content.replace(
            "Update your service package prices.",
            "Manage internal reference prices for your services."
        )

        content = content.replace(
            "Changes will appear on the public website.",
            "These prices are private and are not displayed publicly."
        )

        content = content.replace(
            "View public pricing",
            "View public services"
        )

    result = (
        '{% extends "admin_base.html" %}\n\n'
        '{% block title %}'
        + title
        + ' | 3FoldMedia{% endblock %}\n\n'
        '{% block page_title %}'
        + page_title
        + '{% endblock %}\n\n'
        '{% block extra_css %}\n'
        '    <link rel="stylesheet"\n'
        '          href="{{ url_for(\'static\', filename=\''
        + stylesheet
        + '\') }}">\n'
        '{% endblock %}\n\n'
        '{% block content %}\n\n'
        '<div class="'
        + wrapper
        + '">\n'
        '    <div class="'
        + original_classes
        + '">\n\n'
        + content
        + '\n\n'
        '    </div>\n'
        '</div>\n\n'
        '{% endblock %}\n'
    )

    return path, result


def scope_css(css, wrapper):

    def process(source):

        result = []
        position = 0

        while position < len(source):

            opening = source.find("{", position)

            if opening == -1:
                result.append(source[position:])
                break

            selector = source[position:opening].strip()

            depth = 1
            closing = opening + 1

            while closing < len(source) and depth:

                if source[closing] == "{":
                    depth += 1

                elif source[closing] == "}":
                    depth -= 1

                closing += 1

            if depth:
                raise ValueError(
                    "Unbalanced CSS braces."
                )

            body = source[opening + 1:closing - 1]

            if selector.startswith("@media"):

                result.append(
                    selector
                    + " {\n"
                    + process(body)
                    + "\n}\n"
                )

            elif selector.startswith("@"):

                raise ValueError(
                    f"Unexpected CSS rule: {selector}"
                )

            else:

                selectors = []

                for item in selector.split(","):

                    item = item.strip()

                    if item in (":root", "body"):

                        selectors.append(wrapper)

                    else:

                        selectors.append(
                            wrapper + " " + item
                        )

                result.append(
                    ",\n".join(selectors)
                    + " {"
                    + body
                    + "}\n\n"
                )

            position = closing

        return "".join(result)

    return process(css)


def prepare_stylesheet(filename, wrapper):

    path = STATIC / filename
    original = path.read_text(encoding="utf-8-sig")

    if "SCOPED ADMIN MODULE" in original:
        raise ValueError(
            f"{filename} is already integrated."
        )

    result = (
        "/* SCOPED ADMIN MODULE */\n\n"
        + scope_css(original, wrapper)
    )

    result += f"""
{wrapper} {{
    min-width: 0;
    width: 100%;
}}

{wrapper} .container,
{wrapper} .pricing-container {{
    width: 100%;
    margin: 0 auto;
}}

{wrapper} .editor {{
    max-width: 850px;
}}

{wrapper} .project-card {{
    min-width: 0;
}}

{wrapper} .project-actions {{
    flex-wrap: wrap;
}}

{wrapper} .page-heading h1 {{
    font-size: clamp(26px, 4vw, 38px);
}}

@media (max-width: 1100px) {{
    {wrapper} .package-grid {{
        grid-template-columns: repeat(
            2, minmax(0, 1fr)
        );
    }}
}}

@media (max-width: 650px) {{
    {wrapper} .package-grid {{
        grid-template-columns: 1fr;
    }}
}}
"""

    return path, result


def main():

    base = TEMPLATES / "admin_base.html"

    if not base.exists():
        raise FileNotFoundError(
            "admin_base.html is missing."
        )

    changes = []

    for module in MODULES:

        changes.append(
            prepare_template(*module)
        )

    changes.append(
        prepare_stylesheet(
            "portfolio.css",
            ".cms-module"
        )
    )

    changes.append(
        prepare_stylesheet(
            "pricing.css",
            ".pricing-module"
        )
    )

    print("All seven files prepared successfully.")
    print()

    for path, content in changes:

        path.write_text(
            content,
            encoding="utf-8"
        )

        print(
            f"Integrated: {path.relative_to(ROOT)}"
        )

    print()
    print("Admin integration completed.")
    print("No database changes were made.")


if __name__ == "__main__":
    main()

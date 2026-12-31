import json
from pathlib import Path

from flask import url_for
from markupsafe import Markup, escape


def register_vite(app):

    static_root = Path(app.static_folder).resolve()

    manifest_path = (
        static_root / "react" / ".vite" / "manifest.json"
    )

    @app.template_global()
    def vite_assets(entry="index.html"):

        if not manifest_path.is_file():
            app.logger.warning("Vite manifest not found.")
            return Markup("")

        try:
            manifest = json.loads(
                manifest_path.read_text(encoding="utf-8")
            )

            asset = manifest[entry]

        except (OSError, ValueError, KeyError):
            app.logger.exception("Unable to load Vite assets.")
            return Markup("")

        tags = []

        for css_file in asset.get("css", []):

            css_url = escape(
                url_for("static", filename=f"react/{css_file}")
            )

            tags.append(
                f'<link rel="stylesheet" href="{css_url}">'
            )

        js_url = escape(
            url_for("static", filename=f"react/{asset['file']}")
        )

        tags.append(
            f'<script type="module" src="{js_url}"></script>'
        )

        return Markup("\n".join(tags))

from flask import request


def register_performance(app):

    @app.after_request
    def optimize_static_cache(response):

        if not app.config["SESSION_COOKIE_SECURE"]:
            return response

        if request.endpoint != "static":
            return response

        if response.status_code not in (200, 206, 304):
            return response

        filename = (
            request.view_args or {}
        ).get("filename", "").lower()

        if filename.startswith("uploads/"):
            response.headers["Cache-Control"] = "no-store"

        elif filename.endswith((
            ".webp", ".png", ".jpg", ".jpeg",
            ".svg", ".mp4", ".woff2"
        )):
            response.headers["Cache-Control"] = (
                "public, max-age=604800"
            )

        elif filename.endswith((".css", ".js")):
            response.headers["Cache-Control"] = (
                "public, max-age=86400"
            )

        return response

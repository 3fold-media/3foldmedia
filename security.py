
import os

from datetime import timedelta
from flask import request, jsonify


def configure_security(app):

    environment = os.getenv(
        "APP_ENV", "development"
    ).strip().lower()

    if environment not in (
        "development", "production"
    ):
        raise RuntimeError("Invalid APP_ENV value.")

    production = environment == "production"

    app.config.update(
        DEBUG=not production,
        SESSION_COOKIE_HTTPONLY=True,
        SESSION_COOKIE_SECURE=production,
        SESSION_COOKIE_SAMESITE="Lax",
        PERMANENT_SESSION_LIFETIME=timedelta(hours=8),
        SESSION_REFRESH_EACH_REQUEST=False,
        MAX_CONTENT_LENGTH=6 * 1024 * 1024,
        MAX_FORM_MEMORY_SIZE=512 * 1024,
        MAX_FORM_PARTS=100
    )

    if production:

        secret = app.config.get("SECRET_KEY")

        if not secret or len(secret) < 32:
            raise RuntimeError(
                "A strong SECRET_KEY is required."
            )

        storage = os.getenv(
            "RATE_LIMIT_STORAGE_URI", "memory://"
        ).strip()

        if not storage or storage == "memory://":
            raise RuntimeError(
                "Production requires shared "
                "rate-limit storage."
            )


def register_security(app):

    @app.before_request
    def limit_enquiry_request():

        if (
            request.path == "/api/enquiries"
            and request.method == "POST"
        ):

            request.max_content_length = 64 * 1024


    @app.errorhandler(413)
    def request_too_large(error):

        if request.path.startswith("/api/"):

            return jsonify({
                "success": False,
                "message": "Request is too large."
            }), 413

        return "Request is too large.", 413


    @app.after_request
    def apply_security_headers(response):

        response.headers[
            "X-Content-Type-Options"
        ] = "nosniff"

        response.headers[
            "X-Frame-Options"
        ] = "DENY"

        response.headers[
            "Referrer-Policy"
        ] = "strict-origin-when-cross-origin"

        response.headers[
            "Permissions-Policy"
        ] = (
            "camera=(), microphone=(), "
            "geolocation=()"
        )

        response.headers[
            "X-Permitted-Cross-Domain-Policies"
        ] = "none"

        if app.config["SESSION_COOKIE_SECURE"]:

            response.headers[
                "Strict-Transport-Security"
            ] = "max-age=31536000"

        if request.path.startswith((
            "/admin",
            "/api/",
            "/login",
            "/logout"
        )):

            response.headers[
                "Cache-Control"
            ] = "no-store, private"

            response.headers[
                "X-Robots-Tag"
            ] = "noindex, nofollow"

        return response

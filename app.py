
import os
import re
from db_connection import get_db
from notify import email_enquiry
from portfolio import register_portfolio
from blog import register_blog
from security import configure_security, register_security
from performance import register_performance
from asset_versioning import register_asset_versioning
from vite_integration import register_vite
from seo_content import SERVICE_SEO
from services_data import SERVICES, SERVICES_BY_SLUG, SCENES
from work_data import CONCEPTS, SELECTED
from pathlib import Path
from functools import wraps
from datetime import timedelta

from flask import (
    Flask, render_template, request, jsonify,
    redirect, url_for, session, abort
)

from dotenv import load_dotenv
from werkzeug.security import check_password_hash
from flask_wtf.csrf import CSRFProtect, CSRFError
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address


# =========================================================
# APPLICATION CONFIGURATION
# =========================================================

load_dotenv(Path(__file__).resolve().parent / ".env")

from seo import register_seo

app = Flask(__name__)

app.config["SECRET_KEY"] = os.environ["SECRET_KEY"]

configure_security(app)

csrf = CSRFProtect(app)

limiter = Limiter(
    key_func=get_remote_address,
    app=app,
    storage_uri=os.getenv(
        "RATE_LIMIT_STORAGE_URI",
        "memory://"
    )
)


# =========================================================
# AUTHENTICATION PROTECTION
# =========================================================

def login_required(function):

    @wraps(function)
    def wrapper(*args, **kwargs):

        user_id = session.get("user_id")

        if user_id:

            connection = get_db()

            try:

                user = connection.execute(
                    "SELECT id FROM users WHERE id = ? AND role = 'admin'",
                    (user_id,)
                ).fetchone()

            finally:

                connection.close()

            if user:

                return function(*args, **kwargs)

        session.clear()

        if request.path.startswith("/api/"):

            return jsonify({
                "success": False,
                "message": "Authentication required."
            }), 401

        return redirect(url_for("login"))

    return wrapper


# =========================================================
# PUBLIC WEBSITE PAGES
# =========================================================

@app.route("/")
def home():

    return render_template(
        "index.html",
        scenes=SCENES,
        selected=SELECTED
    )


@app.route("/services")
def services():

    return render_template("services.html", services=SERVICES)


@app.route("/services/<slug>")
def service_detail(slug):

    service = SERVICES_BY_SLUG.get(slug)

    if service is None:
        abort(404)

    position = SERVICES.index(service)

    related = [
        SERVICES[(position + step) % len(SERVICES)]
        for step in (1, 2, 3)
    ]

    return render_template(
        "service_detail.html",
        service=service,
        extra=SERVICE_SEO[slug],
        related=related
    )


@app.route("/about")
def about():

    return render_template("about.html")


@app.route("/work")
def work():

    connection = get_db()

    try:

        projects = connection.execute("""
            SELECT *
            FROM projects
            WHERE published = 1
            ORDER BY featured DESC, created_at DESC, id DESC
        """).fetchall()

    finally:

        connection.close()

    return render_template(
        "work.html",
        projects=projects,
        concepts=CONCEPTS
    )


@app.route("/insights")
def insights():

    connection = get_db()

    try:

        articles = connection.execute("""
            SELECT *
            FROM articles
            WHERE published = 1
            ORDER BY published_at DESC, id DESC
        """).fetchall()

    finally:

        connection.close()

    return render_template(
        "insights.html",
        articles=articles
    )


@app.route("/contact")
def contact():

    return render_template("contact.html")


# =========================================================
# FOUNDER LOGIN
# =========================================================

@app.route("/login", methods=["GET", "POST"])
@limiter.limit("5 per minute", methods=["POST"])
def login():

    error = None

    if request.method == "POST":

        email = request.form.get("email", "").strip().lower()
        password = request.form.get("password", "")

        connection = get_db()

        try:

            user = connection.execute(
                "SELECT * FROM users WHERE email = ?",
                (email,)
            ).fetchone()

        finally:

            connection.close()

        if (
            user
            and user["role"] == "admin"
            and check_password_hash(
                user["password_hash"],
                password
            )
        ):

            session.clear()

            session.permanent = True
            session["user_id"] = user["id"]
            session["user_name"] = user["name"]

            return redirect(url_for("admin"))

        error = "Invalid email or password."

    return render_template(
        "login.html",
        error=error
    )


# =========================================================
# FOUNDER LOGOUT
# =========================================================

@app.route("/logout", methods=["POST"])
@login_required
def logout():

    session.clear()

    return redirect(url_for("login"))


# =========================================================
# BUSINESS DASHBOARD
# =========================================================

@app.route("/admin")
@login_required
def admin():

    connection = get_db()

    try:

        enquiries = connection.execute("""
            SELECT
                COUNT(*) AS total,
                COUNT(
                    CASE WHEN status = 'New'
                    THEN 1 END
                ) AS new,
                COUNT(
                    CASE WHEN status = 'Converted'
                    THEN 1 END
                ) AS converted,
                COUNT(
                    CASE WHEN status IN (
                        'New',
                        'Contacted',
                        'Negotiating'
                    )
                    THEN 1 END
                ) AS pending
            FROM enquiries
        """).fetchone()

        projects = connection.execute("""
            SELECT COUNT(*) AS total
            FROM projects
            WHERE published = 1
        """).fetchone()

        articles = connection.execute("""
            SELECT COUNT(*) AS total
            FROM articles
            WHERE published = 1
        """).fetchone()

        recent_enquiries = connection.execute("""
            SELECT id, name, service, status, created_at
            FROM enquiries
            ORDER BY id DESC
            LIMIT 5
        """).fetchall()

        total = enquiries["total"]
        converted = enquiries["converted"]

        conversion_rate = round(
            converted / total * 100, 1
        ) if total else 0

        stats = {
            "total_enquiries": total,
            "new_leads": enquiries["new"],
            "converted_leads": converted,
            "pending_leads": enquiries["pending"],
            "published_projects": projects["total"],
            "published_articles": articles["total"],
            "conversion_rate": conversion_rate
        }

    finally:

        connection.close()

    return render_template(
        "admin.html",
        stats=stats,
        recent_enquiries=recent_enquiries
    )


# =========================================================
# CRM WORKSPACE
# =========================================================

@app.route("/admin/crm")
@login_required
def admin_crm():

    return render_template("admin_crm.html")


# =========================================================
# PRICING MANAGEMENT
# =========================================================

@app.route("/admin/pricing", methods=["GET", "POST"])
@login_required
def admin_pricing():

    connection = get_db()

    error = None

    success = (
        request.method == "GET"
        and request.args.get("saved") == "1"
    )

    try:

        rows = connection.execute("""
            SELECT id, service_slug, tier, price
            FROM service_prices
            ORDER BY id
        """).fetchall()

        if request.method == "POST":

            updates = []

            for row in rows:

                value = request.form.get(
                    f"price_{row['id']}", ""
                )

                try:

                    price = int(value)

                    if not 0 <= price <= 1000000:

                        raise ValueError

                    updates.append(
                        (price, row["id"])
                    )

                except ValueError:

                    error = (
                        "Enter valid whole-number prices "
                        "between 0 and 1,000,000 AED."
                    )

                    break

            if error is None:

                connection.executemany("""
                    UPDATE service_prices
                    SET price = ?,
                        updated_at = CURRENT_TIMESTAMP
                    WHERE id = ?
                """, updates)

                connection.commit()

                return redirect(
                    url_for("admin_pricing", saved=1)
                )

        groups = {}

        for row in rows:

            groups.setdefault(
                row["service_slug"], []
            ).append(dict(row))

        return render_template(
            "admin_pricing.html",
            groups=groups,
            error=error,
            success=success
        )

    finally:

        connection.close()


# =========================================================
# PUBLIC QUOTATION AND ENQUIRY SUBMISSION
# =========================================================

def full_number(text):
    """One way of writing every number. UAE numbers work without +971."""
    plus = text.strip().startswith(("+", "00"))
    digits = re.sub(r"[^0-9]", "", text)

    if digits.startswith("00"):
        digits = digits[2:]

    if digits.startswith("971"):
        digits = "971" + digits[3:].lstrip("0")
    elif not plus and re.fullmatch(r"0?(5[0-9]{8}|[2-9][0-9]{7})", digits):
        digits = "971" + digits.lstrip("0")
    elif not plus and len(digits) < 11:
        return ""

    if digits.startswith("971") and not re.fullmatch(
        r"971(5[0-9]{8}|[2-9][0-9]{7})", digits
    ):
        return ""

    return "+" + digits if 8 <= len(digits) <= 15 else ""


@app.route("/api/enquiries", methods=["POST"])
@csrf.exempt
@limiter.limit("10 per minute")
def create_enquiry():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):

        return jsonify({
            "success": False,
            "message": "Invalid request."
        }), 400

    fields = [
        "name",
        "email",
        "phone",
        "service",
        "message"
    ]

    if any(
        not isinstance(data.get(field, ""), str)
        for field in fields
    ):

        return jsonify({
            "success": False,
            "message": "Invalid field values."
        }), 400

    name = data.get("name", "").strip()
    email = data.get("email", "").strip()
    phone = data.get("phone", "").strip()
    service = data.get("service", "").strip()
    message = data.get("message", "").strip()

    service = service or "General enquiry"

    if phone:
        phone = full_number(phone)

        if not phone:
            return jsonify({
                "success": False,
                "message": "Please check your WhatsApp number."
            }), 400

    # The public form asks for a WhatsApp number; email is optional.
    if not name or not message or not (phone or email):

        return jsonify({
            "success": False,
            "message": "Please fill in all required fields."
        }), 400

    if (
        len(name) > 150
        or len(email) > 254
        or len(phone) > 50
        or len(service) > 150
        or len(message) > 5000
    ):

        return jsonify({
            "success": False,
            "message": "One or more fields are too long."
        }), 400

    connection = get_db()

    try:

        connection.execute("""
            INSERT INTO enquiries
            (name, email, phone, service, message)
            VALUES (?, ?, ?, ?, ?)
        """, (
            name,
            email,
            phone,
            service,
            message
        ))

        connection.commit()

    finally:

        connection.close()

    email_enquiry(name, email, phone, service, message)

    return jsonify({
        "success": True,
        "message": "Enquiry submitted successfully!"
    }), 201


# =========================================================
# PROTECTED CUSTOMER DATA
# =========================================================

@app.route("/api/enquiries", methods=["GET"])
@login_required
def get_enquiries():

    connection = get_db()

    try:

        enquiries = connection.execute(
            "SELECT * FROM enquiries ORDER BY id DESC"
        ).fetchall()

        return jsonify([
            dict(row) for row in enquiries
        ])

    finally:

        connection.close()


# =========================================================
# ENQUIRY STATUS UPDATES
# =========================================================

@app.route(
    "/api/enquiries/<int:enquiry_id>",
    methods=["PATCH"]
)
@login_required
def update_enquiry(enquiry_id):

    data = request.get_json(silent=True)

    if not isinstance(data, dict):

        return jsonify({
            "success": False
        }), 400

    status = data.get("status")

    allowed = [
        "New",
        "Contacted",
        "Negotiating",
        "Converted",
        "Lost"
    ]

    if status not in allowed:

        return jsonify({
            "success": False,
            "message": "Invalid status."
        }), 400

    connection = get_db()

    try:

        cursor = connection.execute(
            "UPDATE enquiries SET status = ? WHERE id = ?",
            (status, enquiry_id)
        )

        connection.commit()

        if cursor.rowcount == 0:

            return jsonify({
                "success": False
            }), 404

        return jsonify({
            "success": True
        })

    finally:

        connection.close()


# =========================================================
# ENQUIRY DELETION
# =========================================================

@app.route(
    "/api/enquiries/<int:enquiry_id>",
    methods=["DELETE"]
)
@login_required
def delete_enquiry(enquiry_id):

    connection = get_db()

    try:

        cursor = connection.execute(
            "DELETE FROM enquiries WHERE id = ?",
            (enquiry_id,)
        )

        connection.commit()

        if cursor.rowcount == 0:

            return jsonify({
                "success": False
            }), 404

        return jsonify({
            "success": True
        })

    finally:

        connection.close()


# =========================================================
# CSRF ERROR HANDLING
# =========================================================

@app.errorhandler(CSRFError)
def handle_csrf_error(error):

    if request.path.startswith("/api/"):

        return jsonify({
            "success": False,
            "message": "Security token invalid. Refresh the page."
        }), 400

    return (
        "Security token invalid. "
        "Refresh the page and try again."
    ), 400


# =========================================================
# PRIVATE INFORMATION CACHE PROTECTION
# =========================================================

@app.after_request
def prevent_private_caching(response):

    if request.path.startswith((
        "/admin",
        "/api/",
        "/login",
        "/logout"
    )):

        response.headers["Cache-Control"] = "no-store"

    return response


# =========================================================
# REGISTER APPLICATION MODULES
# =========================================================

register_portfolio(app, get_db, login_required)

register_blog(app, get_db, login_required)

register_seo(app, get_db)

register_security(app)

register_performance(app)

register_asset_versioning(app)
register_vite(app)

# =========================================================
# START LOCAL DEVELOPMENT SERVER
# =========================================================

if __name__ == "__main__":

    app.run(debug=app.config["DEBUG"])


import re
import warnings
from pathlib import Path
from uuid import uuid4
from urllib.parse import urlsplit

from flask import (
    render_template,
    request,
    redirect,
    url_for,
    flash,
    abort
)

from PIL import Image, ImageOps, UnidentifiedImageError


UPLOAD_FOLDER = (
    Path(__file__).resolve().parent
    / "static"
    / "uploads"
    / "projects"
)

UPLOAD_FOLDER.mkdir(parents=True, exist_ok=True)

MAX_IMAGE_SIZE = 5 * 1024 * 1024

Image.MAX_IMAGE_PIXELS = 20000000

CATEGORIES = [
    "Branding & Design",
    "Web Development",
    "Social Media Management",
    "Paid Advertising",
    "Video Editing",
    "SEO",
    "Lead Generation & Sales",
    "Analytics & Business Intelligence",
    "AI Automation"
]


def save_project_image(file):

    if not file or not file.filename:
        return None

    file.stream.seek(0, 2)
    size = file.stream.tell()
    file.stream.seek(0)

    if size > MAX_IMAGE_SIZE:
        raise ValueError("Image must be smaller than 5 MB.")

    try:

        with warnings.catch_warnings():

            warnings.simplefilter(
                "error",
                Image.DecompressionBombWarning
            )

            with Image.open(file.stream) as image:

                if image.format not in ("JPEG", "PNG", "WEBP"):
                    raise ValueError(
                        "Only JPG, PNG and WebP images are allowed."
                    )

                image.load()

                image = ImageOps.exif_transpose(image)
                image = image.convert("RGB")

                image.thumbnail((1600, 1600))

                filename = f"{uuid4().hex}.webp"

                image.save(
                    UPLOAD_FOLDER / filename,
                    "WEBP",
                    quality=85
                )

        return f"uploads/projects/{filename}"

    except (
        UnidentifiedImageError,
        OSError,
        Image.DecompressionBombError,
        Image.DecompressionBombWarning
    ):

        raise ValueError("Invalid or unsupported image.")


def delete_project_image(image_path):

    if not image_path:
        return

    filename = Path(image_path).name

    if not re.fullmatch(r"[a-f0-9]{32}\.webp", filename):
        return

    try:
        (UPLOAD_FOLDER / filename).unlink(missing_ok=True)
    except OSError:
        pass


def get_project_data():

    title = request.form.get("title", "").strip()
    category = request.form.get("category", "").strip()
    description = request.form.get("description", "").strip()
    client_name = request.form.get("client_name", "").strip()
    project_url = request.form.get("project_url", "").strip()

    published = int("published" in request.form)
    featured = int("featured" in request.form)

    if not title or not description:
        raise ValueError("Title and description are required.")

    if category not in CATEGORIES:
        raise ValueError("Invalid project category.")

    if (
        len(title) > 150
        or len(description) > 5000
        or len(client_name) > 150
        or len(project_url) > 2000
    ):
        raise ValueError("One or more fields are too long.")

    if project_url:

        try:
            parsed = urlsplit(project_url)

            if (
                parsed.scheme not in ("http", "https")
                or not parsed.hostname
                or parsed.username
                or parsed.password
            ):
                raise ValueError

        except ValueError:
            raise ValueError(
                "Enter a valid HTTP or HTTPS project URL."
            )

    return (
        title,
        category,
        description,
        client_name,
        project_url,
        featured,
        published
    )


def register_portfolio(app, get_db, login_required):

    @app.route("/admin/portfolio")
    @login_required
    def admin_portfolio():

        connection = get_db()

        try:

            projects = connection.execute("""
                SELECT * FROM projects
                ORDER BY created_at DESC, id DESC
            """).fetchall()

            return render_template(
                "admin_portfolio.html",
                projects=projects
            )

        finally:
            connection.close()


    @app.route(
        "/admin/portfolio/add",
        methods=["GET", "POST"]
    )
    @login_required
    def add_project():

        if request.method == "POST":

            image_path = None
            connection = get_db()

            try:

                data = get_project_data()

                slug = re.sub(
                    r"[^a-z0-9]+",
                    "-",
                    data[0].lower()
                ).strip("-")

                slug = (
                    (slug or "project")
                    + "-"
                    + uuid4().hex[:12]
                )

                image_path = save_project_image(
                    request.files.get("image")
                )

                connection.execute("""
                    INSERT INTO projects (
                        title,
                        category,
                        description,
                        client_name,
                        project_url,
                        featured,
                        published,
                        slug,
                        image_path
                    )
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                """, (*data, slug, image_path))

                connection.commit()

            except ValueError as error:

                delete_project_image(image_path)
                flash(str(error), "error")

                return render_template(
                    "project_form.html",
                    project=request.form,
                    categories=CATEGORIES
                ), 400

            except Exception:

                connection.rollback()
                delete_project_image(image_path)
                raise

            finally:
                connection.close()

            flash("Project added successfully.", "success")

            return redirect(url_for("admin_portfolio"))

        return render_template(
            "project_form.html",
            project=None,
            categories=CATEGORIES
        )


    @app.route(
        "/admin/portfolio/edit/<int:project_id>",
        methods=["GET", "POST"]
    )
    @login_required
    def edit_project(project_id):

        connection = get_db()
        new_image = None

        try:

            project = connection.execute(
                "SELECT * FROM projects WHERE id = ?",
                (project_id,)
            ).fetchone()

            if not project:
                abort(404)

            if request.method == "POST":

                try:

                    data = get_project_data()

                    new_image = save_project_image(
                        request.files.get("image")
                    )

                    image_path = (
                        new_image or project["image_path"]
                    )

                    connection.execute("""
                        UPDATE projects
                        SET title = ?,
                            category = ?,
                            description = ?,
                            client_name = ?,
                            project_url = ?,
                            featured = ?,
                            published = ?,
                            image_path = ?,
                            updated_at = CURRENT_TIMESTAMP
                        WHERE id = ?
                    """, (*data, image_path, project_id))

                    connection.commit()

                except ValueError as error:

                    delete_project_image(new_image)
                    flash(str(error), "error")

                    return render_template(
                        "project_form.html",
                        project=project,
                        categories=CATEGORIES
                    ), 400

                except Exception:

                    connection.rollback()
                    delete_project_image(new_image)
                    raise

                if new_image:
                    delete_project_image(
                        project["image_path"]
                    )

                flash(
                    "Project updated successfully.",
                    "success"
                )

                return redirect(
                    url_for("admin_portfolio")
                )

            return render_template(
                "project_form.html",
                project=project,
                categories=CATEGORIES
            )

        finally:
            connection.close()


    @app.route(
        "/admin/portfolio/delete/<int:project_id>",
        methods=["POST"]
    )
    @login_required
    def delete_project(project_id):

        connection = get_db()

        try:

            project = connection.execute(
                "SELECT * FROM projects WHERE id = ?",
                (project_id,)
            ).fetchone()

            if not project:
                abort(404)

            connection.execute(
                "DELETE FROM projects WHERE id = ?",
                (project_id,)
            )

            connection.commit()

            delete_project_image(project["image_path"])

        finally:
            connection.close()

        flash("Project deleted.", "success")

        return redirect(url_for("admin_portfolio"))

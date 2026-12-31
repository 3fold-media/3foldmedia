
import re
import sqlite3
from pathlib import Path
from uuid import uuid4

import markdown
import nh3

from flask import (
    render_template,
    request,
    redirect,
    url_for,
    flash,
    abort
)

from portfolio import (
    save_project_image,
    delete_project_image,
    CATEGORIES
)


def render_article(content):

    html = markdown.markdown(
        content,
        extensions=["extra", "sane_lists"]
    )

    return nh3.clean(
        html,
        tags={
            "p", "h2", "h3", "h4",
            "strong", "em", "ul", "ol",
            "li", "blockquote", "a", "br",
            "hr", "pre", "code", "table",
            "thead", "tbody", "tr", "th", "td"
        },
        attributes={
            "a": {"href", "title"}
        },
        url_schemes={"https", "http", "mailto"}
    )


def get_article_data():

    fields = {
        "title": 150,
        "category": 100,
        "excerpt": 500,
        "content": 30000,
        "author": 100,
        "meta_title": 70,
        "meta_description": 160
    }

    data = {}

    for field, limit in fields.items():

        value = request.form.get(field, "").strip()

        if len(value) > limit:
            raise ValueError(
                f"{field} exceeds {limit} characters."
            )

        data[field] = value

    for field in ("title", "excerpt", "content"):

        if not data[field]:
            raise ValueError(f"{field} is required.")

    if data["category"] not in CATEGORIES:
        raise ValueError("Invalid category.")

    data["author"] = data["author"] or "3FoldMedia"

    data["published"] = int(
        "published" in request.form
    )

    return data


def register_blog(app, get_db, login_required):

    @app.route("/admin/blog")
    @login_required
    def admin_blog():

        connection = get_db()

        try:

            articles = connection.execute("""
                SELECT * FROM articles
                ORDER BY created_at DESC, id DESC
            """).fetchall()

            return render_template(
                "admin_blog.html",
                articles=articles
            )

        finally:
            connection.close()


    @app.route(
        "/admin/blog/add",
        methods=["GET", "POST"]
    )
    @login_required
    def add_article():

        if request.method == "GET":

            return render_template(
                "article_form.html",
                article=None,
                categories=CATEGORIES
            )

        connection = get_db()
        image_path = None

        try:

            data = get_article_data()

            slug = re.sub(
                r"[^a-z0-9]+",
                "-",
                data["title"].lower()
            ).strip("-")

            slug = (
                (slug or "article")
                + "-"
                + uuid4().hex[:8]
            )

            image_path = save_project_image(
                request.files.get("image")
            )

            connection.execute("""
                INSERT INTO articles (
                    title,
                    slug,
                    category,
                    excerpt,
                    content,
                    author,
                    image_path,
                    meta_title,
                    meta_description,
                    published,
                    published_at
                )
                VALUES (
                    ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,
                    CASE WHEN ? = 1
                    THEN CURRENT_TIMESTAMP
                    ELSE NULL END
                )
            """, (
                data["title"],
                slug,
                data["category"],
                data["excerpt"],
                data["content"],
                data["author"],
                image_path,
                data["meta_title"],
                data["meta_description"],
                data["published"],
                data["published"]
            ))

            connection.commit()

        except ValueError as error:

            delete_project_image(image_path)

            flash(str(error), "error")

            return render_template(
                "article_form.html",
                article=request.form,
                categories=CATEGORIES
            ), 400

        except Exception:

            connection.rollback()
            delete_project_image(image_path)
            raise

        finally:
            connection.close()

        flash("Article created successfully.", "success")

        return redirect(url_for("admin_blog"))


    @app.route(
        "/admin/blog/edit/<int:article_id>",
        methods=["GET", "POST"]
    )
    @login_required
    def edit_article(article_id):

        connection = get_db()
        new_image = None

        try:

            article = connection.execute(
                "SELECT * FROM articles WHERE id = ?",
                (article_id,)
            ).fetchone()

            if not article:
                abort(404)

            if request.method == "GET":

                return render_template(
                    "article_form.html",
                    article=article,
                    categories=CATEGORIES
                )

            try:

                data = get_article_data()

                new_image = save_project_image(
                    request.files.get("image")
                )

                image_path = (
                    new_image or article["image_path"]
                )

                connection.execute("""
                    UPDATE articles
                    SET title = ?,
                        category = ?,
                        excerpt = ?,
                        content = ?,
                        author = ?,
                        image_path = ?,
                        meta_title = ?,
                        meta_description = ?,
                        published = ?,
                        published_at = CASE
                            WHEN ? = 1 THEN
                                COALESCE(
                                    published_at,
                                    CURRENT_TIMESTAMP
                                )
                            ELSE published_at
                        END,
                        updated_at = CURRENT_TIMESTAMP
                    WHERE id = ?
                """, (
                    data["title"],
                    data["category"],
                    data["excerpt"],
                    data["content"],
                    data["author"],
                    image_path,
                    data["meta_title"],
                    data["meta_description"],
                    data["published"],
                    data["published"],
                    article_id
                ))

                connection.commit()

            except ValueError as error:

                delete_project_image(new_image)
                flash(str(error), "error")

                return render_template(
                    "article_form.html",
                    article=article,
                    categories=CATEGORIES
                ), 400

            except Exception:

                connection.rollback()
                delete_project_image(new_image)
                raise

            if new_image:

                delete_project_image(
                    article["image_path"]
                )

            flash("Article updated successfully.", "success")

            return redirect(url_for("admin_blog"))

        finally:
            connection.close()


    @app.route(
        "/admin/blog/delete/<int:article_id>",
        methods=["POST"]
    )
    @login_required
    def delete_article(article_id):

        connection = get_db()

        try:

            article = connection.execute(
                "SELECT * FROM articles WHERE id = ?",
                (article_id,)
            ).fetchone()

            if not article:
                abort(404)

            connection.execute(
                "DELETE FROM articles WHERE id = ?",
                (article_id,)
            )

            connection.commit()

            delete_project_image(article["image_path"])

        finally:
            connection.close()

        flash("Article deleted.", "success")

        return redirect(url_for("admin_blog"))


    @app.route("/insights/<slug>")
    def article_detail(slug):

        connection = get_db()

        try:

            article = connection.execute("""
                SELECT * FROM articles
                WHERE slug = ? AND published = 1
            """, (slug,)).fetchone()

            if not article:
                abort(404)

            content_html = render_article(
                article["content"]
            )

            return render_template(
                "article_detail.html",
                article=article,
                content_html=content_html
            )

        finally:
            connection.close()

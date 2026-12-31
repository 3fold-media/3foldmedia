
import os
import xml.etree.ElementTree as ET

from flask import Response, request, url_for

from services_data import SERVICES, SERVICES_BY_SLUG


SITE_URL = os.getenv(
    "SITE_URL",
    "http://127.0.0.1:5000"
).rstrip("/")


PAGE_SEO = {
    "home": {
        "title": "Digital Marketing Agency in UAE | 3FoldMedia",
        "description": (
            "3FoldMedia provides web development, SEO, "
            "digital marketing, branding and AI automation "
            "services for businesses in the UAE."
        )
    },
    "services": {
        "title": "Digital Marketing & Business Solutions | 3FoldMedia",
        "description": (
            "Explore our web development, social media, "
            "SEO, advertising, video editing, branding "
            "and AI automation packages."
        )
    },
    "about": {
        "title": "About Our Digital Agency | 3FoldMedia",
        "description": (
            "Meet the team behind 3FoldMedia, "
            "a digital agency focused on technology, "
            "creativity and business growth."
        )
    },
    "work": {
        "title": "Our Portfolio & Projects | 3FoldMedia",
        "description": (
            "Explore digital projects and creative "
            "solutions developed by 3FoldMedia."
        )
    },
    "insights": {
        "title": "Digital Marketing & Technology Insights | 3FoldMedia",
        "description": (
            "Explore insights about web development, "
            "SEO, marketing, design and AI automation."
        )
    },
    "contact": {
        "title": "Contact Our Digital Agency | 3FoldMedia",
        "description": (
            "Contact 3FoldMedia to discuss your next "
            "website, marketing or digital transformation project."
        )
    }
}


def register_seo(app, get_db):

    def has_insights():
        """True once at least one article is published."""

        connection = get_db()

        try:

            return connection.execute(
                "SELECT 1 AS found FROM articles WHERE published = 1 LIMIT 1"
            ).fetchone() is not None

        except Exception:

            app.logger.exception("Could not check for articles.")
            return False

        finally:
            connection.close()

    @app.context_processor
    def inject_navigation():

        # Private pages do not use the public menu.
        if request.path.startswith(("/admin", "/login")):
            return {}

        return {"has_insights": has_insights()}

    @app.context_processor
    def inject_seo():

        metadata = PAGE_SEO.get(
            request.endpoint,
            {
                "title": "3FoldMedia",
                "description": (
                    "Digital solutions for growing businesses."
                )
            }
        ).copy()

        if request.endpoint == "service_detail":

            service = SERVICES_BY_SLUG.get(
                (request.view_args or {}).get("slug")
            )

            if service:

                metadata["title"] = (
                    service["title"] + " in UAE | 3FoldMedia"
                )

                metadata["description"] = service["description"]

                metadata["image"] = SITE_URL + url_for(
                    "static",
                    filename=(
                        "Assets/Images/Services/scenes/"
                        + service["scene"] + ".webp"
                    )
                )

        if request.endpoint == "article_detail":

            slug = (request.view_args or {}).get("slug")

            connection = get_db()

            try:

                article = connection.execute("""
                    SELECT title, excerpt,
                           meta_title, meta_description,
                           image_path
                    FROM articles
                    WHERE slug = ? AND published = 1
                """, (slug,)).fetchone()

                if article:

                    metadata["title"] = (
                        article["meta_title"]
                        or article["title"]
                    ) + " | 3FoldMedia"

                    metadata["description"] = (
                        article["meta_description"]
                        or article["excerpt"][:160]
                    )

                    if article["image_path"]:

                        metadata["image"] = (
                            SITE_URL + url_for(
                                "static",
                                filename=article["image_path"]
                            )
                        )

            finally:
                connection.close()

        metadata.setdefault(
            "image",
            SITE_URL + url_for(
                "static",
                filename="Assets/Images/Hero.png"
            )
        )

        metadata["canonical"] = SITE_URL + request.path

        metadata["indexable"] = (
            request.endpoint in PAGE_SEO
            or request.endpoint in ("article_detail", "service_detail")
        )

        return {"seo": metadata}


    @app.route("/sitemap.xml")
    def sitemap():

        root = ET.Element(
            "urlset",
            xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        )

        def add_url(path, lastmod=None):

            entry = ET.SubElement(root, "url")

            ET.SubElement(
                entry, "loc"
            ).text = SITE_URL + path

            if lastmod:

                ET.SubElement(
                    entry, "lastmod"
                ).text = str(lastmod)[:10]

        show_insights = has_insights()

        for endpoint in PAGE_SEO:

            if endpoint == "insights" and not show_insights:
                continue

            add_url(url_for(endpoint))

        for service in SERVICES:

            add_url(url_for("service_detail", slug=service["slug"]))

        connection = get_db()

        try:

            articles = connection.execute("""
                SELECT slug, updated_at
                FROM articles
                WHERE published = 1
            """).fetchall()

            for article in articles:

                add_url(
                    url_for(
                        "article_detail",
                        slug=article["slug"]
                    ),
                    article["updated_at"]
                )

        finally:
            connection.close()

        return Response(
            ET.tostring(
                root,
                encoding="utf-8",
                xml_declaration=True
            ),
            mimetype="application/xml"
        )


    @app.route("/robots.txt")
    def robots():

        content = (
            "User-agent: *\n"
            "Allow: /\n"
            "Disallow: /admin\n"
            "Disallow: /api/\n"
            "Disallow: /login\n"
            "Disallow: /logout\n"
            f"Sitemap: {SITE_URL}/sitemap.xml\n"
        )

        return Response(
            content,
            mimetype="text/plain"
        )

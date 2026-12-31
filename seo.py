
import json
import os
import xml.etree.ElementTree as ET

from flask import Response, request, url_for

from markupsafe import Markup

from seo_content import SERVICE_SEO
from services_data import SERVICES, SERVICES_BY_SLUG


SITE_URL = os.getenv(
    "SITE_URL",
    "http://127.0.0.1:5000"
).rstrip("/")


PAGE_SEO = {
    "home": {
        "title": "Digital Marketing Agency in Dubai & UAE | 3FoldMedia",
        "description": (
            "Social media management, websites, SEO, branding, ads "
            "and AI automation for businesses in Dubai and across "
            "the UAE. One team. Ask for a quote."
        )
    },
    "services": {
        "title": "Digital Marketing Services in the UAE | 3FoldMedia",
        "description": (
            "Nine services from one team: branding, web design, "
            "social media, Google and Meta ads, video, SEO, leads, "
            "analytics and AI automation in Dubai and the UAE."
        )
    },
    "about": {
        "title": "About 3FoldMedia | Creative Agency in the UAE",
        "description": (
            "Meet the team behind 3FoldMedia, a creative and digital "
            "marketing agency in the UAE that joins strategy, design "
            "and technology."
        )
    },
    "work": {
        "title": "Branding & Social Media Work | 3FoldMedia UAE",
        "description": (
            "See our branding, social media and website concepts for "
            "car rental, fitness, real estate and perfume brands "
            "in the UAE."
        )
    },
    "insights": {
        "title": "Digital Marketing Tips for UAE Businesses | 3FoldMedia",
        "description": (
            "Simple advice about websites, SEO, social media, "
            "branding and AI for businesses in the UAE."
        )
    },
    "contact": {
        "title": "Contact Us | Digital Marketing Agency UAE | 3FoldMedia",
        "description": (
            "Tell us about your business and get a clear quote for "
            "your website, social media, ads or branding. Call or "
            "WhatsApp +971 52 443 7976."
        )
    }
}


ORGANIZATION_ID = SITE_URL + "/#organization"


def structured_data(metadata, service):
    """Facts for search engines. Only what the page itself says."""

    page = metadata["canonical"]

    graph = [
        {
            "@type": "ProfessionalService",
            "@id": ORGANIZATION_ID,
            "name": "3FoldMedia",
            "alternateName": "3Fold Media",
            "description": PAGE_SEO["home"]["description"],
            "url": SITE_URL + "/",
            "logo": SITE_URL + url_for(
                "static", filename="Assets/Images/favicon.png"
            ),
            "image": SITE_URL + url_for(
                "static", filename="Assets/Images/share.jpg"
            ),
            "email": "info@3foldmedia.ae",
            "telephone": "+971524437976",
            "address": {
                "@type": "PostalAddress",
                "addressCountry": "AE"
            },
            "areaServed": {
                "@type": "Country",
                "name": "United Arab Emirates"
            },
            "sameAs": ["https://www.instagram.com/3foldmedia.ae/"],
            "knowsAbout": [item["title"] for item in SERVICES]
        },
        {
            "@type": "WebSite",
            "@id": SITE_URL + "/#website",
            "url": SITE_URL + "/",
            "name": "3FoldMedia",
            "inLanguage": "en",
            "publisher": {"@id": ORGANIZATION_ID}
        }
    ]

    if service:

        extra = SERVICE_SEO[service["slug"]]

        graph.append({
            "@type": "Service",
            "@id": page + "#service",
            "name": extra["keyword"],
            "serviceType": service["title"],
            "description": extra["description"],
            "url": page,
            "provider": {"@id": ORGANIZATION_ID},
            "areaServed": {
                "@type": "Country",
                "name": "United Arab Emirates"
            }
        })

        crumbs = [
            ("Home", SITE_URL + "/"),
            ("Services", SITE_URL + url_for("services")),
            (service["title"], page)
        ]

        graph.append({
            "@type": "BreadcrumbList",
            "itemListElement": [
                {
                    "@type": "ListItem",
                    "position": position,
                    "name": name,
                    "item": link
                }
                for position, (name, link) in enumerate(crumbs, 1)
            ]
        })

    text = json.dumps(
        {"@context": "https://schema.org", "@graph": graph},
        ensure_ascii=False
    )

    return Markup(text.replace("<", "\\u003c"))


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

        service = None

        if request.endpoint == "service_detail":

            service = SERVICES_BY_SLUG.get(
                (request.view_args or {}).get("slug")
            )

            if service:

                extra = SERVICE_SEO[service["slug"]]

                metadata["title"] = extra["title"]

                metadata["description"] = extra["description"]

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
                filename="Assets/Images/share.jpg"
            )
        )

        metadata["canonical"] = SITE_URL + request.path

        metadata["indexable"] = (
            request.endpoint in PAGE_SEO
            or request.endpoint in ("article_detail", "service_detail")
        )

        if metadata["indexable"]:
            metadata["structured_data"] = structured_data(
                metadata, service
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

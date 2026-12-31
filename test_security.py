
from app import app

client = app.test_client()
results = []


def check(name, condition):
    results.append(bool(condition))
    print(f"{'PASS' if condition else 'FAIL'}: {name}")


for path in [
    "/", "/services", "/about", "/work",
    "/insights", "/contact", "/robots.txt",
    "/sitemap.xml"
]:
    response = client.get(path)
    check(path, response.status_code == 200)


for path in [
    "/admin", "/admin/pricing",
    "/admin/portfolio", "/admin/blog"
]:
    response = client.get(path)
    check(
        f"{path} protected",
        response.status_code in (302, 303)
        and "/login" in response.headers.get("Location", "")
    )


check(
    "Private API protected",
    client.get("/api/enquiries").status_code == 401
)

check(
    "Unauthorized update blocked",
    client.patch(
        "/api/enquiries/0",
        json={"status": "Converted"}
    ).status_code in (400, 401, 403)
)

check(
    "Unauthorized deletion blocked",
    client.delete(
        "/api/enquiries/0"
    ).status_code in (400, 401, 403)
)

check(
    "Empty enquiry rejected",
    client.post(
        "/api/enquiries", json={}
    ).status_code == 400
)

check(
    "Oversized enquiry rejected",
    client.post(
        "/api/enquiries",
        json={
            "name": "Test",
            "email": "test@example.com",
            "message": "A" * 70000
        }
    ).status_code == 413
)

response = client.get("/")

check(
    "Clickjacking protection",
    response.headers.get("X-Frame-Options") == "DENY"
)

check(
    "MIME protection",
    response.headers.get("X-Content-Type-Options") == "nosniff"
)

check(
    "Referrer policy",
    "Referrer-Policy" in response.headers
)

check(
    "Permissions policy",
    "Permissions-Policy" in response.headers
)

response = client.get("/login")

check(
    "Private caching disabled",
    "no-store" in response.headers.get("Cache-Control", "")
)

check(
    "Private indexing disabled",
    "noindex" in response.headers.get("X-Robots-Tag", "")
)

check(
    "HttpOnly enabled",
    app.config["SESSION_COOKIE_HTTPONLY"]
)

check(
    "SameSite enabled",
    app.config["SESSION_COOKIE_SAMESITE"] == "Lax"
)

print("\n-------------------------")
print(f"Passed: {sum(results)}")
print(f"Failed: {len(results) - sum(results)}")
print(f"Total: {len(results)}")
print("-------------------------")

if not all(results):
    raise SystemExit(1)


import sqlite3
from pathlib import Path

DB_PATH = Path(__file__).resolve().parent / "3foldmedia.db"

connection = sqlite3.connect(DB_PATH)
cursor = connection.cursor()

# Customer enquiries table
cursor.execute("""
    CREATE TABLE IF NOT EXISTS enquiries (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT,
        service TEXT,
        message TEXT NOT NULL,
        status TEXT DEFAULT 'New',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
""")

# Founder accounts table
cursor.execute("""
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        role TEXT NOT NULL DEFAULT 'admin',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
""")

# CMS: Service package pricing

connection.execute("""
    CREATE TABLE IF NOT EXISTS service_prices (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        service_slug TEXT NOT NULL,
        tier TEXT NOT NULL,
        price INTEGER NOT NULL CHECK(price >= 0),
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(service_slug, tier)
    )
""")

default_prices = {
    "web-development": (999, 1999, 3999),
    "social-media": (799, 1499, 2499),
    "seo": (599, 1199, 1999),
    "paid-advertising": (699, 1299, 2199),
    "video-editing": (149, 299, 599),
    "ai-automation": (999, 1999, 3999),
    "branding-design": (299, 799, 1499)
}

tiers = ("Essential", "Professional", "Premium")

for service_slug, prices in default_prices.items():
    for tier, price in zip(tiers, prices):
        connection.execute("""
            INSERT OR IGNORE INTO service_prices
            (service_slug, tier, price)
            VALUES (?, ?, ?)
        """, (service_slug, tier, price))

print("Service pricing table ready.")


connection.commit()
connection.close()

print("Database successfully initialized!")
print("Enquiries table ready.")
print("Users table ready.")


import sqlite3
from pathlib import Path

DB_PATH = Path(__file__).resolve().parent / "3foldmedia.db"

if not DB_PATH.is_file():
    raise SystemExit("Existing database not found.")

connection = sqlite3.connect(DB_PATH)

try:

    connection.execute("""
        CREATE TABLE IF NOT EXISTS articles (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            slug TEXT NOT NULL UNIQUE,
            category TEXT NOT NULL,
            excerpt TEXT NOT NULL,
            content TEXT NOT NULL,
            author TEXT NOT NULL DEFAULT '3FoldMedia',
            image_path TEXT,
            meta_title TEXT,
            meta_description TEXT,
            published INTEGER NOT NULL DEFAULT 0
                CHECK(published IN (0, 1)),
            published_at DATETIME,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    """)

    connection.commit()

    print("Blog database initialized successfully.")

finally:
    connection.close()

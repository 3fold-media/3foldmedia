
import sqlite3
from pathlib import Path

DB_PATH = Path(__file__).resolve().parent / "3foldmedia.db"

if not DB_PATH.is_file():
    raise SystemExit("Existing database not found.")

connection = sqlite3.connect(DB_PATH)

try:
    connection.execute("""
        CREATE TABLE IF NOT EXISTS projects (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            slug TEXT NOT NULL UNIQUE,
            category TEXT NOT NULL,
            description TEXT NOT NULL,
            image_path TEXT,
            project_url TEXT,
            client_name TEXT,
            featured INTEGER NOT NULL DEFAULT 0
                CHECK(featured IN (0, 1)),
            published INTEGER NOT NULL DEFAULT 0
                CHECK(published IN (0, 1)),
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    """)

    connection.commit()

    print("Portfolio database initialized successfully.")

finally:
    connection.close()

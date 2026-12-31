import sqlite3
from pathlib import Path

from db_connection import get_db, get_database_type


DB_PATH = Path(__file__).resolve().parent / "3foldmedia.db"

TABLES = (
    "users",
    "enquiries",
    "service_prices",
    "projects",
    "articles"
)


def migrate():

    if get_database_type() != "postgresql":
        raise RuntimeError(
            "PostgreSQL DATABASE_URL is required."
        )

    if not DB_PATH.is_file():
        raise FileNotFoundError(
            "Local SQLite database not found."
        )

    source = sqlite3.connect(
        DB_PATH.as_uri() + "?mode=ro",
        uri=True
    )

    source.row_factory = sqlite3.Row

    target = None

    try:

        target = get_db()

        # Prevent accidental migration into a live database.

        for table in TABLES:

            count = target.execute(
                f"SELECT COUNT(*) AS total FROM {table}"
            ).fetchone()["total"]

            if table != "service_prices" and count > 0:
                raise RuntimeError(
                    f"Target table {table} is not empty."
                )

        confirmation = input(
            "Type MIGRATE to transfer existing records: "
        )

        if confirmation != "MIGRATE":
            print("Migration cancelled.")
            return

        # Replace seeded prices with existing SQLite prices.

        target.execute("DELETE FROM service_prices")

        for table in TABLES:

            rows = source.execute(
                f"SELECT * FROM {table}"
            ).fetchall()

            for row in rows:

                columns = list(row.keys())

                column_names = ", ".join(columns)

                placeholders = ", ".join(
                    ["?"] * len(columns)
                )

                values = tuple(
                    row[column] for column in columns
                )

                target.execute(
                    f"INSERT INTO {table} "
                    f"({column_names}) "
                    f"VALUES ({placeholders})",
                    values
                )

            # Reset PostgreSQL identity sequence.

            target.execute(f"""
                SELECT setval(
                    pg_get_serial_sequence('{table}', 'id'),
                    COALESCE(MAX(id), 1),
                    COUNT(*) > 0
                )
                FROM {table}
            """)

            target_count = target.execute(
                f"SELECT COUNT(*) AS total FROM {table}"
            ).fetchone()["total"]

            if target_count != len(rows):
                raise RuntimeError(
                    f"Record count mismatch in {table}"
                )

            print(
                f"{table}: {len(rows)} records migrated."
            )

        target.commit()

        print("\nMigration completed successfully.")
        print("Original SQLite database remains unchanged.")

    except Exception:

        if target is not None:
            target.rollback()

        print("Migration failed. Record changes rolled back.")
        raise

    finally:

        source.close()

        if target is not None:
            target.close()


if __name__ == "__main__":
    migrate()
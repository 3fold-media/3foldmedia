import sqlite3
import psycopg
from getpass import getpass

from werkzeug.security import generate_password_hash
from db_connection import get_db, get_database_type


print("\n3FoldMedia - Founder Account Creation")
print("Database:", get_database_type())
print("-" * 40)

name = input("Full name: ").strip()
email = input("Email address: ").strip().lower()
password = getpass("Password: ")
confirm_password = getpass("Confirm password: ")

if not name or not email:
    raise SystemExit("Name and email are required.")

if "@" not in email or len(email) > 254:
    raise SystemExit("Invalid email address.")

if len(password) < 12:
    raise SystemExit(
        "Password must contain at least 12 characters."
    )

if password != confirm_password:
    raise SystemExit("Passwords do not match.")

password_hash = generate_password_hash(password)

connection = get_db()

try:

    connection.execute("""
        INSERT INTO users
        (name, email, password_hash, role)
        VALUES (?, ?, ?, ?)
    """, (name, email, password_hash, "admin"))

    connection.commit()

    print("\nFounder account created successfully!")

except (sqlite3.IntegrityError, psycopg.IntegrityError):

    connection.rollback()

    print("\nAccount creation failed.")
    print("The email may already be registered.")

except Exception:

    connection.rollback()
    raise

finally:

    connection.close()
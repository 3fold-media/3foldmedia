import os
import sqlite3
from pathlib import Path

import psycopg
from psycopg.rows import dict_row
from dotenv import load_dotenv


BASE_DIR = Path(__file__).resolve().parent

load_dotenv(BASE_DIR / ".env")

DB_PATH = BASE_DIR / "3foldmedia.db"


def get_database_type():
    if os.getenv("DATABASE_URL", "").strip():
        return "postgresql"

    return "sqlite"


class DatabaseConnection:

    def __init__(self, connection, database_type):
        self.connection = connection
        self.database_type = database_type

    def convert_query(self, query):
        if self.database_type == "postgresql":
            return query.replace("?", "%s")

        return query

    def execute(self, query, parameters=()):
        return self.connection.execute(
            self.convert_query(query),
            parameters
        )

    def executemany(self, query, parameters):
        cursor = self.connection.cursor()

        cursor.executemany(
            self.convert_query(query),
            parameters
        )

        return cursor

    def commit(self):
        self.connection.commit()

    def rollback(self):
        self.connection.rollback()

    def close(self):
        self.connection.close()


def get_db():
    database_url = os.getenv("DATABASE_URL", "").strip()

    if database_url:
        connection = psycopg.connect(
            database_url,
            row_factory=dict_row,
            connect_timeout=10
        )

        return DatabaseConnection(
            connection,
            "postgresql"
        )

    if os.getenv("APP_ENV", "development").strip().lower() == "production":
        raise RuntimeError(
            "DATABASE_URL is required in production."
        )

    connection = sqlite3.connect(DB_PATH)
    connection.row_factory = sqlite3.Row

    return DatabaseConnection(
        connection,
        "sqlite"
    )
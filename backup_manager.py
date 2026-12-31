
import argparse
import getpass
import os
import sys

from pathlib import Path
from dotenv import load_dotenv

from modules.backup import BackupManager, BackupError


BASE_DIR = Path(__file__).resolve().parent


def main():

    load_dotenv(BASE_DIR / ".env")

    parser = argparse.ArgumentParser(
        description="Universal Website Backup Manager"
    )

    parser.add_argument(
        "--project",
        default="3foldmedia"
    )

    parser.add_argument(
        "--database",
        choices=["auto", "sqlite", "postgres"],
        default="auto"
    )

    parser.add_argument(
        "--sqlite-path",
        default=str(BASE_DIR / "3foldmedia.db")
    )

    parser.add_argument(
        "--prompt-url",
        action="store_true"
    )

    parser.add_argument(
        "--verify",
        metavar="BACKUP_FILE"
    )

    args = parser.parse_args()

    try:

        manager = BackupManager(args.project)

        if args.verify:

            manager.verify_backup(args.verify)

            print("SUCCESS: Backup checksum verified.")

            return 0

        database_url = os.getenv("DATABASE_URL", "").strip()

        if args.prompt_url:

            database_url = getpass.getpass(
                "Enter PostgreSQL database URL (hidden): "
            ).strip()

            if not database_url:
                raise BackupError("No database URL supplied.")

        database_type = args.database

        if database_type == "auto":

            database_type = (
                "postgres" if database_url else "sqlite"
            )

        print("=" * 55)
        print("UNIVERSAL WEBSITE BACKUP MANAGER")
        print("=" * 55)
        print(f"Project:  {args.project}")
        print(f"Database: {database_type}")
        print(f"Location: {manager.backup_dir}")
        print("=" * 55)

        if database_type == "postgres":

            if not database_url:
                raise BackupError("PostgreSQL URL is missing.")

            result = manager.backup_postgres(database_url)

        else:

            result = manager.backup_sqlite(args.sqlite_path)

        manager.verify_backup(result["file"])

        print()
        print("SUCCESS: Backup completed.")
        print(f"File: {result['file']}")
        print(f"Size: {result['size_bytes'] / 1024:.2f} KB")
        print(f"SHA256: {result['sha256']}")
        print("Integrity checks: PASSED")
        print("=" * 55)

        return 0

    except BackupError as error:

        print(f"BACKUP FAILED: {error}", file=sys.stderr)

        return 1

    except Exception as error:

        print(
            f"BACKUP FAILED: {type(error).__name__}",
            file=sys.stderr
        )

        return 1


if __name__ == "__main__":
    sys.exit(main())

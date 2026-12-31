
from __future__ import annotations

import hashlib
import os
import re
import shutil
import sqlite3
import subprocess
import uuid

from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlsplit, unquote


class BackupError(RuntimeError):
    pass


class BackupManager:

    def __init__(self, project_name, backup_dir=None):

        if not re.fullmatch(r"[A-Za-z0-9_-]+", project_name):
            raise BackupError("Invalid project name.")

        self.project_name = project_name

        self.backup_dir = Path(
            backup_dir or Path.home() / "Website-Backups"
        ).expanduser().resolve() / project_name

        self.backup_dir.mkdir(
            parents=True,
            exist_ok=True
        )

    @staticmethod
    def find_tool(name):

        executable = shutil.which(name)

        if executable:
            return executable

        program_files = Path(
            os.environ.get("ProgramFiles", r"C:\Program Files")
        )

        root = program_files / "PostgreSQL"

        if root.exists():

            versions = sorted(
                root.iterdir(),
                key=lambda p: int(p.name)
                if p.name.isdigit() else 0,
                reverse=True
            )

            for version in versions:

                candidate = version / "bin" / f"{name}.exe"

                if candidate.is_file():
                    return str(candidate)

        raise BackupError(f"Required tool not found: {name}")

    def make_filename(self, extension):

        timestamp = datetime.now(timezone.utc).strftime(
            "%Y%m%d_%H%M%S"
        )

        unique_id = uuid.uuid4().hex[:8]

        return self.backup_dir / (
            f"{self.project_name}_{timestamp}_{unique_id}.{extension}"
        )

    @staticmethod
    def checksum(path):

        digest = hashlib.sha256()

        with open(path, "rb") as file:

            for chunk in iter(lambda: file.read(1024 * 1024), b""):
                digest.update(chunk)

        return digest.hexdigest()

    def finalize(self, temporary, destination):

        if not temporary.exists() or temporary.stat().st_size == 0:
            raise BackupError("Backup is missing or empty.")

        digest = self.checksum(temporary)

        temporary.replace(destination)

        checksum_file = destination.with_suffix(
            destination.suffix + ".sha256"
        )

        checksum_file.write_text(
            f"{digest}  {destination.name}\n",
            encoding="utf-8"
        )

        return {
            "file": str(destination),
            "size_bytes": destination.stat().st_size,
            "sha256": digest
        }

    def backup_sqlite(self, database_path):

        source_path = Path(database_path).resolve()

        if not source_path.is_file():
            raise BackupError("SQLite database does not exist.")

        destination = self.make_filename("sqlite3")

        temporary = destination.with_suffix(".partial")

        source = None
        target = None

        try:

            source = sqlite3.connect(
                source_path.as_uri() + "?mode=ro",
                uri=True
            )

            target = sqlite3.connect(str(temporary))

            source.backup(target)

            result = target.execute(
                "PRAGMA integrity_check"
            ).fetchall()

            if result != [("ok",)]:
                raise BackupError("SQLite integrity check failed.")

            target.close()
            target = None

            source.close()
            source = None

            return self.finalize(temporary, destination)

        finally:

            if target is not None:
                target.close()

            if source is not None:
                source.close()

            temporary.unlink(missing_ok=True)

    def backup_postgres(self, database_url):

        pg_dump = self.find_tool("pg_dump")
        pg_restore = self.find_tool("pg_restore")

        parsed = urlsplit(database_url)

        if parsed.scheme not in ("postgresql", "postgres"):
            raise BackupError("Invalid PostgreSQL URL.")

        if not parsed.hostname or not parsed.path.strip("/"):
            raise BackupError("Incomplete PostgreSQL URL.")

        destination = self.make_filename("dump")

        temporary = destination.with_suffix(".partial")

        env = os.environ.copy()

        for key in list(env):

            if key.startswith("PG"):
                env.pop(key, None)

        env.pop("DATABASE_URL", None)

        env.update({
            "PGHOST": parsed.hostname,
            "PGPORT": str(parsed.port or 5432),
            "PGDATABASE": unquote(parsed.path.lstrip("/")),
            "PGUSER": unquote(parsed.username or ""),
            "PGPASSWORD": unquote(parsed.password or ""),
            "PGSSLMODE": "require",
            "PGCONNECT_TIMEOUT": "15"
        })

        command = [
            pg_dump,
            "--format=custom",
            "--no-owner",
            "--no-privileges",
            "--no-password",
            "--file",
            str(temporary)
        ]

        try:

            result = subprocess.run(
                command,
                env=env,
                capture_output=True,
                text=True,
                timeout=1800
            )

            if result.returncode != 0:
                raise BackupError(
                    "PostgreSQL backup failed. "
                    "Check credentials, connectivity and permissions."
                )

            verification = subprocess.run(
                [
                    pg_restore,
                    "--list",
                    str(temporary)
                ],
                capture_output=True,
                text=True,
                timeout=120
            )

            if verification.returncode != 0:
                raise BackupError(
                    "PostgreSQL archive verification failed."
                )

            return self.finalize(temporary, destination)

        finally:

            temporary.unlink(missing_ok=True)

    def verify_backup(self, backup_path):

        path = Path(backup_path).resolve()

        checksum_file = path.with_suffix(
            path.suffix + ".sha256"
        )

        if not path.is_file() or not checksum_file.is_file():
            raise BackupError("Backup or checksum file is missing.")

        expected = checksum_file.read_text(
            encoding="utf-8"
        ).split()[0]

        actual = self.checksum(path)

        if actual != expected:
            raise BackupError("Backup checksum mismatch.")

        return True

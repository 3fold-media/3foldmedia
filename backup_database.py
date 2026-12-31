
import sqlite3
from pathlib import Path
from datetime import datetime

database = Path(__file__).resolve().parent / "3foldmedia.db"

backup_folder = Path.home() / "3FoldMedia-backups"
backup_folder.mkdir(parents=True, exist_ok=True)

timestamp = datetime.now().strftime("%Y-%m-%d_%H-%M-%S_%f")
destination = backup_folder / f"3foldmedia_{timestamp}.db"

if not database.is_file():
    raise FileNotFoundError("Database not found.")

source = sqlite3.connect(database.as_uri() + "?mode=ro", uri=True)
target = sqlite3.connect(destination)

try:
    source.backup(target)

    result = target.execute("PRAGMA integrity_check").fetchone()[0]

    if result != "ok":
        raise RuntimeError("Backup integrity check failed.")

    print("Backup successful!")
    print(f"Location: {destination}")
    print("Integrity check: PASSED")

finally:
    target.close()
    source.close()

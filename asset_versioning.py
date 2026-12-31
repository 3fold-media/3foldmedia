import hashlib

from pathlib import Path
from functools import lru_cache


def register_asset_versioning(app):

    static_root = Path(app.static_folder).resolve()

    @lru_cache(maxsize=512)
    def get_version(filename, modified_time, size):

        file_path = static_root / filename

        return hashlib.sha256(
            file_path.read_bytes()
        ).hexdigest()[:12]

    @app.url_defaults
    def add_asset_version(endpoint, values):

        if endpoint != "static":
            return

        filename = values.get("filename")

        if not filename or "v" in values:
            return

        file_path = (static_root / filename).resolve()

        if not file_path.is_relative_to(static_root):
            return

        if file_path.suffix.lower() not in (".css", ".js"):
            return

        try:
            info = file_path.stat()

            values["v"] = get_version(
                filename,
                info.st_mtime_ns,
                info.st_size
            )

        except OSError:
            return
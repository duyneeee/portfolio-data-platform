"""Run dbt CLI commands against Supabase using SUPABASE_DB_URL without leaking secrets."""

from __future__ import annotations

import os
from pathlib import Path
import sys
from urllib.parse import unquote, urlparse

REPO_ROOT = Path(__file__).resolve().parents[1]
DBT_DIR = Path(__file__).resolve().parent
DEFAULT_ENV_PATH = REPO_ROOT / "web" / ".env.local"


def load_supabase_db_url(env_path: Path = DEFAULT_ENV_PATH) -> str:
    """Resolve SUPABASE_DB_URL from environment or web/.env.local."""
    from_env = os.environ.get("SUPABASE_DB_URL", "").strip()
    if from_env:
        return from_env

    if env_path.is_file():
        for raw_line in env_path.read_text(encoding="utf-8").splitlines():
            line = raw_line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key, val = line.split("=", 1)
            if key.strip() != "SUPABASE_DB_URL":
                continue
            cleaned = val.strip()
            if len(cleaned) >= 2 and cleaned[0] == cleaned[-1] and cleaned[0] in ("'", '"'):
                cleaned = cleaned[1:-1]
            if cleaned.strip():
                return cleaned.strip()

    raise RuntimeError(
        "SUPABASE_DB_URL not found in environment or web/.env.local"
    )


def inject_dbt_env(db_url: str) -> None:
    """Parse PostgreSQL URI into DBT_* environment variables (never printed)."""
    parsed = urlparse(db_url)
    if not parsed.hostname or not parsed.username or parsed.password is None:
        raise ValueError("SUPABASE_DB_URL must include host, user, and password")

    os.environ["DBT_HOST"] = parsed.hostname
    os.environ["DBT_USER"] = unquote(parsed.username)
    os.environ["DBT_PASSWORD"] = unquote(parsed.password)
    os.environ["DBT_PORT"] = str(parsed.port or 5432)
    os.environ["DBT_DBNAME"] = (parsed.path.lstrip("/") or "postgres")
    os.environ["DBT_PROFILES_DIR"] = str(DBT_DIR)


def main() -> int:
    args = sys.argv[1:]
    if not args:
        print("Usage: python dbt/run_dbt.py <dbt-args...>", file=sys.stderr)
        return 2

    db_url = load_supabase_db_url()
    inject_dbt_env(db_url)
    del db_url

    from dbt.cli.main import dbtRunner

    os.chdir(DBT_DIR)
    runner = dbtRunner()
    res = runner.invoke([*args, "--project-dir", str(DBT_DIR), "--profiles-dir", str(DBT_DIR)])
    return 0 if res.success else 1


if __name__ == "__main__":
    sys.exit(main())

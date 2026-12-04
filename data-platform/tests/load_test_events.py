"""Async burst and rate-limit load test for POST /api/events.

Fires concurrent synthetic events tagged metadata={"is_load_test": true},
verifies 0 HTTP 500 errors, p50 latency < 300ms across HTTP 202 Accepted responses
only (excluding instant 429 short-circuits), confirms single-IP burst > 40
triggers HTTP 429 Too Many Requests, and cleans up synthetic rows in finally.

Usage:
  data-platform\\.venv\\Scripts\\python.exe data-platform/tests/load_test_events.py
  data-platform\\.venv\\Scripts\\python.exe data-platform/tests/load_test_events.py --base-url http://127.0.0.1:3000 --count 60 --concurrency 20
"""

from __future__ import annotations

import argparse
import asyncio
from collections import Counter
from datetime import datetime, timezone
import os
from pathlib import Path
import statistics
import sys
import time
from typing import Any
import uuid

import httpx

REPO_ROOT = Path(__file__).resolve().parents[2]
DEFAULT_ENV_PATH = REPO_ROOT / "web" / ".env.local"


def load_supabase_db_url(env_path: Path = DEFAULT_ENV_PATH) -> str | None:
    """Load SUPABASE_DB_URL in memory without ever printing or logging its value."""
    from_env = os.environ.get("SUPABASE_DB_URL", "").strip()
    if from_env:
        return from_env

    if not env_path.is_file():
        return None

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
        return cleaned.strip() or None

    return None


def percentile(sorted_values: list[float], pct: float) -> float:
    if not sorted_values:
        return 0.0
    if len(sorted_values) == 1:
        return sorted_values[0]
    rank = (len(sorted_values) - 1) * (pct / 100.0)
    low = int(rank)
    high = min(low + 1, len(sorted_values) - 1)
    frac = rank - low
    return sorted_values[low] + (sorted_values[high] - sorted_values[low]) * frac


async def send_one(
    client: httpx.AsyncClient,
    sem: asyncio.Semaphore,
    url: str,
    run_id: str,
    seq: int,
) -> tuple[int | None, float, str | None]:
    payload: dict[str, Any] = {
        "event_id": str(uuid.uuid4()),
        "session_id": f"sess_load_{run_id}_{seq % 5}",
        "event_name": "page_view",
        "page_path": "/",
        "target_id": None,
        "referrer": "https://github.com/duyneeee",
        "client_ts": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z"),
        "metadata": {
            "is_load_test": True,
            "load_run": run_id,
            "seq": seq,
        },
    }
    headers = {"User-Agent": "PortfolioLoadTest/1.0"}

    async with sem:
        t0 = time.perf_counter()
        try:
            resp = await client.post(url, json=payload, headers=headers)
            elapsed_ms = (time.perf_counter() - t0) * 1000.0
            return resp.status_code, elapsed_ms, None
        except Exception as exc:
            elapsed_ms = (time.perf_counter() - t0) * 1000.0
            return None, elapsed_ms, f"{type(exc).__name__}: {exc}"


async def run_load_test(base_url: str, count: int, concurrency: int) -> list[tuple[int | None, float, str | None]]:
    url = f"{base_url}/api/events"
    run_id = uuid.uuid4().hex[:8]
    sem = asyncio.Semaphore(concurrency)
    limits = httpx.Limits(
        max_connections=max(concurrency, 50),
        max_keepalive_connections=max(concurrency, 20),
    )
    timeout = httpx.Timeout(20.0)

    async with httpx.AsyncClient(limits=limits, timeout=timeout) as client:
        tasks = [send_one(client, sem, url, run_id, idx) for idx in range(count)]
        return await asyncio.gather(*tasks)


def cleanup_load_test_rows() -> tuple[bool, int, str]:
    """Delete synthetic load test rows (metadata->>'is_load_test' = 'true') from raw.web_events."""
    try:
        import psycopg
    except ImportError:
        return False, 0, "psycopg is not installed in this Python environment"

    db_url = load_supabase_db_url()
    if not db_url:
        return False, 0, "SUPABASE_DB_URL not found in environment or web/.env.local"

    try:
        with psycopg.connect(db_url, autocommit=True, connect_timeout=10) as conn:
            with conn.cursor() as cur:
                cur.execute(
                    "DELETE FROM raw.web_events WHERE metadata->>'is_load_test' = 'true'"
                )
                deleted = cur.rowcount if cur.rowcount is not None else 0
        return True, deleted, "ok"
    except Exception as exc:
        return False, 0, f"PostgreSQL cleanup error ({type(exc).__name__})"
    finally:
        del db_url


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Run async burst & rate-limit load test against POST /api/events."
    )
    parser.add_argument(
        "--base-url",
        default="http://127.0.0.1:3000",
        help="Target Next.js server base URL (default: http://127.0.0.1:3000)",
    )
    parser.add_argument(
        "--count",
        type=int,
        default=60,
        help="Total number of POST requests to fire (default: 60)",
    )
    parser.add_argument(
        "--concurrency",
        type=int,
        default=20,
        help="Maximum concurrent in-flight requests (default: 20)",
    )
    parser.add_argument(
        "--skip-cleanup",
        action="store_true",
        help="Skip deleting is_load_test=true rows from raw.web_events in finally",
    )
    args = parser.parse_args()

    if args.count < 1 or args.concurrency < 1:
        print("[FAIL] --count and --concurrency must both be >= 1.")
        return 1

    base_url = args.base_url.rstrip("/")
    cleanup_failed = False

    try:
        t_start = time.perf_counter()
        results = asyncio.run(run_load_test(base_url, args.count, args.concurrency))
        total_wall_ms = (time.perf_counter() - t_start) * 1000.0
    finally:
        if not args.skip_cleanup:
            # Allow background after() RPCs to complete before deleting synthetic rows
            time.sleep(2.5)
            ok, deleted, msg = cleanup_load_test_rows()
            if ok:
                print(f"[CLEANUP] Deleted {deleted} synthetic is_load_test rows from raw.web_events.")
            else:
                print(f"[FAIL] Cleanup failed: {msg}")
                cleanup_failed = True

    status_counts: Counter[int] = Counter()
    latencies_202: list[float] = []
    transport_errors: list[str] = []

    for status, elapsed_ms, err in results:
        if err is not None or status is None:
            transport_errors.append(err or "unknown transport error")
            continue
        status_counts[status] += 1
        if status == 202:
            latencies_202.append(elapsed_ms)

    latencies_202_sorted = sorted(latencies_202)
    p50_202 = statistics.median(latencies_202_sorted) if latencies_202_sorted else float("inf")
    p95_202 = percentile(latencies_202_sorted, 95.0)
    max_202 = latencies_202_sorted[-1] if latencies_202_sorted else 0.0
    min_202 = latencies_202_sorted[0] if latencies_202_sorted else 0.0

    count_500 = status_counts.get(500, 0)
    count_5xx = sum(cnt for code, cnt in status_counts.items() if 500 <= code < 600)
    unexpected_statuses = {
        code: cnt for code, cnt in status_counts.items() if code not in (202, 429)
    }

    print(
        f"Load Test Summary: total={args.count}, concurrency={args.concurrency}, "
        f"wall={total_wall_ms:.1f}ms"
    )
    print(f"Status counts: {dict(sorted(status_counts.items()))}, transport_errors={len(transport_errors)}")
    if latencies_202_sorted:
        print(
            f"202 Accepted Latency (ms): count={len(latencies_202_sorted)}, "
            f"min={min_202:.1f}, p50={p50_202:.1f}, p95={p95_202:.1f}, max={max_202:.1f}"
        )

    failures: list[str] = []
    if cleanup_failed:
        failures.append("DB cleanup failed")
    if transport_errors:
        failures.append(f"{len(transport_errors)} transport errors (first: {transport_errors[0]})")
    if count_500 > 0 or count_5xx > 0:
        failures.append(f"HTTP 5xx detected (500={count_500}, total_5xx={count_5xx})")
    if unexpected_statuses:
        failures.append(f"Unexpected HTTP statuses: {unexpected_statuses}")
    if not latencies_202_sorted:
        failures.append("No HTTP 202 Accepted responses recorded")
    elif p50_202 >= 300.0:
        failures.append(f"202 Accepted p50={p50_202:.1f}ms >= 300ms threshold")

    if args.count > 40 and status_counts.get(429, 0) == 0:
        failures.append(
            f"Single-IP burst count={args.count} (>40) did not trigger any HTTP 429 Too Many Requests"
        )

    if failures:
        for reason in failures:
            print(f"[FAIL] {reason}")
        return 1

    print("[PASS] Burst & rate-limit load test PASSED.")
    return 0


if __name__ == "__main__":
    sys.exit(main())

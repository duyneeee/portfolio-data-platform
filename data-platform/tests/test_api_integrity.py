"""Black-box API and Medallion DB integrity test suite for Portfolio Data Platform.

Verifies:
  a. Idempotency (POST /api/events duplicate event_id -> 202, 1 row in raw.web_events)
  b. Schema Validation (missing fields, invalid UUID, unknown event_name, >8KB -> 400/413, 0 rows)
  c. Bot Filter (Googlebot User-Agent -> 202, is_bot=true in raw, 0 rows in stg/mart)
  d. Timezone Boundary (2026-12-03T23:30:00Z -> 2026-12-04 hour 6 in stg.vw_web_events_clean)
  e. Privacy / No PII (GET /api/analytics valid schema, zero ip_hash/raw IP/user_agent/email)

Usage:
  data-platform\\.venv\\Scripts\\python.exe data-platform/tests/test_api_integrity.py
  data-platform\\.venv\\Scripts\\python.exe data-platform/tests/test_api_integrity.py --base-url https://example.vercel.app --skip-db
"""

from __future__ import annotations

import argparse
from datetime import datetime, timezone
import json
import os
from pathlib import Path
import re
import sys
import time
from typing import Any
import uuid

import httpx

REPO_ROOT = Path(__file__).resolve().parents[2]
DEFAULT_ENV_PATH = REPO_ROOT / "web" / ".env.local"

FORBIDDEN_KEYS = {
    "ip_hash",
    "user_agent",
    "email",
    "ip",
    "raw_ip",
    "client_ip",
    "ip_address",
    "event_id",
    "session_id",
}

IPV4_RE = re.compile(
    r"\b(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\."
    r"(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\."
    r"(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\."
    r"(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\b"
)
SHA256_HEX_RE = re.compile(r"^[a-fA-F0-9]{64}$")

REQUIRED_SUMMARY_KEYS = {
    "total_raw_events",
    "total_clean_events",
    "total_sessions",
    "page_views",
    "project_clicks",
    "cv_downloads",
    "outbound_clicks",
    "bots_filtered",
    "internal_filtered",
    "avg_session_duration_sec",
    "median_engaged_duration_sec",
    "bounce_rate_pct",
    "duplicate_retries_absorbed",
    "p50_ingest_ms",
    "p95_ingest_ms",
    "measured_latency_samples",
    "last_ingested_at",
    "seconds_since_last_event",
}

REQUIRED_DQ_KEYS = {
    "duplicate_event_ids",
    "null_session_ids",
    "invalid_event_names",
    "bots_filtered",
    "internal_filtered",
    "future_timestamps",
    "unexpected_page_paths",
    "invalid_session_ids",
    "duplicate_retries_absorbed",
    "events_last_24h",
    "avg_daily_events_7d",
    "freshness_status",
    "volume_anomaly_status",
    "agg_daily_kpi_rows",
    "last_agg_updated_at",
    "all_checks_passing",
}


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


def make_valid_event(
    *,
    event_id: str | None = None,
    session_id: str | None = None,
    event_name: str = "project_click",
    page_path: str = "/projects",
    target_id: str | None = "portfolio-e2e-data-platform",
    referrer: str | None = "https://www.linkedin.com/",
    metadata: dict[str, Any] | None = None,
) -> dict[str, Any]:
    payload: dict[str, Any] = {
        "event_id": event_id or str(uuid.uuid4()),
        "session_id": session_id or f"sess_int_{uuid.uuid4().hex[:8]}",
        "event_name": event_name,
        "page_path": page_path,
        "target_id": target_id,
        "referrer": referrer,
        "client_ts": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z"),
    }
    if metadata is not None:
        payload["metadata"] = metadata
    return payload


def scan_for_pii(obj: Any, path: str = "$") -> list[str]:
    """Recursively verify zero forbidden keys or PII-like string values."""
    findings: list[str] = []
    if isinstance(obj, dict):
        for k, v in obj.items():
            key_str = str(k)
            key_lower = key_str.lower()
            child_path = f"{path}.{key_str}"
            if key_lower in FORBIDDEN_KEYS:
                findings.append(f"Forbidden key '{key_str}' at {child_path}")
            findings.extend(scan_for_pii(v, child_path))
    elif isinstance(obj, list):
        for idx, item in enumerate(obj):
            findings.extend(scan_for_pii(item, f"{path}[{idx}]"))
    elif isinstance(obj, str):
        if "@" in obj:
            findings.append(f"Potential email string ('@') found at {path}")
        if IPV4_RE.search(obj):
            findings.append(f"Potential raw IPv4 address found at {path}")
        if SHA256_HEX_RE.match(obj):
            findings.append(f"Potential 64-char hex ip_hash found at {path}")
    return findings


def wait_for_row_count(
    cur: Any,
    query: str,
    params: tuple[Any, ...],
    min_count: int = 1,
    timeout_sec: float = 3.0,
) -> int:
    """Poll PostgreSQL until row count reaches min_count or timeout expires."""
    deadline = time.monotonic() + timeout_sec
    last_count = 0
    while True:
        cur.execute(query, params)
        row = cur.fetchone()
        last_count = int(row[0]) if row else 0
        if last_count >= min_count or time.monotonic() >= deadline:
            return last_count
        time.sleep(0.15)


def test_idempotency(
    client: httpx.Client,
    base_url: str,
    db_conn: Any | None,
) -> None:
    event_id = str(uuid.uuid4())
    payload = make_valid_event(
        event_id=event_id,
        metadata={"is_test": True, "suite": "idempotency"},
    )
    headers = {"User-Agent": "PortfolioIntegrityTest/1.0"}
    url = f"{base_url}/api/events"

    try:
        r1 = client.post(url, json=payload, headers=headers)
        assert r1.status_code == 202, f"First POST expected 202, got {r1.status_code}: {r1.text}"
        b1 = r1.json()
        assert b1.get("status") == "accepted", f"Unexpected first body: {b1}"
        assert b1.get("event_id") == event_id, f"Mismatched event_id in first response: {b1}"

        r2 = client.post(url, json=payload, headers=headers)
        assert r2.status_code == 202, f"Duplicate POST expected 202, got {r2.status_code}: {r2.text}"
        b2 = r2.json()
        assert b2.get("status") == "accepted", f"Unexpected duplicate body: {b2}"
        assert b2.get("event_id") == event_id, f"Mismatched event_id in duplicate response: {b2}"

        if db_conn is not None:
            with db_conn.cursor() as cur:
                wait_for_row_count(
                    cur,
                    "SELECT COUNT(*) FROM raw.web_events WHERE event_id = %s::uuid",
                    (event_id,),
                    min_count=1,
                    timeout_sec=3.0,
                )
                # Brief settle so both after() persistence tasks complete before final count check
                time.sleep(0.3)
                cur.execute(
                    "SELECT COUNT(*) FROM raw.web_events WHERE event_id = %s::uuid",
                    (event_id,),
                )
                row = cur.fetchone()
                count = int(row[0]) if row else -1
                assert count == 1, f"Expected COUNT(*)=1 in raw.web_events, got {count}"
    finally:
        if db_conn is not None:
            with db_conn.cursor() as cur:
                cur.execute(
                    "DELETE FROM raw.web_events WHERE event_id = %s::uuid",
                    (event_id,),
                )


def test_schema_validation(
    client: httpx.Client,
    base_url: str,
    db_conn: Any | None,
) -> None:
    url = f"{base_url}/api/events"
    headers = {"User-Agent": "PortfolioIntegrityTest/1.0"}

    probe_unknown_event_id = str(uuid.uuid4())
    probe_oversize_event_id = str(uuid.uuid4())
    probe_missing_field_id = str(uuid.uuid4())
    probe_ids = [probe_unknown_event_id, probe_oversize_event_id, probe_missing_field_id]

    try:
        # 1. Missing required fields
        r_missing = client.post(
            url,
            json={"event_id": probe_missing_field_id},
            headers=headers,
        )
        assert r_missing.status_code == 400, (
            f"Missing fields expected 400, got {r_missing.status_code}: {r_missing.text}"
        )

        # 2. Invalid UUID
        bad_uuid_payload = make_valid_event(event_id="not-a-valid-uuid")
        r_uuid = client.post(url, json=bad_uuid_payload, headers=headers)
        assert r_uuid.status_code == 400, (
            f"Invalid UUID expected 400, got {r_uuid.status_code}: {r_uuid.text}"
        )

        # 3. Unknown event_name
        bad_name_payload = make_valid_event(
            event_id=probe_unknown_event_id,
            event_name="hack_event",
        )
        r_name = client.post(url, json=bad_name_payload, headers=headers)
        assert r_name.status_code == 400, (
            f"Unknown event_name expected 400, got {r_name.status_code}: {r_name.text}"
        )

        # 4. Malformed JSON
        r_malformed = client.post(
            url,
            content=b"{malformed_json",
            headers={**headers, "Content-Type": "application/json"},
        )
        assert r_malformed.status_code == 400, (
            f"Malformed JSON expected 400, got {r_malformed.status_code}: {r_malformed.text}"
        )

        # 5. >8KB payload (reject with 400 or 413)
        oversized_payload = make_valid_event(
            event_id=probe_oversize_event_id,
            metadata={"padding": "x" * 9000},
        )
        oversized_bytes = json.dumps(oversized_payload).encode("utf-8")
        assert len(oversized_bytes) > 8192
        r_oversize = client.post(
            url,
            content=oversized_bytes,
            headers={**headers, "Content-Type": "application/json"},
        )
        assert r_oversize.status_code in (400, 413), (
            f">8KB payload expected 400 or 413, got {r_oversize.status_code}: {r_oversize.text}"
        )

        if db_conn is not None:
            with db_conn.cursor() as cur:
                cur.execute(
                    "SELECT COUNT(*) FROM raw.web_events WHERE event_id = ANY(%s::uuid[])",
                    (probe_ids,),
                )
                row = cur.fetchone()
                inserted = int(row[0]) if row else -1
                assert inserted == 0, f"Expected 0 rows inserted for invalid payloads, got {inserted}"
    finally:
        if db_conn is not None:
            with db_conn.cursor() as cur:
                cur.execute(
                    "DELETE FROM raw.web_events WHERE event_id = ANY(%s::uuid[])",
                    (probe_ids,),
                )


def test_bot_filter(
    client: httpx.Client,
    base_url: str,
    db_conn: Any | None,
) -> None:
    bot_event_id = str(uuid.uuid4())
    # Deliberately do NOT set is_test or is_load_test so exclusion from stg/mart proves is_bot works
    payload = make_valid_event(
        event_id=bot_event_id,
        session_id=f"sess_bot_{uuid.uuid4().hex[:8]}",
        event_name="page_view",
        page_path="/",
        target_id=None,
        metadata={"bot_probe": True},
    )
    headers = {"User-Agent": "Googlebot/2.1 (+http://www.google.com/bot.html)"}

    try:
        r = client.post(f"{base_url}/api/events", json=payload, headers=headers)
        assert r.status_code == 202, f"Bot event expected 202, got {r.status_code}: {r.text}"

        if db_conn is not None:
            with db_conn.cursor() as cur:
                found = wait_for_row_count(
                    cur,
                    "SELECT COUNT(*) FROM raw.web_events WHERE event_id = %s::uuid",
                    (bot_event_id,),
                    min_count=1,
                    timeout_sec=3.0,
                )
                assert found >= 1, "Expected bot event row in raw.web_events within 3.0s"

                cur.execute(
                    "SELECT is_bot, device_type FROM raw.web_events WHERE event_id = %s::uuid",
                    (bot_event_id,),
                )
                raw_row = cur.fetchone()
                assert raw_row is not None, "Expected bot event row in raw.web_events"
                assert raw_row[0] is True, f"Expected is_bot=True in raw.web_events, got {raw_row[0]}"

                cur.execute(
                    "SELECT COUNT(*) FROM stg.vw_web_events_clean WHERE event_id = %s::uuid",
                    (bot_event_id,),
                )
                stg_count = int(cur.fetchone()[0])
                assert stg_count == 0, f"Expected 0 rows in stg.vw_web_events_clean, got {stg_count}"

                cur.execute(
                    "SELECT COUNT(*) FROM mart.vw_fact_web_events WHERE event_id = %s::uuid",
                    (bot_event_id,),
                )
                mart_count = int(cur.fetchone()[0])
                assert mart_count == 0, f"Expected 0 rows in mart.vw_fact_web_events, got {mart_count}"
    finally:
        if db_conn is not None:
            with db_conn.cursor() as cur:
                cur.execute(
                    "DELETE FROM raw.web_events WHERE event_id = %s::uuid",
                    (bot_event_id,),
                )


def test_internal_traffic_filter(
    client: httpx.Client,
    base_url: str,
    db_conn: Any | None,
) -> None:
    internal_event_id = str(uuid.uuid4())
    # Deliberately omit is_test / is_load_test so exclusion proves metadata.is_internal works
    payload = make_valid_event(
        event_id=internal_event_id,
        session_id=f"sess_own_{uuid.uuid4().hex[:8]}",
        event_name="page_view",
        page_path="/analytics",
        target_id=None,
        metadata={"is_internal": True},
    )
    headers = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"}

    try:
        r = client.post(f"{base_url}/api/events", json=payload, headers=headers)
        assert r.status_code == 202, (
            f"Internal event expected 202, got {r.status_code}: {r.text}"
        )

        if db_conn is not None:
            with db_conn.cursor() as cur:
                found = wait_for_row_count(
                    cur,
                    "SELECT COUNT(*) FROM raw.web_events WHERE event_id = %s::uuid",
                    (internal_event_id,),
                    min_count=1,
                    timeout_sec=3.0,
                )
                assert found == 1, "Expected internal event row in raw.web_events"

                cur.execute(
                    "SELECT COUNT(*) FROM stg.vw_web_events_clean WHERE event_id = %s::uuid",
                    (internal_event_id,),
                )
                stg_count = int(cur.fetchone()[0])
                assert stg_count == 0, (
                    f"Expected 0 rows in stg.vw_web_events_clean for is_internal=true, got {stg_count}"
                )

                cur.execute(
                    "SELECT COUNT(*) FROM mart.vw_fact_web_events WHERE event_id = %s::uuid",
                    (internal_event_id,),
                )
                mart_count = int(cur.fetchone()[0])
                assert mart_count == 0, (
                    f"Expected 0 rows in mart.vw_fact_web_events for is_internal=true, got {mart_count}"
                )
    finally:
        if db_conn is not None:
            with db_conn.cursor() as cur:
                cur.execute(
                    "DELETE FROM raw.web_events WHERE event_id = %s::uuid",
                    (internal_event_id,),
                )


def test_timezone_boundary(db_conn: Any) -> None:
    tz_event_id = str(uuid.uuid4())
    tz_session_id = f"sess_tz_{uuid.uuid4().hex[:8]}"
    dummy_ip_hash = "0" * 64

    try:
        with db_conn.cursor() as cur:
            cur.execute(
                """
                INSERT INTO raw.web_events (
                  event_id,
                  session_id,
                  event_name,
                  page_path,
                  ip_hash,
                  is_bot,
                  client_ts,
                  ingested_at,
                  metadata
                )
                VALUES (
                  %s::uuid,
                  %s,
                  'page_view',
                  '/',
                  %s,
                  FALSE,
                  '2026-12-03T23:30:00Z'::timestamptz,
                  '2026-12-03T23:30:00Z'::timestamptz,
                  '{"tz_probe": true}'::jsonb
                )
                """,
                (tz_event_id, tz_session_id, dummy_ip_hash),
            )

            cur.execute(
                """
                SELECT event_date_vn::text, event_hour_vn
                FROM stg.vw_web_events_clean
                WHERE event_id = %s::uuid
                """,
                (tz_event_id,),
            )
            row = cur.fetchone()
            assert row is not None, "Timezone probe row missing from stg.vw_web_events_clean"
            event_date_vn, event_hour_vn = row[0], int(row[1])
            assert event_date_vn == "2026-12-04", (
                f"Expected event_date_vn='2026-12-04', got '{event_date_vn}'"
            )
            assert event_hour_vn == 6, (
                f"Expected event_hour_vn=6, got {event_hour_vn}"
            )
    finally:
        with db_conn.cursor() as cur:
            cur.execute(
                "DELETE FROM raw.web_events WHERE event_id = %s::uuid",
                (tz_event_id,),
            )


def test_analytics_privacy(client: httpx.Client, base_url: str) -> None:
    r = client.get(f"{base_url}/api/analytics")
    assert r.status_code == 200, f"GET /api/analytics expected 200, got {r.status_code}: {r.text}"

    data = r.json()
    assert isinstance(data, dict), "AnalyticsResponse must be a JSON object"
    assert data.get("status") in ("healthy", "degraded"), f"Invalid status: {data.get('status')}"
    assert isinstance(data.get("cached"), bool), f"cached must be bool: {data.get('cached')}"
    assert isinstance(data.get("generated_at"), str) and data["generated_at"], "Missing generated_at"

    summary = data.get("summary")
    assert isinstance(summary, dict), "summary must be an object"
    missing_summary = REQUIRED_SUMMARY_KEYS - set(summary.keys())
    assert not missing_summary, f"summary missing keys: {sorted(missing_summary)}"

    dq = data.get("data_quality")
    assert isinstance(dq, dict), "data_quality must be an object"
    missing_dq = REQUIRED_DQ_KEYS - set(dq.keys())
    assert not missing_dq, f"data_quality missing keys: {sorted(missing_dq)}"

    for list_key in ("daily_trend", "traffic_sources", "device_breakdown", "top_projects", "funnel"):
        assert isinstance(data.get(list_key), list), f"{list_key} must be a list"

    samples = data.get("samples")
    assert isinstance(samples, dict), "samples must be an object"
    for layer in ("raw", "stg", "mart"):
        assert isinstance(samples.get(layer), list), f"samples.{layer} must be a list"
        for row in samples[layer]:
            assert isinstance(row, dict), f"samples.{layer} entries must be objects"
            tag = row.get("session_tag")
            assert isinstance(tag, str) and 1 <= len(tag) <= 4, (
                f"Expected anonymized <=4-char session_tag in samples.{layer}, got {tag!r}"
            )

    pii_findings = scan_for_pii(data)
    assert not pii_findings, f"PII check failed: {'; '.join(pii_findings)}"


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Run API integrity & Medallion DB tests for portfolio-data-platform."
    )
    parser.add_argument(
        "--base-url",
        default="http://127.0.0.1:3000",
        help="Target Next.js server base URL (default: http://127.0.0.1:3000)",
    )
    parser.add_argument(
        "--skip-db",
        action="store_true",
        help="Skip direct PostgreSQL assertions/cleanup (HTTP-only verification)",
    )
    args = parser.parse_args()
    base_url = args.base_url.rstrip("/")

    db_conn = None
    if not args.skip_db:
        try:
            import psycopg
        except ImportError:
            print("[FAIL] psycopg is not installed in this Python environment.")
            return 1

        db_url = load_supabase_db_url()
        if not db_url:
            print(
                "[FAIL] SUPABASE_DB_URL not found in environment or web/.env.local "
                "(pass --skip-db for HTTP-only mode)."
            )
            return 1

        try:
            db_conn = psycopg.connect(db_url, autocommit=True, connect_timeout=10)
        except Exception as exc:
            print(f"[FAIL] Could not connect to PostgreSQL ({type(exc).__name__}).")
            return 1
        finally:
            del db_url

    failures: list[str] = []

    try:
        with httpx.Client(timeout=httpx.Timeout(15.0)) as client:
            tests: list[tuple[str, Any]] = [
                ("Idempotency", lambda: test_idempotency(client, base_url, db_conn)),
                ("Schema Validation", lambda: test_schema_validation(client, base_url, db_conn)),
                ("Bot Filter", lambda: test_bot_filter(client, base_url, db_conn)),
                ("Internal Traffic Filter", lambda: test_internal_traffic_filter(client, base_url, db_conn)),
            ]

            if db_conn is not None:
                tests.append(("Timezone Boundary", lambda: test_timezone_boundary(db_conn)))
            else:
                print("[SKIP] Timezone Boundary (skipped under --skip-db)")

            tests.append(("Privacy / No PII", lambda: test_analytics_privacy(client, base_url)))

            for name, fn in tests:
                try:
                    fn()
                    print(f"[PASS] {name}")
                except AssertionError as exc:
                    print(f"[FAIL] {name}: {exc}")
                    failures.append(name)
                except Exception as exc:
                    print(f"[FAIL] {name}: {type(exc).__name__}: {exc}")
                    failures.append(name)
    finally:
        if db_conn is not None:
            db_conn.close()

    if failures:
        print(f"\nIntegrity suite FAILED ({len(failures)} failed): {', '.join(failures)}")
        return 1

    print("\nIntegrity suite PASSED.")
    return 0


if __name__ == "__main__":
    sys.exit(main())

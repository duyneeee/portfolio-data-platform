# Architecture & Master Blueprint: Personal Portfolio & E2E Data Platform

## 1. End-to-End Architecture (2 Layers — Free 100%)

```mermaid
flowchart TD
    subgraph Cloud["LAYER 1: CLOUD 24/7 (FREE 100%)"]
        U["Visitor / Recruiter"] -->|"1. View / Click / Download CV"| WEB["Next.js Portfolio (Vercel Hobby)"]
        WEB -->|"2. navigator.sendBeacon (JSON + UUID)"| API["Next.js API Route: POST /api/events"]
        API -->|"Validate (zod) + Bot Filter + UTC + Geo"| RAW[("Supabase PostgreSQL: raw.web_events")]
        RAW -->|"SQL Views (Realtime)"| STGMART["Supabase Views: stg.* & mart.*"]
        STGMART -->|"GET /api/analytics (Aggregated Only)"| LIVE["/analytics (Live Charts)"]
        GHA["GitHub Actions Cron (Daily)"] -->|"Populate mart.agg_daily_kpi + Keep-Alive"| RAW
    end

    subgraph Local["LAYER 2: LOCAL DATA LAB (DOCKER + SQL SERVER 2022)"]
        RAW -->|"3. Incremental Watermark (ingested_at > last_ts)"| AF_EXT["Airflow Task 1: Extract from Supabase"]
        AF_EXT -->|"4. Produce JSON Events"| KAFKA["Redpanda / Kafka Topic (Docker)"]
        KAFKA -->|"5. Consumer Group + Offset"| MSSQL_RAW[("SQL Server 2022: raw.web_events")]
        MSSQL_RAW -->|"Airflow Task 2: MERGE & Transform"| MSSQL_MART[("SQL Server 2022: stg.* & mart.* Star Schema")]
        MSSQL_MART -->|"Airflow Task 3: DQ Checks"| DQ["Data Quality Report (Null / Dup / Row Count)"]
    end

    PBI["Business Power BI Projects (Separate PBIP Repos)"] -.->|"Case Study + Video Demo + Star Schema"| WEB
```

---

## 2. Architecture Decision Records (ADRs)

| Area | Locked Decision | Rationale & Trade-offs |
| :--- | :--- | :--- |
| **Web & Hosting** | Next.js (App Router, TypeScript, Tailwind CSS) on **Vercel Hobby (Free)** | Single monorepo, modern UI ecosystem (`shadcn/ui`, `Recharts`/`ECharts`), native Serverless API Routes, automated Git CI/CD. |
| **Ingestion API** | Next.js Route Handler (`POST /api/events`) | Avoids 15-min free-tier cold sleep on external Python hosts; keeps `SUPABASE_SERVICE_ROLE_KEY` strictly server-side. |
| **Cloud DB** | **Supabase PostgreSQL** (Singapore `ap-southeast-1`, Free) | 24/7 managed Postgres (500 MB free); daily GitHub Actions cron neutralizes the 7-day auto-pause limit. |
| **Cloud Pipeline** | **Option 2A** (Direct Write to `raw` + GitHub Actions Cron) | Low write latency (~100–300ms), fewer failure points for personal portfolio traffic; dedicated Message Queue learning is done with real Kafka/Redpanda in Layer 2. |
| **Event Taxonomy** | 4 core events: `page_view`, `project_click`, `cv_download`, `outbound_click` | Clean recruiter funnel (Visit → Project Click → CV Download / Contact) without noisy telemetry. |
| **Materialization** | **Option 3C (Hybrid)** | Cloud uses SQL Views (`stg`/`mart`) for instant `/analytics` updates + daily `mart.agg_daily_kpi`; Local SQL Server 2022 uses Airflow-managed physical Star Schema tables. |
| **BI Showcase** | **Option 4A** (Live `/analytics` + Power BI Case Studies under `/projects`) | Avoids building a redundant Power BI file for 4 web events; showcases deeper business BI projects via Star Schema, DAX/TMDL, demo videos, and dedicated PBIP repos. |

---

## 3. Data Contract & Medallion Schema

### 3.1. Event Payload (`POST /api/events`)
```json
{
  "event_id": "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
  "session_id": "sess_f8c2a190",
  "event_name": "project_click",
  "page_path": "/projects",
  "target_id": "retail-sales-inventory-bi",
  "referrer": "https://www.linkedin.com/",
  "client_ts": "2026-12-03T09:50:00.000Z",
  "metadata": {
    "viewport_w": 1440
  }
}
```
- **Server-enriched fields** (never trusted from client): `ingested_at` (UTC timestamp — watermark key), `country_code`, `city` (from Vercel geo headers), `device_type`, `ip_hash` (salted SHA-256), `is_bot`.

### 3.2. Table & View Grains
| Layer | Object | Grain (1 row = ...) | Key |
| :--- | :--- | :--- | :--- |
| `raw` | `raw.web_events` | 1 valid ingested event (append-only) | `event_id` (PK) |
| `meta` | `meta.etl_watermarks` | 1 incremental pipeline state (Local DW) | `pipeline_name` (PK) |
| `stg` | `stg.web_events_clean` | 1 deduplicated human event (`is_bot = false`), converted to `UTC+7` (`Asia/Ho_Chi_Minh`) with normalized `traffic_source` | `event_id` |
| `mart` | `mart.fact_web_events` | 1 clean event ready to join dimensions | `event_id` |
| `mart` | `mart.fact_sessions` | 1 visitor session with duration, page count, `has_cv_download`, `has_project_click` | `session_id` |
| `mart` | `mart.agg_daily_kpi` | 1 VN calendar day (`event_date_vn`) populated daily by GitHub Actions | `event_date_vn` |
| `mart` | `mart.dim_date`, `dim_page`, `dim_project` | Calendar, route group, and project catalog dimensions | `date_key` / `page_path` / `project_id` |

---

## 4. Capacity Budget, Load Testing & Verification Plan

### 4.1. Free-Tier Capacity Guardrails
- **Vercel Hobby**: Cache `GET /api/analytics` (30–60s) to avoid hammering Supabase on page refreshes.
- **Supabase Free (500 MB)**: ~1 KB/event holds 300k+ events; enforce per-IP rate limiting on `/api/events` to prevent bot spam from exhausting storage; run daily cron to prevent 7-day auto-pause.
- **GitHub Actions**: Public repo gets unlimited minutes; set `timeout-minutes: 5` on every job.
- **Local Docker Lab (16 GB RAM host)**: Configure `.wslconfig` (`memory=6GB`) and use **Redpanda** (Kafka-compatible, low memory footprint) alongside Airflow + SQL Server 2022.

### 4.2. Mandatory Verification Matrix (Before Merging to `main`)
1. **Idempotency**: Duplicate `event_id` submitted twice → no HTTP 500, exactly 1 row in `raw.web_events` (`ON CONFLICT (event_id) DO NOTHING`).
2. **Schema Rejection**: Missing fields or unlisted `event_name` → HTTP `400 Bad Request`, 0 rows inserted.
3. **Bot Filter**: `User-Agent: Googlebot/2.1` → flagged `is_bot = true`, excluded from `stg`/`mart`.
4. **Timezone Conversion**: `23:30 UTC` maps to next calendar day `06:30 UTC+7` in `event_date_vn`.
5. **Burst & Rate-Limit Load Test**: Async Python test firing 50–100 concurrent requests against Preview/Local → target `p50 < 300ms`, rate-limit threshold enforces `429 Too Many Requests` without breaking DB pooling.
6. **Graceful Degradation**: Portfolio UI renders 100% cleanly even if Supabase or `/api/events` is temporarily unreachable.

---

## 5. Rollout Phases & Stage Gates

- **Gate 0 (Readiness)**: Blueprint locked, Git repo & local email configured, GitHub / Vercel / Supabase accounts ready.
- **Phase 1 — Cloud Core**: Next.js Portfolio (`/` & `/projects`), Supabase Medallion SQL (`raw`/`stg`/`mart`), Ingestion API (`POST /api/events`), Live Analytics (`GET /api/analytics` & `/analytics`), Functional + Load Tests, Vercel Production deploy.
- **Phase 2 — Cloud Automation**: GitHub Actions `ci-web.yml` (lint/typecheck/build) and `daily-supabase-agg.yml` (daily `mart.agg_daily_kpi` + keep-alive).
- **Phase 3 — Local Data Platform**: WSL2 + Docker Compose (Redpanda + Airflow), SQL Server 2022 `PortfolioDW`, Incremental Watermark Producer/Consumer, Airflow DAG (`Extract → Stream → MERGE Star Schema → DQ Checks`).

# Personal Portfolio & End-to-End Data Platform

A personal Data/BI portfolio website paired with a **100% free-tier, two-layer End-to-End (E2E) Data Platform** that captures real visitor telemetry and processes it through both Cloud and Local Data Engineering stacks.

## Architecture Overview

- **Layer 1 — Cloud 24/7 (Free Tier)**
  - **Web & Ingestion API**: Next.js (App Router, TypeScript, Tailwind CSS) hosted on **Vercel Hobby**, exposing `POST /api/events` (schema validation with `zod`, bot filtering, server-side UTC enrichment, salted SHA-256 IP hashing) and `GET /api/analytics`.
  - **Cloud Database**: **Supabase (PostgreSQL)** implementing Medallion views (`raw.web_events` -> `stg.web_events_clean` -> `mart.fact_web_events` / `mart.fact_sessions`).
  - **Cloud Automation**: **GitHub Actions** CI checks and daily cron workflow populating `mart.agg_daily_kpi` (also keeping Supabase active).
- **Layer 2 — Local Data Lab (Docker Compose + SQL Server 2022)**
  - **Incremental Watermark ETL**: Python producer extracting only new rows (`ingested_at > last_watermark`) from Supabase.
  - **Event Streaming**: **Redpanda (Kafka-compatible)** topic + consumer group with offset tracking loading into local **SQL Server 2022** (`PortfolioDW`).
  - **Orchestration & Warehouse**: **Apache Airflow** DAG orchestrating `Extract -> Stream -> MERGE Star Schema -> Data Quality Checks`.

## Repository Structure

```text
portfolio-data-platform/
├── .github/workflows/   # CI checks & daily Supabase aggregation cron
├── docs/                # Architecture blueprint & runbooks
├── web/                 # Next.js Portfolio, Ingestion API & Live /analytics page
├── sql/
│   ├── supabase/        # PostgreSQL DDL & Medallion views (raw, stg, mart)
│   └── sqlserver/       # T-SQL DDL, watermark metadata & Star Schema MERGE procedures
└── data-platform/       # Local Docker lab: Redpanda (Kafka), Airflow DAGs & load tests
```

## Documentation

- [Architecture & Master Blueprint](docs/architecture.md)

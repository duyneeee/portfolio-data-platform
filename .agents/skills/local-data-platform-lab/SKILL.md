---
name: local-data-platform-lab
description: >-
  Set up and operate Phase 3 Local Data Platform on Windows: WSL2 memory limits,
  Docker Compose (Redpanda Kafka-compatible broker + Apache Airflow), Python
  Incremental Watermark Producer/Consumer, and local SQL Server 2022 PortfolioDW
  physical Star Schema + Data Quality checks. Activate only when working on
  Phase 3 (data-platform/ or sql/sqlserver/).
---

# Local Data Platform Lab Skill (Phase 3)

## Scope
Applies to `data-platform/` and `sql/sqlserver/` running on the local Windows laptop (**16 GB RAM / 14.9 GB usable**, **SQL Server 2022 Local** with ODBC Driver 17/18).

## Hardware & Resource Guardrails (16 GB RAM Host)
1. **WSL2 Memory Cap**: Before starting Docker containers, create/verify `C:\Users\<User>\.wslconfig`:
   ```ini
   [wsl2]
   memory=6GB
   processors=4
   swap=2GB
   ```
   This guarantees Windows, SQL Server 2022, and IDE stay responsive.
2. **Broker Choice**: Use **Redpanda** (single C++ binary, 100% Kafka wire-protocol compatible, includes Redpanda Console UI) instead of JVM Kafka + ZooKeeper to save ~2 GB RAM.
3. **Airflow Footprint**: Use `LocalExecutor` (with Postgres metadata DB) instead of CeleryExecutor + Redis workers to keep container RAM lean.

## Pipeline Architecture (Cấp 2 + Cấp 3 Combined)
1. **Watermark Metadata (`PortfolioDW.meta.etl_watermarks`)**:
   - Tracks `pipeline_name`, `last_ingested_at` (DATETIME2 UTC), `last_run_at`, `rows_loaded`, `status`.
2. **Producer (`data-platform/streaming/producer.py`)**:
   - Reads `last_ingested_at` from SQL Server `meta.etl_watermarks`.
   - Extracts only new rows from Supabase (`WHERE ingested_at > last_ingested_at ORDER BY ingested_at ASC`) with pagination.
   - Publishes JSON messages keyed by `session_id` to Redpanda/Kafka topic `portfolio.web_events.raw`.
3. **Consumer (`data-platform/streaming/consumer.py`)**:
   - Subscribes via Consumer Group (`sqlserver-loader`), commits offsets **only after** successful batch upsert (`MERGE` on `event_id`) into SQL Server `PortfolioDW.raw.web_events`.
   - Updates `meta.etl_watermarks` atomically upon batch completion.
4. **Airflow DAG (`data-platform/airflow/dags/dag_portfolio_etl.py`)**:
   - Task 1: `extract_and_produce` (Supabase → Redpanda)
   - Task 2: `consume_to_sqlserver_raw` (Redpanda → `PortfolioDW.raw.web_events`)
   - Task 3: `transform_stg_and_mart` (T-SQL Stored Procedures `MERGE` into physical `stg.web_events_clean`, `mart.fact_web_events`, `mart.fact_sessions`, `mart.dim_*`)
   - Task 4: `data_quality_checks` (verify zero duplicate `event_id`, zero null PKs, row count reconciliation `raw` human rows == `mart.fact_web_events`).

## Verification Rules
- Never run `DROP`/`TRUNCATE` on existing unrelated databases on local SQL Server — scope all work strictly to database `PortfolioDW`.
- Verify idempotency by re-running the DAG for the same time window and confirming zero duplicate rows in `PortfolioDW.mart.fact_web_events`.

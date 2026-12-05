# Project Progress & Handoff Log

> **Cập nhật lần cuối**: 2026-12-05
> **Trạng thái hiện tại**: Hoàn tất **Phase 1 (Cloud Core)**, **Phase 2 (Cloud Automation)** & **v1.1 Technical Hardening + dbt Core** — toàn bộ pipeline SQL/dbt, Next.js App, 33 dbt tests, failable DQ checks, static dbt Docs và Vercel Production (`https://portfolio-data-platform-theta.vercel.app`) đã hoạt động ổn định. Sẵn sàng cá nhân hóa nội dung/CV/ảnh BI và triển khai **Phase 3 (Local Data Platform Lab)** ở phiên sau.

---

## 1. Các mốc đã hoàn thành
- [x] **Gate 0 — Thiết kế & Khởi tạo Monorepo**:
  - Chốt kiến trúc 2 tầng (Next.js + Vercel Hobby, Supabase Singapore, Ingestion API `/api/events`, Option 2A + Hybrid Medallion Option 3C, 4 core events, Option 4A Live `/analytics` + Business BI Case Studies, Local Lab Redpanda + Airflow + SQL Server 2022).
  - Thiết lập Git workflow (`main` / `dev` / `feat/*` PRs), `git config --local user.email` cá nhân, `.gitignore` bảo vệ `.env*` và `.venv/`.
- [x] **Phase 1A — Supabase Medallion SQL (`sql/supabase/`)**:
  - Triển khai idempotent `01_raw.sql` (`raw.web_events` + watermark index `ingested_at`), `02_stg.sql` (`stg.vw_web_events_clean` lọc bot/load-test, deduplicate `event_id`, convert `UTC+7` `Asia/Ho_Chi_Minh`, chuẩn hóa `traffic_source`), `03_mart.sql` (`mart.vw_fact_web_events`, `mart.vw_fact_sessions`, `mart.vw_data_quality`, `mart.agg_daily_kpi`, `mart.refresh_agg_daily_kpi`).
  - Khóa RLS chặt chẽ trên `raw.web_events` (chặn `anon`/`authenticated`) và tạo RPC boundary `service_role`-only (`public.rpc_ingest_web_event`, `public.rpc_get_analytics_snapshot`).
- [x] **Phase 1B — Next.js 16.5.0 Portfolio & Telemetry App (`web/`)**:
  - App Router + TypeScript strict + Tailwind CSS v4 (tương thích Node `v26.14.0`), song ngữ **EN/VI**, Dark/Light theme, Blueprint Grid Canvas, Command Palette (`⌘K`), `public/cv.pdf`, `public/favicon.ico`.
  - Routes: `/` (Hero, Evidence Strip, Bento Case Studies, Stack Map, Timeline, Contact), `/projects` & `/projects/[slug]` (7-part Case Study Template với dữ liệu synthetic), và flagship `/analytics` (Live Architecture Diagram với particle animation, "Send test event", Session Data Receipt, Medallion Layer Inspector `raw | stg | mart`, Data Quality Panel, Recharts + accessible tables, Semantic Definitions).
  - Backend APIs: `POST /api/events` (`zod` validation, payload guard 8 KB, memory-bounded sliding-window rate limiter, bot/geo/device enrichment, `ip_hash` salted SHA-256, non-blocking `after()` insert trả `202 Accepted`) và `GET /api/analytics` (zero-PII snapshot + `s-maxage=30` & fallback cache).
- [x] **Phase 1C — Verification & Load Test Suite (`data-platform/tests/`)**:
  - `test_api_integrity.py`: Idempotency (`event_id`), Schema validation (`400`), Bot filter (`Googlebot/2.1`), Timezone boundary (`23:30 UTC` -> `06:30 UTC+7`), Privacy/No-PII check trên `GET /api/analytics`.
  - `load_test_events.py`: Burst concurrency & sliding-window `429` rate-limit test (`p50 < 300ms`, `0` lỗi `500`, cleanup `is_load_test` rows).
  - Headless Chrome UI/a11y verification trên Desktop (`1440px`) & Mobile (`375px`), Dark/Light, EN/VI, `⌘K`, `/analytics` live flow.
- [x] **Phase 2 — GitHub Actions CI/CD & Cloud Automation (`.github/workflows/`)**:
  - `ci-web.yml`: Tự động chạy `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build` trên PR/push vào `dev` và `main`.
  - `daily-supabase-agg.yml`: Cron hàng ngày (`05 17 * * *` UTC = `00:05 UTC+7`) + `workflow_dispatch` gọi `mart.refresh_agg_daily_kpi(2)` qua `SUPABASE_DB_URL` (IPv4 Session Pooler `*.pooler.supabase.com:5432`, `sslmode=require`) trong GitHub Secrets — kiêm keep-alive chống Supabase 7-day auto-pause.
- [x] **Vercel Production Deployment**:
  - Project `portfolio-data-platform` (`Root Directory = web`, Serverless Region `sin1` Singapore, `Node.js 26.x`).
  - Production URL: `https://portfolio-data-platform-theta.vercel.app`.
- [x] **v1.1 — Technical Hardening, dbt Core (1A) & Serverless Trade-off (2A)**:
  - **dbt Core (`dbt/`)**: Dựng project `dbt-postgres` (`stg_web_events_clean`, `mart_fact_web_events`, `mart_fact_sessions`, `mart_data_quality`, `mart_agg_daily_kpi` incremental), 33 generic + 4 singular data tests (`PASS=38 WARN=0`), `dbt source freshness`, và xuất static dbt Docs + Lineage tại `/dbt-docs/index.html`.
  - **SQL Single Source of Truth**: Thêm `scripts/sync_sql_snippets.py` (kèm CI check `--check` trong `ci-web.yml`) để đồng bộ trực tiếp SQL từ `sql/supabase/` và `dbt/models/` vào `web/src/data/sql-sources.generated.ts`, bỏ `DISTINCT ON` thừa ở `stg`.
  - **Failable Data Quality & Measured Telemetry**: Bổ sung các check có thể fail thật (Freshness SLA, Future Timestamp Guard, Route Whitelist, Session ID Format, 24h vs 7d Volume Anomaly), log `ingest_latency_ms` (`p50`/`p95`) và `duplicate_retries_absorbed`.
  - **Strict Metrics & Owner Filter**: Tách riêng `Page View` vs `Tab Session`, thay `Avg Session Duration` bằng `Median Engaged Duration` (`> 1` event) + `Bounce Rate (%)`, thêm cờ loại traffic chủ web (`?internal=1` hoặc toggle trong `⌘K`), và làm rõ trade-off rate limit in-memory trên Serverless (2A).
  - **UI, Consistency & Social Preview**: Nhất quán chức danh `Data Analyst → Analytics Engineer` toàn site & CV mẫu, thêm câu giải thích plain-English ngay dưới Hero, tách rạch ròi Layer 1 (Live) vs Phase 3 (Planned), sửa nút `⌘K`, chống scrape email ở HTML SSR, và thêm Dynamic OG Image (`/opengraph-image`).
  - **Automation Upgrade**: Nâng cấp `daily-supabase-agg.yml` chạy `dbt build` + `dbt source freshness` hàng ngày trên GitHub Actions.

---

## 2. Hiện trạng môi trường máy Local
- **OS**: Windows (PowerShell 7.7.0 / Windows PowerShell 5.1)
- **RAM**: 16 GB vật lý (14.9 GB usable) | **Ổ C trống**: >300 GB
- **Git**: `2.56.1` | **GitHub CLI (`gh`)**: `2.106.1` | **Vercel CLI**: `68.6.0`
- **Node.js / npm**: `v26.14.0` / `11.21.3` (`web/` build/lint/typecheck pass)
- **Python**: `3.12.10` (`.venv` tại `data-platform/.venv/` với `psycopg`, `httpx`, `tzdata`)
- **SQL Server 2022 Local**: `MSSQLSERVER` đang chạy trên `localhost` + ODBC Driver 17 & 18 (sẵn sàng cho Phase 3)
- **WSL2 & Docker Desktop**: Chưa cài — thực hiện ở Phase 3.

---

## 3. Việc làm tiếp theo (Phase 3 — Phiên làm việc sau)
1. **Phase 3 — Local Data Platform Lab (`data-platform/`, `sql/sqlserver/`)**:
   - Cấu hình `.wslconfig` (`memory=6GB`), cài WSL2 + Docker Desktop, dựng Docker Compose với **Redpanda** (Kafka-compatible) + **Apache Airflow**.
   - Khởi tạo **SQL Server 2022 Local (`PortfolioDW`)** với Star Schema vật lý (`raw.web_events`, `meta.etl_watermarks`, `stg.*`, `mart.dim_*`, `mart.fact_*`).
   - Xây dựng Python Incremental Watermark Producer/Consumer (`ingested_at > last_ts`), Airflow DAG (`Extract → Stream → MERGE Star Schema → Data Quality Checks`).
2. **Cá nhân hóa nội dung Portfolio**:
   - Người dùng cập nhật nội dung CV thật (`web/public/cv.pdf`), mô tả chi tiết & link repo PBIP/video demo cho các Case Studies khi sẵn sàng.

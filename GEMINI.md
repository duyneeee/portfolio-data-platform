# Project Context & Working Rules: portfolio-data-platform

## 1. Mục tiêu dự án
Xây dựng **Website Portfolio cá nhân** kết hợp **End-to-End (E2E) Data Platform 2 tầng (Free 100%)** để vừa có sản phẩm thực tế gửi nhà tuyển dụng, vừa thực hành bài bản kỹ năng Data Engineering & BI:
- **Tầng 1 — Cloud 24/7 (Free 100%)**: Next.js (App Router, TypeScript, Tailwind CSS) trên **Vercel Hobby** + Ingestion API (`POST /api/events`) + **Supabase PostgreSQL** (`raw` + SQL Views `stg`/`mart` + `mart.agg_daily_kpi`) + trang Live Analytics (`/analytics`) + **GitHub Actions** CI & daily cron (kiêm keep-alive tránh Supabase auto-pause 7 ngày).
- **Tầng 2 — Local Data Lab (Free 100%)**: **Docker Compose** trên laptop (**Redpanda/Kafka** + **Apache Airflow**) kéo **Incremental Watermark** từ Supabase → streaming qua Kafka Topic → **SQL Server 2022 Local (`PortfolioDW`)** với bảng vật lý chuẩn **Star Schema** + Data Quality checks.
- **Power BI Showcase**: Trang `/analytics` trên web đảm nhiệm trực tiếp báo cáo telemetry của portfolio; các dự án Power BI nghiệp vụ chuyên sâu được trình bày dạng **Case Study** trong `/projects` (Star Schema, DAX/TMDL, Video Demo, link repo PBIP riêng).

---

## 2. Quy tắc cộng tác bắt buộc (Working Agreements)
- **Ngôn ngữ**: Luôn phản hồi bằng **Tiếng Việt**, giữ nguyên thuật ngữ kỹ thuật bằng Tiếng Anh (SQL, API, UUID, Idempotency, Incremental Watermark, Star Schema, DAG, Offset, CI/CD...).
- **Chế độ thực thi (Autonomous Mode — đã được người dùng cấp quyền ngày 2026-12-04)**:
  - Đội agent được phép tự động thực thi E2E: tạo nhánh `feat/*`, commit, `git push`, tạo Pull Request (`gh pr create`), merge vào `dev` và `main`, chạy SQL idempotent lên Supabase, thiết lập GitHub Actions Secrets, và deploy Vercel Preview/Production.
  - **Điều kiện bắt buộc trước khi merge vào `main` / deploy Production**: phải pass đầy đủ Verification Gates (`lint`, `typecheck`, `build`, `functional test`, `burst load test`).
  - **Nội dung Portfolio**: dùng nội dung mẫu chuyên nghiệp (English, dữ liệu synthetic, placeholder CV PDF) để hoàn thiện E2E trước; người dùng sẽ tự cập nhật text & CV thật sau.
- **Chuẩn bị kỹ trước khi thực thi**: Luôn kiểm tra điều kiện môi trường, tương thích phiên bản, Git status (chắc chắn không lộ secrets) và chạy đủ kiểm thử trước khi publish.
- **Bảo vệ dữ liệu phá hủy**: Không tự ý chạy DDL/DML mang tính xóa bỏ dữ liệu production (`DROP DATABASE`, `TRUNCATE` dữ liệu thật ngoài phạm vi test cleanup).

---

## 3. Ràng buộc kỹ thuật & Bảo mật (Guardrails)
- **Free 100%**: Mọi giải pháp đề xuất phải chạy miễn phí hoàn toàn (tôn trọng giới hạn Vercel Hobby, Supabase 500 MB & 7-day auto-pause, GitHub Actions public repo).
- **Git & Secrets Hygiene**:
  - Tuyệt đối **không commit** `.env`, `.env.local`, `SUPABASE_SERVICE_ROLE_KEY`, `IP_HASH_SALT`, mật khẩu DB hay bất kỳ credential nào.
  - Quy trình nhánh: `main` (Production Vercel) ← `dev` (tích hợp & Preview) ← `feat/*` (tính năng lẻ).
  - Repo này dùng `git config --local user.email` cá nhân (không dùng email công việc).
  - **Không đưa dữ liệu thật hay thông tin nội bộ của bất kỳ doanh nghiệp nào** vào repo Public này; mọi Case Study nghiệp vụ phải dùng dữ liệu mô phỏng (synthetic).
- **Data Contract bất biến**:
  - 4 sự kiện cốt lõi: `page_view`, `project_click`, `cv_download`, `outbound_click`.
  - Khóa chống trùng (Idempotency): `event_id` (UUID v4).
  - Cột Watermark chính: `ingested_at` (server UTC).
  - Không lưu IP thô (`ip_hash` bằng salted SHA-256); `GET /api/analytics` chỉ trả dữ liệu tổng hợp đã ẩn danh.
- **Môi trường máy Local**:
  - Windows + PowerShell 7 (chú ý shell chạy tool có thể là PowerShell 5.1 — không dùng `&&`/`||`).
  - RAM 16 GB (14.9 GB usable), ổ C trống >300 GB, đã cài `Git 2.56`, `Node v26.14` *(cần verify tương thích với Next.js khi init)*, `Python 3.12`, `SQL Server 2022 Local` + ODBC 17/18.
  - Ở Giai đoạn 3 (Docker Lab): bắt buộc cấu hình `.wslconfig` giới hạn `memory=6GB` và dùng **Redpanda** (tương thích Kafka API) để tiết kiệm RAM.

---

## 4. Tài liệu & Skills dự án
- Kiến trúc đầy đủ & Kế hoạch kiểm thử tải: `docs/architecture.md`
- Thông tin cá nhân, nội dung & Design System UI/UX: `docs/profile-brief.md`
- Trạng thái hiện tại & Việc cần làm tiếp theo: `docs/progress.md`
- Workspace Skills (`.agents/skills/`):
  - `nextjs-telemetry-ingestion` — Dựng Web Portfolio, Client Tracker, API `/api/events` & `/api/analytics`.
  - `ui-ux-pro-max` — Design Intelligence (Design System Generator, typography, color palettes, responsive, accessibility, charts, Next.js/Tailwind/shadcn UI rules).
  - `supabase-medallion-sql` — Dựng PostgreSQL DDL, Medallion Views (`raw`/`stg`/`mart`), RLS & GitHub Actions cron.
  - `api-load-and-integrity-test` — Kiểm thử Idempotency, Validation, Bot Filter, Timezone & Burst Load Test.
  - `local-data-platform-lab` — Dựng WSL2/Docker (Redpanda + Airflow), Incremental Watermark ETL & SQL Server 2022 `PortfolioDW`.

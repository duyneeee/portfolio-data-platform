# Project Progress & Handoff Log

> **Cập nhật lần cuối**: 2026-12-03
> **Trạng thái hiện tại**: Hoàn tất thiết kế tổng thể (**Gate 0**), đã khởi tạo khung Monorepo & Workspace Rules/Skills, sẵn sàng push commit đầu tiên và bước vào **Giai đoạn 1 (Cloud Core)**.

---

## 1. Các mốc đã hoàn thành
- [x] Chốt kiến trúc 4 bước (Next.js + Vercel Hobby, Supabase Singapore, Ingestion API `/api/events`, Option 2A + Hybrid Medallion Option 3C, 4 core events, Option 4A Live `/analytics` + Business BI Case Studies, Local Lab Redpanda + Airflow + SQL Server 2022).
- [x] Tạo đủ 3 tài khoản Cloud Free: GitHub cá nhân (`duyneeee`), Vercel Hobby, Supabase Free.
- [x] Tạo repo Public `https://github.com/duyneeee/portfolio-data-platform.git` và `git clone` về `C:\Project\portfolio-data-platform`.
- [x] Thiết lập `git config --local user.email` riêng cho repo cá nhân (tách khỏi global config).
- [x] Dựng khung Monorepo sạch (`.gitignore`, `README.md`, `GEMINI.md`, `docs/architecture.md`, `docs/progress.md`, `.agents/skills/*`, các thư mục chuẩn).

## 2. Hiện trạng môi trường máy Local (đã kiểm tra thực tế)
- **OS**: Windows (PowerShell 7.7.0 / Windows PowerShell 5.1)
- **RAM**: 16 GB vật lý (14.9 GB usable) | **Ổ C trống**: ~311.8 GB
- **Git**: `2.56.1` (OK)
- **Node.js / npm**: `v26.14.0` / `11.21.3` *(Lưu ý: v26 không phải LTS — cần verify tương thích khi khởi tạo Next.js trong `web/`)*
- **Python**: `3.12.10` (`pyodbc`, `pandas`, `openpyxl` có sẵn; sẽ dùng `.venv` riêng cho `data-platform/`)
- **SQL Server 2022 Local**: `MSSQLSERVER` đang chạy trên `localhost` + ODBC Driver 17 & 18 (OK, sẵn sàng cho Giai đoạn 3)
- **WSL2 & Docker Desktop**: Chưa cài — **để tới Giai đoạn 3 mới cài**.

## 3. Việc làm tiếp theo ngay khi mở workspace này
1. **Bước 1.1 — Push Commit đầu tiên & tạo nhánh `dev`**:
   - Kiểm tra `git status`, commit khung Monorepo + `GEMINI.md` + `.agents/skills/` lên `main`, sau đó tạo nhánh `dev` và push lên `origin`.
2. **Bước 1.2 — Khởi tạo Project Supabase & chạy SQL Medallion**:
   - Đảm bảo đã tạo project Supabase (region **Singapore `ap-southeast-1`**).
   - Viết và chạy lần lượt `sql/supabase/01_raw.sql`, `02_stg.sql`, `03_mart.sql` + khóa RLS bảo mật bảng `raw`.
3. **Bước 1.3 — Dựng Next.js App (`web/`) + Ingestion API + Live `/analytics`**:
   - Khởi tạo Next.js (TypeScript + Tailwind CSS) trong `web/` (kiểm tra tương thích Node v26).
   - Tạo `web/.env.local` (từ `web/.env.example`) để người dùng tự điền `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `IP_HASH_SALT`.
   - Implement Client Tracker (`sendBeacon` + UUID), `POST /api/events`, `GET /api/analytics`, và UI Portfolio (`/`, `/projects`, `/analytics`).
4. **Bước 1.4 — Kiểm thử & Deploy Vercel**:
   - Chạy bộ test Idempotency, Validation, Bot Filter, Timezone, Burst Load Test (`data-platform/tests/load_test_events.py`).
   - Kết nối repo với Vercel (Root Directory = `web`), cấu hình Environment Variables và verify Production.

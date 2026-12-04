# Profile, Content & UI/UX Design Brief

> **Cập nhật lần cuối**: 2026-12-04
> **Trạng thái**: Đã chốt — Single Source of Truth cho toàn bộ đội Agent khi triển khai Phase 1 & Phase 2.

---

## 1. Personal Profile (Hero, About & Contact)
- **Display Name**: `Tran Duc Duy`
- **Target Role / Positioning**: `Analytics Engineer` *(Transitioning from Data Analyst → Analytics Engineer)*
- **Short Bio**: Dùng nội dung mẫu chuyên nghiệp theo định vị *Data Analyst → Analytics Engineer* (SQL, data modeling, Medallion architecture, BI engineering, data quality). Sẽ đồng bộ theo CV thật khi người dùng cập nhật `web/public/cv.pdf`.
- **Public Links**:
  - **GitHub**: `https://github.com/duyneeee`
  - **LinkedIn**: `https://www.linkedin.com/in/duy-the-data-analyst/`
  - **Email**: `duyca.1404@gmail.com`
  - **Location**: `Ho Chi Minh City, Vietnam`
- **Assets (Phase 1 Initial)**:
  - **CV PDF**: Tạo file PDF placeholder sạch, chuyên nghiệp tại `web/public/cv.pdf` để kiểm thử đầy đủ event `cv_download` (người dùng sẽ thay file CV thật sau).
  - **Avatar**: Thiết kế tối giản kiểu editorial/tech không cần ảnh cá nhân ở đợt đầu.

---

## 2. Portfolio Projects (`/projects`)
> **Guardrail**: Tuyệt đối không dùng tên hoặc dữ liệu nội bộ của bất kỳ doanh nghiệp nào — toàn bộ số liệu Case Study phải là dữ liệu thật của chính nền tảng này hoặc dữ liệu mô phỏng (synthetic).

- **Project 1 (Core Live Project)**: **Personal Portfolio & 2-Layer E2E Data Platform**
  - Stack: Next.js (App Router, TypeScript), Supabase PostgreSQL (Medallion `raw`/`stg`/`mart`), GitHub Actions CI & Daily Cron, Redpanda (Kafka), Apache Airflow, SQL Server 2022 (`PortfolioDW`).
- **Project 2 & 3 (Synthetic Case Studies — sẵn cấu trúc trong `web/src/data/projects.ts` để người dùng thay bằng dự án thật sau deploy)**:
  - Tuân thủ cố định **Template 7 phần cho mọi Case Study**:
    1. Context & Problem (2 sentences)
    2. **Impact** (metrics upfront)
    3. Data Model & Lineage (ERD / DAG diagram)
    4. Design Decisions & Trade-offs
    5. Data Quality & Tests
    6. Results & Lessons Learned
    7. **"Plain-English Summary / Giải thích cho người không chuyên"** (3–4 sentences for non-technical recruiters)

---

## 3. Localization (Bilingual EN / VI)
- Hỗ trợ **Song ngữ `EN / VI`** có nút chuyển trực tiếp trên navbar và Command Palette (`⌘K`), lưu lựa chọn vào `localStorage`.
- Mặc định: `EN` (hoặc giữ lựa chọn gần nhất của người dùng). Toàn bộ copy ở Hero, Navigation, Case Studies, Stack Map, Timeline và `/analytics` (kể cả bảng định nghĩa metric & privacy footer) đều có bản dịch song ngữ chuẩn xác.

---

## 4. Design System & Visual Direction

### 4.1. Color Tokens (WCAG AA Verified)
```css
:root[data-theme="dark"] {
  --bg:           #081231;  /* Deep navy canvas */
  --surface:      #0C1B48;  /* Brand navy surface/cards */
  --surface-2:    #12275F;  /* Elevated surface */
  --border:       rgba(98, 167, 234, 0.16);
  --text:         #E8EEFF;  /* 15.9:1 on --bg */
  --text-mute:    #9FB3D9;  /* 8.7:1 on --bg, 7.8:1 on --surface */
  --primary:      #62A7EA;  /* 6.5:1 on navy: links, secondary text, charts */
  --primary-fill: #62A7EA;
  --accent:       #F2EA1E;  /* 13.1:1 on navy: high-signal accent ONLY (<5% area) */
  --on-accent:    #0C1B48;  /* 13.1:1 on --accent */
  --ok:           #34D399;
  --bad:          #FB7185;
  --chart-3:      #A5B4FC;
  --chart-4:      #2DD4BF;
}

:root[data-theme="light"] {
  --bg:           #F5F8FD;
  --surface:      #FFFFFF;
  --surface-2:    #E9F1FB;
  --border:       rgba(12, 27, 72, 0.12);
  --text:         #0C1B48;  /* 15.6:1 on --bg */
  --text-mute:    #4A5B85;  /* 6.3:1 on --bg */
  --primary:      #1A5FA8;  /* 6.1:1 on white: text & links */
  --primary-fill: #62A7EA;  /* Fills & chart series */
  --accent:       #F2EA1E;  /* Highlighter swatch behind navy text ONLY (never text on white) */
  --on-accent:    #0C1B48;
  --ok:           #059669;
  --bad:          #E11D48;
  --chart-3:      #6366F1;
  --chart-4:      #0D9488;
}
```
- **Color Budget**: ~65% navy/neutral, ~30% blue (`#62A7EA` / `#1A5FA8`), **<5% yellow `#F2EA1E`** (tối đa 2–3 điểm vàng mỗi màn hình: chấm `LIVE` + KPI nổi bật nhất, 1 nút CTA chính duy nhất, vệt highlighter sau 1 từ trong headline, focus ring `2px` có offset).
- **Theme Behavior**: Lần đầu theo `prefers-color-scheme`, fallback về `dark`; nút toggle lưu lựa chọn (`next-themes` với `attribute="data-theme"`). Light theme được thiết kế riêng theo token ở trên, không đảo màu cơ học.
- **Chart Series**: Hai series chính là xanh dương và vàng (ở light mode dùng viền/màu đủ tương phản), phân biệt rõ với người mù màu đỏ-lục; mọi biểu đồ đều có bảng dữ liệu thay thế hỗ trợ screen reader.

### 4.2. Typography (`next/font/google`)
- **Display / Headings**: `Bricolage Grotesque` — Hero `clamp(2.75rem, 7vw, 6rem)`, H2 `2.25rem`.
- **Body**: `Inter` — `1rem / 1.65`.
- **Technical / Data / SQL**: `JetBrains Mono` — mono labels `0.8125rem` uppercase tracking nhẹ.
- **Editorial Accent (1 word in Hero)**: `Instrument Serif` italic (`Data Analyst → *Analytics* Engineer`).

### 4.3. Signature Interactions & Visual Details
1. **Blueprint Grid Canvas**: Lưới chấm/ô mờ `4–6%` opacity trên nền navy.
2. **Hero Highlighter Swipe**: Vệt màu vàng `#F2EA1E` quét sau 1 từ khóa chính khi tải trang (`600ms`, tôn trọng `prefers-reduced-motion`).
3. **Floating Pill Navbar**: Chứa navigation links, EN/VI toggle, Dark/Light toggle, `⌘K` trigger, và **Live Pipeline Status Chip** (`● pipeline healthy · last event Xs ago`) lấy dữ liệu thật từ `/api/analytics`.
4. **Bento Grid**: Bo góc `20–24px`, viền xanh mờ `var(--border)` cho Projects & Stack Map.
5. **Project Card SQL Flip/Reveal**: Hover (hoặc keyboard focus/toggle) trên project card mở xem trước đoạn SQL/data model chính của dự án.
6. **Command Palette (`cmdk`)**: Mở bằng `⌘K` / `Ctrl+K` hoặc phím `/` (khi không focus input) để nhảy nhanh tới Home, Projects, Live Analytics, Download CV, Contact, đổi ngôn ngữ EN/VI, đổi theme Dark/Light.
7. **Stack Map (NO skill % bars)**: Nhóm công cụ theo 3 tầng kiến trúc `Ingest → Transform → Serve`, mỗi công cụ kèm 1 dòng bằng chứng cụ thể.
8. **KPI Count-Up + Sparklines**: Con số count-up mượt (tĩnh khi `prefers-reduced-motion`) kèm mini sparkline.

---

## 5. Page Blueprints

### 5.1. Home (`/`)
1. **Hero**: Role statement (*Data Analyst → Analytics Engineer*), 2 CTA buttons (1 nút vàng duy nhất: *Explore Live `/analytics`*; 1 nút viền xanh: *Download CV*), Live Pipeline Status chip.
2. **Evidence Strip**: 3–4 chỉ số kiểm chứng được từ chính hệ thống (Medallion layers, automated DQ assertions, live ingested events, zero-PII architecture).
3. **Featured Case Studies (Bento Grid)**: 2–3 dự án trọng tâm (có hover/toggle xem SQL preview).
4. **Stack Map (`Ingest → Transform → Serve`)**: Kèm bằng chứng dự án.
5. **About & DA → AE Timeline**: Ngắn gọn, trực diện.
6. **Contact**: Email, LinkedIn, GitHub (không cần form liên hệ).

### 5.2. Live Analytics (`/analytics`) — Flagship Feature
1. **Header**: Tiêu đề, mô tả 1 dòng, chip `● LIVE`.
2. **Live Architecture Diagram (Above the Fold)**:
   - Nodes (trái → phải trên desktop, dọc trên mobile): `Browser` → `/api/events` → `raw.web_events` → `stg.vw_web_events_clean` → `mart.vw_fact_sessions / agg_daily_kpi` → `Charts`.
   - Đường nối SVG nét đứt; chấm vàng `#F2EA1E` chạy dọc đường nối (`600–900ms`, tắt khi `prefers-reduced-motion`) và viền node sáng xanh `400ms` khi sự kiện đi qua.
   - Mỗi node hiển thị chỉ số mono bên dưới (`rows`, `bots filtered`, `view: realtime` vs `agg_daily_kpi: daily batch`).
   - Click vào từng node mở **Inspector Panel** hiển thị đoạn SQL biến đổi thật và các dòng mẫu đã ẩn danh.
   - Nút **"Send test event" / "Gửi một event thử"**: Gửi 1 event hợp lệ theo đúng Data Contract (`project_click` với `target_id: "live-architecture-demo"`), kích hoạt hiệu ứng hạt vàng chạy qua các node và cập nhật Receipt + số liệu.
   - **Cached Fallback**: Nếu API lỗi/chậm, hiển thị snapshot gần nhất kèm nhãn `cached`.
3. **Current Session Data Receipt**: In dạng biên lai mono (`SESSION #A3F9 · event: page_view · 14:02:11`) hiển thị các sự kiện vừa phát sinh trong tab hiện tại của khách.
4. **Medallion Layer Inspector (`raw | stg | mart` Tabs)**: Xem vài dòng mẫu thật đã **ẩn danh hoàn toàn** (chỉ hiện `session_tag` 4 ký tự, `event_name`, `page_path`, `traffic_source`, `device_type`, `country_code`, `event_ts_vn` — tuyệt đối KHÔNG trả `ip_hash`, `user_agent` hay PII) kèm đoạn SQL biến đổi tương ứng.
5. **Data Quality Panel**: Bảng kiểm tra chất lượng dữ liệu live từ Supabase (0 duplicate `event_id`, 0 null `session_id`, số lượng bot đã lọc, độ tươi dữ liệu `last_ingested_at`) — luôn có cả icon + text (không chỉ màu).
6. **Charts**: Daily Views & Sessions trend, Traffic Sources, Device Breakdown, Recruiter Funnel / Top Projects (lazy-loaded, kèm bảng dữ liệu accessible).
7. **Metric Definitions (Semantic Layer Table)**: Định nghĩa rõ `Visit`, `Session`, `Bot Exclusion`, `Conversion Funnel`, `VN Timezone (UTC+7)`.
8. **Privacy & Anti-Noise Footer**: Giải thích rõ cơ chế anonymous `session_id`, salted SHA-256 IP hashing (không lưu IP thô), không cookie định danh, rate limit + bot filter ở `/api/events`.

---

## 6. Stack & Execution Order
- **Frontend**: Next.js (App Router, TypeScript), Tailwind CSS v4 (CSS custom properties), `next-themes`, `framer-motion`, `recharts`, `cmdk`, `lucide-react`, `zod`, `@supabase/supabase-js`.
- **Implementation Sequence**:
  1. Git init commit (`main` + `dev`) & Supabase Medallion SQL (`01_raw.sql` → `03_mart.sql`, RLS, DQ view).
  2. Next.js scaffold + Design Tokens + Theme Toggle + EN/VI i18n provider + Client Telemetry Tracker + API (`POST /api/events`, `GET /api/analytics`).
  3. `/analytics` Flagship Page (Live Architecture Diagram + Data Receipt + `raw|stg|mart` Inspector + DQ Panel + Charts + Metric Definitions).
  4. `/projects` & `/projects/[slug]` (3 Case Studies theo Template 7 phần).
  5. Home `/` (Hero + Highlighter + Evidence Strip + Bento Projects + Stack Map + DA→AE Timeline + Contact) + Command Palette (`⌘K`) + Placeholder `cv.pdf`.
  6. Verification Gates (`lint`, `typecheck`, `build`, Functional + Integrity + Burst Load Test, UI/a11y/reduced-motion check).
  7. GitHub Actions (`ci-web.yml`, `daily-supabase-agg.yml` + `gh secret set`) + PR merge `feat/*` → `dev` → `main` + Vercel Production Deploy & Live Verification.

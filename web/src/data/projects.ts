import { SQL_SOURCES } from "@/data/sql-sources.generated";
import type { ProjectCaseStudy } from "@/types/project";

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "portfolio-e2e-data-platform",
    order: 1,
    featured: true,
    status: "live",
    category: {
      en: "Live Cloud Data Platform",
      vi: "Nền tảng Dữ liệu Cloud Thực tế",
    },
    title: {
      en: "Personal Portfolio & 2-Layer E2E Telemetry Platform",
      vi: "Website Portfolio & Nền tảng Telemetry E2E 2 Tầng",
    },
    subtitle: {
      en: "Next.js Ingestion API · Supabase + dbt Core Medallion · GitHub Actions (Layer 1 Live) · Local Docker Lab (Phase 3 Planned)",
      vi: "API Thu thập Next.js · Supabase + dbt Core Medallion · GitHub Actions (Tầng 1 Live) · Local Docker Lab (Phase 3 Dự kiến)",
    },
    tagline: {
      en: "Self-instrumented portfolio capturing real visitor interactions with zero PII, 33 automated dbt tests, and near-real-time (<=30s) Medallion lineage.",
      vi: "Portfolio tự thu thập tương tác thật với kiến trúc Zero-PII, 33 bài test dbt tự động và sơ đồ luồng Medallion cận thời gian thực (<=30s).",
    },
    stack: [
      "Next.js App Router",
      "TypeScript",
      "Zod",
      "Supabase PostgreSQL",
      "dbt Core (dbt-postgres)",
      "GitHub Actions",
    ],
    metricsHighlight: [
      {
        label: { en: "Medallion + dbt Tests", vi: "Tầng Medallion & Test dbt" },
        value: "3 layers · 33 tests",
      },
      {
        label: { en: "Analytics Freshness SLA", vi: "Độ tươi Dữ liệu (CDN)" },
        value: "<= 30s near-real-time",
      },
      {
        label: { en: "PII Stored", vi: "Dữ liệu PII lưu trữ" },
        value: "0 fields",
      },
    ],
    sqlPreview: {
      filename: "dbt/models/staging/stg_web_events_clean.sql",
      title: {
        en: "dbt Silver Staging View (Bot/Internal Filter + UTC+7)",
        vi: "dbt Silver View (Lọc Bot/Nội bộ + Múi giờ UTC+7)",
      },
      code: SQL_SOURCES.stgClean,
    },
    lineageNodes: [
      { id: "client", label: "Browser sendBeacon", layer: "source" },
      { id: "api", label: "POST /api/events", layer: "source" },
      { id: "raw", label: "raw.web_events", layer: "raw" },
      { id: "stg", label: "stg.vw_web_events_clean", layer: "stg" },
      { id: "mart", label: "mart.vw_fact_sessions", layer: "mart" },
      { id: "ui", label: "/analytics Live UI", layer: "serve" },
    ],
    links: {
      live: "/analytics",
      repo: "https://github.com/duyneeee/portfolio-data-platform",
    },
    caseStudy: {
      contextProblem: {
        en: "Most analytics portfolios only display static screenshots of dashboards without proving the candidate can design ingestion contracts, idempotent pipelines, and data quality gates. I wanted my portfolio itself to operate as a verifiable, zero-cost production telemetry platform.",
        vi: "Phần lớn portfolio ngành dữ liệu chỉ gắn ảnh chụp dashboard tĩnh mà chưa chứng minh được khả năng thiết kế Data Contract, pipeline chống trùng và kiểm soát chất lượng dữ liệu. Tôi xây dựng chính website portfolio này thành một nền tảng telemetry chạy thật hoàn toàn miễn phí.",
      },
      impact: {
        summary: {
          en: "Delivers near-real-time (<=30s CDN cache) observability on /analytics and daily dbt Core incremental builds while staying 100% inside Vercel Hobby, Supabase Free (500 MB), and GitHub Actions limits.",
          vi: "Hiển thị dữ liệu cận thời gian thực (<=30s CDN cache) trên trang /analytics cùng batch dbt Core hàng ngày nhưng vẫn vận hành 100% trong hạn mức miễn phí của Vercel Hobby, Supabase Free và GitHub Actions.",
        },
        metrics: [
          {
            label: { en: "Monthly Infrastructure Cost", vi: "Chi phí hạ tầng/tháng" },
            value: "$0",
            delta: "100% Free Tier (Layer 1 Live)",
          },
          {
            label: { en: "dbt Core Automated Tests", vi: "Kiểm thử tự động dbt Core" },
            value: "33 checks",
            delta: "Schema + failable runtime DQ",
          },
          {
            label: { en: "Daily dbt Cron & Keep-Alive", vi: "Cron dbt hàng ngày" },
            value: "00:05 UTC+7",
            delta: "Prevents 7-day DB pause",
          },
        ],
      },
      dataModelLineage: {
        description: {
          en: "Hybrid Medallion architecture managed with dbt Core: raw.web_events acts as an append-only RLS-locked bronze log; stg.vw_web_events_clean filters bots, test traffic, and owner ?internal=1 sessions while projecting Asia/Ho_Chi_Minh timestamps; mart views power near-real-time charts while mart.agg_daily_kpi runs as a daily dbt incremental model. (Layer 2 Local Redpanda/Airflow/SQL Server DW is planned for Phase 3.)",
          vi: "Kiến trúc Medallion lai quản lý bởi dbt Core: raw.web_events lưu log thô append-only khóa RLS; stg.vw_web_events_clean lọc bot, test và traffic nội bộ (?internal=1) rồi chuyển múi giờ Việt Nam; tầng mart phục vụ biểu đồ cận thời gian thực và bảng vật lý mart.agg_daily_kpi chạy incremental hàng ngày bằng dbt. (Tầng 2 Local Redpanda/Airflow/SQL Server DW nằm ở Phase 3 tiếp theo.)",
        },
        tables: [
          {
            name: "raw.web_events",
            layer: "raw",
            grain: {
              en: "1 valid ingested event (append-only)",
              vi: "1 sự kiện hợp lệ được thu thập (chỉ thêm mới)",
            },
            keys: "PK: event_id (UUID) · Index: ingested_at",
          },
          {
            name: "stg.vw_web_events_clean",
            layer: "stg",
            grain: {
              en: "1 clean human non-internal event (UTC+7)",
              vi: "1 sự kiện người dùng thật, không nội bộ (UTC+7)",
            },
            keys: "dbt view (Bronze PK guarantees event_id)",
          },
          {
            name: "mart.vw_fact_sessions",
            layer: "fact",
            grain: {
              en: "1 ephemeral browser-tab session",
              vi: "1 phiên theo tab trình duyệt",
            },
            keys: "GROUP BY session_id (with is_single_event)",
          },
          {
            name: "mart.agg_daily_kpi",
            layer: "mart",
            grain: {
              en: "1 Vietnam calendar day",
              vi: "1 ngày theo lịch Việt Nam",
            },
            keys: "dbt incremental · unique_key: event_date_vn",
          },
        ],
      },
      designDecisions: [
        {
          decision: {
            en: "Direct Supabase RPC ingestion from Next.js Route Handler instead of an always-on external Python API.",
            vi: "Ghi trực tiếp qua Supabase RPC từ Next.js Route Handler thay vì dựng thêm API Python rời.",
          },
          rationale: {
            en: "Eliminates 15-minute free-tier cold-start sleeps and keeps SUPABASE_SERVICE_ROLE_KEY isolated on the server.",
            vi: "Tránh hoàn toàn độ trễ cold-start 15 phút của các host miễn phí và giữ SUPABASE_SERVICE_ROLE_KEY tuyệt đối ở phía server.",
          },
          tradeoff: {
            en: "Message broker streaming is deferred to Layer 2 (Redpanda + Airflow locally) rather than paying for cloud Kafka.",
            vi: "Phần Message Queue được tách sang Tầng 2 (Redpanda + Airflow chạy local) để không tốn phí Kafka trên cloud.",
          },
        },
        {
          decision: {
            en: "Service-role-only SECURITY DEFINER RPCs in public schema + strict RLS lock on raw/stg/mart.",
            vi: "Dùng RPC SECURITY DEFINER chỉ cấp quyền cho service_role và khóa chặt RLS trên raw/stg/mart.",
          },
          rationale: {
            en: "Guarantees anon/authenticated PostgREST keys cannot dump raw telemetry or read PII columns.",
            vi: "Đảm bảo khóa anon/authenticated không thể truy vấn trực tiếp bảng raw hay đọc bất kỳ cột nhạy cảm nào.",
          },
          tradeoff: {
            en: "Requires explicit RPC contracts for any new analytics query exposed to the frontend.",
            vi: "Mỗi truy vấn mới lên frontend đều phải định nghĩa rõ qua RPC contract.",
          },
        },
      ],
      dataQualityTests: [
        {
          check: "event_id_uniqueness",
          rule: {
            en: "Duplicate UUID v4 returns HTTP 202 with deduplicated: true and 1 row in raw.web_events.",
            vi: "Trùng UUID v4 trả về HTTP 202 (deduplicated: true) và chỉ giữ đúng 1 dòng trong raw.web_events.",
          },
          status: "PASSING (0 duplicates)",
        },
        {
          check: "schema_and_bot_gate",
          rule: {
            en: "Invalid payloads return HTTP 400; crawler User-Agents are flagged is_bot = true and excluded from stg/mart.",
            vi: "Payload sai schema trả về HTTP 400; bot được gắn cờ is_bot = true và loại khỏi stg/mart.",
          },
          status: "PASSING",
        },
        {
          check: "utc_to_vn_boundary",
          rule: {
            en: "23:30 UTC timestamps map deterministically to the next calendar day in Asia/Ho_Chi_Minh (06:30 UTC+7).",
            vi: "Mốc 23:30 UTC chuyển chính xác sang ngày hôm sau ở múi giờ Asia/Ho_Chi_Minh (06:30 UTC+7).",
          },
          status: "PASSING",
        },
      ],
      resultsLessons: {
        results: {
          en: "Verified under automated integrity tests, 33 dbt Core checks, and 60-request concurrency bursts (local p50 46.2ms, zero HTTP 500s, sliding-window 429 protection on single-instance tests; serverless per-instance trade-off documented).",
          vi: "Đã kiểm thử toàn vẹn dữ liệu, 33 bài test dbt Core và burst 60 request đồng thời (local p50 46.2ms, 0 lỗi HTTP 500, rate-limit 429 hoạt động chuẩn trên single-instance và ghi rõ đánh đổi per-instance trên Serverless).",
        },
        lessons: [
          {
            en: "Keep `ingested_at` strictly server-assigned UTC—client clocks drift and cannot serve as incremental watermarks.",
            vi: "Luôn gán `ingested_at` bằng giờ UTC phía server — đồng hồ trình duyệt có thể sai lệch nên không thể làm cột watermark.",
          },
          {
            en: "Use IPv4 pooler connection strings for GitHub Actions runners when connecting to Postgres hosts.",
            vi: "Luôn dùng chuỗi kết nối IPv4 Pooler cho GitHub Actions runner khi kết nối tới Supabase PostgreSQL.",
          },
        ],
      },
      plainEnglishSummary: {
        en: "Every time a visitor opens a page, clicks a project, or downloads my CV, the website sends a small anonymous receipt (no name, no raw IP, no tracking cookies) to a cloud database. The database automatically removes bots, groups clicks into visits in Vietnam time, and updates the Live Analytics dashboard in real time.",
        vi: "Mỗi khi có người xem trang, bấm vào dự án hoặc tải CV, website gửi một biên lai ẩn danh (không lưu tên, không lưu IP thô, không cookie theo dõi) về cơ sở dữ liệu cloud. Hệ thống tự lọc bỏ bot, gom nhóm theo phiên truy cập theo giờ Việt Nam và cập nhật biểu đồ Live Analytics ngay lập tức.",
      },
    },
  },
  {
    slug: "retail-sales-inventory-bi",
    order: 2,
    featured: true,
    status: "synthetic",
    category: {
      en: "Synthetic Case Study · Star Schema & Power BI",
      vi: "Case Study Mô phỏng · Star Schema & Power BI",
    },
    title: {
      en: "Multi-Store Retail Sales & Inventory Replenishment BI",
      vi: "Hệ thống BI Doanh thu & Bổ sung Tồn kho Bán lẻ Đa cửa hàng",
    },
    subtitle: {
      en: "Conformed Star Schema · Unit-of-Measure Normalization · Store-Level RLS · Synthetic Dataset",
      vi: "Mô hình Star Schema chuẩn hóa · Quy đổi đơn vị tính · Phân quyền RLS theo cửa hàng · Dữ liệu mô phỏng",
    },
    tagline: {
      en: "Eliminates double-counted SKU packs and inconsistent store-level stockout definitions across 40+ synthetic stores.",
      vi: "Loại bỏ sai lệch quy đổi đơn vị đóng gói và chuẩn hóa chỉ số hết hàng trên hơn 40 cửa hàng mô phỏng.",
    },
    stack: [
      "SQL Server (T-SQL)",
      "Star Schema",
      "Power BI (PBIP / TMDL)",
      "DAX",
      "Row-Level Security",
    ],
    metricsHighlight: [
      {
        label: { en: "Synthetic Stores Modeled", vi: "Cửa hàng mô phỏng" },
        value: "42 stores (synthetic)",
      },
      {
        label: { en: "UOM Reconciliation Tolerance", vi: "Ngưỡng đối soát đơn vị" },
        value: "±0.01% (12 SQL assertions)",
      },
      {
        label: { en: "Visual Query Target", vi: "Mục tiêu tải truy vấn" },
        value: "Pre-aggregated Mart",
      },
    ],
    sqlPreview: {
      filename: "sql/retail_mart/vw_fact_inventory_daily.sql",
      title: {
        en: "Base-Unit Stock & Days-of-Supply Mart View (Synthetic)",
        vi: "View Tồn kho Quy đổi Đơn vị Gốc & Số ngày bán còn lại",
      },
      code: `CREATE OR ALTER VIEW mart.vw_fact_inventory_daily AS
SELECT
  i.snapshot_date_key,
  s.store_key,
  p.product_key,
  CAST(i.qty_on_hand * p.base_uom_factor AS DECIMAL(18,2)) AS base_units_on_hand,
  CASE
    WHEN NULLIF(avg_30d.avg_daily_units, 0) IS NULL THEN NULL
    ELSE ROUND((i.qty_on_hand * p.base_uom_factor) / avg_30d.avg_daily_units, 1)
  END AS days_of_supply
FROM stg.inventory_snapshot i
JOIN mart.dim_store s   ON s.store_code = i.store_code AND s.is_test_store = 0
JOIN mart.dim_product p ON p.sku_code   = i.sku_code;`,
    },
    lineageNodes: [
      { id: "pos", label: "POS & ERP Extracts", layer: "source" },
      { id: "stg_sales", label: "stg.pos_lines_clean", layer: "stg" },
      { id: "dim", label: "DimStore / DimProduct", layer: "mart" },
      { id: "fact", label: "FactSales & FactStock", layer: "mart" },
      { id: "pbi", label: "Power BI PBIP + RLS", layer: "serve" },
    ],
    links: {
      live: "/projects/retail-sales-inventory-bi",
    },
    caseStudy: {
      contextProblem: {
        en: "In multi-branch retail analytics, POS receipts record sales in consumer pieces while warehouse transfers track cartons or length-based bundles, causing naive joins to inflate stockouts and distort gross margin. Using a fully synthetic 42-store dataset, this project demonstrates how conformed dimensions and base-unit normalization unify sales and inventory reporting.",
        vi: "Trong phân tích bán lẻ đa chi nhánh, hóa đơn POS ghi nhận theo đơn vị bán lẻ trong khi phiếu kho ghi theo thùng hoặc cuộn, khiến việc nối bảng thông thường làm sai lệch tồn kho và biên lợi nhuận. Trên tập dữ liệu mô phỏng 42 cửa hàng, dự án này minh họa cách chuẩn hóa Dim chung và quy đổi đơn vị gốc.",
      },
      impact: {
        summary: {
          en: "Establishes a single Star Schema semantic layer supporting store managers via Row-Level Security without duplicating report pages or DAX logic.",
          vi: "Xây dựng một mô hình Star Schema duy nhất phục vụ từng quản lý cửa hàng thông qua Row-Level Security mà không phải nhân bản báo cáo hay công thức DAX.",
        },
        metrics: [
          {
            label: { en: "Synthetic Monthly POS Lines", vi: "Dòng hóa đơn mô phỏng/tháng" },
            value: "1.2M rows",
            delta: "Synthetic benchmark",
          },
          {
            label: { en: "DAX Measure Reuse", vi: "Tái sử dụng Measure DAX" },
            value: "100%",
            delta: "Single TMDL semantic model",
          },
          {
            label: { en: "Test/Sandbox Store Leakage", vi: "Lọt dữ liệu cửa hàng thử" },
            value: "0 rows",
            delta: "Filtered in DimStore",
          },
        ],
      },
      dataModelLineage: {
        description: {
          en: "Galaxy Star Schema with conformed DimDate, DimStore (excluding test stores), and DimProduct (carrying base_uom_factor) shared across FactSalesDaily and FactInventoryDaily.",
          vi: "Mô hình Galaxy Star Schema với các Dim dùng chung DimDate, DimStore (đã lọc cửa hàng test) và DimProduct (chứa hệ số quy đổi base_uom_factor) phục vụ cả FactSalesDaily và FactInventoryDaily.",
        },
        tables: [
          {
            name: "mart.dim_store",
            layer: "dim",
            grain: { en: "1 active retail store", vi: "1 cửa hàng đang hoạt động" },
            keys: "PK: store_key · NK: store_code",
          },
          {
            name: "mart.dim_product",
            layer: "dim",
            grain: { en: "1 SKU with UOM conversion factor", vi: "1 mã SKU kèm hệ số quy đổi" },
            keys: "PK: product_key · NK: sku_code",
          },
          {
            name: "mart.fact_sales_daily",
            layer: "fact",
            grain: { en: "1 store × SKU × day", vi: "1 cửa hàng × SKU × ngày" },
            keys: "FK: date_key, store_key, product_key",
          },
          {
            name: "mart.fact_inventory_daily",
            layer: "fact",
            grain: { en: "1 store × SKU × snapshot day", vi: "1 cửa hàng × SKU × ngày chốt kho" },
            keys: "FK: snapshot_date_key, store_key, product_key",
          },
        ],
      },
      designDecisions: [
        {
          decision: {
            en: "Normalize pack/carton UOM conversions inside the SQL staging layer rather than inside Power BI DAX calculated columns.",
            vi: "Thực hiện quy đổi đơn vị đóng gói ngay ở tầng SQL staging thay vì dùng cột tính toán trong Power BI DAX.",
          },
          rationale: {
            en: "Keeps downstream SQL exports, Python replenishment scripts, and Power BI visuals reading identical base units.",
            vi: "Đảm bảo mọi công cụ phía sau (SQL export, script bổ sung hàng và Power BI) đều dùng chung một con số đơn vị gốc.",
          },
          tradeoff: {
            en: "Requires re-running staging views whenever purchasing updates a pack-size conversion factor.",
            vi: "Cần cập nhật bảng mapping hệ số quy đổi mỗi khi bộ phận mua hàng thay đổi quy cách đóng gói.",
          },
        },
        {
          decision: {
            en: "Separate Net Sales (ex-VAT) and Gross Sales (inc-VAT) as explicit measures in TMDL.",
            vi: "Tách rõ hai chỉ số Net Sales (trước VAT) và Gross Sales (gồm VAT) ngay trong mô hình TMDL.",
          },
          rationale: {
            en: "Prevents finance vs. store operations teams from comparing mismatched tax bases.",
            vi: "Tránh nhầm lẫn giữa đội Tài chính (xem doanh thu thuần) và đội Vận hành cửa hàng (xem doanh thu thu tại quầy).",
          },
          tradeoff: {
            en: "Adds a few extra fields to the field list, mitigated by Power BI display folders.",
            vi: "Tăng nhẹ số lượng measure hiển thị nhưng được sắp xếp gọn bằng Display Folders.",
          },
        },
      ],
      dataQualityTests: [
        {
          check: "test_store_exclusion",
          rule: {
            en: "Synthetic sandbox/test store codes are excluded before reaching mart views.",
            vi: "Các mã cửa hàng test/sandbox bị loại bỏ hoàn toàn trước khi vào tầng mart.",
          },
          status: "VERIFIED (Synthetic Suite)",
        },
        {
          check: "negative_stock_and_price_guard",
          rule: {
            en: "Anomalous placeholder unit prices (e.g. 999,999 placeholder values) are quarantined before margin aggregation.",
            vi: "Các dòng giá POS bất thường (ví dụ giá giữ chỗ) được tách riêng trước khi tính biên lợi nhuận.",
          },
          status: "VERIFIED (Synthetic Suite)",
        },
      ],
      resultsLessons: {
        results: {
          en: "Delivered a modular PBIP/TMDL blueprint where regional managers view consolidated chains while store leads automatically see only their assigned branch.",
          vi: "Hoàn thiện bộ khung PBIP/TMDL chuẩn hóa giúp quản lý vùng xem toàn chuỗi còn trưởng cửa hàng tự động chỉ thấy số liệu chi nhánh của mình.",
        },
        lessons: [
          {
            en: "Never encode business unit conversions only in visualization tools; push them upstream into governed SQL models.",
            vi: "Không bao giờ giữ công thức quy đổi nghiệp vụ nằm riêng trong file BI — hãy đẩy lên tầng SQL dùng chung.",
          },
          {
            en: "Store-level RLS must live on DimStore so every fact table inherits security consistently.",
            vi: "Phân quyền RLS phải gắn ở bảng DimStore để mọi bảng Fact kế thừa bảo mật đồng bộ.",
          },
        ],
      },
      plainEnglishSummary: {
        en: "Imagine comparing warehouse boxes with individual items sold at the checkout counter without converting them to the same unit first—every inventory number would be wrong. This model converts every product into one standard unit in SQL first, filters out test entries, and shows each store manager only their own store's real stock and sales.",
        vi: "Hãy tưởng tượng kho đếm theo thùng còn quầy thu ngân bán theo cái: nếu cộng thẳng với nhau thì báo cáo tồn kho sẽ sai hoàn toàn. Mô hình này quy đổi mọi sản phẩm về một đơn vị chung ngay từ tầng SQL, lọc bỏ dữ liệu thử nghiệm và chỉ hiển thị đúng doanh số, tồn kho của từng cửa hàng cho người quản lý tương ứng.",
      },
    },
  },
  {
    slug: "saas-subscription-funnel-analytics",
    order: 3,
    featured: true,
    status: "synthetic",
    category: {
      en: "Synthetic Case Study · Medallion & Cohort Mart",
      vi: "Case Study Mô phỏng · Medallion & Cohort Retention",
    },
    title: {
      en: "SaaS Subscription Funnel, MRR Movement & Cohort Retention Mart",
      vi: "Mô hình Phễu Đăng ký SaaS, Biến động MRR & Cohort Retention",
    },
    subtitle: {
      en: "Idempotent Billing Webhooks · Slowly Changing Subscriptions · Cohort Retention Grid · Synthetic Dataset",
      vi: "Webhook Thanh toán Idempotent · Lịch sử Gói đăng ký · Lưới Cohort Retention · Dữ liệu mô phỏng",
    },
    tagline: {
      en: "Transforms noisy synthetic webhook retries into reconciled Monthly Recurring Revenue (New, Expansion, Contraction, Churn).",
      vi: "Biến đổi chuỗi webhook thanh toán mô phỏng có trùng lặp thành bảng đối soát MRR (Mới, Mở rộng, Thu hẹp, Rời bỏ).",
    },
    stack: [
      "PostgreSQL",
      "SQL Window Functions",
      "Medallion Architecture",
      "Data Quality SQL",
      "Cohort Modeling",
    ],
    metricsHighlight: [
      {
        label: { en: "MRR Ledger Tolerance", vi: "Sai số đối soát MRR" },
        value: "±$0.01 (10 SQL assertions)",
      },
      {
        label: { en: "Webhook Retry Deduplication", vi: "Khử trùng Webhook lặp" },
        value: "QUALIFY / DISTINCT ON",
      },
      {
        label: { en: "Synthetic Cohort Window", vi: "Chu kỳ Cohort mô phỏng" },
        value: "12 Months",
      },
    ],
    sqlPreview: {
      filename: "sql/saas_mart/fct_mrr_movements.sql",
      title: {
        en: "MRR Movement Classification via LAG() Window Function (Synthetic)",
        vi: "Phân loại Biến động MRR bằng Window Function LAG()",
      },
      code: `WITH monthly_sub AS (
  SELECT account_id, billing_month, SUM(mrr_usd) AS mrr_usd
  FROM stg.subscription_monthly_snapshot
  GROUP BY 1, 2
),
with_prev AS (
  SELECT
    account_id, billing_month, mrr_usd,
    COALESCE(LAG(mrr_usd) OVER (PARTITION BY account_id ORDER BY billing_month), 0) AS prev_mrr
  FROM monthly_sub
)
SELECT *,
  CASE
    WHEN prev_mrr = 0 AND mrr_usd > 0 THEN 'new'
    WHEN mrr_usd > prev_mrr           THEN 'expansion'
    WHEN mrr_usd = 0 AND prev_mrr > 0 THEN 'churn'
    WHEN mrr_usd < prev_mrr           THEN 'contraction'
    ELSE 'retained'
  END AS mrr_movement_type
FROM with_prev;`,
    },
    lineageNodes: [
      { id: "webhooks", label: "Billing Webhooks", layer: "source" },
      { id: "raw_sub", label: "raw.billing_events", layer: "raw" },
      { id: "stg_sub", label: "stg.sub_deduped", layer: "stg" },
      { id: "mart_mrr", label: "mart.fct_mrr_movements", layer: "mart" },
      { id: "cohort", label: "mart.agg_cohort_retention", layer: "serve" },
    ],
    links: {
      live: "/projects/saas-subscription-funnel-analytics",
    },
    caseStudy: {
      contextProblem: {
        en: "Payment gateways routinely deliver out-of-order and retried webhook events, causing naive revenue queries to double-count upgrades or miss mid-month cancellations. Using a synthetic B2B SaaS billing dataset, this model enforces deterministic event ordering and builds an auditable MRR movement ledger.",
        vi: "Cổng thanh toán thường gửi webhook bị trễ hoặc gửi lặp lại nhiều lần, khiến các câu truy vấn doanh thu đơn giản tính trùng gói nâng cấp hoặc sót lượt hủy giữa kỳ. Trên dữ liệu SaaS B2B mô phỏng, mô hình này sắp xếp thứ tự sự kiện chuẩn xác và tạo sổ cái biến động MRR dễ đối soát.",
      },
      impact: {
        summary: {
          en: "Reconciles Starting MRR + New + Expansion - Contraction - Churn = Ending MRR to the exact cent across 12 synthetic cohort months.",
          vi: "Khớp chính xác tuyệt đối phương trình MRR Đầu kỳ + Mới + Mở rộng - Thu hẹp - Rời bỏ = MRR Cuối kỳ trên 12 tháng cohort mô phỏng.",
        },
        metrics: [
          {
            label: { en: "Ledger Balance Check", vi: "Kiểm tra cân đối sổ cái" },
            value: "±$0.01 tol.",
            delta: "Verified across 10 SQL reconciliation assertions",
          },
          {
            label: { en: "Synthetic Accounts Modeled", vi: "Tài khoản mô phỏng" },
            value: "2,400 accts",
            delta: "Monthly spine grain",
          },
          {
            label: { en: "Zero-Gap Date Spine", vi: "Chuỗi tháng liên tục" },
            value: "100%",
            delta: "generate_series() spine",
          },
        ],
      },
      dataModelLineage: {
        description: {
          en: "Webhook events land in raw.billing_events, deduplicate by provider_event_id in stg, project onto a dense account-month spine, and emit mart.fct_mrr_movements and mart.agg_cohort_retention.",
          vi: "Sự kiện webhook vào raw.billing_events, lọc trùng theo provider_event_id ở tầng stg, trải lên lưới tài khoản-tháng liên tục để xuất ra mart.fct_mrr_movements và mart.agg_cohort_retention.",
        },
        tables: [
          {
            name: "raw.billing_events",
            layer: "raw",
            grain: { en: "1 raw webhook delivery", vi: "1 lần nhận webhook thô" },
            keys: "PK: delivery_id · NK: provider_event_id",
          },
          {
            name: "stg.sub_state_daily",
            layer: "stg",
            grain: { en: "1 account × calendar day", vi: "1 tài khoản × ngày" },
            keys: "PK: (account_id, event_date)",
          },
          {
            name: "mart.fct_mrr_movements",
            layer: "fact",
            grain: { en: "1 account × billing month", vi: "1 tài khoản × tháng thanh toán" },
            keys: "PK: (account_id, billing_month)",
          },
          {
            name: "mart.agg_cohort_retention",
            layer: "mart",
            grain: { en: "1 signup cohort × month offset", vi: "1 nhóm cohort × tháng tuổi" },
            keys: "PK: (cohort_month, months_since_signup)",
          },
        ],
      },
      designDecisions: [
        {
          decision: {
            en: "Build an explicit monthly date spine (generate_series) including churn month rows with mrr_usd = 0.",
            vi: "Tạo bảng xương sống theo tháng (generate_series) có cả dòng tháng rời bỏ với mrr_usd = 0.",
          },
          rationale: {
            en: "Without an explicit zero-MRR churn row, SQL LAG() skips missing months and misclassifies churned accounts.",
            vi: "Nếu thiếu dòng tháng có MRR = 0, hàm LAG() sẽ nhảy cóc tháng và không ghi nhận được sự kiện rời bỏ (churn).",
          },
          tradeoff: {
            en: "Slightly larger intermediate table row count, negligible after month-end filtering.",
            vi: "Số dòng trung gian tăng nhẹ nhưng không đáng kể sau khi lọc chốt tháng.",
          },
        },
        {
          decision: {
            en: "Anchor funnel conversion attribution to first-touch signup UTM source on DimAccount.",
            vi: "Gắn nguồn thu hút khách hàng theo lần chạm đầu tiên (first-touch) trên DimAccount.",
          },
          rationale: {
            en: "Gives growth and finance teams consistent cohort ROI across renewals.",
            vi: "Giúp đội Tăng trưởng và Tài chính đánh giá ROI theo cohort nhất quán qua các kỳ gia hạn.",
          },
          tradeoff: {
            en: "Does not model multi-touch marketing attribution.",
            vi: "Chưa mô hình hóa phân bổ đa điểm chạm (multi-touch).",
          },
        },
      ],
      dataQualityTests: [
        {
          check: "mrr_waterfall_balance",
          rule: {
            en: "Sum of net movement deltas across all accounts equals Ending MRR minus Starting MRR every month.",
            vi: "Tổng các biến động MRR mỗi tháng phải khớp tuyệt đối với chênh lệch MRR cuối kỳ trừ đầu kỳ.",
          },
          status: "VERIFIED (Synthetic Suite)",
        },
        {
          check: "webhook_idempotency",
          rule: {
            en: "Replaying identical provider_event_id payloads produces zero duplicate billing rows.",
            vi: "Phát lại các webhook trùng provider_event_id không tạo thêm dòng doanh thu ảo.",
          },
          status: "VERIFIED (Synthetic Suite)",
        },
      ],
      resultsLessons: {
        results: {
          en: "Produced a clean semantic mart ready for executive NRR (Net Revenue Retention) and logo-retention dashboards.",
          vi: "Hoàn thiện tầng dữ liệu mart sạch sẵn sàng cho dashboard NRR (Tỷ lệ giữ chân doanh thu thuần) và giữ chân khách hàng.",
        },
        lessons: [
          {
            en: "Subscription analytics fails without an explicit calendar spine—absence of a row is meaningful state.",
            vi: "Phân tích thuê bao sẽ sai nếu thiếu bảng lịch chuẩn — việc không có dòng dữ liệu cũng mang ý nghĩa trạng thái.",
          },
          {
            en: "Always separate provider retry deduplication in staging from business-logic state transitions in mart.",
            vi: "Luôn tách bước khử trùng kỹ thuật ở tầng staging khỏi logic chuyển trạng thái nghiệp vụ ở tầng mart.",
          },
        ],
      },
      plainEnglishSummary: {
        en: "When subscription software bills customers, the payment system sometimes sends the same notification twice. This data pipeline removes duplicate messages, compares each customer's monthly bill to the previous month, and cleanly categorizes growth into new signups, upgrades, downgrades, and cancellations so finance and leadership always see the exact truth.",
        vi: "Khi hệ thống thu tiền định kỳ gửi thông báo, đôi khi cùng một giao dịch bị gửi lặp lại hai lần. Pipeline này loại bỏ tin nhắn trùng, so sánh hóa đơn tháng này với tháng trước của từng khách hàng và phân loại rạch ròi đâu là khách mới, nâng gói, hạ gói hay hủy dịch vụ để ban lãnh đạo luôn có số liệu khớp tuyệt đối.",
      },
    },
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

import type { LocalizedText } from "@/types/project";

export interface StackTool {
  name: string;
  role: LocalizedText;
  proof: LocalizedText;
}

export interface StackLayer {
  id: "ingest" | "transform" | "serve";
  title: LocalizedText;
  subtitle: LocalizedText;
  tools: StackTool[];
}

export interface CareerMilestone {
  period: string;
  title: LocalizedText;
  organization: LocalizedText;
  summary: LocalizedText;
  highlights: LocalizedText[];
}

export const PROFILE = {
  name: "Tran Duc Duy",
  displayNameVi: "Trần Đức Duy",
  role: {
    en: "Data Analyst → Analytics Engineer",
    vi: "Data Analyst → Analytics Engineer",
  } satisfies LocalizedText,
  positioning: {
    en: "Data Analyst → Analytics Engineer",
    vi: "Data Analyst → Analytics Engineer",
  } satisfies LocalizedText,
  location: {
    en: "Ho Chi Minh City, Vietnam",
    vi: "TP. Hồ Chí Minh, Việt Nam",
  } satisfies LocalizedText,
  emailUser: "duyca.1404",
  emailDomain: "gmail.com",
  github: "https://github.com/duyneeee",
  linkedin: "https://www.linkedin.com/in/duy-the-data-analyst/",
  cvPath: "/cv.pdf",
  bio: {
    en: "Transitioning from Business Intelligence & Data Analysis into Analytics Engineering—designing governed Medallion schemas, idempotent SQL pipelines, and decision-ready semantic layers where every metric has a single source of truth.",
    vi: "Chuyển dịch từ Data Analyst / BI sang Analytics Engineer — tập trung thiết kế mô hình dữ liệu Medallion, pipeline SQL idempotent và Semantic Layer chuẩn hóa để mỗi chỉ số KPI đều có một nguồn chân lý duy nhất.",
  } satisfies LocalizedText,
} as const;

export const STACK_MAP: StackLayer[] = [
  {
    id: "ingest",
    title: {
      en: "01 // Ingest & Contracts",
      vi: "01 // Thu thập & Data Contract",
    },
    subtitle: {
      en: "Validated event capture, rate-limiting & idempotent landing",
      vi: "Kiểm soát schema ngay tại điểm vào, chống spam & chống trùng",
    },
    tools: [
      {
        name: "Next.js Route Handlers + Zod",
        role: {
          en: "Strict schema enforcement & UTC watermarking",
          vi: "Kiểm tra schema chặt chẽ & gắn mốc UTC trên server",
        },
        proof: {
          en: "Powers POST /api/events with 8KB guard, 429 rate limiting & UUID v4 idempotency.",
          vi: "Vận hành POST /api/events với giới hạn 8KB, rate limit 429 và chống trùng UUID v4.",
        },
      },
      {
        name: "Redpanda / Kafka + Python (Phase 3 Planned)",
        role: {
          en: "Local Lab incremental watermark & topic streaming",
          vi: "Lab Local: kéo dữ liệu theo watermark & stream qua topic",
        },
        proof: {
          en: "Phase 3 Local Lab blueprint (docs/architecture.md): syncs raw.web_events increments to local SQL Server DW.",
          vi: "Kế hoạch Phase 3 Local Lab (docs/architecture.md): đồng bộ gia tăng raw.web_events về SQL Server DW cục bộ.",
        },
      },
    ],
  },
  {
    id: "transform",
    title: {
      en: "02 // Transform & Model",
      vi: "02 // Biến đổi & Mô hình hóa",
    },
    subtitle: {
      en: "Medallion layers, Star Schema & automated data quality",
      vi: "Kiến trúc Medallion, Star Schema & kiểm tra chất lượng tự động",
    },
    tools: [
      {
        name: "PostgreSQL (Supabase Medallion)",
        role: {
          en: "RLS-locked raw table, clean stg views & mart KPIs",
          vi: "Bảng raw khóa RLS, view stg làm sạch & tầng mart KPI",
        },
        proof: {
          en: "Converts UTC events to Asia/Ho_Chi_Minh (UTC+7), filters bots & builds session facts.",
          vi: "Quy đổi UTC sang giờ Việt Nam (UTC+7), lọc bot và tổng hợp fact phiên truy cập.",
        },
      },
      {
        name: "SQL Server 2022 + T-SQL",
        role: {
          en: "Conformed Star Schema dimensions, facts & MERGE upserts",
          vi: "Xây dựng Dim/Fact chuẩn Star Schema & MERGE idempotent",
        },
        proof: {
          en: "Models retail inventory unit conversions & PortfolioDW star tables with zero duplicates.",
          vi: "Chuẩn hóa quy đổi đơn vị bán lẻ & bảng Star Schema không trùng lặp khóa chính.",
        },
      },
      {
        name: "dbt Core (dbt-postgres) + GitHub Actions",
        role: {
          en: "Versioned SQL models, 33 automated DQ tests & static docs",
          vi: "Quản lý model SQL, 33 test DQ tự động & dbt Docs tĩnh",
        },
        proof: {
          en: "Runs dbt build daily at 00:05 UTC+7 on Supabase stg/mart and publishes lineage at /dbt-docs/index.html.",
          vi: "Chạy dbt build lúc 00:05 UTC+7 hàng ngày trên Supabase stg/mart và công khai lineage tại /dbt-docs/index.html.",
        },
      },
    ],
  },
  {
    id: "serve",
    title: {
      en: "03 // Serve & BI Semantics",
      vi: "03 // Phục vụ & Ngữ nghĩa BI",
    },
    subtitle: {
      en: "Semantic KPIs, governed dashboards & zero-PII APIs",
      vi: "Định nghĩa KPI nhất quán, dashboard trực quan & API ẩn danh",
    },
    tools: [
      {
        name: "Power BI (DAX / TMDL / PBIP)",
        role: {
          en: "Version-controlled semantic models & RLS reports",
          vi: "Quản lý mã nguồn mô hình ngữ nghĩa & phân quyền RLS",
        },
        proof: {
          en: "Structures multi-store retail & SaaS cohort models with documented DAX measures.",
          vi: "Thiết kế mô hình bán lẻ đa cửa hàng & cohort SaaS với measure DAX chuẩn hóa.",
        },
      },
      {
        name: "TypeScript + Recharts",
        role: {
          en: "Live telemetry observability & accessible data views",
          vi: "Hiển thị telemetry trực tiếp kèm bảng dữ liệu truy cập được",
        },
        proof: {
          en: "Drives /analytics with live lineage, session receipt & cached fallback.",
          vi: "Vận hành trang /analytics với sơ đồ luồng sống, biên lai phiên và fallback cache.",
        },
      },
    ],
  },
];

export const CAREER_TIMELINE: CareerMilestone[] = [
  {
    period: "2026 — Present",
    title: {
      en: "Analytics Engineering Focus",
      vi: "Định hướng Analytics Engineering",
    },
    organization: {
      en: "Portfolio Data Platform & Modeling Lab",
      vi: "Nền tảng Dữ liệu Portfolio & Lab Mô hình hóa",
    },
    summary: {
      en: "Built an end-to-end 2-layer telemetry platform uniting Next.js event contracts, Supabase Medallion SQL, GitHub Actions automation, and local Kafka/SQL Server warehousing.",
      vi: "Tự xây dựng nền tảng telemetry 2 tầng kết hợp Next.js event contract, Supabase Medallion SQL, tự động hóa GitHub Actions và kho dữ liệu Kafka/SQL Server.",
    },
    highlights: [
      {
        en: "Enforced UUID v4 idempotency, salted SHA-256 PII hashing & UTC+7 time-zone standardization.",
        vi: "Áp dụng chống trùng UUID v4, băm IP SHA-256 có salt & chuẩn hóa múi giờ UTC+7.",
      },
      {
        en: "Automated CI/CD build gates and daily mart.agg_daily_kpi refresh schedules.",
        vi: "Tự động hóa kiểm tra CI/CD và lịch cập nhật bảng mart.agg_daily_kpi hàng ngày.",
      },
    ],
  },
  {
    period: "2024 — 2025",
    title: {
      en: "Data Analyst & BI Engineer",
      vi: "Data Analyst & Kỹ sư BI",
    },
    organization: {
      en: "Retail & Commercial Operations Analytics",
      vi: "Phân tích Vận hành Bán lẻ & Thương mại",
    },
    summary: {
      en: "Owned SQL reporting views, Star Schema data marts, and Power BI PBIP/TMDL models across sales, inventory, and store performance.",
      vi: "Phụ trách SQL views báo cáo, kho dữ liệu Star Schema và mô hình Power BI PBIP/TMDL cho doanh số, tồn kho và hiệu suất cửa hàng.",
    },
    highlights: [
      {
        en: "Standardized net vs. gross revenue rules, unit conversion logic & row-level security patterns.",
        vi: "Chuẩn hóa quy tắc doanh thu thuần/gộp, quy đổi đơn vị tính và mô hình phân quyền RLS.",
      },
      {
        en: "Replaced ad-hoc spreadsheet merges with documented semantic layers and automated DQ checks.",
        vi: "Thay thế tổng hợp Excel thủ công bằng Semantic Layer có tài liệu và kiểm tra dữ liệu tự động.",
      },
    ],
  },
  {
    period: "2022 — 2024",
    title: {
      en: "Foundations in SQL & Business Reporting",
      vi: "Nền tảng SQL & Báo cáo Nghiệp vụ",
    },
    organization: {
      en: "Analytics & Quantitative Problem Solving",
      vi: "Phân tích Dữ liệu & Giải quyết Bài toán Kinh doanh",
    },
    summary: {
      en: "Mastered relational database querying, window functions, cohort analysis, and executive storytelling with data.",
      vi: "Thành thạo truy vấn SQL quan hệ, window function, phân tích cohort và trực quan hóa dữ liệu phục vụ quyết định.",
    },
    highlights: [
      {
        en: "Translated ambiguous stakeholder questions into reproducible SQL grains and KPI definitions.",
        vi: "Chuyển hóa câu hỏi kinh doanh thành grain bảng SQL và định nghĩa KPI rõ ràng.",
      },
    ],
  },
];

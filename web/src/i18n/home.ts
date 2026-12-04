import type { Language } from "@/i18n/I18nProvider";

export interface HomeDictionary {
  hero: {
    eyebrow: string;
    roleBefore: string;
    roleHighlight: string;
    roleAfter: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    pipelineChecking: string;
    pipelineHealthy: string;
    pipelineCached: string;
    lastEventLabel: string;
    justNow: string;
    secondsAgo: string;
    minutesAgo: string;
    hoursAgo: string;
    daysAgo: string;
    readyLabel: string;
    blueprintCaption: string;
    blueprintSteps: [string, string, string];
    architectureSpecs: string;
  };
  evidence: {
    eyebrow: string;
    heading: string;
    items: {
      medallionLayers: {
        label: string;
        detail: string;
      };
      liveEvents: {
        label: string;
        detailLoading: string;
        detailLive: string;
        detailCached: string;
      };
      dqChecks: {
        label: string;
        detail: string;
      };
      piiStored: {
        label: string;
        detail: string;
      };
    };
  };
  featuredProjects: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    viewAll: string;
    liveBadge: string;
    syntheticBadge: string;
    previewSql: string;
    hideSql: string;
    readCaseStudy: string;
    openLiveDashboard: string;
    lineageLabel: string;
  };
  stackMap: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    proofPrefix: string;
  };
  timeline: {
    eyebrow: string;
    heading: string;
    aboutTitle: string;
    principlesTitle: string;
    principles: string[];
    progressionTitle: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    availabilityBadge: string;
    emailLabel: string;
    emailAction: string;
    linkedinLabel: string;
    linkedinAction: string;
    githubLabel: string;
    githubAction: string;
    cvAction: string;
  };
}

export const homeCopy: Record<Language, HomeDictionary> = {
  en: {
    hero: {
      eyebrow: "Tran Duc Duy · Ho Chi Minh City, Vietnam",
      roleBefore: "Data Analyst →",
      roleHighlight: "Analytics",
      roleAfter: "Engineer",
      intro:
        "I build governed Medallion SQL pipelines, conformed Star Schemas, and decision-ready semantic layers—backed by a live zero-PII telemetry platform running right on this site.",
      primaryCta: "Explore Live /analytics",
      secondaryCta: "Download CV (PDF)",
      pipelineChecking: "checking pipeline",
      pipelineHealthy: "pipeline healthy",
      pipelineCached: "pipeline cached",
      lastEventLabel: "last event",
      justNow: "just now",
      secondsAgo: "s ago",
      minutesAgo: "m ago",
      hoursAgo: "h ago",
      daysAgo: "d ago",
      readyLabel: "ready",
      blueprintCaption: "Live Self-Instrumented Architecture",
      blueprintSteps: [
        "sendBeacon → /api/events",
        "raw → stg → mart (UTC+7)",
        "Live /analytics & DQ",
      ],
      architectureSpecs: "Architecture specs",
    },
    evidence: {
      eyebrow: "01 // Verifiable Platform Telemetry",
      heading: "Proof in live production metrics, not buzzwords",
      items: {
        medallionLayers: {
          label: "Medallion Layers",
          detail: "raw (RLS) → stg (dedup) → mart (KPI)",
        },
        liveEvents: {
          label: "Clean Events Served",
          detailLoading: "Querying Supabase mart views...",
          detailLive: "Live human events from Supabase",
          detailCached: "Cached snapshot fallback active",
        },
        dqChecks: {
          label: "Automated DQ Checks",
          detail: "0 duplicate IDs · 0 null sessions",
        },
        piiStored: {
          label: "PII Fields Stored",
          detail: "Salted SHA-256 IP hash · 0 cookies",
        },
      },
    },
    featuredProjects: {
      eyebrow: "02 // Featured Case Studies",
      heading: "Data models, contracts & trade-offs",
      subtitle:
        "Inspect the SQL transformations behind each project directly on the cards, or open the full 7-part engineering breakdown.",
      viewAll: "View all 3 case studies",
      liveBadge: "LIVE PLATFORM",
      syntheticBadge: "SYNTHETIC CASE STUDY",
      previewSql: "Preview SQL",
      hideSql: "Hide SQL",
      readCaseStudy: "Read 7-part case study",
      openLiveDashboard: "Open /analytics",
      lineageLabel: "Lineage",
    },
    stackMap: {
      eyebrow: "03 // Architecture Stack Map",
      heading: "Ingest → Transform → Serve",
      subtitle:
        "No arbitrary skill percentage bars—every tool is paired with concrete, inspectable implementation proof.",
      proofPrefix: "Proof:",
    },
    timeline: {
      eyebrow: "04 // About & Career Progression",
      heading: "Bridging BI storytelling and reliable data engineering",
      aboutTitle: "Engineering mindset",
      principlesTitle: "Core operating principles",
      principles: [
        "Push business rules & unit conversions upstream into SQL models—never bury them in ad-hoc spreadsheets.",
        "Assign incremental watermarks (ingested_at) in server UTC and standardize reporting outputs to UTC+7.",
        "Treat data quality assertions and idempotency as first-class schema contracts, not afterthoughts.",
        "Always pair technical models with plain-English KPI definitions so business teams share one truth.",
      ],
      progressionTitle: "DA → AE Timeline",
    },
    contact: {
      eyebrow: "05 // Connect",
      heading: "Open to Analytics Engineer & BI Engineering roles",
      subtitle:
        "Want to walk through the Medallion SQL, Star Schema models, or live telemetry architecture? Reach out directly—every outbound click is logged anonymously on /analytics.",
      availabilityBadge: "Ho Chi Minh City · Hybrid / Remote",
      emailLabel: "Email",
      emailAction: "Send an email",
      linkedinLabel: "LinkedIn",
      linkedinAction: "Connect on LinkedIn",
      githubLabel: "GitHub",
      githubAction: "Inspect source code",
      cvAction: "Download CV (PDF)",
    },
  },
  vi: {
    hero: {
      eyebrow: "Trần Đức Duy · TP. Hồ Chí Minh, Việt Nam",
      roleBefore: "Data Analyst →",
      roleHighlight: "Analytics",
      roleAfter: "Engineer",
      intro:
        "Tôi thiết kế pipeline SQL chuẩn Medallion, mô hình Star Schema và Semantic Layer nhất quán — được kiểm chứng trực tiếp bằng hệ thống telemetry Zero-PII đang chạy ngay trên website này.",
      primaryCta: "Khám phá Live /analytics",
      secondaryCta: "Tải CV (PDF)",
      pipelineChecking: "đang kiểm tra pipeline",
      pipelineHealthy: "pipeline ổn định",
      pipelineCached: "đang dùng cache",
      lastEventLabel: "event gần nhất",
      justNow: "vừa xong",
      secondsAgo: "s trước",
      minutesAgo: "m trước",
      hoursAgo: "h trước",
      daysAgo: "d trước",
      readyLabel: "sẵn sàng",
      blueprintCaption: "Kiến trúc tự vận hành trực tiếp",
      blueprintSteps: [
        "sendBeacon → /api/events",
        "raw → stg → mart (UTC+7)",
        "Live /analytics & DQ",
      ],
      architectureSpecs: "Đặc tả kiến trúc",
    },
    evidence: {
      eyebrow: "01 // Số liệu kiểm chứng từ hệ thống",
      heading: "Chứng minh bằng dữ liệu vận hành thật",
      items: {
        medallionLayers: {
          label: "Tầng Medallion",
          detail: "raw (RLS) → stg (khử trùng) → mart (KPI)",
        },
        liveEvents: {
          label: "Sự kiện sạch đã xử lý",
          detailLoading: "Đang truy vấn Supabase mart...",
          detailLive: "Sự kiện người dùng thật từ Supabase",
          detailCached: "Đang hiển thị snapshot cache dự phòng",
        },
        dqChecks: {
          label: "Kiểm tra DQ tự động",
          detail: "0 trùng lặp ID · 0 session rỗng",
        },
        piiStored: {
          label: "Trường PII lưu trữ",
          detail: "Băm IP SHA-256 có salt · 0 cookie",
        },
      },
    },
    featuredProjects: {
      eyebrow: "02 // Dự án tiêu biểu",
      heading: "Mô hình dữ liệu, Data Contract & Trade-off",
      subtitle:
        "Xem nhanh đoạn SQL biến đổi ngay trên từng thẻ dự án, hoặc mở trang Case Study 7 phần đầy đủ.",
      viewAll: "Xem tất cả 3 Case Study",
      liveBadge: "HỆ THỐNG CHẠY THẬT",
      syntheticBadge: "CASE STUDY MÔ PHỎNG",
      previewSql: "Xem SQL",
      hideSql: "Ẩn SQL",
      readCaseStudy: "Đọc Case Study 7 phần",
      openLiveDashboard: "Mở /analytics",
      lineageLabel: "Luồng dữ liệu",
    },
    stackMap: {
      eyebrow: "03 // Bản đồ Công nghệ",
      heading: "Thu thập → Biến đổi → Phục vụ",
      subtitle:
        "Không dùng thanh % kỹ năng cảm tính — mỗi công cụ đều đi kèm bằng chứng triển khai cụ thể.",
      proofPrefix: "Bằng chứng:",
    },
    timeline: {
      eyebrow: "04 // Giới thiệu & Hành trình",
      heading: "Kết nối tư duy phân tích BI với kỹ thuật dữ liệu chuẩn mực",
      aboutTitle: "Tư duy kỹ thuật",
      principlesTitle: "Nguyên tắc làm việc cốt lõi",
      principles: [
        "Đẩy quy tắc nghiệp vụ và quy đổi đơn vị lên tầng SQL dùng chung — không giấu logic trong file Excel rời.",
        "Gắn mốc thời gian watermark (ingested_at) theo server UTC và chuẩn hóa hiển thị báo cáo theo giờ Việt Nam (UTC+7).",
        "Xem kiểm tra chất lượng dữ liệu (DQ) và tính idempotent là hợp đồng bắt buộc ngay từ lúc thiết kế schema.",
        "Luôn đi kèm giải thích định nghĩa KPI bằng ngôn ngữ dễ hiểu để đội ngũ kinh doanh thống nhất một nguồn số liệu.",
      ],
      progressionTitle: "Lộ trình DA → AE",
    },
    contact: {
      eyebrow: "05 // Kết nối",
      heading: "Sẵn sàng cho vị trí Analytics Engineer & BI Engineer",
      subtitle:
        "Bạn muốn trao đổi sâu hơn về Medallion SQL, Star Schema hay hệ thống telemetry trực tiếp? Hãy liên hệ ngay — mỗi lượt nhấn liên kết đều được ghi nhận ẩn danh trên /analytics.",
      availabilityBadge: "TP. Hồ Chí Minh · Hybrid / Remote",
      emailLabel: "Email",
      emailAction: "Gửi email",
      linkedinLabel: "LinkedIn",
      linkedinAction: "Kết nối LinkedIn",
      githubLabel: "GitHub",
      githubAction: "Xem mã nguồn",
      cvAction: "Tải CV (PDF)",
    },
  },
};

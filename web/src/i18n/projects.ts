import type { Language } from "@/i18n/I18nProvider";

export interface ProjectsDictionary {
  catalog: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    syntheticNotice: string;
    filterGroupAriaLabel: string;
    filters: {
      all: string;
      live: string;
      synthetic: string;
    };
    liveBadge: string;
    syntheticBadge: string;
    previewSql: string;
    hideSql: string;
    readCaseStudy: string;
    openLiveAnalytics: string;
    lineageLabel: string;
  };
  detail: {
    backToProjects: string;
    liveBadge: string;
    syntheticBadge: string;
    syntheticBanner: string;
    openLiveAnalytics: string;
    openGithubRepo: string;
    copySql: string;
    copiedSql: string;
    tocLabel: string;
    sections: {
      context: { num: string; title: string };
      impact: { num: string; title: string };
      modelLineage: { num: string; title: string };
      decisions: { num: string; title: string };
      quality: { num: string; title: string };
      results: { num: string; title: string };
      plainEnglish: { num: string; title: string };
    };
    tableHeaders: {
      table: string;
      layer: string;
      grain: string;
      keys: string;
    };
    decisionLabels: {
      decision: string;
      rationale: string;
      tradeoff: string;
    };
    qualityHeaders: {
      check: string;
      rule: string;
      status: string;
    };
    lessonsTitle: string;
    lineageDiagramLabel: string;
    sqlBlueprintLabel: string;
    prevProject: string;
    nextProject: string;
    paginationAriaLabel: string;
  };
}

export const projectsCopy: Record<Language, ProjectsDictionary> = {
  en: {
    catalog: {
      eyebrow: "Case Studies // 7-Part Engineering Template",
      heading: "Analytics Engineering & BI Case Studies",
      subtitle:
        "Every project documents problem context, measurable impact, table grain & lineage, architectural trade-offs, data quality assertions, and a plain-English summary.",
      syntheticNotice:
        "Guardrail: Project 1 runs live on this portfolio's Supabase + Vercel stack; Projects 2 & 3 use 100% synthetic datasets with zero proprietary company data.",
      filterGroupAriaLabel: "Filter projects by dataset type",
      filters: {
        all: "All Projects",
        live: "Live Platform",
        synthetic: "Synthetic Case Studies",
      },
      liveBadge: "LIVE PLATFORM",
      syntheticBadge: "SYNTHETIC CASE STUDY",
      previewSql: "Preview SQL",
      hideSql: "Hide SQL",
      readCaseStudy: "Open 7-part case study",
      openLiveAnalytics: "Open Live /analytics",
      lineageLabel: "Data Lineage",
    },
    detail: {
      backToProjects: "Back to all projects",
      liveBadge: "LIVE PRODUCTION PLATFORM",
      syntheticBadge: "SYNTHETIC CASE STUDY",
      syntheticBanner:
        "This case study uses a 100% synthetic dataset designed to demonstrate Star Schema, UOM normalization, and Medallion SQL patterns without exposing proprietary company data.",
      openLiveAnalytics: "Launch Live /analytics",
      openGithubRepo: "View Repository",
      copySql: "Copy SQL",
      copiedSql: "Copied",
      tocLabel: "Case Study Sections",
      sections: {
        context: { num: "01", title: "Context & Problem" },
        impact: { num: "02", title: "Impact" },
        modelLineage: { num: "03", title: "Data Model & Lineage" },
        decisions: { num: "04", title: "Design Decisions & Trade-offs" },
        quality: { num: "05", title: "Data Quality & Tests" },
        results: { num: "06", title: "Results & Lessons Learned" },
        plainEnglish: {
          num: "07",
          title: "Plain-English Summary (For Non-Technical Readers)",
        },
      },
      tableHeaders: {
        table: "Table / View",
        layer: "Layer",
        grain: "Grain",
        keys: "Keys / Partitioning",
      },
      decisionLabels: {
        decision: "Decision",
        rationale: "Why it matters",
        tradeoff: "Trade-off accepted",
      },
      qualityHeaders: {
        check: "Assertion",
        rule: "Validation Rule",
        status: "Status",
      },
      lessonsTitle: "Key engineering lessons",
      lineageDiagramLabel: "End-to-End Lineage Diagram",
      sqlBlueprintLabel: "Core SQL Transformation Blueprint",
      prevProject: "Previous Case Study",
      nextProject: "Next Case Study",
      paginationAriaLabel: "Case study pagination",
    },
  },
  vi: {
    catalog: {
      eyebrow: "Case Studies // Cấu trúc Kỹ thuật 7 Phần",
      heading: "Các dự án Analytics Engineering & BI",
      subtitle:
        "Mỗi dự án đều trình bày nhất quán: bối cảnh bài toán, tác động, grain & luồng dữ liệu, đánh đổi thiết kế, kiểm thử chất lượng dữ liệu và bản tóm tắt dễ hiểu.",
      syntheticNotice:
        "Nguyên tắc bảo mật: Dự án 1 đang chạy thực tế trên Supabase + Vercel của portfolio này; Dự án 2 & 3 dùng 100% dữ liệu mô phỏng (synthetic), tuyệt đối không chứa dữ liệu doanh nghiệp.",
      filterGroupAriaLabel: "Lọc dự án theo loại dữ liệu",
      filters: {
        all: "Tất cả dự án",
        live: "Hệ thống chạy thật",
        synthetic: "Case Study mô phỏng",
      },
      liveBadge: "HỆ THỐNG CHẠY THẬT",
      syntheticBadge: "CASE STUDY MÔ PHỎNG",
      previewSql: "Xem SQL",
      hideSql: "Ẩn SQL",
      readCaseStudy: "Mở Case Study 7 phần",
      openLiveAnalytics: "Mở Live /analytics",
      lineageLabel: "Luồng dữ liệu",
    },
    detail: {
      backToProjects: "Quay lại danh sách dự án",
      liveBadge: "HỆ THỐNG CHẠY THẬT",
      syntheticBadge: "CASE STUDY MÔ PHỎNG",
      syntheticBanner:
        "Case Study này sử dụng 100% tập dữ liệu mô phỏng nhằm minh họa thiết kế Star Schema, quy đổi đơn vị và Medallion SQL mà không sử dụng bất kỳ dữ liệu nội bộ nào.",
      openLiveAnalytics: "Mở Live /analytics",
      openGithubRepo: "Xem Repository",
      copySql: "Sao chép SQL",
      copiedSql: "Đã chép",
      tocLabel: "Mục lục Case Study",
      sections: {
        context: { num: "01", title: "Bối cảnh & Bài toán" },
        impact: { num: "02", title: "Tác động & Kết quả nổi bật" },
        modelLineage: { num: "03", title: "Mô hình Dữ liệu & Lineage" },
        decisions: { num: "04", title: "Quyết định Thiết kế & Đánh đổi" },
        quality: { num: "05", title: "Kiểm soát Chất lượng Dữ liệu (DQ)" },
        results: { num: "06", title: "Kết quả & Bài học Rút ra" },
        plainEnglish: {
          num: "07",
          title: "Giải thích cho người không chuyên (Plain-English Summary)",
        },
      },
      tableHeaders: {
        table: "Bảng / View",
        layer: "Tầng",
        grain: "Độ mịn (Grain)",
        keys: "Khóa / Phân vùng",
      },
      decisionLabels: {
        decision: "Quyết định",
        rationale: "Lý do lựa chọn",
        tradeoff: "Đánh đổi chấp nhận",
      },
      qualityHeaders: {
        check: "Tên kiểm tra",
        rule: "Quy tắc kiểm định",
        status: "Trạng thái",
      },
      lessonsTitle: "Bài học kỹ thuật chính",
      lineageDiagramLabel: "Sơ đồ Luồng dữ liệu Đầu-Cuối",
      sqlBlueprintLabel: "Mã SQL Biến đổi Cốt lõi",
      prevProject: "Case Study trước",
      nextProject: "Case Study tiếp theo",
      paginationAriaLabel: "Điều hướng giữa các Case Study",
    },
  },
};

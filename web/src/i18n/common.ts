import type { Language } from "@/i18n/I18nProvider";

export interface CommonDictionary {
  nav: {
    brand: string;
    home: string;
    about: string;
    projects: string;
    analytics: string;
    dbtDocs: string;
    downloadCv: string;
    openCommand: string;
    openMenu: string;
    closeMenu: string;
    switchToLight: string;
    switchToDark: string;
    switchLanguage: string;
    skipToContent: string;
    navAriaLabel: string;
    drawerTitle: string;
    appearanceLabel: string;
    lightLabel: string;
    darkLabel: string;
    pipelineLabel: string;
  };
  statusChip: {
    healthy: string;
    degraded: string;
    checking: string;
    lastEventPrefix: string;
    justNow: string;
    secondsAgo: string;
    minutesAgo: string;
    hoursAgo: string;
    daysAgo: string;
    noEventsYet: string;
    cachedTag: string;
    ariaLabel: string;
  };
  commandPalette: {
    dialogLabel: string;
    placeholder: string;
    empty: string;
    groups: {
      navigation: string;
      actions: string;
      preferences: string;
    };
    items: {
      goHome: string;
      goProjects: string;
      goAnalytics: string;
      goDbtDocs: string;
      downloadCv: string;
      emailContact: string;
      openGithub: string;
      openLinkedin: string;
      toggleTheme: string;
      toggleLang: string;
      toggleInternalMode: string;
      internalOn: string;
      internalOff: string;
    };
    shortcutHint: string;
    closeLabel: string;
  };
  footer: {
    roleLine: string;
    telemetryNote: string;
    privacyBadge: string;
    navigationTitle: string;
    connectTitle: string;
    backToTop: string;
    copyright: string;
  };
}

export const commonCopy: Record<Language, CommonDictionary> = {
  en: {
    nav: {
      brand: "TRAN DUC DUY",
      home: "Home",
      about: "About",
      projects: "Projects",
      analytics: "Live Analytics",
      dbtDocs: "dbt Docs & Lineage",
      downloadCv: "CV",
      openCommand: "Open Command Palette (⌘K)",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      switchToLight: "Switch to light theme",
      switchToDark: "Switch to dark theme",
      switchLanguage: "Switch language to Vietnamese",
      skipToContent: "Skip to main content",
      navAriaLabel: "Primary navigation",
      drawerTitle: "Navigation & Workspace",
      appearanceLabel: "Appearance",
      lightLabel: "Light Poster",
      darkLabel: "Dark Studio",
      pipelineLabel: "Live Telemetry",
    },
    statusChip: {
      healthy: "pipeline healthy",
      degraded: "pipeline cached",
      checking: "checking pipeline",
      lastEventPrefix: "last event",
      justNow: "just now",
      secondsAgo: "s ago",
      minutesAgo: "m ago",
      hoursAgo: "h ago",
      daysAgo: "d ago",
      noEventsYet: "ready",
      cachedTag: "cached",
      ariaLabel: "Live telemetry pipeline status",
    },
    commandPalette: {
      dialogLabel: "Quick Navigation & Actions",
      placeholder: "Type a command or jump to a route...",
      empty: "No matching commands found.",
      groups: {
        navigation: "Navigation",
        actions: "Actions & Contact",
        preferences: "Preferences",
      },
      items: {
        goHome: "Home — Editorial Overview",
        goProjects: "Projects — 7-Part Case Studies",
        goAnalytics: "Live Analytics — Medallion Telemetry",
        goDbtDocs: "dbt Docs & Lineage Graph (New Tab)",
        downloadCv: "Download CV (PDF) & Emit cv_download",
        emailContact: "Email Tran Duc Duy",
        openGithub: "Open GitHub Profile",
        openLinkedin: "Open LinkedIn Profile",
        toggleTheme: "Toggle Dark / Light Theme",
        toggleLang: "Switch Language (EN / VI)",
        toggleInternalMode: "Owner / Internal Mode (Exclude my clicks)",
        internalOn: "ON",
        internalOff: "OFF",
      },
      shortcutHint: "Esc to close · ↑↓ to navigate · ↵ to select",
      closeLabel: "Close command palette",
    },
    footer: {
      roleLine: "Tran Duc Duy · Data Analyst → Analytics Engineer · Ho Chi Minh City",
      telemetryNote:
        "This site runs on its own telemetry: page views, project clicks, and CV downloads flow via POST /api/events into Supabase & dbt Core models.",
      privacyBadge: "Zero-PII Telemetry · Salted SHA-256 IP Hash · No Tracking Cookies",
      navigationTitle: "Explore",
      connectTitle: "Connect",
      backToTop: "Back to top",
      copyright: "Built with Next.js, Supabase PostgreSQL, dbt Core & GitHub Actions.",
    },
  },
  vi: {
    nav: {
      brand: "TRAN DUC DUY",
      home: "Trang chủ",
      about: "Giới thiệu",
      projects: "Dự án",
      analytics: "Live Analytics",
      dbtDocs: "Tài liệu dbt & Lineage",
      downloadCv: "CV",
      openCommand: "Mở bảng lệnh nhanh (⌘K)",
      openMenu: "Mở menu điều hướng",
      closeMenu: "Đóng menu điều hướng",
      switchToLight: "Chuyển sang giao diện sáng",
      switchToDark: "Chuyển sang giao diện tối",
      switchLanguage: "Chuyển ngôn ngữ sang Tiếng Anh",
      skipToContent: "Bỏ qua đến nội dung chính",
      navAriaLabel: "Điều hướng chính",
      drawerTitle: "Điều hướng & Tùy chọn",
      appearanceLabel: "Giao diện",
      lightLabel: "Sáng (Poster)",
      darkLabel: "Tối (Studio)",
      pipelineLabel: "Pipeline Trực tiếp",
    },
    statusChip: {
      healthy: "pipeline ổn định",
      degraded: "đang dùng cache",
      checking: "đang kiểm tra",
      lastEventPrefix: "event gần nhất",
      justNow: "vừa xong",
      secondsAgo: "s trước",
      minutesAgo: "m trước",
      hoursAgo: "h trước",
      daysAgo: "d trước",
      noEventsYet: "sẵn sàng",
      cachedTag: "cached",
      ariaLabel: "Trạng thái pipeline telemetry trực tiếp",
    },
    commandPalette: {
      dialogLabel: "Điều hướng nhanh & Tác vụ",
      placeholder: "Nhập lệnh hoặc tìm trang...",
      empty: "Không tìm thấy lệnh phù hợp.",
      groups: {
        navigation: "Điều hướng",
        actions: "Tác vụ & Liên hệ",
        preferences: "Tùy chỉnh",
      },
      items: {
        goHome: "Trang chủ — Tổng quan & Portfolio",
        goProjects: "Dự án — Case Study 7 phần",
        goAnalytics: "Live Analytics — Medallion Telemetry",
        goDbtDocs: "dbt Docs & Sơ đồ Lineage (Tab mới)",
        downloadCv: "Tải CV (PDF) & Ghi nhận cv_download",
        emailContact: "Gửi Email cho Trần Đức Duy",
        openGithub: "Mở GitHub Cá nhân",
        openLinkedin: "Mở LinkedIn Cá nhân",
        toggleTheme: "Đổi giao diện Tối / Sáng",
        toggleLang: "Đổi ngôn ngữ (EN / VI)",
        toggleInternalMode: "Chế độ Chủ web (Loại trừ click của tôi)",
        internalOn: "BẬT",
        internalOff: "TẮT",
      },
      shortcutHint: "Esc để đóng · ↑↓ di chuyển · ↵ chọn",
      closeLabel: "Đóng bảng lệnh",
    },
    footer: {
      roleLine: "Trần Đức Duy · Data Analyst → Analytics Engineer · TP. Hồ Chí Minh",
      telemetryNote:
        "Website tự vận hành pipeline dữ liệu thật: lượt xem, click dự án và tải CV đi qua POST /api/events vào Supabase & các model dbt Core.",
      privacyBadge: "Zero-PII Telemetry · Salted SHA-256 IP Hash · Không Cookie Theo Dõi",
      navigationTitle: "Khám phá",
      connectTitle: "Kết nối",
      backToTop: "Lên đầu trang",
      copyright: "Xây dựng với Next.js, Supabase PostgreSQL, dbt Core & GitHub Actions.",
    },
  },
};

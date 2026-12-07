"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import {
  Activity,
  BookOpenCheck,
  Command,
  ExternalLink,
  FileDown,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { commonCopy } from "@/i18n/common";
import { PROFILE } from "@/data/profile";
import { trackEvent } from "@/lib/tracker";
import type { AnalyticsResponse } from "@/types/telemetry";

interface PipelineStatus {
  healthy: boolean;
  cached: boolean;
  secondsSinceLastEvent: number | null;
  loaded: boolean;
}

const emptySubscribe = () => () => {};

export function Navbar() {
  const pathname = usePathname() || "/";
  const { resolvedTheme, setTheme } = useTheme();
  const { lang, toggleLang } = useI18n();
  const copy = commonCopy[lang];

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [drawerPath, setDrawerPath] = useState<string | null>(null);
  const drawerOpen = drawerPath === pathname;
  const setDrawerOpen = (open: boolean) =>
    setDrawerPath(open ? pathname : null);
  const [scrolled, setScrolled] = useState(false);

  const [pipeline, setPipeline] = useState<PipelineStatus>({
    healthy: true,
    cached: false,
    secondsSinceLastEvent: null,
    loaded: false,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerPath(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  useEffect(() => {
    let active = true;

    const loadPipelineStatus = () => {
      fetch("/api/analytics", { cache: "no-store" })
        .then(async (res) => {
          if (!active) return;
          if (!res.ok) {
            setPipeline((prev) => ({
              ...prev,
              healthy: false,
              cached: true,
              loaded: true,
            }));
            return;
          }
          const data = (await res.json()) as AnalyticsResponse;
          if (!active) return;
          setPipeline({
            healthy: data.status === "healthy",
            cached: data.cached,
            secondsSinceLastEvent:
              data.summary?.seconds_since_last_event ?? null,
            loaded: true,
          });
        })
        .catch(() => {
          if (!active) return;
          setPipeline((prev) => ({
            ...prev,
            healthy: false,
            cached: true,
            loaded: true,
          }));
        });
    };

    loadPipelineStatus();

    let refreshTimer: number | undefined;
    const onTelemetry = () => {
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(loadPipelineStatus, 900);
    };

    window.addEventListener("portfolio:telemetry", onTelemetry);
    return () => {
      active = false;
      window.removeEventListener("portfolio:telemetry", onTelemetry);
      window.clearTimeout(refreshTimer);
    };
  }, []);

  const formatElapsed = (sec: number | null): string => {
    if (sec === null) return copy.statusChip.noEventsYet;
    if (sec < 5) return copy.statusChip.justNow;
    if (sec < 60) return `${sec}${copy.statusChip.secondsAgo}`;
    const mins = Math.floor(sec / 60);
    if (mins < 60) return `${mins}${copy.statusChip.minutesAgo}`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}${copy.statusChip.hoursAgo}`;
    const days = Math.floor(hours / 24);
    return `${days}${copy.statusChip.daysAgo}`;
  };

  const navLinks = [
    { href: "/", label: copy.nav.home, matchExact: true },
    { href: "/#about", label: copy.nav.about, isHash: true },
    { href: "/projects", label: copy.nav.projects },
    { href: "/analytics", label: copy.nav.analytics, isLive: true },
  ];

  const isActive = (href: string, matchExact?: boolean, isHash?: boolean) => {
    if (isHash) return false;
    if (matchExact) return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const isDark = mounted && resolvedTheme === "dark";
  const isTransparentHeroTop = pathname === "/" && !scrolled;

  const handleOpenCommand = () => {
    setDrawerOpen(false);
    window.dispatchEvent(new CustomEvent("portfolio:open-command-palette"));
  };

  const handleCvClick = () => {
    void trackEvent({
      event_name: "cv_download",
      page_path: pathname,
      target_id: "cv-pdf",
      metadata: { source: "navbar" },
    });
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 flex h-[68px] w-full items-center transition-colors duration-200 ${
          isTransparentHeroTop
            ? "border-b border-transparent bg-transparent"
            : "border-b border-[var(--border)] bg-[var(--surface)]/92 backdrop-blur-md"
        }`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--on-accent)]"
        >
          {copy.nav.skipToContent}
        </a>

        <nav
          aria-label={copy.nav.navAriaLabel}
          className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8"
        >
          {/* Left: Bold Editorial Wordmark */}
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-full px-1 font-display text-xl font-black uppercase tracking-tight text-[var(--ink)] transition-opacity hover:opacity-80 sm:text-2xl"
          >
            <span>{copy.nav.brand}</span>
          </Link>

          {/* Center: Clean Floating Pill Navigation (Desktop) */}
          <div className="hidden items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/95 p-1 shadow-sm backdrop-blur-md md:flex">
            {navLinks.map((item) => {
              const active = isActive(item.href, item.matchExact, item.isHash);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-[#289DF8] text-white shadow-sm"
                      : "text-[var(--text-mute)] hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
                  }`}
                >
                  {item.isLive && (
                    <span
                      className={`h-2 w-2 rounded-full ${
                        active ? "bg-[#FFE800]" : "bg-[var(--ok)]"
                      }`}
                      aria-hidden="true"
                    />
                  )}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Right: Minimal Utility Controls */}
          <div className="flex items-center gap-1.5">
            <a
              href={PROFILE.cvPath}
              download="Tran-Duc-Duy-CV.pdf"
              onClick={handleCvClick}
              className="hidden min-h-11 items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/95 px-4 text-xs font-bold uppercase tracking-wider text-[var(--ink)] shadow-sm transition-colors hover:border-[#061642] hover:bg-[#FFE800] hover:text-[#061642] sm:inline-flex"
            >
              <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.nav.downloadCv}</span>
            </a>

            <button
              type="button"
              onClick={toggleLang}
              aria-label={copy.nav.switchLanguage}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/95 px-3 font-mono text-xs font-bold uppercase text-[var(--ink)] shadow-sm transition-colors hover:border-[#289DF8] hover:text-[var(--primary)]"
            >
              {lang.toUpperCase()}
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-controls="editorial-nav-drawer"
              aria-label={drawerOpen ? copy.nav.closeMenu : copy.nav.openMenu}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/95 text-[var(--ink)] shadow-sm transition-colors hover:border-[#289DF8] hover:bg-[#289DF8] hover:text-white"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      {/* Slide-over Editorial Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#061642]/55 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <aside
            id="editorial-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={copy.nav.drawerTitle}
            className="flex h-full w-full max-w-sm flex-col justify-between overflow-y-auto border-l border-[var(--border-strong)] bg-[var(--surface)] p-6 text-[var(--text)] shadow-2xl"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--primary)]">
                    {copy.nav.brand}
                  </p>
                  <p className="font-display text-2xl font-bold uppercase tracking-tight text-[var(--text)]">
                    {copy.nav.drawerTitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label={copy.nav.closeMenu}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)] transition-colors hover:border-[var(--primary)]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Navigation Links */}
              <div className="space-y-1.5">
                {navLinks.map((item) => {
                  const active = isActive(item.href, item.matchExact, item.isHash);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      className={`flex min-h-12 items-center justify-between rounded-2xl px-4 font-display text-2xl font-bold uppercase tracking-tight transition-colors ${
                        active
                          ? "bg-[#289DF8] text-white"
                          : "bg-[var(--surface-2)]/60 text-[var(--text)] hover:bg-[var(--surface-2)] hover:text-[var(--primary)]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {item.isLive && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE800] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#061642]">
                          <Activity className="h-3 w-3" aria-hidden="true" />
                          LIVE
                        </span>
                      )}
                    </Link>
                  );
                })}

                <a
                  href="/dbt-docs/index.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setDrawerOpen(false)}
                  className="flex min-h-12 items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
                >
                  <span className="inline-flex items-center gap-2">
                    <BookOpenCheck className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                    <span>{copy.nav.dbtDocs}</span>
                  </span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.cvPath}
                  download="Tran-Duc-Duy-CV.pdf"
                  onClick={() => {
                    setDrawerOpen(false);
                    handleCvClick();
                  }}
                  className="flex min-h-12 items-center justify-between rounded-2xl bg-[#FFE800] px-4 text-sm font-bold text-[#061642] transition-transform hover:-translate-y-0.5"
                >
                  <span className="inline-flex items-center gap-2">
                    <FileDown className="h-4 w-4" aria-hidden="true" />
                    <span>{copy.commandPalette.items.downloadCv}</span>
                  </span>
                </a>
              </div>

              {/* Single Source of Truth Live Telemetry Status */}
              <div className="space-y-2 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-mute)]">
                  {copy.nav.pipelineLabel}
                </p>
                <Link
                  href="/analytics"
                  onClick={() => setDrawerOpen(false)}
                  aria-label={copy.statusChip.ariaLabel}
                  className="flex min-h-11 items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-mono text-xs text-[var(--text)] transition-colors hover:border-[var(--primary)]"
                >
                  <span className="inline-flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{
                        backgroundColor: !pipeline.loaded
                          ? "var(--primary)"
                          : pipeline.healthy && !pipeline.cached
                            ? "var(--ok)"
                            : "var(--warn)",
                      }}
                    />
                    <span className="font-semibold">
                      {!pipeline.loaded
                        ? copy.statusChip.checking
                        : pipeline.healthy && !pipeline.cached
                          ? copy.statusChip.healthy
                          : copy.statusChip.degraded}
                    </span>
                  </span>
                  {pipeline.loaded && (
                    <span className="text-[var(--text-mute)]">
                      {formatElapsed(pipeline.secondsSinceLastEvent)}
                    </span>
                  )}
                </Link>
              </div>
            </div>

            {/* Bottom Controls: Theme + Command Palette */}
            <div className="mt-6 space-y-3 border-t border-[var(--border)] pt-4">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-mute)]">
                  {copy.nav.appearanceLabel}
                </span>
                <button
                  type="button"
                  onClick={() => setTheme(isDark ? "light" : "dark")}
                  aria-label={
                    isDark ? copy.nav.switchToLight : copy.nav.switchToDark
                  }
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-4 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--primary)]"
                >
                  {isDark ? (
                    <>
                      <Sun className="h-4 w-4 text-[#FFE800]" aria-hidden="true" />
                      <span>{copy.nav.darkLabel}</span>
                    </>
                  ) : (
                    <>
                      <Moon className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                      <span>{copy.nav.lightLabel}</span>
                    </>
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={handleOpenCommand}
                className="flex min-h-11 w-full items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-4 font-mono text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
              >
                <span className="inline-flex items-center gap-2">
                  <Command className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.nav.openCommand}</span>
                </span>
                <kbd className="rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-[11px]">
                  ⌘K
                </kbd>
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}

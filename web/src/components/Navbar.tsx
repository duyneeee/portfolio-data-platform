"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import {
  Activity,
  Command as CommandIcon,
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
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null);
  const mobileOpen = mobileMenuPath === pathname;

  const [pipeline, setPipeline] = useState<PipelineStatus>({
    healthy: true,
    cached: false,
    secondsSinceLastEvent: null,
    loaded: false,
  });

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
    { href: "/", label: copy.nav.home },
    { href: "/projects", label: copy.nav.projects },
    { href: "/analytics", label: copy.nav.analytics, isLive: true },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const isDark = !mounted || resolvedTheme === "dark";

  const handleOpenCommand = () => {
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
    <header className="sticky top-3 z-40 mx-auto w-full max-w-6xl px-3 sm:px-6">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--on-accent)]"
      >
        {copy.nav.skipToContent}
      </a>

      <nav
        aria-label={copy.nav.navAriaLabel}
        className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/92 px-3 py-2 shadow-lg backdrop-blur-md sm:rounded-full sm:px-4"
      >
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-full px-2.5 text-sm font-bold tracking-tight text-[var(--text)] transition-colors hover:text-[var(--primary)]"
          >
            <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
            <span className="font-mono text-xs sm:text-sm">{copy.nav.brand}</span>
          </Link>

          <Link
            href="/analytics"
            aria-label={copy.statusChip.ariaLabel}
            className="hidden items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-mute)] transition-colors hover:border-[var(--primary)] hover:text-[var(--text)] lg:inline-flex"
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{
                backgroundColor: !pipeline.loaded
                  ? "var(--primary)"
                  : pipeline.healthy && !pipeline.cached
                    ? "var(--ok)"
                    : "var(--accent)",
              }}
            />
            <span>
              {!pipeline.loaded
                ? copy.statusChip.checking
                : pipeline.healthy && !pipeline.cached
                  ? copy.statusChip.healthy
                  : copy.statusChip.degraded}
            </span>
            {pipeline.loaded && (
              <>
                <span aria-hidden="true">·</span>
                <span>
                  {copy.statusChip.lastEventPrefix}{" "}
                  {formatElapsed(pipeline.secondsSinceLastEvent)}
                </span>
              </>
            )}
          </Link>
        </div>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-3.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[var(--surface-2)] text-[var(--primary)]"
                    : "text-[var(--text-mute)] hover:bg-[var(--surface-2)]/60 hover:text-[var(--text)]"
                }`}
              >
                {item.isLive && (
                  <Activity
                    className="h-3.5 w-3.5 text-[var(--ok)]"
                    aria-hidden="true"
                  />
                )}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Right utility controls */}
        <div className="flex items-center gap-1 sm:gap-1.5">
          <a
            href={PROFILE.cvPath}
            download="Tran-Duc-Duy-CV.pdf"
            onClick={handleCvClick}
            className="hidden min-h-11 items-center gap-1.5 rounded-full border border-[var(--border)] px-3 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)] sm:inline-flex"
          >
            <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.nav.downloadCv}</span>
          </a>

          <button
            type="button"
            onClick={handleOpenCommand}
            aria-label={copy.nav.openCommand}
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 font-mono text-xs text-[var(--text-mute)] transition-colors hover:border-[var(--primary)] hover:text-[var(--text)]"
          >
            <CommandIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">K</span>
          </button>

          <button
            type="button"
            onClick={toggleLang}
            aria-label={copy.nav.switchLanguage}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--border)] px-2.5 font-mono text-xs font-semibold uppercase text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
          >
            {lang.toUpperCase()}
          </button>

          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label={
              isDark ? copy.nav.switchToLight : copy.nav.switchToDark
            }
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
          >
            {isDark ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() =>
              setMobileMenuPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? copy.nav.closeMenu : copy.nav.openMenu}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text)] transition-colors hover:border-[var(--primary)] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile menu panel */}
        {mobileOpen && (
          <div className="mt-2 flex w-full flex-col gap-1 border-t border-[var(--border)] pt-2 md:hidden">
            {navLinks.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuPath(null)}
                  className={`flex min-h-11 items-center justify-between rounded-xl px-3 text-sm font-medium ${
                    active
                      ? "bg-[var(--surface-2)] text-[var(--primary)]"
                      : "text-[var(--text)] hover:bg-[var(--surface-2)]/60"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.isLive && (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--ok)]">
                      <span className="h-2 w-2 rounded-full bg-[var(--ok)]" />
                      LIVE
                    </span>
                  )}
                </Link>
              );
            })}
            <a
              href={PROFILE.cvPath}
              download="Tran-Duc-Duy-CV.pdf"
              onClick={() => {
                setMobileMenuPath(null);
                handleCvClick();
              }}
              className="flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-medium text-[var(--text)] hover:bg-[var(--surface-2)]/60"
            >
              <FileDown
                className="h-4 w-4 text-[var(--primary)]"
                aria-hidden="true"
              />
              <span>{copy.commandPalette.items.downloadCv}</span>
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}

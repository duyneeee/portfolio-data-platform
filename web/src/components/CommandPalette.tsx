"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Command } from "cmdk";
import {
  Activity,
  BookOpenCheck,
  ExternalLink,
  EyeOff,
  FileDown,
  FolderKanban,
  Home,
  Languages,
  Mail,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { commonCopy } from "@/i18n/common";
import { PROFILE } from "@/data/profile";
import {
  isInternalMode,
  subscribeInternalMode,
  toggleInternalMode,
  trackEvent,
} from "@/lib/tracker";

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const internalMode = useSyncExternalStore(
    subscribeInternalMode,
    isInternalMode,
    () => false,
  );
  const router = useRouter();
  const pathname = usePathname() || "/";
  const { resolvedTheme, setTheme } = useTheme();
  const { lang, toggleLang } = useI18n();
  const copy = commonCopy[lang].commandPalette;

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
        return;
      }

      if (event.key === "/" && !open) {
        const target = event.target as HTMLElement | null;
        const tag = target?.tagName?.toLowerCase();
        const isTyping =
          tag === "input" ||
          tag === "textarea" ||
          tag === "select" ||
          Boolean(target?.isContentEditable);
        if (!isTyping) {
          event.preventDefault();
          setOpen(true);
        }
        return;
      }

      if (event.key === "Escape" && open) {
        event.preventDefault();
        setOpen(false);
      }
    };

    const onOpenEvent = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("portfolio:open-command-palette", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("portfolio:open-command-palette", onOpenEvent);
    };
  }, [open]);

  if (!open) return null;

  const navigateTo = (href: string) => {
    close();
    router.push(href);
  };

  const triggerCvDownload = () => {
    close();
    void trackEvent({
      event_name: "cv_download",
      page_path: pathname,
      target_id: "cv-pdf",
      metadata: { source: "command_palette" },
    });
    const link = document.createElement("a");
    link.href = PROFILE.cvPath;
    link.download = "Tran-Duc-Duy-CV.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const triggerOutbound = (targetId: string, url: string, newTab: boolean) => {
    close();
    void trackEvent({
      event_name: "outbound_click",
      page_path: pathname,
      target_id: targetId,
      metadata: { source: "command_palette" },
    });
    if (newTab) {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      window.location.href = url;
    }
  };

  const isDark = resolvedTheme !== "light";

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-20 backdrop-blur-sm sm:pt-28"
      role="dialog"
      aria-modal="true"
      aria-label={copy.dialogLabel}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <Command className="w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] shadow-2xl">
        <div className="flex items-center gap-2 border-b border-[var(--border)] px-4 py-3">
          <Search
            className="h-4 w-4 shrink-0 text-[var(--primary)]"
            aria-hidden="true"
          />
          <Command.Input
            autoFocus
            placeholder={copy.placeholder}
            className="w-full bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--text-mute)] focus:outline-none"
          />
          <button
            type="button"
            onClick={close}
            aria-label={copy.closeLabel}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg text-[var(--text-mute)] hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <Command.List className="max-h-80 overflow-y-auto p-2">
          <Command.Empty className="px-4 py-8 text-center text-sm text-[var(--text-mute)]">
            {copy.empty}
          </Command.Empty>

          <Command.Group
            heading={copy.groups.navigation}
            className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-[var(--text-mute)]"
          >
            <Command.Item
              value="home overview stack"
              onSelect={() => navigateTo("/")}
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 text-sm aria-selected:bg-[var(--surface-2)] aria-selected:text-[var(--primary)]"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>{copy.items.goHome}</span>
            </Command.Item>
            <Command.Item
              value="projects case studies star schema"
              onSelect={() => navigateTo("/projects")}
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 text-sm aria-selected:bg-[var(--surface-2)] aria-selected:text-[var(--primary)]"
            >
              <FolderKanban className="h-4 w-4" aria-hidden="true" />
              <span>{copy.items.goProjects}</span>
            </Command.Item>
            <Command.Item
              value="analytics live telemetry medallion"
              onSelect={() => navigateTo("/analytics")}
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 text-sm aria-selected:bg-[var(--surface-2)] aria-selected:text-[var(--primary)]"
            >
              <Activity className="h-4 w-4 text-[var(--ok)]" aria-hidden="true" />
              <span>{copy.items.goAnalytics}</span>
            </Command.Item>
            <Command.Item
              value="dbt docs lineage models tests"
              onSelect={() => {
                close();
                window.open("/dbt-docs/index.html", "_blank", "noopener,noreferrer");
              }}
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 text-sm aria-selected:bg-[var(--surface-2)] aria-selected:text-[var(--primary)]"
            >
              <BookOpenCheck className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
              <span>{copy.items.goDbtDocs}</span>
            </Command.Item>
          </Command.Group>

          <Command.Group
            heading={copy.groups.actions}
            className="mt-1 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-[var(--text-mute)]"
          >
            <Command.Item
              value="download cv resume pdf"
              onSelect={triggerCvDownload}
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 text-sm aria-selected:bg-[var(--surface-2)] aria-selected:text-[var(--primary)]"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              <span>{copy.items.downloadCv}</span>
            </Command.Item>
            <Command.Item
              value="email contact"
              onSelect={() => {
                const email = `${PROFILE.emailUser}@${PROFILE.emailDomain}`;
                triggerOutbound("email", `mailto:${email}`, false);
              }}
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 text-sm aria-selected:bg-[var(--surface-2)] aria-selected:text-[var(--primary)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{copy.items.emailContact}</span>
            </Command.Item>
            <Command.Item
              value="github repo profile"
              onSelect={() =>
                triggerOutbound("github", PROFILE.github, true)
              }
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 text-sm aria-selected:bg-[var(--surface-2)] aria-selected:text-[var(--primary)]"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>{copy.items.openGithub}</span>
            </Command.Item>
            <Command.Item
              value="linkedin profile network"
              onSelect={() =>
                triggerOutbound("linkedin", PROFILE.linkedin, true)
              }
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 text-sm aria-selected:bg-[var(--surface-2)] aria-selected:text-[var(--primary)]"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>{copy.items.openLinkedin}</span>
            </Command.Item>
          </Command.Group>

          <Command.Group
            heading={copy.groups.preferences}
            className="mt-1 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-[var(--text-mute)]"
          >
            <Command.Item
              value="theme dark light mode"
              onSelect={() => {
                setTheme(isDark ? "light" : "dark");
                close();
              }}
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 text-sm aria-selected:bg-[var(--surface-2)] aria-selected:text-[var(--primary)]"
            >
              {isDark ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{copy.items.toggleTheme}</span>
            </Command.Item>
            <Command.Item
              value="language english vietnamese en vi"
              onSelect={() => {
                toggleLang();
                close();
              }}
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 text-sm aria-selected:bg-[var(--surface-2)] aria-selected:text-[var(--primary)]"
            >
              <Languages className="h-4 w-4" aria-hidden="true" />
              <span>{copy.items.toggleLang}</span>
            </Command.Item>
            <Command.Item
              value="internal owner mode exclude self traffic"
              onSelect={() => {
                toggleInternalMode();
                close();
              }}
              className="flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-xl px-3 text-sm aria-selected:bg-[var(--surface-2)] aria-selected:text-[var(--primary)]"
            >
              <span className="flex items-center gap-3">
                <EyeOff className="h-4 w-4" aria-hidden="true" />
                <span>{copy.items.toggleInternalMode}</span>
              </span>
              <span
                className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
                  internalMode
                    ? "bg-[var(--accent)] text-[var(--on-accent)]"
                    : "border border-[var(--border)] text-[var(--text-mute)]"
                }`}
              >
                {internalMode ? copy.items.internalOn : copy.items.internalOff}
              </span>
            </Command.Item>
          </Command.Group>
        </Command.List>

        <div className="border-t border-[var(--border)] px-4 py-2 font-mono text-[11px] text-[var(--text-mute)]">
          {copy.shortcutHint}
        </div>
      </Command>
    </div>
  );
}

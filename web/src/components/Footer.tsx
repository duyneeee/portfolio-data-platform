"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, ExternalLink, FileDown, Mail, ShieldCheck } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { commonCopy } from "@/i18n/common";
import { PROFILE } from "@/data/profile";
import { trackEvent } from "@/lib/tracker";

export function Footer() {
  const pathname = usePathname() || "/";
  const { lang } = useI18n();
  const copy = commonCopy[lang];

  const handleOutbound = (targetId: string) => {
    void trackEvent({
      event_name: "outbound_click",
      page_path: pathname,
      target_id: targetId,
      metadata: { source: "footer" },
    });
  };

  const handleCv = () => {
    void trackEvent({
      event_name: "cv_download",
      page_path: pathname,
      target_id: "cv-pdf",
      metadata: { source: "footer" },
    });
  };

  return (
    <footer className="mt-20 border-t border-[var(--border)] bg-[var(--surface)]/75">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-3 md:col-span-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
              {copy.footer.roleLine}
            </p>
            <p className="max-w-2xl text-sm text-[var(--text-mute)]">
              {copy.footer.telemetryNote}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1 font-mono text-[11px] text-[var(--text-mute)]">
              <ShieldCheck
                className="h-3.5 w-3.5 shrink-0 text-[var(--ok)]"
                aria-hidden="true"
              />
              <span>{copy.footer.privacyBadge}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 text-sm">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-mute)]">
                {copy.footer.navigationTitle}
              </p>
              <ul className="space-y-1.5">
                <li>
                  <Link
                    href="/"
                    className="inline-flex min-h-11 items-center text-[var(--text)] hover:text-[var(--primary)]"
                  >
                    {copy.nav.home}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/projects"
                    className="inline-flex min-h-11 items-center text-[var(--text)] hover:text-[var(--primary)]"
                  >
                    {copy.nav.projects}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/analytics"
                    className="inline-flex min-h-11 items-center text-[var(--text)] hover:text-[var(--primary)]"
                  >
                    {copy.nav.analytics}
                  </Link>
                </li>
                <li>
                  <a
                    href={PROFILE.cvPath}
                    download="Tran-Duc-Duy-CV.pdf"
                    onClick={handleCv}
                    className="inline-flex min-h-11 items-center gap-1.5 text-[var(--text)] hover:text-[var(--primary)]"
                  >
                    <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.nav.downloadCv}</span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-mute)]">
                {copy.footer.connectTitle}
              </p>
              <ul className="space-y-1.5">
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      handleOutbound("email");
                      window.location.href = `mailto:${PROFILE.emailUser}@${PROFILE.emailDomain}`;
                    }}
                    className="inline-flex min-h-11 items-center gap-1.5 text-[var(--text)] hover:text-[var(--primary)]"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Email</span>
                  </button>
                </li>
                <li>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleOutbound("github")}
                    className="inline-flex min-h-11 items-center gap-1.5 text-[var(--text)] hover:text-[var(--primary)]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleOutbound("linkedin")}
                    className="inline-flex min-h-11 items-center gap-1.5 text-[var(--text)] hover:text-[var(--primary)]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6 text-xs text-[var(--text-mute)]">
          <p>{copy.footer.copyright}</p>
          <a
            href="#top"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--border)] px-3.5 font-mono text-xs text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.footer.backToTop}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

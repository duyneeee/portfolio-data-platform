"use client";

import { useState, useSyncExternalStore } from "react";
import { Check, Copy, ExternalLink, FileDown, Mail } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { homeCopy } from "@/i18n/home";
import { PROFILE } from "@/data/profile";
import { trackEvent } from "@/lib/tracker";

const emptySubscribe = () => () => {};

export function ContactSection() {
  const { lang } = useI18n();
  const copy = homeCopy[lang].contact;
  const [copiedEmail, setCopiedEmail] = useState(false);

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  // Assemble client-side only so static HTML never exposes raw email to scrapers
  const resolvedEmail = mounted
    ? `${PROFILE.emailUser}@${PROFILE.emailDomain}`
    : `${PROFILE.emailUser} [at] ${PROFILE.emailDomain}`;

  const handleOutbound = (targetId: string) => {
    void trackEvent({
      event_name: "outbound_click",
      page_path: "/",
      target_id: targetId,
      metadata: { source: "home_contact" },
    });
  };

  const handleEmailOpen = () => {
    handleOutbound("email");
    const addr = `${PROFILE.emailUser}@${PROFILE.emailDomain}`;
    window.location.href = `mailto:${addr}`;
  };

  const handleCopyEmail = async () => {
    handleOutbound("email_copy");
    const addr = `${PROFILE.emailUser}@${PROFILE.emailDomain}`;
    try {
      await navigator.clipboard.writeText(addr);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted browser environments
    }
  };

  const handleCv = () => {
    void trackEvent({
      event_name: "cv_download",
      page_path: "/",
      target_id: "cv-pdf",
      metadata: { source: "home_contact" },
    });
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto w-full max-w-6xl px-4 pb-8 pt-14 sm:px-6"
    >
      <div className="rounded-3xl border-2 border-[var(--ink)] bg-[var(--surface)] p-6 shadow-[8px_8px_0_var(--ink)] sm:p-8 lg:p-10 dark:border-[#38A7FF]/45 dark:shadow-[8px_8px_0_#289DF8]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="mono-label font-semibold text-[var(--primary)]">
            {copy.eyebrow}
          </p>
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--ok)]/35 bg-[var(--ok)]/10 px-3.5 py-1 font-mono text-xs font-semibold text-[var(--ok)]">
            <span className="h-2 w-2 rounded-full bg-[var(--ok)]" />
            {copy.availabilityBadge}
          </span>
        </div>

        <div className="mt-4 max-w-3xl space-y-2">
          <h2
            id="contact-heading"
            className="font-display text-3xl font-black uppercase tracking-tight text-[var(--text)] sm:text-5xl"
          >
            {copy.heading}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-mute)] sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Email Card */}
          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-2)] p-4">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase text-[var(--text-mute)]">
                  {copy.emailLabel}
                </p>
                <p className="mt-0.5 truncate text-sm font-bold text-[var(--text)]">
                  {resolvedEmail}
                </p>
              </div>
              <Mail className="h-5 w-5 shrink-0 text-[var(--primary)]" aria-hidden="true" />
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleEmailOpen}
                className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl bg-[#289DF8] px-3 font-mono text-xs font-bold text-white transition-colors hover:bg-[#0F73D1]"
              >
                {copy.emailAction}
              </button>
              <button
                type="button"
                onClick={() => void handleCopyEmail()}
                aria-label={`${copy.emailCopyAction} ${copy.emailLabel}`}
                className="inline-flex min-h-11 items-center justify-center gap-1 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3 font-mono text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
              >
                {copiedEmail ? (
                  <Check className="h-3.5 w-3.5 text-[var(--ok)]" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{copiedEmail ? copy.emailCopied : copy.emailCopyAction}</span>
              </button>
            </div>
          </div>

          {/* LinkedIn */}
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => handleOutbound("linkedin")}
            className="editorial-card-hover flex min-h-11 items-center justify-between gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-2)] p-4 transition-all"
          >
            <div className="min-w-0">
              <p className="font-mono text-xs uppercase text-[var(--text-mute)]">
                {copy.linkedinLabel}
              </p>
              <p className="mt-0.5 truncate text-sm font-bold text-[var(--text)]">
                /in/duy-the-data-analyst
              </p>
              <p className="mt-1 inline-flex items-center gap-1 font-mono text-xs font-semibold text-[var(--primary)]">
                <span>{copy.linkedinAction}</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </p>
            </div>
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5 shrink-0 text-[var(--primary)]"
              aria-hidden="true"
            >
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
          </a>

          {/* GitHub */}
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => handleOutbound("github")}
            className="editorial-card-hover flex min-h-11 items-center justify-between gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-2)] p-4 transition-all"
          >
            <div className="min-w-0">
              <p className="font-mono text-xs uppercase text-[var(--text-mute)]">
                {copy.githubLabel}
              </p>
              <p className="mt-0.5 truncate text-sm font-bold text-[var(--text)]">
                @duyneeee
              </p>
              <p className="mt-1 inline-flex items-center gap-1 font-mono text-xs font-semibold text-[var(--primary)]">
                <span>{copy.githubAction}</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </p>
            </div>
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5 shrink-0 text-[var(--primary)]"
              aria-hidden="true"
            >
              <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
            </svg>
          </a>

          {/* Primary Yellow CV Card */}
          <a
            href={PROFILE.cvPath}
            download="Tran-Duc-Duy-CV.pdf"
            onClick={handleCv}
            className="flex min-h-11 items-center justify-between gap-3 rounded-2xl border-2 border-[#061642] bg-[#FFE800] p-4 text-[#061642] shadow-[4px_4px_0_#061642] transition-transform hover:-translate-y-0.5"
          >
            <div className="min-w-0">
              <p className="font-mono text-xs font-bold uppercase opacity-80">
                {copy.cvLabel}
              </p>
              <p className="mt-0.5 truncate text-sm font-extrabold">
                Tran-Duc-Duy-CV.pdf
              </p>
              <p className="mt-1 font-mono text-xs font-bold underline">
                {copy.cvAction}
              </p>
            </div>
            <FileDown className="h-5 w-5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

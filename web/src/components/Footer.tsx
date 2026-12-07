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
    <footer className="mt-16 border-t border-white/15 bg-[#061642] text-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-10 pt-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-4 md:col-span-2">
            <p className="font-display text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
              <span className="text-[#FFE800]">TRAN DUC</span> DUY
            </p>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7CC4FF]">
              {copy.footer.roleLine}
            </p>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-300">
              {copy.footer.telemetryNote}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/8 px-3.5 py-1.5 font-mono text-[11px] text-slate-200">
              <ShieldCheck
                className="h-3.5 w-3.5 shrink-0 text-[#34D399]"
                aria-hidden="true"
              />
              <span>{copy.footer.privacyBadge}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 text-sm">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-wider text-[#7CC4FF]">
                {copy.footer.navigationTitle}
              </p>
              <ul className="space-y-1">
                <li>
                  <Link
                    href="/"
                    className="inline-flex min-h-11 items-center text-slate-200 transition-colors hover:text-[#FFE800]"
                  >
                    {copy.nav.home}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/projects"
                    className="inline-flex min-h-11 items-center text-slate-200 transition-colors hover:text-[#FFE800]"
                  >
                    {copy.nav.projects}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/analytics"
                    className="inline-flex min-h-11 items-center text-slate-200 transition-colors hover:text-[#FFE800]"
                  >
                    {copy.nav.analytics}
                  </Link>
                </li>
                <li>
                  <a
                    href={PROFILE.cvPath}
                    download="Tran-Duc-Duy-CV.pdf"
                    onClick={handleCv}
                    className="inline-flex min-h-11 items-center gap-1.5 text-slate-200 transition-colors hover:text-[#FFE800]"
                  >
                    <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.nav.downloadCv}</span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-wider text-[#7CC4FF]">
                {copy.footer.connectTitle}
              </p>
              <ul className="space-y-1">
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      handleOutbound("email");
                      window.location.href = `mailto:${PROFILE.emailUser}@${PROFILE.emailDomain}`;
                    }}
                    className="inline-flex min-h-11 items-center gap-1.5 text-slate-200 transition-colors hover:text-[#FFE800]"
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
                    className="inline-flex min-h-11 items-center gap-1.5 text-slate-200 transition-colors hover:text-[#FFE800]"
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
                    className="inline-flex min-h-11 items-center gap-1.5 text-slate-200 transition-colors hover:text-[#FFE800]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-slate-300">
          <p>{copy.footer.copyright}</p>
          <a
            href="#top"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/25 px-4 font-mono text-xs font-semibold text-white transition-colors hover:border-[#FFE800] hover:bg-[#FFE800] hover:text-[#061642]"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.footer.backToTop}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

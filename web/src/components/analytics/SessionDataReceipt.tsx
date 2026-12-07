"use client";

import { useSyncExternalStore } from "react";
import { CheckCircle2, Clock, CopyCheck, Terminal, XCircle } from "lucide-react";
import { analyticsCopy } from "@/i18n/analytics";
import type { Language } from "@/i18n/I18nProvider";
import { getSessionReceipt, subscribeSessionReceipt } from "@/lib/tracker";
import type { SessionReceiptEntry, SessionReceiptStatus } from "@/types/telemetry";

interface SessionDataReceiptProps {
  lang: Language;
}

const EMPTY_RECEIPT: SessionReceiptEntry[] = [];
let lastReceiptJson = "";
let lastReceiptSnapshot: SessionReceiptEntry[] = EMPTY_RECEIPT;

function getStableReceiptSnapshot(): SessionReceiptEntry[] {
  const entries = getSessionReceipt();
  const serialized = JSON.stringify(entries);
  if (serialized === lastReceiptJson) {
    return lastReceiptSnapshot;
  }
  lastReceiptJson = serialized;
  lastReceiptSnapshot = entries;
  return lastReceiptSnapshot;
}

function getServerReceiptSnapshot(): SessionReceiptEntry[] {
  return EMPTY_RECEIPT;
}

function formatUtcTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toISOString().slice(11, 19);
}

export function useSessionReceiptEntries(): SessionReceiptEntry[] {
  return useSyncExternalStore(
    subscribeSessionReceipt,
    getStableReceiptSnapshot,
    getServerReceiptSnapshot,
  );
}

export function SessionDataReceipt({ lang }: SessionDataReceiptProps) {
  const copy = analyticsCopy[lang].receipt;
  const entries = useSessionReceiptEntries();

  const renderStatus = (status: SessionReceiptStatus) => {
    switch (status) {
      case "accepted":
        return (
          <span className="inline-flex items-center gap-1 text-[var(--ok)]">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{copy.statuses.accepted}</span>
          </span>
        );
      case "deduplicated":
        return (
          <span className="inline-flex items-center gap-1 text-[var(--primary)]">
            <CopyCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{copy.statuses.deduplicated}</span>
          </span>
        );
      case "failed":
        return (
          <span className="inline-flex items-center gap-1 text-[var(--bad)]">
            <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{copy.statuses.failed}</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 text-[var(--text-mute)]">
            <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{copy.statuses.pending}</span>
          </span>
        );
    }
  };

  return (
    <section
      aria-labelledby="session-receipt-heading"
      className="bento-card p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0 space-y-1">
          <div className="flex items-center gap-2">
            <Terminal
              className="h-4 w-4 shrink-0 text-[var(--primary)]"
              aria-hidden="true"
            />
            <h2
              id="session-receipt-heading"
              className="font-display text-2xl font-black uppercase tracking-tight text-[var(--text)] sm:text-3xl"
            >
              {copy.title}
            </h2>
          </div>
          <p className="text-sm text-[var(--text-mute)]">{copy.subtitle}</p>
        </div>

        <span className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1 font-mono text-xs text-[var(--text)]">
          {entries.length}{" "}
          {entries.length === 1 ? copy.countSingular : copy.countPlural}
        </span>
      </div>

      {entries.length === 0 ? (
        <div className="mt-4 rounded-xl border border-dashed border-[var(--border)] bg-[var(--bg)]/60 p-4 font-mono text-xs text-[var(--text-mute)]">
          {copy.empty}
        </div>
      ) : (
        <div className="mt-4 max-h-64 overflow-x-auto overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--bg)]">
          <table className="w-full min-w-[540px] border-collapse text-left font-mono text-xs">
            <thead className="sticky top-0 bg-[var(--surface-2)] text-[var(--text-mute)]">
              <tr className="border-b border-[var(--border)]">
                <th className="px-3 py-2.5 font-medium">{copy.columns.session}</th>
                <th className="px-3 py-2.5 font-medium">{copy.columns.event}</th>
                <th className="px-3 py-2.5 font-medium">{copy.columns.path}</th>
                <th className="px-3 py-2.5 font-medium">{copy.columns.target}</th>
                <th className="px-3 py-2.5 font-medium">{copy.columns.time}</th>
                <th className="px-3 py-2.5 font-medium">{copy.columns.status}</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry) => (
                <tr
                  key={entry.event_id}
                  className="border-b border-[var(--border)]/60 last:border-b-0"
                >
                  <td className="px-3 py-2 font-semibold text-[var(--primary)]">
                    {copy.sessionPrefix} #{entry.session_tag}
                  </td>
                  <td className="px-3 py-2 text-[var(--text)]">
                    {entry.event_name}
                  </td>
                  <td className="px-3 py-2 text-[var(--text-mute)]">
                    {entry.page_path}
                  </td>
                  <td className="px-3 py-2 text-[var(--text-mute)]">
                    {entry.target_id ?? "—"}
                  </td>
                  <td className="px-3 py-2 text-[var(--text-mute)]">
                    {formatUtcTime(entry.client_ts)}
                  </td>
                  <td className="px-3 py-2">{renderStatus(entry.status)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

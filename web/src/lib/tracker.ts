"use client";

import type {
  ClientEventPayload,
  EventName,
  SessionReceiptEntry,
  SessionReceiptStatus,
} from "@/types/telemetry";

const SESSION_ID_KEY = "portfolio_session_id";
const RECEIPT_STORAGE_KEY = "portfolio_session_receipt";
const INTERNAL_MODE_KEY = "portfolio_internal_mode";
const TELEMETRY_EVENT_NAME = "portfolio:telemetry";
const INTERNAL_MODE_EVENT_NAME = "portfolio:internal-mode";
const MAX_RECEIPT_ENTRIES = 50;

let fallbackSessionId: string | null = null;
let fallbackReceipt: SessionReceiptEntry[] = [];
let fallbackInternalMode = false;

export function isInternalMode(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const val = window.localStorage.getItem(INTERNAL_MODE_KEY);
    if (val === "true") return true;
    if (val === "false") return false;
    return fallbackInternalMode;
  } catch {
    return fallbackInternalMode;
  }
}

export function setInternalMode(enabled: boolean): void {
  fallbackInternalMode = enabled;
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(INTERNAL_MODE_KEY, enabled ? "true" : "false");
  } catch {
    // Ignore storage restriction errors
  }
  window.dispatchEvent(
    new CustomEvent<boolean>(INTERNAL_MODE_EVENT_NAME, { detail: enabled }),
  );
}

export function toggleInternalMode(): boolean {
  const next = !isInternalMode();
  setInternalMode(next);
  return next;
}

export function syncInternalModeFromUrl(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const params = new URLSearchParams(window.location.search);
    const param = params.get("internal");
    if (param === "1" || param === "true") {
      setInternalMode(true);
      return true;
    }
    if (param === "0" || param === "false") {
      setInternalMode(false);
      return false;
    }
  } catch {
    // Ignore malformed query string
  }
  return isInternalMode();
}

export function subscribeInternalMode(
  callback: (enabled: boolean) => void,
): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback(isInternalMode());
  window.addEventListener(INTERNAL_MODE_EVENT_NAME, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(INTERNAL_MODE_EVENT_NAME, handler);
    window.removeEventListener("storage", handler);
  };
}

function createUuidV4(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }

  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (char) => {
    const r = Math.floor(Math.random() * 16);
    const v = char === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export function getOrCreateSessionId(): string {
  if (typeof window === "undefined") {
    return "sess_server";
  }

  try {
    const existing = window.sessionStorage.getItem(SESSION_ID_KEY);
    if (existing && existing.length >= 4) {
      return existing;
    }

    const generated = `sess_${createUuidV4().replace(/-/g, "").slice(0, 12)}`;
    window.sessionStorage.setItem(SESSION_ID_KEY, generated);
    return generated;
  } catch {
    if (!fallbackSessionId) {
      fallbackSessionId = `sess_${createUuidV4().replace(/-/g, "").slice(0, 12)}`;
    }
    return fallbackSessionId;
  }
}

export function getSessionTag(sessionId: string): string {
  return sessionId.slice(-4).toUpperCase();
}

function readReceiptFromStorage(): SessionReceiptEntry[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.sessionStorage.getItem(RECEIPT_STORAGE_KEY);
    if (!raw) return fallbackReceipt;
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return fallbackReceipt;
    return parsed.slice(0, MAX_RECEIPT_ENTRIES) as SessionReceiptEntry[];
  } catch {
    return fallbackReceipt;
  }
}

function writeReceiptToStorage(entries: SessionReceiptEntry[]): void {
  const capped = entries.slice(0, MAX_RECEIPT_ENTRIES);
  fallbackReceipt = capped;

  if (typeof window === "undefined") return;

  try {
    window.sessionStorage.setItem(RECEIPT_STORAGE_KEY, JSON.stringify(capped));
  } catch {
    // Ignore storage quota / privacy-mode errors gracefully
  }
}

function emitTelemetryWindowEvent(entry: SessionReceiptEntry): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<SessionReceiptEntry>(TELEMETRY_EVENT_NAME, {
      detail: entry,
    }),
  );
}

function upsertReceiptEntry(entry: SessionReceiptEntry): void {
  const current = readReceiptFromStorage();
  const idx = current.findIndex((item) => item.event_id === entry.event_id);
  let next: SessionReceiptEntry[];

  if (idx >= 0) {
    next = [...current];
    next[idx] = entry;
  } else {
    next = [entry, ...current].slice(0, MAX_RECEIPT_ENTRIES);
  }

  writeReceiptToStorage(next);
  emitTelemetryWindowEvent(entry);
}

export function getSessionReceipt(): SessionReceiptEntry[] {
  return readReceiptFromStorage();
}

export function subscribeSessionReceipt(
  callback: (entries: SessionReceiptEntry[]) => void,
): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const handler = () => {
    callback(readReceiptFromStorage());
  };

  window.addEventListener(TELEMETRY_EVENT_NAME, handler);
  window.addEventListener("storage", handler);

  return () => {
    window.removeEventListener(TELEMETRY_EVENT_NAME, handler);
    window.removeEventListener("storage", handler);
  };
}

export interface TrackEventInput {
  event_name: EventName;
  page_path?: string;
  target_id?: string | null;
  metadata?: Record<string, string | number | boolean | null>;
  transport?: "beacon" | "fetch";
}

export interface TrackEventResult {
  event_id: string;
  session_tag: string;
  status: SessionReceiptStatus;
}

export async function trackEvent(
  input: TrackEventInput,
): Promise<TrackEventResult> {
  if (typeof window === "undefined") {
    return {
      event_id: createUuidV4(),
      session_tag: "SRVR",
      status: "failed",
    };
  }

  const sessionId = getOrCreateSessionId();
  const sessionTag = getSessionTag(sessionId);
  const eventId = createUuidV4();
  const clientTs = new Date().toISOString();
  const pagePath = input.page_path || window.location.pathname || "/";
  const targetId = input.target_id ?? null;

  const internalActive = isInternalMode();
  const payload: ClientEventPayload = {
    event_id: eventId,
    session_id: sessionId,
    event_name: input.event_name,
    page_path: pagePath.startsWith("/") ? pagePath : `/${pagePath}`,
    target_id: targetId,
    referrer: document.referrer ? document.referrer.slice(0, 1024) : null,
    client_ts: clientTs,
    metadata: {
      viewport_w: window.innerWidth,
      ...(internalActive ? { is_internal: true } : {}),
      ...(input.metadata ?? {}),
    },
  };

  const baseEntry: SessionReceiptEntry = {
    event_id: eventId,
    session_tag: sessionTag,
    event_name: input.event_name,
    page_path: payload.page_path,
    target_id: targetId,
    client_ts: clientTs,
    status: "pending",
  };

  upsertReceiptEntry(baseEntry);

  const serialized = JSON.stringify(payload);

  if (
    input.transport !== "fetch" &&
    typeof navigator !== "undefined" &&
    typeof navigator.sendBeacon === "function"
  ) {
    try {
      const blob = new Blob([serialized], { type: "application/json" });
      const queued = navigator.sendBeacon("/api/events", blob);
      if (queued) {
        const acceptedEntry: SessionReceiptEntry = {
          ...baseEntry,
          status: "accepted",
        };
        upsertReceiptEntry(acceptedEntry);
        return {
          event_id: eventId,
          session_tag: sessionTag,
          status: "accepted",
        };
      }
    } catch {
      // Fall through to fetch keepalive
    }
  }

  try {
    const response = await fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: serialized,
      keepalive: true,
    });

    if (response.ok) {
      let status: SessionReceiptStatus = "accepted";
      try {
        const json = (await response.json()) as { deduplicated?: boolean };
        if (json.deduplicated) {
          status = "deduplicated";
        }
      } catch {
        // Non-JSON ok response still counts as accepted
      }
      upsertReceiptEntry({ ...baseEntry, status });
      return {
        event_id: eventId,
        session_tag: sessionTag,
        status,
      };
    }

    upsertReceiptEntry({ ...baseEntry, status: "failed" });
    return {
      event_id: eventId,
      session_tag: sessionTag,
      status: "failed",
    };
  } catch {
    upsertReceiptEntry({ ...baseEntry, status: "failed" });
    return {
      event_id: eventId,
      session_tag: sessionTag,
      status: "failed",
    };
  }
}

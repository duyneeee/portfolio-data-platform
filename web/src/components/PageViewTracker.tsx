"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { syncInternalModeFromUrl, trackEvent } from "@/lib/tracker";

export function PageViewTracker() {
  const pathname = usePathname() || "/";
  const lastTrackedRef = useRef<{ path: string; ts: number } | null>(null);

  useEffect(() => {
    syncInternalModeFromUrl();

    const now = Date.now();
    const prev = lastTrackedRef.current;

    if (prev && prev.path === pathname && now - prev.ts < 500) {
      return;
    }

    lastTrackedRef.current = { path: pathname, ts: now };

    void trackEvent({
      event_name: "page_view",
      page_path: pathname,
      target_id: null,
    });
  }, [pathname]);

  return null;
}

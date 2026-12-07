"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Progressive scroll-triggered section/card reveal using native CSS
 * Scroll-Driven Animations (`animation-timeline: view()`) where supported,
 * with a lightweight IntersectionObserver fallback for older browsers.
 * Above-the-fold and already-visible sections always remain at opacity 1.
 */
export function ScrollReveal({
  children,
  className = "",
  delay = 0,
}: ScrollRevealProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion) return;

    const supportsViewTimeline =
      typeof CSS !== "undefined" &&
      CSS.supports("(animation-timeline: view()) and (animation-range: entry)");

    if (supportsViewTimeline) return;

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.95) {
      return;
    }

    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = `opacity 520ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, transform 520ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
            observer.disconnect();
          }
        }
      },
      { threshold: 0.04 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      style={delay > 0 ? { animationDelay: `${delay}s` } : undefined}
      className={`${prefersReducedMotion ? "" : "scroll-reveal-css"} ${className}`.trim()}
    >
      {children}
    </div>
  );
}

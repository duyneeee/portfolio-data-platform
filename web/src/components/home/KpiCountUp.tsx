"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface KpiCountUpProps {
  value: number;
  prefix?: string;
  suffix?: string;
}

export function KpiCountUp({
  value,
  prefix = "",
  suffix = "",
}: KpiCountUpProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [displayValue, setDisplayValue] = useState<number>(value);
  const previousValueRef = useRef<number>(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const startValue = previousValueRef.current;
    const targetValue = value;
    previousValueRef.current = targetValue;

    if (startValue === targetValue) {
      return;
    }

    const durationMs = 650;
    let frameId = 0;
    let startTime: number | null = null;

    const tick = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(
        startValue + (targetValue - startValue) * eased,
      );
      setDisplayValue(current);
      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [value, prefersReducedMotion]);

  const shown = prefersReducedMotion ? value : displayValue;

  return (
    <span className="tabular-nums">
      {prefix}
      {shown.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

interface MiniSparklineProps {
  points: number[];
  stroke?: string;
}

export function MiniSparkline({
  points,
  stroke = "var(--primary)",
}: MiniSparklineProps) {
  const gradId = useId();
  const safePoints =
    points.length >= 2 ? points : [1, 1, 2, 2, 3, 4];
  const min = Math.min(...safePoints);
  const max = Math.max(...safePoints);
  const range = max - min || 1;
  const width = 96;
  const height = 28;
  const padY = 4;

  const coords = safePoints.map((val, idx) => {
    const x = (idx / (safePoints.length - 1)) * width;
    const y =
      height - padY - ((val - min) / range) * (height - padY * 2);
    return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) };
  });

  const linePath = coords
    .map((pt, idx) => `${idx === 0 ? "M" : "L"}${pt.x},${pt.y}`)
    .join(" ");
  const areaPath = `${linePath} L${width},${height} L0,${height} Z`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-7 w-24 shrink-0 overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.28" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#${gradId})`} />
      <path
        d={linePath}
        fill="none"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

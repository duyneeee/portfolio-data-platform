"use client";

import type { Language } from "@/i18n/I18nProvider";

interface ProjectVisualIllustrationProps {
  slug: string;
  lang: Language;
}

/**
 * Bespoke editorial SVG diagrams per case study so every project card
 * communicates architecture, data modeling, or funnel analytics at a glance.
 */
export function ProjectVisualIllustration({
  slug,
  lang,
}: ProjectVisualIllustrationProps) {
  if (slug === "retail-sales-inventory-bi") {
    return (
      <div className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/75 p-3">
        <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--primary)]">
          <span>
            {lang === "vi" ? "SƠ ĐỒ STAR SCHEMA" : "CONFORMED STAR SCHEMA"}
          </span>
          <span className="rounded-full bg-[#FFE800] px-2 py-0.5 text-[#061642]">
            RLS · UOM x1
          </span>
        </div>

        <svg
          viewBox="0 0 420 156"
          role="img"
          aria-label="Retail Galaxy Star Schema connecting FactSales and FactStock to DimStore, DimProduct, and DimDate"
          className="h-36 w-full sm:h-40"
        >
          {/* Connector Lines */}
          <g
            stroke="var(--primary)"
            strokeWidth="1.75"
            strokeDasharray="4 3"
            strokeOpacity="0.65"
          >
            <line x1="94" y1="36" x2="178" y2="68" />
            <line x1="94" y1="120" x2="178" y2="92" />
            <line x1="210" y1="30" x2="210" y2="60" />
            <line x1="326" y1="36" x2="246" y2="68" />
            <line x1="326" y1="120" x2="246" y2="92" />
          </g>

          {/* Top Center DimDate */}
          <g transform="translate(162, 6)">
            <rect
              width="96"
              height="26"
              rx="8"
              fill="var(--surface)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <text
              x="48"
              y="17"
              textAnchor="middle"
              fill="var(--text)"
              fontSize="10"
              fontFamily="monospace"
              fontWeight="700"
            >
              DimDate
            </text>
          </g>

          {/* Left Dimensions */}
          <g transform="translate(8, 22)">
            <rect
              width="92"
              height="28"
              rx="8"
              fill="var(--surface)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <text
              x="46"
              y="18"
              textAnchor="middle"
              fill="var(--text)"
              fontSize="10"
              fontFamily="monospace"
              fontWeight="700"
            >
              DimStore
            </text>
          </g>

          <g transform="translate(8, 108)">
            <rect
              width="92"
              height="28"
              rx="8"
              fill="var(--surface)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <text
              x="46"
              y="18"
              textAnchor="middle"
              fill="var(--text)"
              fontSize="10"
              fontFamily="monospace"
              fontWeight="700"
            >
              DimProduct
            </text>
          </g>

          {/* Central Fact Tables (Yellow Editorial Focal Nodes) */}
          <g transform="translate(148, 56)">
            <rect
              width="124"
              height="48"
              rx="12"
              fill="#FFE800"
              stroke="#061642"
              strokeWidth="2"
            />
            <text
              x="62"
              y="22"
              textAnchor="middle"
              fill="#061642"
              fontSize="11"
              fontFamily="monospace"
              fontWeight="900"
            >
              FactSales
            </text>
            <text
              x="62"
              y="37"
              textAnchor="middle"
              fill="#061642"
              fontSize="9.5"
              fontFamily="monospace"
              fontWeight="700"
            >
              + FactStock
            </text>
          </g>

          {/* Right Governance / Output Nodes */}
          <g transform="translate(314, 22)">
            <rect
              width="98"
              height="28"
              rx="8"
              fill="#289DF8"
              stroke="#061642"
              strokeWidth="1.5"
            />
            <text
              x="49"
              y="18"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="10"
              fontFamily="monospace"
              fontWeight="700"
            >
              UOM Base
            </text>
          </g>

          <g transform="translate(314, 108)">
            <rect
              width="98"
              height="28"
              rx="8"
              fill="#061642"
              stroke="#289DF8"
              strokeWidth="1.5"
            />
            <text
              x="49"
              y="18"
              textAnchor="middle"
              fill="#FFE800"
              fontSize="10"
              fontFamily="monospace"
              fontWeight="700"
            >
              Store RLS
            </text>
          </g>
        </svg>
      </div>
    );
  }

  if (slug === "saas-subscription-funnel-analytics") {
    const stages = [
      { label: "Signup", pct: "100%", w: 224, fill: "#289DF8", text: "#FFFFFF" },
      { label: "Activated", pct: "64%", w: 158, fill: "#0F73D1", text: "#FFFFFF" },
      { label: "Paid MRR", pct: "28%", w: 96, fill: "#FFE800", text: "#061642" },
      { label: "NRR 94%", pct: "12m", w: 136, fill: "#059669", text: "#FFFFFF" },
    ];

    return (
      <div className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/75 p-3">
        <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--primary)]">
          <span>
            {lang === "vi" ? "PHỄU CHUYỂN ĐỔI & COHORT" : "SAAS FUNNEL & MRR LEDGER"}
          </span>
          <span className="rounded-full bg-[#059669] px-2 py-0.5 text-white">
            ±$0.01 TOL.
          </span>
        </div>

        <svg
          viewBox="0 0 420 156"
          role="img"
          aria-label="SaaS Subscription Funnel from Signup 100% to Paid MRR 28% and 94% Cohort Retention"
          className="h-36 w-full sm:h-40"
        >
          {/* Left: Funnel Horizontal Centered Bars */}
          {stages.map((st, idx) => {
            const y = 12 + idx * 35;
            const x = 14 + (224 - st.w) / 2;
            return (
              <g key={st.label}>
                <rect
                  x={x}
                  y={y}
                  width={st.w}
                  height="26"
                  rx="7"
                  fill={st.fill}
                  stroke="#061642"
                  strokeWidth="1.25"
                />
                <text
                  x={126}
                  y={y + 17}
                  textAnchor="middle"
                  fill={st.text}
                  fontSize="10"
                  fontFamily="monospace"
                  fontWeight="800"
                >
                  {st.label} · {st.pct}
                </text>
              </g>
            );
          })}

          {/* Right: Cohort Retention Sparkline Panel */}
          <rect
            x="262"
            y="12"
            width="148"
            height="132"
            rx="12"
            fill="var(--surface)"
            stroke="var(--border-strong)"
            strokeWidth="1.5"
          />
          <text
            x="276"
            y="32"
            fill="var(--text-mute)"
            fontSize="9.5"
            fontFamily="monospace"
            fontWeight="700"
          >
            COHORT RETENTION
          </text>
          <path
            d="M 276 52 L 302 58 L 328 63 L 354 66 L 380 68 L 396 69 L 396 122 L 276 122 Z"
            fill="#289DF8"
            fillOpacity="0.18"
          />
          <path
            d="M 276 52 L 302 58 L 328 63 L 354 66 L 380 68 L 396 69"
            fill="none"
            stroke="#0F73D1"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="396" cy="69" r="4" fill="#FFE800" stroke="#061642" strokeWidth="1.5" />
          <text
            x="276"
            y="135"
            fill="var(--ok)"
            fontSize="10"
            fontFamily="monospace"
            fontWeight="800"
          >
            LAG() · generate_series
          </text>
        </svg>
      </div>
    );
  }

  // Default: portfolio-e2e-data-platform (Telemetry Sparkline + Medallion Flow)
  return (
    <div className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/75 p-3">
      <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--primary)]">
        <span>
          {lang === "vi"
            ? "LUỒNG MEDALLION & TELEMETRY THẬT"
            : "LIVE MEDALLION TELEMETRY FLOW"}
        </span>
        <span className="rounded-full bg-[#FFE800] px-2 py-0.5 text-[#061642]">
          33 DBT · 0 PII
        </span>
      </div>

      <svg
        viewBox="0 0 420 156"
        role="img"
        aria-label="Live Telemetry Sparkline flowing through Browser, Bronze, Silver dbt, and Gold Mart layers"
        className="h-36 w-full sm:h-40"
      >
        {/* Top Area Sparkline Curve */}
        <path
          d="M 18 70 C 62 66, 90 36, 132 42 C 174 48, 204 24, 248 30 C 292 36, 338 14, 402 22 L 402 82 L 18 82 Z"
          fill="#289DF8"
          fillOpacity="0.18"
        />
        <path
          d="M 18 70 C 62 66, 90 36, 132 42 C 174 48, 204 24, 248 30 C 292 36, 338 14, 402 22"
          fill="none"
          stroke="#289DF8"
          strokeWidth="2.75"
          strokeLinecap="round"
        />
        <circle cx="132" cy="42" r="3.5" fill="#0F73D1" />
        <circle cx="248" cy="30" r="3.5" fill="#0F73D1" />
        <circle cx="402" cy="22" r="4.5" fill="#FFE800" stroke="#061642" strokeWidth="1.5" />

        {/* Medallion Nodes */}
        <line
          x1="44"
          y1="118"
          x2="376"
          y2="118"
          stroke="var(--primary)"
          strokeWidth="2"
          strokeDasharray="5 4"
          className="animate-pipeline-dash"
        />

        {[
          { x: 14, label: "Browser", sub: "UUID v4", bg: "var(--surface)", fg: "var(--text)" },
          { x: 114, label: "Bronze", sub: "raw + RLS", bg: "#061642", fg: "#FFFFFF" },
          { x: 214, label: "Silver", sub: "dbt clean", bg: "#289DF8", fg: "#FFFFFF" },
          { x: 314, label: "Gold", sub: "/analytics", bg: "#FFE800", fg: "#061642" },
        ].map((node) => (
          <g key={node.label} transform={`translate(${node.x}, 96)`}>
            <rect
              width="92"
              height="46"
              rx="10"
              fill={node.bg}
              stroke="#061642"
              strokeWidth="1.5"
            />
            <text
              x="46"
              y="20"
              textAnchor="middle"
              fill={node.fg}
              fontSize="10.5"
              fontFamily="monospace"
              fontWeight="800"
            >
              {node.label}
            </text>
            <text
              x="46"
              y="35"
              textAnchor="middle"
              fill={node.fg}
              fillOpacity="0.82"
              fontSize="9"
              fontFamily="monospace"
            >
              {node.sub}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

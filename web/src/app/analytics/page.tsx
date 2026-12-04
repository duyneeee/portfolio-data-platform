import type { Metadata } from "next";
import { AnalyticsDashboard } from "@/components/analytics/AnalyticsDashboard";

export const metadata: Metadata = {
  title: "Live Analytics",
  description:
    "Interactive Medallion telemetry dashboard: Live Architecture Diagram, Session Data Receipt, raw/stg/mart SQL Inspector, Data Quality assertions, and anonymized KPIs.",
};

export default function AnalyticsPage() {
  return <AnalyticsDashboard />;
}

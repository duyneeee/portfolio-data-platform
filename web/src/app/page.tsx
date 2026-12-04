import type { Metadata } from "next";
import { HomeClient } from "@/components/home/HomeClient";

export const metadata: Metadata = {
  title: "Tran Duc Duy | Analytics Engineer & Telemetry Data Platform",
  description:
    "Data Analyst to Analytics Engineer portfolio by Tran Duc Duy featuring Medallion SQL, Star Schema BI case studies, and a live zero-PII /analytics telemetry platform.",
};

export default function HomePage() {
  return <HomeClient />;
}

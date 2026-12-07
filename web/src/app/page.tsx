import type { Metadata } from "next";
import { HomeClient } from "@/components/home/HomeClient";

export const metadata: Metadata = {
  title: {
    absolute: "Tran Duc Duy Data Analyst",
  },
  description:
    "Data Analyst to Analytics Engineer portfolio by Tran Duc Duy featuring Medallion SQL, Star Schema BI case studies, and a live zero-PII /analytics telemetry platform.",
  openGraph: {
    title: "Tran Duc Duy Data Analyst",
  },
  twitter: {
    title: "Tran Duc Duy Data Analyst",
  },
};

export default function HomePage() {
  return <HomeClient />;
}

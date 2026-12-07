import type { Metadata } from "next";
import {
  Barlow_Condensed,
  Bricolage_Grotesque,
  Inter,
  JetBrains_Mono,
} from "next/font/google";
import type { ReactNode } from "react";
import { ThemeProvider } from "@/components/ThemeProvider";
import { I18nProvider } from "@/i18n/I18nProvider";
import { Navbar } from "@/components/Navbar";
import { CommandPalette } from "@/components/CommandPalette";
import { Footer } from "@/components/Footer";
import { PageViewTracker } from "@/components/PageViewTracker";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin", "vietnamese"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin", "vietnamese"],
  variable: "--font-bricolage",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-data-platform-theta.vercel.app"),
  title: {
    default: "Tran Duc Duy | Data Analyst → Analytics Engineer",
    template: "%s | Tran Duc Duy",
  },
  description:
    "Personal portfolio and end-to-end cloud telemetry data platform by Tran Duc Duy (Data Analyst → Analytics Engineer): dbt Core Medallion SQL, Star Schema BI, and live /analytics.",
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Tran Duc Duy Portfolio",
    title: "Tran Duc Duy | Data Analyst → Analytics Engineer",
    description:
      "Medallion SQL pipelines, dbt Core tests, Star Schema BI case studies, and near-real-time Zero-PII telemetry on /analytics.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tran Duc Duy | Data Analyst → Analytics Engineer",
    description:
      "Medallion SQL pipelines, dbt Core tests, Star Schema BI case studies, and live /analytics telemetry.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${barlowCondensed.variable} ${bricolage.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body id="top" className="topo-bg min-h-screen antialiased">
        <ThemeProvider>
          <I18nProvider>
            <PageViewTracker />
            <div className="flex min-h-screen flex-col">
              <Navbar />
              <main id="main-content" className="flex-1">
                {children}
              </main>
              <Footer />
            </div>
            <CommandPalette />
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

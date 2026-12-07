import { ImageResponse } from "next/og";

export const alt = "Tran Duc Duy — Data Analyst to Analytics Engineer Portfolio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "52px 64px",
          backgroundColor: "#289DF8",
          backgroundImage:
            "linear-gradient(125deg, #289DF8 0%, #289DF8 56%, #FFFFFF 56%, #FFFFFF 100%)",
          color: "#061642",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 20px",
              borderRadius: "999px",
              border: "2px solid #061642",
              backgroundColor: "#FFFFFF",
              fontSize: 20,
              fontWeight: 700,
              color: "#061642",
            }}
          >
            <span>DATA ANALYST → ANALYTICS ENGINEER</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 20px",
              borderRadius: "999px",
              border: "2px solid #061642",
              backgroundColor: "#FFE800",
              fontSize: 20,
              fontWeight: 800,
              color: "#061642",
            }}
          >
            <span>● LIVE /analytics · 33 dbt Tests</span>
          </div>
        </div>

        {/* Monumental Poster Name */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: "24px",
              fontSize: 112,
              fontWeight: 900,
              letterSpacing: "-0.03em",
              lineHeight: 0.92,
            }}
          >
            <span style={{ color: "#FFE800" }}>TRAN DUC</span>
            <span style={{ color: "#061642" }}>DUY</span>
          </div>

          <div
            style={{
              display: "flex",
              padding: "16px 24px",
              borderRadius: "18px",
              border: "2px solid #061642",
              backgroundColor: "rgba(255,255,255,0.94)",
              fontSize: 26,
              fontWeight: 600,
              color: "#061642",
              maxWidth: "880px",
              lineHeight: 1.35,
            }}
          >
            Medallion SQL pipelines, 33 automated dbt Core tests, Star Schema BI
            models, and near-real-time Zero-PII telemetry.
          </div>
        </div>

        {/* Bottom pipeline strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "16px 24px",
            borderRadius: "16px",
            backgroundColor: "#061642",
            fontSize: 20,
            color: "#FFFFFF",
          }}
        >
          <span style={{ color: "#FFE800", fontWeight: 700 }}>
            POST /api/events → raw → stg (dbt) → mart
          </span>
          <span>portfolio-data-platform-theta.vercel.app</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}

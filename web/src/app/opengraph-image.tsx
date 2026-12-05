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
          padding: "56px 64px",
          backgroundColor: "#081231",
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(98,167,234,0.16) 1px, transparent 0)",
          backgroundSize: "28px 28px",
          color: "#E8EEFF",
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
              gap: "12px",
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(98,167,234,0.35)",
              backgroundColor: "#0C1B48",
              fontSize: 22,
              color: "#62A7EA",
            }}
          >
            <span
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "999px",
                backgroundColor: "#F2EA1E",
              }}
            />
            <span>TDD // DA → AE</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(52,211,153,0.45)",
              backgroundColor: "#0C1B48",
              fontSize: 20,
              color: "#34D399",
            }}
          >
            <span>● LIVE /analytics · dbt Core</span>
          </div>
        </div>

        {/* Main headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontSize: 28, color: "#9FB3D9" }}>
            Tran Duc Duy · Ho Chi Minh City, Vietnam
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "18px",
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.1,
            }}
          >
            <span>Data Analyst →</span>
            <span
              style={{
                padding: "6px 22px",
                borderRadius: "14px",
                backgroundColor: "#F2EA1E",
                color: "#0C1B48",
              }}
            >
              Analytics
            </span>
            <span>Engineer</span>
          </div>

          <div
            style={{
              fontSize: 28,
              color: "#9FB3D9",
              maxWidth: "980px",
              lineHeight: 1.4,
            }}
          >
            Medallion SQL pipelines, 33 automated dbt Core tests, Star Schema BI
            models, and near-real-time Zero-PII telemetry.
          </div>
        </div>

        {/* Bottom pipeline pills */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(98,167,234,0.22)",
            paddingTop: "24px",
            fontSize: 22,
            color: "#62A7EA",
          }}
        >
          <span>POST /api/events → raw → stg (dbt) → mart</span>
          <span style={{ color: "#E8EEFF" }}>
            portfolio-data-platform-theta.vercel.app
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}

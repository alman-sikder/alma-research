import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "ALMA Research | Visual Research Mentorship";
export const size = { width: 1200, height: 630 };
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
          backgroundColor: "#F9F7F2",
          color: "#1C1917",
          padding: "64px",
          border: "12px solid #2F4838",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              backgroundColor: "#2F4838",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#C89B3C",
              fontSize: "28px",
              fontWeight: 700,
            }}
          >
            A
          </div>
          <div style={{ fontSize: "28px", fontWeight: 700, letterSpacing: "-0.02em" }}>
            ALMA <span style={{ color: "#2F4838" }}>Research</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            Turn Curiosity Into Published Research — Without a Lab Budget.
          </div>
          <div style={{ fontSize: "26px", color: "#44403C" }}>
            6 Methodologies · Low-Budget Prototypes · Ethical AI · Mentored by Alman Sikder
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid rgba(28,25,23,0.12)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#2F4838",
            fontWeight: 600,
          }}
        >
          <span>SJWP Finalist · CERN BL4S · Cambridge &amp; TEIEE</span>
          <span>alma-research.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

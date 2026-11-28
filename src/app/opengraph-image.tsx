import { ImageResponse } from "next/og";

export const alt = "Muhammed Ansil M — 3D Personal Portfolio";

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
          padding: "64px",
          backgroundColor: "#08090D",
          color: "#FFFFFF",
          border: "1px solid #27272A",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "52px",
              height: "52px",
              borderRadius: "12px",
              backgroundColor: "#10131C",
              border: "2px solid #8B5CF6",
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            MA
          </div>
          <div
            style={{
              display: "flex",
              color: "#22D3EE",
              fontSize: 20,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            3D Personal Portfolio
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 72,
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            Muhammed Ansil M
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              color: "#A1A1AA",
            }}
          >
            Next.js App Router · TypeScript · Tailwind CSS · Three.js Ready
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #27272A",
            paddingTop: "24px",
            fontSize: 20,
            color: "#A1A1AA",
          }}
        >
          <div style={{ display: "flex" }}>Phase 1 · Architecture & Design System</div>
          <div style={{ display: "flex", color: "#8B5CF6" }}>ansil-portfolio</div>
        </div>
      </div>
    ),
    { ...size },
  );
}

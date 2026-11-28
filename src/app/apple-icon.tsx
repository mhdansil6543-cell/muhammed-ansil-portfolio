import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#08090D",
          border: "6px solid #8B5CF6",
          borderRadius: "36px",
          color: "#FFFFFF",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 64,
            fontWeight: 700,
            letterSpacing: "0.04em",
          }}
        >
          MA
        </div>
        <div
          style={{
            marginTop: 8,
            width: 48,
            height: 6,
            borderRadius: 9999,
            background: "#22D3EE",
          }}
        />
      </div>
    ),
    { ...size },
  );
}

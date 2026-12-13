import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0b1f3a",
          color: "#f8fafc",
          fontSize: 92,
          fontWeight: 800,
          letterSpacing: -5,
        }}
      >
        DR
        <span style={{ color: "#60a5fa" }}>.</span>
      </div>
    ),
    size,
  );
}

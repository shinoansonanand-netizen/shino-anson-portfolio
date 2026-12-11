import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #17151F 0%, #09090D 100%)",
          border: "1.5px solid #8757FF",
          borderRadius: 8,
          fontFamily: "sans-serif",
          fontWeight: 700,
          fontSize: 18,
          letterSpacing: "-0.04em",
          color: "#F5F3FA",
        }}
      >
        <span>S</span>
        <span style={{ color: "#8757FF" }}>.</span>
      </div>
    ),
    { ...size },
  );
}

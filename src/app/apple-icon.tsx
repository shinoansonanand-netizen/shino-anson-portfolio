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
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(circle at 28% 22%, rgba(135, 87, 255, 0.34), transparent 58%), radial-gradient(circle at 78% 82%, rgba(56, 189, 248, 0.24), transparent 56%), #09090D",
          border: "6px solid rgba(135, 87, 255, 0.55)",
          borderRadius: 40,
          fontFamily: "sans-serif",
          fontWeight: 700,
          fontSize: 96,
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

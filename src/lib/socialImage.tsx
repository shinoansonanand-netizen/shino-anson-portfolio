import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profileConfig } from "@/data/profile";

export const SOCIAL_IMAGE_SIZE = {
  width: 1200,
  height: 630,
} as const;

export const SOCIAL_IMAGE_ALT =
  "Shino Anson — AI & Data Science Student and Full-Stack Developer portfolio showcasing Python, React, Next.js, and software projects.";

// Read static local artwork once at module scope so both /opengraph-image and
// /twitter-image prerender as fully static routes under Next.js Cache Components.
const HERO_ARTWORK_DATA_URI = `data:image/png;base64,${readFileSync(
  join(process.cwd(), "public", "images", "shino-anime-hero.png"),
).toString("base64")}`;

export function renderPortfolioSocialImage(): ImageResponse {
  const artworkSrc = HERO_ARTWORK_DATA_URI;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "56px 64px",
          backgroundColor: "#09090D",
          backgroundImage:
            "radial-gradient(circle at 18% 22%, rgba(135, 87, 255, 0.28), transparent 46%), radial-gradient(circle at 82% 76%, rgba(56, 189, 248, 0.22), transparent 48%)",
          color: "#F5F3FA",
          fontFamily: "sans-serif",
        }}
      >
        {/* Left Editorial Column */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 630,
            height: 500,
          }}
        >
          {/* Wordmark Pill */}
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                padding: "10px 20px",
                borderRadius: 999,
                border: "1.5px solid rgba(135, 87, 255, 0.48)",
                backgroundColor: "rgba(23, 21, 31, 0.92)",
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: "0.08em",
              }}
            >
              <span>SHINO</span>
              <span style={{ color: "#8757FF" }}>.</span>
            </div>
          </div>

          {/* Title & Subtitle */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                fontSize: 18,
                fontWeight: 600,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#38BDF8",
                marginBottom: 18,
              }}
            >
              PERSONAL PORTFOLIO
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 64,
                fontWeight: 700,
                lineHeight: 1.06,
                letterSpacing: "-0.03em",
                color: "#F5F3FA",
              }}
            >
              {profileConfig.name}
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 24,
                lineHeight: 1.45,
                color: "#A6A2B3",
                marginTop: 20,
              }}
            >
              AI &amp; Data Science student and full-stack developer building
              Python, React, Next.js, and desktop software experiences.
            </div>
          </div>

          {/* Domain Badges */}
          <div style={{ display: "flex", flexWrap: "wrap" }}>
            {profileConfig.heroHighlights.slice(0, 3).map((label, index) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  padding: "10px 18px",
                  marginRight: 12,
                  borderRadius: 999,
                  border:
                    index % 2 === 0
                      ? "1.5px solid rgba(135, 87, 255, 0.5)"
                      : "1.5px solid rgba(56, 189, 248, 0.45)",
                  backgroundColor:
                    index % 2 === 0
                      ? "rgba(135, 87, 255, 0.16)"
                      : "rgba(56, 189, 248, 0.14)",
                  color: "#F5F3FA",
                  fontSize: 17,
                  fontWeight: 600,
                }}
              >
                {label}
              </div>
            ))}
          </div>
        </div>

        {/* Right Framed Anime Workspace Artwork */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 14,
            borderRadius: 34,
            border: "2px solid rgba(135, 87, 255, 0.5)",
            backgroundColor: "#17151F",
            boxShadow: "0 24px 64px rgba(0, 0, 0, 0.72)",
          }}
        >
          {/* Satori ImageResponse requires a native <img> element */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={artworkSrc}
            alt={profileConfig.media.animeHero.alt}
            width={384}
            height={384}
            style={{
              width: 384,
              height: 384,
              borderRadius: 24,
              objectFit: "cover",
            }}
          />
        </div>
      </div>
    ),
    {
      ...SOCIAL_IMAGE_SIZE,
    },
  );
}

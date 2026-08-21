import { ImageResponse } from "next/og";

export const alt = "AgloCore Tech — Digital Development & Technology Partner";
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
          padding: 72,
          background: "linear-gradient(145deg, #0B1220 0%, #121A2B 55%, #0F766E 140%)",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: -0.5,
          }}
        >
          <div
            style={{
              width: 10,
              height: 36,
              borderRadius: 999,
              background: "#14B8A6",
            }}
          />
          AgloCore Tech
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: -1.5,
              maxWidth: 900,
            }}
          >
            We Design, Build & Grow Digital Experiences.
          </div>
          <div style={{ fontSize: 26, color: "rgba(248,250,252,0.72)", maxWidth: 780 }}>
            A Digital Development & Technology Partner
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}

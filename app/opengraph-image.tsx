import { ImageResponse } from "next/og"

export const alt = "SkyScope — live weather, forecasts and air quality"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

// Social share card, rendered at build time.
export default function OpengraphImage() {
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
          color: "white",
          background: "linear-gradient(170deg, #0a4fae 0%, #2a7ad6 55%, #4f97e2 100%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="72" height="72" viewBox="0 0 32 32">
            <circle cx="19" cy="12" r="7" fill="#fbbf24" />
            <path d="M9.5 26h14a5.5 5.5 0 0 0 .6-10.97A7 7 0 0 0 10.7 17.1 4.5 4.5 0 0 0 9.5 26Z" fill="white" />
          </svg>
          <div style={{ fontSize: 44, fontWeight: 600 }}>SkyScope</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>
            The weather, at a glance.
          </div>
          <div style={{ fontSize: 32, opacity: 0.85 }}>
            Live conditions · 24-hour & 3-day forecasts · Air quality · UV · Wind
          </div>
        </div>
      </div>
    ),
    size,
  )
}

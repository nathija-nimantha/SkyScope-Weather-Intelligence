"use client"

import { memo, useMemo } from "react"
import { skyTheme, type SkyKind } from "@/lib/weather-utils"

// Deterministic pseudo-random so server and client render the same particles.
const rand = (i: number, salt: number) => {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453
  return x - Math.floor(x)
}

interface SkyBackgroundProps {
  kind: SkyKind
  isDay: boolean
}

function SkyBackgroundImpl({ kind, isDay }: SkyBackgroundProps) {
  const theme = skyTheme(kind, isDay)
  const showStars = !isDay && (kind === "clear" || kind === "partly")
  const showRain = kind === "rain" || kind === "storm"
  const showSnow = kind === "snow"
  const showClouds = kind === "partly" || kind === "cloudy" || kind === "fog" || kind === "rain" || kind === "storm"

  const stars = useMemo(
    () =>
      Array.from({ length: 70 }, (_, i) => ({
        left: rand(i, 1) * 100,
        top: rand(i, 2) * 70,
        size: 1 + rand(i, 3) * 1.8,
        delay: rand(i, 4) * 5,
        duration: 2.5 + rand(i, 5) * 3,
      })),
    [],
  )
  const drops = useMemo(
    () =>
      Array.from({ length: 70 }, (_, i) => {
        const duration = 0.55 + rand(i, 8) * 0.5
        return {
          left: rand(i, 6) * 100,
          // Negative delay = already part-way through the fall, so no drop waits at the top.
          offset: rand(i, 7) * duration,
          duration,
          height: 50 + rand(i, 9) * 50,
          opacity: 0.15 + rand(i, 10) * 0.3,
        }
      }),
    [],
  )
  const flakes = useMemo(
    () =>
      Array.from({ length: 55 }, (_, i) => ({
        left: rand(i, 11) * 100,
        delay: rand(i, 12) * 12,
        duration: 9 + rand(i, 13) * 9,
        size: 2 + rand(i, 14) * 4,
        opacity: 0.4 + rand(i, 15) * 0.5,
      })),
    [],
  )

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Gradient — keyed so a condition change cross-fades in */}
      <div key={`${kind}-${isDay}`} className="sky-fade absolute inset-0" style={{ background: theme.gradient }} />

      {/* Sun / moon glow */}
      <div
        className="sky-pulse absolute -right-[15vmax] -top-[15vmax] h-[55vmax] w-[55vmax] rounded-full blur-3xl"
        style={{ background: `radial-gradient(circle, ${theme.glow} 0%, transparent 65%)` }}
      />

      {showClouds && (
        <>
          <div className="sky-drift absolute left-[-20%] top-[8%] h-[30vmax] w-[60vmax] rounded-full bg-white/[0.07] blur-3xl" />
          <div
            className="sky-drift absolute left-[30%] top-[40%] h-[26vmax] w-[50vmax] rounded-full bg-white/[0.05] blur-3xl"
            style={{ animationDelay: "-30s", animationDuration: "90s" }}
          />
          {kind === "fog" && (
            <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-white/[0.12] to-transparent" />
          )}
        </>
      )}

      {showStars &&
        stars.map((s, i) => (
          <span
            key={i}
            className="sky-twinkle absolute rounded-full bg-white"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
            }}
          />
        ))}

      {showRain &&
        drops.map((d, i) => (
          <span
            key={i}
            className="sky-rain absolute top-0 w-px bg-gradient-to-b from-transparent to-white"
            style={{
              left: `${d.left}%`,
              height: d.height,
              opacity: d.opacity,
              animationDelay: `-${d.offset}s`,
              animationDuration: `${d.duration}s`,
            }}
          />
        ))}

      {showSnow &&
        flakes.map((f, i) => (
          <span
            key={i}
            className="sky-snow absolute top-0 rounded-full bg-white"
            style={{
              left: `${f.left}%`,
              width: f.size,
              height: f.size,
              opacity: f.opacity,
              animationDelay: `-${f.delay}s`,
              animationDuration: `${f.duration}s`,
            }}
          />
        ))}

      {kind === "storm" && <div className="sky-flash absolute inset-0 bg-white" />}

      {/* Bottom vignette keeps lower cards legible */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/25 to-transparent" />
    </div>
  )
}

export const SkyBackground = memo(SkyBackgroundImpl)

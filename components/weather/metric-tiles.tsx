import {
  Droplets,
  Eye,
  Gauge,
  Leaf,
  Sunrise,
  SunMedium,
  Thermometer,
  Umbrella,
  Wind,
  type LucideIcon,
} from "lucide-react"
import { useId } from "react"
import type React from "react"
import type { AppSettings, WeatherData } from "@/lib/weather-types"
import {
  AQI_LEVELS,
  compassName,
  feelsLikeNote,
  formatClock,
  formatDistance,
  formatPrecip,
  formatPressure,
  formatTemp,
  formatWind,
  parseAstroTime,
  parseLocalDateTime,
  pressureNote,
  uvLevel,
  visibilityNote,
  windDescriptor,
} from "@/lib/weather-utils"
import { CardLabel, GlassCard } from "./glass-card"

interface TileProps {
  weather: WeatherData
  settings: AppSettings
}

function Tile({
  icon,
  label,
  children,
  note,
}: {
  icon: LucideIcon
  label: string
  children: React.ReactNode
  note?: React.ReactNode
}) {
  return (
    <GlassCard className="flex min-h-[11.5rem] flex-col" aria-label={label}>
      <CardLabel icon={icon}>{label}</CardLabel>
      <div className="mt-3 flex-1">{children}</div>
      {note && <p className="mt-3 text-[13px] leading-snug text-white/70">{note}</p>}
    </GlassCard>
  )
}

function BigValue({ value, unit }: { value: string; unit?: string }) {
  return (
    <div className="flex items-baseline gap-1">
      <span className="text-3xl font-light tracking-tight tabular-nums">{value}</span>
      {unit && <span className="text-sm text-white/65">{unit}</span>}
    </div>
  )
}

/* ------------------------------------------------------------------ */

// Compass geometry (viewBox 0 0 100 100): ticks on the rim, letters inside them,
// and an arrow short enough that it never runs over a letter.
const COMPASS_LETTERS = [
  ["N", 0],
  ["E", 90],
  ["S", 180],
  ["W", 270],
] as const
const polar = (deg: number, r: number) => {
  const a = ((deg - 90) * Math.PI) / 180
  return { x: 50 + r * Math.cos(a), y: 50 + r * Math.sin(a) }
}

function WindTile({ weather, settings }: TileProps) {
  const c = weather.current
  const speed = formatWind(c.wind_kph, c.wind_mph, settings)
  const gust = formatWind(c.gust_kph, c.gust_mph, settings)
  const calm = c.wind_kph < 2
  const id = useId().replace(/:/g, "")
  // Like a wind vane, the red end of the needle points to where the wind comes FROM.
  const rotation = c.wind_degree % 360
  const note = calm ? "Calm." : `${windDescriptor(c.wind_kph)} from the ${compassName(c.wind_dir)}.`

  return (
    <Tile icon={Wind} label="Wind" note={note}>
      <div className="flex h-full items-center justify-between gap-3">
        <div className="space-y-2">
          <BigValue value={speed.value} unit={speed.unit} />
          <div className="text-xs text-white/65 tabular-nums">
            Gusts {gust.value} {gust.unit}
          </div>
        </div>
        <svg viewBox="0 0 100 100" className="h-[6.5rem] w-[6.5rem] shrink-0" aria-hidden>
          <defs>
            <radialGradient id={`${id}-face`}>
              <stop offset="0%" stopColor="rgba(255,255,255,0.10)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.03)" />
            </radialGradient>
            <radialGradient id={`${id}-cap`} cx="35%" cy="35%" r="75%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#94a3b8" />
            </radialGradient>
          </defs>
          {/* Bezel and dial face */}
          <circle cx="50" cy="50" r="48" fill={`url(#${id}-face)`} stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
          <circle cx="50" cy="50" r="36" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="0.75" />
          {Array.from({ length: 72 }, (_, i) => {
            const major = i % 18 === 0
            const mid = i % 2 === 0
            const a = polar(i * 5, 45)
            const b = polar(i * 5, major ? 38 : mid ? 41 : 42.5)
            return (
              <line
                key={i}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={major ? "rgba(255,255,255,0.8)" : mid ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.18)"}
                strokeWidth={major ? 1.5 : 1}
                strokeLinecap="round"
              />
            )
          })}
          {COMPASS_LETTERS.map(([t, deg]) => {
            const { x, y } = polar(deg, 31)
            return (
              <text
                key={t}
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="9"
                fontWeight="600"
                fill={t === "N" ? "#f87171" : "rgba(255,255,255,0.6)"}
              >
                {t}
              </text>
            )
          })}
          {!calm && (
            <>
              {/* Soft shadow under the needle */}
              <path
                d="M50 27 L54.5 50 L50 73 L45.5 50 Z"
                fill="rgba(0,0,0,0.25)"
                transform={`translate(0.8 1.2) rotate(${rotation} 50 50)`}
              />
              {/* Diamond needle pivoting on the exact centre; each half is two-tone for a bevelled look */}
              <g transform={`rotate(${rotation} 50 50)`}>
                <path d="M50 27 L45.5 50 L50 50 Z" fill="#f87171" />
                <path d="M50 27 L54.5 50 L50 50 Z" fill="#dc2626" />
                <path d="M50 73 L45.5 50 L50 50 Z" fill="#f8fafc" />
                <path d="M50 73 L54.5 50 L50 50 Z" fill="#a8b4c4" />
              </g>
            </>
          )}
          {/* Pivot cap */}
          <circle cx="50" cy="50" r="3.6" fill={`url(#${id}-cap)`} stroke="rgba(15,23,42,0.45)" strokeWidth="0.6" />
          <circle cx="50" cy="50" r="1.1" fill="#475569" />
        </svg>
      </div>
    </Tile>
  )
}

function UvTile({ weather }: TileProps) {
  const uv = weather.current.uv
  const level = uvLevel(uv)
  const pos = Math.min(100, (uv / 11) * 100)
  return (
    <Tile icon={SunMedium} label="UV index" note={level.advice}>
      <BigValue value={String(Math.round(uv))} />
      <div className="text-sm font-medium">{level.label}</div>
      <div className="relative mt-4 h-1.5 rounded-full bg-[linear-gradient(90deg,#4ade80,#facc15,#fb923c,#ef4444,#a855f7)]">
        <div
          className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-slate-900/50 bg-white"
          style={{ left: `${pos}%` }}
        />
      </div>
    </Tile>
  )
}

type RGB = [number, number, number]
const mixRgb = (a: RGB, b: RGB, t: number) =>
  `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(",")})`

// 12 tapered rays, alternating long and short, pointing out from the centre.
const SUN_RAYS = Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * Math.PI * 2
  const len = i % 2 ? 13 : 17
  const pt = (r: number, da: number) =>
    `${(r * Math.cos(a + da)).toFixed(2)},${(r * Math.sin(a + da)).toFixed(2)}`
  return `M${pt(6, -0.16)} L${pt(len, 0)} L${pt(6, 0.16)} Z`
}).join(" ")

/**
 * A sun disc for the sunrise/sunset arc: white-hot core with limb darkening, a soft
 * corona and faint slowly turning rays. It warms to orange as it nears the horizon.
 */
function SunGlyph({ x, y, horizon, elevation }: { x: number; y: number; horizon: number; elevation: number }) {
  const id = useId().replace(/:/g, "")
  const warm = 1 - Math.min(1, Math.max(0, elevation) / 0.5) // 1 on the horizon, 0 once well up
  const mid = mixRgb([255, 236, 150], [255, 190, 110], warm)
  const edge = mixRgb([251, 191, 36], [244, 114, 32], warm)
  const glow = mixRgb([255, 214, 102], [251, 146, 60], warm)

  return (
    <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`}>
      <defs>
        <radialGradient id={`${id}-corona`}>
          <stop offset="0%" stopColor={glow} stopOpacity="0.6" />
          <stop offset="35%" stopColor={glow} stopOpacity="0.25" />
          <stop offset="100%" stopColor={glow} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-rays`} cx="0" cy="0" r="17" gradientUnits="userSpaceOnUse">
          <stop offset="35%" stopColor={glow} stopOpacity="0.75" />
          <stop offset="100%" stopColor={glow} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-disc`}>
          <stop offset="0%" stopColor="#fffef6" />
          <stop offset="45%" stopColor={mid} />
          <stop offset="85%" stopColor={edge} />
          <stop offset="100%" stopColor={edge} stopOpacity="0.9" />
        </radialGradient>
        {/* Hide whatever is below the horizon, so a low sun sinks behind it */}
        <clipPath id={`${id}-sky`}>
          <rect x="-30" y="-30" width="60" height={30 + horizon - y} />
        </clipPath>
      </defs>
      <circle className="sun-corona" r="22" fill={`url(#${id}-corona)`} />
      <g clipPath={`url(#${id}-sky)`}>
        <path className="sun-rays" d={SUN_RAYS} fill={`url(#${id}-rays)`} />
        <circle r="6.5" fill={`url(#${id}-disc)`} />
      </g>
    </g>
  )
}

function SunTile({ weather, settings }: TileProps) {
  const astro = weather.forecast.forecastday[0].astro
  const rise = parseAstroTime(astro.sunrise)
  const set = parseAstroTime(astro.sunset)
  const now = parseLocalDateTime(weather.location.localtime).minuteOfDay

  if (rise === null || set === null) {
    return (
      <Tile icon={Sunrise} label="Sun" note={`Moon: ${astro.moon_phase}`}>
        <BigValue value={astro.sunrise.includes("No") ? "Polar night" : "Midnight sun"} />
      </Tile>
    )
  }

  const t = (now - rise) / (set - rise)
  const isUp = t >= 0 && t <= 1
  const angle = Math.PI * (1 - Math.min(1, Math.max(0, t)))
  const sx = 100 + 84 * Math.cos(angle)
  const sy = 74 - 60 * Math.sin(angle)
  const minsToNext = isUp ? set - now : now < rise ? rise - now : rise + 1440 - now
  const h = Math.floor(minsToNext / 60)
  const m = minsToNext % 60

  return (
    <Tile
      icon={Sunrise}
      label={isUp ? "Sunset" : "Sunrise"}
      note={`${isUp ? "Sunset" : "Sunrise"} in ${h > 0 ? `${h}h ` : ""}${m}m · ${astro.moon_phase}`}
    >
      <BigValue value={formatClock(isUp ? set : rise, settings)} />
      <svg viewBox="0 0 200 84" className="mt-2 w-full overflow-visible" aria-hidden>
        <defs>
          <linearGradient id="sun-arc" x1="0" x2="1">
            <stop offset="0%" stopColor="rgba(253,224,71,0.2)" />
            <stop offset="50%" stopColor="rgba(253,224,71,0.85)" />
            <stop offset="100%" stopColor="rgba(251,146,60,0.2)" />
          </linearGradient>
        </defs>
        <path d="M16 74 A84 60 0 0 1 184 74" fill="none" stroke="url(#sun-arc)" strokeWidth="2" strokeDasharray="3 4" />
        <line x1="4" y1="74" x2="196" y2="74" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
        {isUp && <SunGlyph x={sx} y={sy} horizon={74} elevation={Math.sin(angle)} />}
      </svg>
      <div className="flex justify-between text-[11px] text-white/60 tabular-nums">
        <span>↑ {formatClock(rise, settings)}</span>
        <span>↓ {formatClock(set, settings)}</span>
      </div>
    </Tile>
  )
}

function AirQualityTile({ weather }: TileProps) {
  const aq = weather.current.air_quality
  const idx = aq?.["us-epa-index"]
  if (!aq || !idx) {
    return (
      <Tile icon={Leaf} label="Air quality" note="Air quality data isn't available for this location.">
        <BigValue value="—" />
      </Tile>
    )
  }
  const level = AQI_LEVELS[Math.min(Math.max(idx, 1), 6) - 1]
  return (
    <Tile icon={Leaf} label="Air quality" note={`PM2.5 ${aq.pm2_5.toFixed(1)} · PM10 ${aq.pm10.toFixed(1)} µg/m³`}>
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-light tabular-nums">{idx}</span>
        <span className="text-sm text-white/65">/ 6</span>
      </div>
      <div className="text-sm font-medium">{level.label}</div>
      <div className="mt-4 flex gap-1" aria-hidden>
        {AQI_LEVELS.map((l, i) => (
          <div
            key={l.label}
            className="h-1.5 flex-1 rounded-full transition-opacity"
            style={{ background: l.color, opacity: i + 1 === idx ? 1 : 0.25 }}
          />
        ))}
      </div>
    </Tile>
  )
}

function FeelsLikeTile({ weather, settings }: TileProps) {
  const c = weather.current
  return (
    <Tile icon={Thermometer} label="Feels like" note={feelsLikeNote(c.temp_c, c.feelslike_c, c.humidity, c.wind_kph)}>
      <BigValue value={formatTemp(c.feelslike_c, c.feelslike_f, settings)} />
      <div className="mt-1 text-xs text-white/65">Actual {formatTemp(c.temp_c, c.temp_f, settings)}</div>
    </Tile>
  )
}

function HumidityTile({ weather, settings }: TileProps) {
  const c = weather.current
  return (
    <Tile icon={Droplets} label="Humidity" note={`The dew point is ${formatTemp(c.dewpoint_c, c.dewpoint_f, settings)} right now.`}>
      <BigValue value={String(c.humidity)} unit="%" />
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-black/20">
        <div className="h-full rounded-full bg-sky-300" style={{ width: `${c.humidity}%` }} />
      </div>
    </Tile>
  )
}

function VisibilityTile({ weather, settings }: TileProps) {
  const c = weather.current
  const v = formatDistance(c.vis_km, c.vis_miles, settings)
  return (
    <Tile icon={Eye} label="Visibility" note={visibilityNote(c.vis_km)}>
      <BigValue value={v.value} unit={v.unit} />
      <div className="mt-1 text-xs text-white/65">Cloud cover {c.cloud}%</div>
    </Tile>
  )
}

function PressureTile({ weather, settings }: TileProps) {
  const c = weather.current
  const p = formatPressure(c.pressure_mb, c.pressure_in, settings)
  // Gauge spans 960–1060 hPa over a 240° sweep.
  const t = Math.min(1, Math.max(0, (c.pressure_mb - 960) / 100))
  const deg = -120 + t * 240
  return (
    <Tile icon={Gauge} label="Pressure" note={pressureNote(c.pressure_mb)}>
      <div className="flex items-center justify-between gap-3">
        <BigValue value={p.value} unit={p.unit} />
        <svg viewBox="0 0 100 100" className="h-[4.75rem] w-[4.75rem] shrink-0" aria-hidden>
          {Array.from({ length: 41 }, (_, i) => (
            <line
              key={i}
              x1="50"
              y1="8"
              x2="50"
              y2={i % 5 === 0 ? "16" : "13"}
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="1.2"
              transform={`rotate(${-120 + i * 6} 50 50)`}
            />
          ))}
          <g transform={`rotate(${deg} 50 50)`}>
            <line x1="50" y1="50" x2="50" y2="14" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
          </g>
          <circle cx="50" cy="50" r="4" fill="white" />
          <text x="30" y="82" fontSize="9" fill="rgba(255,255,255,0.55)" textAnchor="middle">Low</text>
          <text x="70" y="82" fontSize="9" fill="rgba(255,255,255,0.55)" textAnchor="middle">High</text>
        </svg>
      </div>
    </Tile>
  )
}

function PrecipitationTile({ weather, settings }: TileProps) {
  const day = weather.forecast.forecastday[0].day
  const total = formatPrecip(day.totalprecip_mm, day.totalprecip_in, settings)
  const chance = Math.max(day.daily_chance_of_rain, day.daily_chance_of_snow)
  const kind = day.daily_chance_of_snow > day.daily_chance_of_rain ? "snow" : "rain"
  return (
    <Tile
      icon={Umbrella}
      label="Precipitation"
      note={chance > 0 ? `${chance}% chance of ${kind} today.` : "No precipitation expected today."}
    >
      <BigValue value={total.value} unit={total.unit} />
      <div className="mt-1 text-xs text-white/65">Expected today</div>
    </Tile>
  )
}

export function MetricTiles(props: TileProps) {
  return (
    <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 xl:grid-cols-3">
      <WindTile {...props} />
      <SunTile {...props} />
      <AirQualityTile {...props} />
      <UvTile {...props} />
      <FeelsLikeTile {...props} />
      <HumidityTile {...props} />
      <PrecipitationTile {...props} />
      <VisibilityTile {...props} />
      <PressureTile {...props} />
    </div>
  )
}

import type { LucideIcon } from "lucide-react"
import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudLightning,
  CloudMoon,
  CloudMoonRain,
  CloudRain,
  CloudSnow,
  CloudSun,
  CloudSunRain,
  Cloudy,
  Moon,
  Snowflake,
  Sun,
} from "lucide-react"
import type { AppSettings } from "./weather-types"

/* ------------------------------------------------------------------ */
/* Condition classification                                            */
/* ------------------------------------------------------------------ */

export type SkyKind = "clear" | "partly" | "cloudy" | "fog" | "rain" | "snow" | "storm"

// WeatherAPI.com condition codes: https://www.weatherapi.com/docs/weather_conditions.json
export function classifyCondition(code: number): SkyKind {
  if (code === 1000) return "clear"
  if (code === 1003) return "partly"
  if (code === 1006 || code === 1009) return "cloudy"
  if (code === 1030 || code === 1135 || code === 1147) return "fog"
  if (code === 1087 || (code >= 1273 && code <= 1282)) return "storm"
  if (
    code === 1066 ||
    code === 1114 ||
    code === 1117 ||
    (code >= 1210 && code <= 1225) ||
    code === 1255 ||
    code === 1258
  )
    return "snow"
  return "rain"
}

interface IconSpec {
  Icon: LucideIcon
  color: string
}

export function conditionIcon(code: number, isDay: boolean): IconSpec {
  const kind = classifyCondition(code)
  switch (kind) {
    case "clear":
      return isDay ? { Icon: Sun, color: "text-amber-300" } : { Icon: Moon, color: "text-indigo-100" }
    case "partly":
      return isDay ? { Icon: CloudSun, color: "text-amber-200" } : { Icon: CloudMoon, color: "text-indigo-100" }
    case "cloudy":
      return { Icon: code === 1009 ? Cloudy : Cloud, color: "text-slate-100" }
    case "fog":
      return { Icon: CloudFog, color: "text-slate-200" }
    case "storm":
      return { Icon: CloudLightning, color: "text-yellow-200" }
    case "snow":
      return { Icon: code === 1114 || code === 1117 ? Snowflake : CloudSnow, color: "text-sky-50" }
    case "rain":
      if (code === 1237 || (code >= 1261 && code <= 1264)) return { Icon: CloudHail, color: "text-sky-100" }
      if (code >= 1150 && code <= 1171) return { Icon: CloudDrizzle, color: "text-sky-200" }
      if (code === 1063 || (code >= 1240 && code <= 1246))
        return isDay ? { Icon: CloudSunRain, color: "text-sky-200" } : { Icon: CloudMoonRain, color: "text-sky-200" }
      return { Icon: CloudRain, color: "text-sky-200" }
  }
}

/* ------------------------------------------------------------------ */
/* Sky themes — every theme is dark enough to carry white text         */
/* ------------------------------------------------------------------ */

export interface SkyTheme {
  gradient: string
  glow: string
  themeColor: string
}

const SKY: Record<SkyKind, { day: [string, string, string]; night: [string, string, string] }> = {
  clear: { day: ["#0a4fae", "#2a7ad6", "#4f97e2"], night: ["#040a1c", "#0d1b3d", "#1b2b55"] },
  partly: { day: ["#24609f", "#4a7fb5", "#6589ad"], night: ["#0a1226", "#1a2742", "#2a3752"] },
  cloudy: { day: ["#3e4f64", "#56687d", "#6a7888"], night: ["#10141c", "#1c2330", "#28303d"] },
  fog: { day: ["#525c69", "#66707d", "#727b86"], night: ["#17191f", "#262a32", "#32363f"] },
  rain: { day: ["#223247", "#344760", "#435770"], night: ["#080d16", "#131b28", "#1c2535"] },
  snow: { day: ["#3f5a7c", "#5d7899", "#6f88a6"], night: ["#0f1727", "#1c2940", "#2b3a56"] },
  storm: { day: ["#1a1d29", "#2d2b40", "#3d3650"], night: ["#06060b", "#13111c", "#211b2e"] },
}

const GLOW: Record<SkyKind, { day: string; night: string }> = {
  clear: { day: "rgba(255, 214, 120, 0.55)", night: "rgba(140, 160, 255, 0.18)" },
  partly: { day: "rgba(255, 220, 150, 0.35)", night: "rgba(140, 160, 255, 0.14)" },
  cloudy: { day: "rgba(255, 255, 255, 0.12)", night: "rgba(160, 170, 200, 0.08)" },
  fog: { day: "rgba(255, 255, 255, 0.16)", night: "rgba(160, 170, 200, 0.08)" },
  rain: { day: "rgba(120, 170, 255, 0.16)", night: "rgba(90, 120, 200, 0.12)" },
  snow: { day: "rgba(220, 235, 255, 0.3)", night: "rgba(160, 190, 255, 0.14)" },
  storm: { day: "rgba(170, 120, 255, 0.2)", night: "rgba(150, 100, 255, 0.16)" },
}

export function skyTheme(kind: SkyKind, isDay: boolean): SkyTheme {
  const stops = isDay ? SKY[kind].day : SKY[kind].night
  return {
    gradient: `linear-gradient(170deg, ${stops[0]} 0%, ${stops[1]} 55%, ${stops[2]} 100%)`,
    glow: isDay ? GLOW[kind].day : GLOW[kind].night,
    themeColor: stops[0],
  }
}

/* ------------------------------------------------------------------ */
/* Unit formatting                                                     */
/* ------------------------------------------------------------------ */

export function formatTemp(c: number, f: number, s: AppSettings) {
  return `${Math.round(s.tempUnit === "C" ? c : f)}°`
}

export function formatWind(kph: number, mph: number, s: AppSettings) {
  switch (s.windUnit) {
    case "mph":
      return { value: Math.round(mph).toString(), unit: "mph" }
    case "ms":
      return { value: (kph / 3.6).toFixed(1), unit: "m/s" }
    default:
      return { value: Math.round(kph).toString(), unit: "km/h" }
  }
}

export function formatPressure(mb: number, inHg: number, s: AppSettings) {
  switch (s.pressureUnit) {
    case "inHg":
      return { value: inHg.toFixed(2), unit: "inHg" }
    case "kPa":
      return { value: (mb / 10).toFixed(1), unit: "kPa" }
    default:
      return { value: Math.round(mb).toString(), unit: "hPa" }
  }
}

export function formatDistance(km: number, mi: number, s: AppSettings) {
  return s.distanceUnit === "km" ? { value: String(km), unit: "km" } : { value: String(mi), unit: "mi" }
}

export function formatPrecip(mm: number, inches: number, s: AppSettings) {
  return s.distanceUnit === "km" ? { value: mm.toFixed(1), unit: "mm" } : { value: inches.toFixed(2), unit: "in" }
}

/* ------------------------------------------------------------------ */
/* Time handling — WeatherAPI returns location-local wall-clock strings */
/* ------------------------------------------------------------------ */

// "2026-12-01 14:05" -> minutes since local midnight + date parts.
// Parsed by hand: `new Date("YYYY-MM-DD HH:MM")` is not portable (Safari).
export function parseLocalDateTime(value: string) {
  const [datePart, timePart = "00:00"] = value.split(" ")
  const [y, m, d] = datePart.split("-").map(Number)
  const [hh, mm] = timePart.split(":").map(Number)
  return { year: y, month: m, day: d, hours: hh, minutes: mm, minuteOfDay: hh * 60 + mm, date: datePart }
}

// "07:42 AM" -> minutes since midnight (null for "No sunrise" etc.)
export function parseAstroTime(value: string): number | null {
  const match = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(value.trim())
  if (!match) return null
  let h = Number(match[1]) % 12
  if (match[3].toUpperCase() === "PM") h += 12
  return h * 60 + Number(match[2])
}

export function formatClock(minuteOfDay: number, s: AppSettings) {
  const h = Math.floor(minuteOfDay / 60) % 24
  const m = minuteOfDay % 60
  const mm = m.toString().padStart(2, "0")
  if (s.timeFormat === "24h") return `${h.toString().padStart(2, "0")}:${mm}`
  const suffix = h >= 12 ? "PM" : "AM"
  return `${h % 12 === 0 ? 12 : h % 12}:${mm} ${suffix}`
}

export function formatHourLabel(hour: number, s: AppSettings) {
  if (s.timeFormat === "24h") return `${hour.toString().padStart(2, "0")}:00`
  const suffix = hour >= 12 ? "PM" : "AM"
  return `${hour % 12 === 0 ? 12 : hour % 12} ${suffix}`
}

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

export function weekdayOf(date: string) {
  const [y, m, d] = date.split("-").map(Number)
  return WEEKDAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()]
}

export function formatLongDate(date: string) {
  const [, m, d] = date.split("-").map(Number)
  return `${weekdayOf(date)}, ${d} ${MONTHS[m - 1]}`
}

/* ------------------------------------------------------------------ */
/* Human-readable descriptors                                          */
/* ------------------------------------------------------------------ */

export function uvLevel(uv: number) {
  if (uv < 3) return { label: "Low", advice: "No protection needed." }
  if (uv < 6) return { label: "Moderate", advice: "Wear sunscreen around midday." }
  if (uv < 8) return { label: "High", advice: "Seek shade during midday hours." }
  if (uv < 11) return { label: "Very high", advice: "Avoid the sun around midday." }
  return { label: "Extreme", advice: "Stay indoors around midday." }
}

export const AQI_LEVELS = [
  { label: "Good", color: "#4ade80" },
  { label: "Moderate", color: "#facc15" },
  { label: "Unhealthy for sensitive groups", color: "#fb923c" },
  { label: "Unhealthy", color: "#f87171" },
  { label: "Very unhealthy", color: "#c084fc" },
  { label: "Hazardous", color: "#be123c" },
]

export function feelsLikeNote(actualC: number, feelsC: number, humidity: number, windKph: number) {
  const diff = feelsC - actualC
  if (Math.abs(diff) < 2) return "Similar to the actual temperature."
  if (diff < 0) return windKph > 10 ? "Wind is making it feel colder." : "Feels colder than it is."
  return humidity > 60 ? "Humidity is making it feel warmer." : "Feels warmer than it is."
}

const COMPASS_WORDS: Record<string, string> = { N: "north", E: "east", S: "south", W: "west" }

/** "WSW" → "west-southwest", "NE" → "northeast", "N" → "north". */
export function compassName(abbr: string) {
  const parts = abbr.toUpperCase().split("").map((ch) => COMPASS_WORDS[ch])
  if (!parts.length || parts.some((w) => !w)) return abbr
  // Non-breaking hyphen so "west‑southwest" never wraps across lines
  if (parts.length === 3) return `${parts[0]}\u2011${parts[1]}${parts[2]}`
  return parts.join("")
}

export function windDescriptor(kph: number) {
  if (kph < 2) return "Calm"
  if (kph < 12) return "Light breeze"
  if (kph < 29) return "Moderate breeze"
  if (kph < 50) return "Strong breeze"
  if (kph < 75) return "Gale"
  return "Storm-force"
}

export function visibilityNote(km: number) {
  if (km >= 10) return "Perfectly clear view."
  if (km >= 5) return "Good visibility."
  if (km >= 2) return "Moderate visibility."
  return "Poor visibility."
}

export function pressureNote(mb: number) {
  if (mb < 1000) return "Low — unsettled weather likely."
  if (mb > 1022) return "High — usually settled and dry."
  return "Normal range."
}

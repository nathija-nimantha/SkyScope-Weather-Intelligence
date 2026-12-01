import { Clock, Droplet } from "lucide-react"
import type { AppSettings, WeatherData } from "@/lib/weather-types"
import { conditionIcon, formatHourLabel, formatTemp, parseLocalDateTime } from "@/lib/weather-utils"
import { cn } from "@/lib/utils"
import { CardLabel, GlassCard } from "./glass-card"

interface HourlyForecastProps {
  weather: WeatherData
  settings: AppSettings
}

const HOURS = 24

export function HourlyForecast({ weather, settings }: HourlyForecastProps) {
  // Next 24 hours starting at the location's current hour, spanning into tomorrow.
  const nowEpoch = weather.location.localtime_epoch
  const all = weather.forecast.forecastday.flatMap((d) => d.hour)
  const startIdx = Math.max(
    0,
    all.findIndex((h) => h.time_epoch + 3600 > nowEpoch),
  )
  const hours = all.slice(startIdx, startIdx + HOURS)
  if (hours.length === 0) return null

  // Temperature curve geometry
  const temps = hours.map((h) => (settings.tempUnit === "C" ? h.temp_c : h.temp_f))
  const min = Math.min(...temps)
  const max = Math.max(...temps)
  const span = Math.max(max - min, 1)
  const COL = 64
  const H = 44
  const points = temps.map((t, i) => [i * COL + COL / 2, 6 + (1 - (t - min) / span) * (H - 12)] as const)
  const path = points
    .map(([x, y], i) => {
      if (i === 0) return `M ${x} ${y}`
      const [px, py] = points[i - 1]
      const cx = (px + x) / 2
      return `C ${cx} ${py}, ${cx} ${y}, ${x} ${y}`
    })
    .join(" ")

  return (
    <GlassCard aria-label="Hourly forecast">
      <CardLabel icon={Clock}>Next 24 hours</CardLabel>
      <div className="scrollbar-none -mx-5 mt-4 overflow-x-auto px-5">
        <div className="relative" style={{ width: hours.length * COL }}>
          <ol className="flex">
            {hours.map((h, i) => {
              const { Icon, color } = conditionIcon(h.condition.code, h.is_day === 1)
              const hour = parseLocalDateTime(h.time).hours
              const precip = Math.max(h.chance_of_rain, h.chance_of_snow)
              return (
                <li key={h.time_epoch} className="flex shrink-0 flex-col items-center gap-2 text-center" style={{ width: COL }}>
                  <span className={cn("text-xs tabular-nums", i === 0 ? "font-semibold text-white" : "text-white/65")}>
                    {i === 0 ? "Now" : formatHourLabel(hour, settings)}
                  </span>
                  <Icon className={cn("h-6 w-6", color)} strokeWidth={1.5} aria-label={h.condition.text} />
                  <span className={cn("flex h-4 items-center gap-0.5 text-[11px] tabular-nums text-sky-200", precip < 20 && "invisible")}>
                    <Droplet className="h-3 w-3" aria-hidden />
                    {precip}%
                  </span>
                  <span className="text-sm font-medium tabular-nums">{formatTemp(h.temp_c, h.temp_f, settings)}</span>
                </li>
              )
            })}
          </ol>
          <svg width={hours.length * COL} height={H} className="mt-1 block" aria-hidden>
            <defs>
              <linearGradient id="hourly-line" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.35)" />
              </linearGradient>
              <linearGradient id="hourly-fill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="rgba(255,255,255,0.18)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0)" />
              </linearGradient>
            </defs>
            <path
              d={`${path} L ${points[points.length - 1][0]} ${H} L ${points[0][0]} ${H} Z`}
              fill="url(#hourly-fill)"
            />
            <path d={path} fill="none" stroke="url(#hourly-line)" strokeWidth={2} strokeLinecap="round" />
            <circle cx={points[0][0]} cy={points[0][1]} r={4} fill="white" />
          </svg>
        </div>
      </div>
    </GlassCard>
  )
}

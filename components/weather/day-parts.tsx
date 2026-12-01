import { Droplet, Sunrise } from "lucide-react"
import type { AppSettings, HourForecast, WeatherData } from "@/lib/weather-types"
import { conditionIcon, formatTemp } from "@/lib/weather-utils"
import { cn } from "@/lib/utils"
import { CardLabel, GlassCard } from "./glass-card"

interface DayPartsProps {
  weather: WeatherData
  settings: AppSettings
}

// Representative hours for each part of the day; overnight uses 03:00 the next day.
const PARTS = [
  { label: "Morning", day: 0, hour: 9 },
  { label: "Afternoon", day: 0, hour: 15 },
  { label: "Evening", day: 0, hour: 20 },
  { label: "Overnight", day: 1, hour: 3 },
]

export function DayParts({ weather, settings }: DayPartsProps) {
  const days = weather.forecast.forecastday
  const parts = PARTS.map((p) => ({ ...p, h: days[p.day]?.hour[p.hour] as HourForecast | undefined })).filter(
    (p): p is (typeof p & { h: HourForecast }) => Boolean(p.h),
  )
  if (parts.length === 0) return null

  return (
    <GlassCard aria-label="Today at a glance">
      <CardLabel icon={Sunrise}>Today at a glance</CardLabel>
      <ul className="mt-4 grid grid-cols-4 gap-2 text-center">
        {parts.map(({ label, h }) => {
          const { Icon, color } = conditionIcon(h.condition.code, h.is_day === 1)
          const precip = Math.max(h.chance_of_rain, h.chance_of_snow)
          return (
            <li key={label} className="flex flex-col items-center gap-2 rounded-2xl bg-white/[0.05] px-1 py-3">
              <span className="text-[11px] text-white/65">{label}</span>
              <Icon className={cn("h-6 w-6", color)} strokeWidth={1.5} aria-label={h.condition.text} />
              <span className="text-base font-medium tabular-nums">{formatTemp(h.temp_c, h.temp_f, settings)}</span>
              <span className={cn("flex items-center gap-0.5 text-[11px] tabular-nums text-sky-200", precip < 20 && "invisible")}>
                <Droplet className="h-3 w-3" aria-hidden />
                {precip}%
              </span>
            </li>
          )
        })}
      </ul>
    </GlassCard>
  )
}

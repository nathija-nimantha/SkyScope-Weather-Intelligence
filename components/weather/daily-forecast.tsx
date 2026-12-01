import { CalendarDays, Droplet } from "lucide-react"
import type { AppSettings, WeatherData } from "@/lib/weather-types"
import { conditionIcon, formatTemp, weekdayOf } from "@/lib/weather-utils"
import { cn } from "@/lib/utils"
import { CardLabel, GlassCard } from "./glass-card"

interface DailyForecastProps {
  weather: WeatherData
  settings: AppSettings
}

// Maps a temperature (°C) onto a cool→warm colour for the range bars.
function tempColor(c: number) {
  if (c <= -5) return "#a5b4fc"
  if (c <= 5) return "#7dd3fc"
  if (c <= 15) return "#5eead4"
  if (c <= 22) return "#bef264"
  if (c <= 28) return "#fde047"
  if (c <= 34) return "#fb923c"
  return "#f87171"
}

export function DailyForecast({ weather, settings }: DailyForecastProps) {
  const days = weather.forecast.forecastday
  const unit = settings.tempUnit
  const lows = days.map((d) => (unit === "C" ? d.day.mintemp_c : d.day.mintemp_f))
  const highs = days.map((d) => (unit === "C" ? d.day.maxtemp_c : d.day.maxtemp_f))
  const weekMin = Math.min(...lows)
  const weekMax = Math.max(...highs)
  const span = Math.max(weekMax - weekMin, 1)

  const nowTemp = unit === "C" ? weather.current.temp_c : weather.current.temp_f

  return (
    <GlassCard aria-label={`${days.length}-day forecast`}>
      <CardLabel icon={CalendarDays}>{days.length}-day forecast</CardLabel>
      <ul className="mt-3 divide-y divide-white/10">
        {days.map((d, i) => {
          const { Icon, color } = conditionIcon(d.day.condition.code, true)
          const left = ((lows[i] - weekMin) / span) * 100
          const width = ((highs[i] - lows[i]) / span) * 100
          const precip = Math.max(d.day.daily_chance_of_rain, d.day.daily_chance_of_snow)
          const nowPos = i === 0 ? ((nowTemp - weekMin) / span) * 100 : null
          return (
            <li key={d.date} className="grid grid-cols-[4.5rem_2.25rem_1fr] items-center gap-3 py-3 sm:grid-cols-[5.5rem_2.5rem_1fr]">
              <div>
                <div className="text-sm font-medium">{i === 0 ? "Today" : weekdayOf(d.date).slice(0, 3)}</div>
                <div className={cn("flex items-center gap-0.5 text-[11px] text-sky-200 tabular-nums", precip < 20 && "invisible")}>
                  <Droplet className="h-3 w-3" aria-hidden />
                  {precip}%
                </div>
              </div>
              <Icon className={cn("h-6 w-6", color)} strokeWidth={1.5} aria-label={d.day.condition.text} />
              <div className="flex items-center gap-3 text-sm tabular-nums">
                <span className="w-9 text-right text-white/60">{formatTemp(d.day.mintemp_c, d.day.mintemp_f, settings)}</span>
                <div className="relative h-1.5 flex-1 rounded-full bg-black/20">
                  <div
                    className="absolute inset-y-0 rounded-full"
                    style={{
                      left: `${left}%`,
                      width: `${Math.max(width, 4)}%`,
                      background: `linear-gradient(90deg, ${tempColor(d.day.mintemp_c)}, ${tempColor(d.day.maxtemp_c)})`,
                    }}
                  />
                  {nowPos !== null && (
                    <div
                      className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-slate-900/40 bg-white"
                      style={{ left: `${Math.min(100, Math.max(0, nowPos))}%` }}
                      title="Now"
                    />
                  )}
                </div>
                <span className="w-9">{formatTemp(d.day.maxtemp_c, d.day.maxtemp_f, settings)}</span>
              </div>
            </li>
          )
        })}
      </ul>
    </GlassCard>
  )
}

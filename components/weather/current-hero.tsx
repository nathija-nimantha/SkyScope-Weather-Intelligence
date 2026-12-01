import { ArrowUpRight, MapPin, RefreshCw, TriangleAlert } from "lucide-react"
import type { AppSettings, WeatherData } from "@/lib/weather-types"
import { conditionIcon, formatClock, formatLongDate, formatTemp, parseLocalDateTime } from "@/lib/weather-utils"
import { cn } from "@/lib/utils"
import { GlassCard } from "./glass-card"

interface CurrentHeroProps {
  weather: WeatherData
  settings: AppSettings
  refreshing: boolean
  onRefresh: () => void
}

export function CurrentHero({ weather, settings, refreshing, onRefresh }: CurrentHeroProps) {
  const { location, current } = weather
  const today = weather.forecast.forecastday[0]
  const local = parseLocalDateTime(location.localtime)
  const { Icon, color } = conditionIcon(current.condition.code, current.is_day === 1)
  const updatedMinutes = Math.max(0, Math.round((Date.now() / 1000 - current.last_updated_epoch) / 60))
  const alert = weather.alerts?.alert?.[0]

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${location.lat},${location.lon}`,
  )}`

  return (
    <GlassCard className="relative overflow-hidden p-6 sm:p-7" aria-labelledby="current-location">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 id="current-location" className="truncate text-2xl font-semibold tracking-tight sm:text-3xl">
            {location.name}
          </h1>
          <p className="mt-1 flex items-center gap-1.5 truncate text-sm text-white/70">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
            {[location.region, location.country].filter(Boolean).join(", ")}
          </p>
        </div>
        <div className="shrink-0 text-right text-sm">
          <div className="font-medium tabular-nums">{formatClock(local.minuteOfDay, settings)}</div>
          <div className="text-white/60">{formatLongDate(local.date)}</div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-2">
        <div
          className="text-[5.5rem] font-extralight leading-none tracking-tighter tabular-nums sm:text-[7rem]"
          aria-label={`Temperature ${formatTemp(current.temp_c, current.temp_f, settings)}${settings.tempUnit}`}
        >
          {formatTemp(current.temp_c, current.temp_f, settings)}
        </div>
        <Icon className={cn("h-24 w-24 shrink-0 drop-shadow-[0_8px_24px_rgba(0,0,0,0.25)] sm:h-28 sm:w-28", color)} strokeWidth={1.25} aria-hidden />
      </div>

      <div className="mt-3">
        <p className="text-lg font-medium">{current.condition.text}</p>
        <p className="mt-1 text-sm text-white/70 tabular-nums">
          H {formatTemp(today.day.maxtemp_c, today.day.maxtemp_f, settings)}
          <span className="mx-2 text-white/30">|</span>L {formatTemp(today.day.mintemp_c, today.day.mintemp_f, settings)}
          <span className="mx-2 text-white/30">|</span>Feels like {formatTemp(current.feelslike_c, current.feelslike_f, settings)}
        </p>
      </div>

      {alert && (
        <div className="mt-5 flex gap-3 rounded-2xl border border-amber-300/30 bg-amber-400/15 p-3 text-sm">
          <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-200" aria-hidden />
          <div className="min-w-0">
            <p className="font-medium text-amber-50">{alert.event || alert.headline}</p>
            {alert.headline && alert.event && <p className="line-clamp-2 text-amber-50/75">{alert.headline}</p>}
          </div>
        </div>
      )}

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-white/60">
        <button
          type="button"
          onClick={onRefresh}
          className="flex items-center gap-1.5 rounded-full py-1 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
        >
          <RefreshCw className={cn("h-3.5 w-3.5", refreshing && "animate-spin")} aria-hidden />
          {updatedMinutes === 0 ? "Updated just now" : `Updated ${updatedMinutes} min ago`}
          {settings.autoRefresh !== "off" && ` · auto every ${settings.autoRefresh.replace("min", " min")}`}
        </button>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 rounded-full py-1 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
        >
          View on map
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
        </a>
      </div>
    </GlassCard>
  )
}

"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { CloudOff, Settings2, X } from "lucide-react"
import { useSettings } from "@/hooks/use-settings"
import type { WeatherData } from "@/lib/weather-types"
import { classifyCondition } from "@/lib/weather-utils"
import { cn } from "@/lib/utils"
import { SkyBackground } from "@/components/weather/sky-background"
import { SearchBar } from "@/components/weather/search-bar"
import { CurrentHero } from "@/components/weather/current-hero"
import { HourlyForecast } from "@/components/weather/hourly-forecast"
import { DailyForecast } from "@/components/weather/daily-forecast"
import { DayParts } from "@/components/weather/day-parts"
import { MetricTiles } from "@/components/weather/metric-tiles"
import { SettingsSheet } from "@/components/weather/settings-sheet"
import { LoadingSkeleton } from "@/components/weather/loading-skeleton"

const REFRESH_MS = { "5min": 5 * 60_000, "15min": 15 * 60_000, "30min": 30 * 60_000 } as const

function Logo() {
  return (
    <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden>
      <defs>
        <linearGradient id="logo-sun" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <circle cx="19" cy="12" r="7" fill="url(#logo-sun)" />
      <path
        d="M9.5 26h14a5.5 5.5 0 0 0 .6-10.97A7 7 0 0 0 10.7 17.1 4.5 4.5 0 0 0 9.5 26Z"
        fill="white"
        fillOpacity="0.92"
      />
    </svg>
  )
}

export default function WeatherApp() {
  const { settings, update, reset, ready } = useSettings()
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [locating, setLocating] = useState(false)
  const [error, setError] = useState("")
  const [settingsOpen, setSettingsOpen] = useState(false)

  const lastQuery = useRef<string | null>(null)
  const requestId = useRef(0)

  const loadWeather = useCallback(async (query: string, { silent = false } = {}) => {
    const q = query.trim()
    if (!q) return
    const id = ++requestId.current
    if (silent) setRefreshing(true)
    else setLoading(true)
    setError("")

    try {
      const res = await fetch(`/api/weather?q=${encodeURIComponent(q)}`)
      if (!res.ok) {
        throw new Error(res.status === 404 ? "not-found" : "unavailable")
      }
      const data: WeatherData = await res.json()
      if (id !== requestId.current) return // a newer request superseded this one
      lastQuery.current = q
      setWeather(data)
    } catch (err) {
      if (id !== requestId.current) return
      setError(
        err instanceof Error && err.message === "not-found"
          ? "We couldn't find that location. Try another city name."
          : "Weather service is unavailable right now. Please try again shortly.",
      )
    } finally {
      if (id === requestId.current) {
        setLoading(false)
        setRefreshing(false)
      }
    }
  }, [])

  // Initial load once stored settings (default location) are known
  const didInit = useRef(false)
  useEffect(() => {
    if (!ready || didInit.current) return
    didInit.current = true
    loadWeather(settings.defaultLocation || "London")
  }, [ready, settings.defaultLocation, loadWeather])

  // Auto-refresh
  useEffect(() => {
    if (settings.autoRefresh === "off" || !weather) return
    const timer = setInterval(() => {
      if (lastQuery.current) loadWeather(lastQuery.current, { silent: true })
    }, REFRESH_MS[settings.autoRefresh])
    return () => clearInterval(timer)
  }, [settings.autoRefresh, weather, loadWeather])

  const locate = () => {
    if (!navigator.geolocation) {
      setError("Location isn't supported by this browser.")
      return
    }
    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        await loadWeather(`${coords.latitude.toFixed(4)},${coords.longitude.toFixed(4)}`)
        setLocating(false)
      },
      () => {
        setError("Couldn't get your location. Check your browser's location permission.")
        setLocating(false)
      },
      { enableHighAccuracy: false, timeout: 10_000, maximumAge: 300_000 },
    )
  }

  const kind = weather ? classifyCondition(weather.current.condition.code) : "clear"
  const isDay = weather ? weather.current.is_day === 1 : true
  const showSkeleton = loading && !weather

  return (
    <div data-motion={settings.animations ? "on" : "off"} className="relative min-h-dvh">
      <SkyBackground kind={kind} isDay={isDay} />

      <div className="mx-auto flex min-h-dvh max-w-7xl flex-col px-4 pb-8 pt-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="flex flex-wrap items-center gap-3 py-2 sm:flex-nowrap sm:gap-6">
          <div className="flex items-center gap-2.5">
            <Logo />
            <div className="leading-tight">
              <div className="text-lg font-semibold tracking-tight">SkyScope</div>
              <div className="hidden text-[11px] text-white/60 sm:block">Weather Intelligence</div>
            </div>
          </div>

          <div className="order-last w-full sm:order-none sm:mx-auto sm:max-w-xl sm:flex-1">
            <SearchBar
              onSearch={(q) => loadWeather(q)}
              onLocate={locate}
              locating={locating}
              busy={loading && !!weather}
            />
          </div>

          <div className="ml-auto flex items-center gap-2 sm:ml-0">
            <div role="radiogroup" aria-label="Temperature unit" className="glass flex rounded-full p-1">
              {(["C", "F"] as const).map((u) => (
                <button
                  key={u}
                  type="button"
                  role="radio"
                  aria-checked={settings.tempUnit === u}
                  onClick={() => update("tempUnit", u)}
                  className={cn(
                    "h-8 w-9 rounded-full text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50",
                    settings.tempUnit === u ? "bg-white font-semibold text-slate-900" : "text-white/75 hover:text-white",
                  )}
                >
                  °{u}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              aria-label="Open settings"
              className="glass grid h-10 w-10 place-items-center rounded-full transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
            >
              <Settings2 className="h-4 w-4" />
            </button>
          </div>
        </header>

        <main className="mt-5 flex-1">
          {/* Inline error when we still have data to show */}
          {error && weather && (
            <div
              role="alert"
              className="glass enter mb-4 flex items-center justify-between gap-3 rounded-2xl border-red-300/30 px-4 py-3 text-sm"
            >
              <span>{error}</span>
              <button
                type="button"
                onClick={() => setError("")}
                aria-label="Dismiss"
                className="rounded-full p-1 text-white/70 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {showSkeleton && <LoadingSkeleton />}

          {!weather && !loading && error && (
            <div role="alert" className="glass enter mx-auto mt-16 max-w-md rounded-3xl p-8 text-center">
              <CloudOff className="mx-auto h-10 w-10 text-white/70" strokeWidth={1.5} aria-hidden />
              <h1 className="mt-4 text-lg font-semibold">Couldn&apos;t load the weather</h1>
              <p className="mt-2 text-sm text-white/70">{error}</p>
              <button
                type="button"
                onClick={() => loadWeather(settings.defaultLocation || "London")}
                className="mt-6 rounded-full bg-white px-5 py-2 text-sm font-medium text-slate-900 transition hover:bg-white/90"
              >
                Try again
              </button>
            </div>
          )}

          {weather && (
            <div
              key={`${weather.location.name}-${weather.location.lat}`}
              className={cn(
                "grid grid-cols-[minmax(0,1fr)] gap-4 transition-opacity lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)]",
                loading && "opacity-60",
              )}
            >
              {/* On mobile both columns dissolve (display: contents) so cards can be re-ordered */}
              <div className="contents lg:block lg:space-y-4">
                <div className="enter order-1">
                  <CurrentHero
                    weather={weather}
                    settings={settings}
                    refreshing={refreshing}
                    onRefresh={() => lastQuery.current && loadWeather(lastQuery.current, { silent: true })}
                  />
                </div>
                <div className="enter order-3" style={{ animationDelay: "120ms" }}>
                  <DailyForecast weather={weather} settings={settings} />
                </div>
                <div className="enter order-4" style={{ animationDelay: "200ms" }}>
                  <DayParts weather={weather} settings={settings} />
                </div>
              </div>
              <div className="contents min-w-0 lg:block lg:space-y-4">
                <div className="enter order-2 min-w-0" style={{ animationDelay: "60ms" }}>
                  <HourlyForecast weather={weather} settings={settings} />
                </div>
                <div className="enter order-5" style={{ animationDelay: "180ms" }}>
                  <MetricTiles weather={weather} settings={settings} />
                </div>
              </div>
            </div>
          )}
        </main>

        <footer className="mt-10 flex flex-col items-center justify-between gap-2 text-xs text-white/50 sm:flex-row">
          <span>© {new Date().getFullYear()} SkyScope</span>
          <span>
            Weather data by{" "}
            <a
              href="https://www.weatherapi.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-white/30 underline-offset-2 hover:text-white"
            >
              WeatherAPI.com
            </a>
          </span>
        </footer>
      </div>

      <SettingsSheet
        open={settingsOpen}
        onOpenChange={setSettingsOpen}
        settings={settings}
        update={update}
        reset={reset}
      />
    </div>
  )
}

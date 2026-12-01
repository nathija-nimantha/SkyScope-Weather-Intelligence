"use client"

import { useCallback, useEffect, useState } from "react"
import { DEFAULT_SETTINGS, type AppSettings } from "@/lib/weather-types"

const STORAGE_KEY = "skyscope:settings"
const LEGACY_LOCATION_KEY = "defaultLocation"

function readStored(): AppSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return { ...DEFAULT_SETTINGS, ...(JSON.parse(raw) as Partial<AppSettings>) }
    const legacyLocation = localStorage.getItem(LEGACY_LOCATION_KEY)
    if (legacyLocation) return { ...DEFAULT_SETTINGS, defaultLocation: legacyLocation }
  } catch {
    // Storage unavailable (private mode, blocked) — fall back to defaults.
  }
  return DEFAULT_SETTINGS
}

/**
 * Settings persisted in localStorage. `ready` flips to true once stored
 * values have been read, so callers can wait before using defaultLocation
 * (reading storage during render would cause a hydration mismatch).
 */
export function useSettings() {
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setSettings(readStored())
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
    } catch {
      // ignore
    }
  }, [settings, ready])

  const update = useCallback(<K extends keyof AppSettings>(key: K, value: AppSettings[K]) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
  }, [])

  const reset = useCallback(() => setSettings(DEFAULT_SETTINGS), [])

  return { settings, update, reset, ready }
}

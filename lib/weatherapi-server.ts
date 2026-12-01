import "server-only"
import { NextResponse } from "next/server"

// Server-only helpers for WeatherAPI.com. WEATHER_API_KEY must never be
// prefixed with NEXT_PUBLIC_, or Next.js will inline it into the client bundle.

const BASE_URL = "https://api.weatherapi.com/v1"
export const MAX_QUERY_LENGTH = 100

type UpstreamResult = { ok: true; data: unknown } | { ok: false; response: NextResponse }

export function validateQuery(raw: string | null): string | null {
  const q = raw?.trim()
  if (!q || q.length > MAX_QUERY_LENGTH) return null
  return q
}

export async function callWeatherApi(
  endpoint: "forecast.json" | "search.json",
  params: Record<string, string>,
): Promise<UpstreamResult> {
  const apiKey = process.env.WEATHER_API_KEY
  if (!apiKey) {
    console.error("WEATHER_API_KEY is not configured")
    return {
      ok: false,
      response: NextResponse.json({ error: "Weather service is not configured" }, { status: 500 }),
    }
  }

  const url = new URL(`${BASE_URL}/${endpoint}`)
  url.searchParams.set("key", apiKey)
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v)

  try {
    const upstream = await fetch(url, { cache: "no-store" })
    if (!upstream.ok) {
      // Don't forward upstream error bodies; they can echo request details.
      const status = upstream.status === 400 ? 404 : 502
      return { ok: false, response: NextResponse.json({ error: "Weather data not found" }, { status }) }
    }
    return { ok: true, data: await upstream.json() }
  } catch (err) {
    console.error("Weather upstream error:", err)
    return {
      ok: false,
      response: NextResponse.json({ error: "Weather service unavailable" }, { status: 502 }),
    }
  }
}

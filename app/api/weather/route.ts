import { NextResponse, type NextRequest } from "next/server"

// Server-only proxy for WeatherAPI.com so the API key never reaches the browser.
// WEATHER_API_KEY must NOT be prefixed with NEXT_PUBLIC_.

const MAX_QUERY_LENGTH = 100

export async function GET(request: NextRequest) {
  const apiKey = process.env.WEATHER_API_KEY
  if (!apiKey) {
    console.error("WEATHER_API_KEY is not configured")
    return NextResponse.json({ error: "Weather service is not configured" }, { status: 500 })
  }

  const q = request.nextUrl.searchParams.get("q")?.trim()
  if (!q || q.length > MAX_QUERY_LENGTH) {
    return NextResponse.json({ error: "Invalid location query" }, { status: 400 })
  }

  const upstreamUrl = new URL("https://api.weatherapi.com/v1/current.json")
  upstreamUrl.searchParams.set("key", apiKey)
  upstreamUrl.searchParams.set("q", q)
  upstreamUrl.searchParams.set("aqi", "no")

  try {
    const upstream = await fetch(upstreamUrl, { cache: "no-store" })

    if (!upstream.ok) {
      // Don't forward upstream error bodies; they can echo request details.
      const status = upstream.status === 400 ? 404 : 502
      return NextResponse.json({ error: "Weather data not found" }, { status })
    }

    const data = await upstream.json()
    return NextResponse.json(data, {
      headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=60" },
    })
  } catch (err) {
    console.error("Weather upstream error:", err)
    return NextResponse.json({ error: "Weather service unavailable" }, { status: 502 })
  }
}

import { NextResponse, type NextRequest } from "next/server"
import { callWeatherApi, validateQuery } from "@/lib/weatherapi-server"

// Proxies WeatherAPI.com forecast (current + hourly + daily + air quality + alerts)
// so the API key stays on the server.
export async function GET(request: NextRequest) {
  const q = validateQuery(request.nextUrl.searchParams.get("q"))
  if (!q) {
    return NextResponse.json({ error: "Invalid location query" }, { status: 400 })
  }

  const result = await callWeatherApi("forecast.json", { q, days: "3", aqi: "yes", alerts: "yes" })
  if (!result.ok) return result.response

  return NextResponse.json(result.data, {
    headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=60" },
  })
}

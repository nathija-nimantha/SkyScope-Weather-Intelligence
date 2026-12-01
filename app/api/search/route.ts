import { NextResponse, type NextRequest } from "next/server"
import { callWeatherApi, validateQuery } from "@/lib/weatherapi-server"

// City autocomplete, proxied so the API key stays on the server.
export async function GET(request: NextRequest) {
  const q = validateQuery(request.nextUrl.searchParams.get("q"))
  if (!q || q.length < 2) {
    return NextResponse.json([], { status: 200 })
  }

  const result = await callWeatherApi("search.json", { q })
  if (!result.ok) return result.response

  return NextResponse.json(result.data, {
    headers: { "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600" },
  })
}

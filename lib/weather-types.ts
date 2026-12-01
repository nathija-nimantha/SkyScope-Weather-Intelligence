// Shapes of the WeatherAPI.com forecast.json / search.json responses (fields we use).

export interface Condition {
  text: string
  icon: string
  code: number
}

export interface AirQuality {
  co: number
  no2: number
  o3: number
  so2: number
  pm2_5: number
  pm10: number
  "us-epa-index": number
  "gb-defra-index": number
}

export interface CurrentWeather {
  last_updated_epoch: number
  last_updated: string
  temp_c: number
  temp_f: number
  is_day: number
  condition: Condition
  wind_mph: number
  wind_kph: number
  wind_degree: number
  wind_dir: string
  pressure_mb: number
  pressure_in: number
  precip_mm: number
  precip_in: number
  humidity: number
  cloud: number
  feelslike_c: number
  feelslike_f: number
  dewpoint_c: number
  dewpoint_f: number
  vis_km: number
  vis_miles: number
  uv: number
  gust_mph: number
  gust_kph: number
  air_quality?: AirQuality
}

export interface HourForecast {
  time_epoch: number
  time: string
  temp_c: number
  temp_f: number
  is_day: number
  condition: Condition
  wind_kph: number
  wind_mph: number
  chance_of_rain: number
  chance_of_snow: number
}

export interface DayForecast {
  date: string
  date_epoch: number
  day: {
    maxtemp_c: number
    maxtemp_f: number
    mintemp_c: number
    mintemp_f: number
    totalprecip_mm: number
    totalprecip_in: number
    daily_chance_of_rain: number
    daily_chance_of_snow: number
    condition: Condition
    uv: number
  }
  astro: {
    sunrise: string
    sunset: string
    moonrise: string
    moonset: string
    moon_phase: string
    moon_illumination: number | string
  }
  hour: HourForecast[]
}

export interface WeatherAlert {
  headline: string
  severity: string
  event: string
  areas: string
  desc: string
  effective: string
  expires: string
}

export interface WeatherData {
  location: {
    name: string
    region: string
    country: string
    lat: number
    lon: number
    tz_id: string
    localtime_epoch: number
    localtime: string
  }
  current: CurrentWeather
  forecast: { forecastday: DayForecast[] }
  alerts?: { alert: WeatherAlert[] }
}

export interface SearchResult {
  id: number
  name: string
  region: string
  country: string
  lat: number
  lon: number
}

export interface AppSettings {
  tempUnit: "C" | "F"
  windUnit: "kmh" | "mph" | "ms"
  pressureUnit: "mb" | "inHg" | "kPa"
  distanceUnit: "km" | "mi"
  timeFormat: "12h" | "24h"
  autoRefresh: "off" | "5min" | "15min" | "30min"
  animations: boolean
  defaultLocation: string
}

export const DEFAULT_SETTINGS: AppSettings = {
  tempUnit: "C",
  windUnit: "kmh",
  pressureUnit: "mb",
  distanceUnit: "km",
  timeFormat: "24h",
  autoRefresh: "off",
  animations: true,
  defaultLocation: "London",
}

<div align="center">

<img src="app/icon.svg" alt="SkyScope logo" width="72" height="72" />

# SkyScope

**The weather, at a glance.**
A fast, good-looking weather dashboard with live conditions, hourly and 3-day forecasts,
air quality and an animated sky that follows the weather.

[![CI](https://github.com/nathija-nimantha/skyscope-weather/actions/workflows/ci.yml/badge.svg)](https://github.com/nathija-nimantha/skyscope-weather/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38bdf8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

[**Live demo**](https://sky-scope-weather-intelligence.vercel.app) ·
[Report a bug](https://github.com/nathija-nimantha/skyscope-weather/issues/new?template=bug_report.yml) ·
[Request a feature](https://github.com/nathija-nimantha/skyscope-weather/issues/new?template=feature_request.yml)

<br />

<img src="assets/screenshot-day.png" alt="SkyScope dashboard on a clear day" width="900" />

</div>

## Features

**Forecasts and conditions**

- **Current conditions** — temperature, condition, today's high/low, feels-like and active weather alerts.
- **Next 24 hours** — hourly temperatures with a trend curve and chance of rain or snow.
- **3-day forecast** — daily low/high range bars, colour-coded by temperature, with a marker for right now.
- **Today at a glance** — morning, afternoon, evening and overnight outlook.
- **Detail tiles** — wind compass with gusts, sunrise/sunset arc and moon phase, air quality (US EPA index, PM2.5, PM10), UV index, humidity and dew point, precipitation, visibility and a pressure gauge.

**Search**

- City autocomplete with full keyboard support (↑ ↓ Enter Esc).
- One-tap weather for your current location.
- Open any location in Google Maps.

**Interface**

- **Living sky** — the background follows the condition and time of day, with rain, snow, stars and lightning.
- **Frosted-glass bento layout** that re-flows for phones, tablets and desktops.
- **Settings that stick** — °C/°F, km/h · mph · m/s, hPa · inHg · kPa, metric/imperial, 12/24-hour time, auto-refresh, animations and default city, saved on your device.
- **Accessible** — keyboard-friendly controls, visible focus states, and motion that can be switched off (it also respects the OS "reduce motion" setting).

**Secure by design** — your WeatherAPI key stays on the server. The browser only talks to SkyScope's own API routes. See [SECURITY.md](SECURITY.md).

## Screenshots

| Rainy night | Mobile |
| :---: | :---: |
| <img src="assets/screenshot-rain-night.png" alt="Rainy night theme" width="600" /> | <img src="assets/screenshot-mobile.png" alt="Mobile layout" width="220" /> |

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | [Next.js 15](https://nextjs.org/) (App Router, Route Handlers) |
| Language | [TypeScript](https://www.typescriptlang.org/) |
| UI | [React 18](https://react.dev/), [Tailwind CSS](https://tailwindcss.com/), [Radix UI](https://www.radix-ui.com/) dialog, [Lucide](https://lucide.dev/) icons, [Geist](https://vercel.com/font) font |
| Data | [WeatherAPI.com](https://www.weatherapi.com/) — forecast, air quality, alerts, search |
| Hosting | [Vercel](https://vercel.com/) |

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 18.18 or newer
- A free API key from [WeatherAPI.com](https://www.weatherapi.com/signup.aspx)

### Run locally

```bash
git clone https://github.com/nathija-nimantha/skyscope-weather.git
cd skyscope-weather
npm install
cp .env.example .env.local   # then add your key
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

| Name | Required | Description |
| --- | :---: | --- |
| `WEATHER_API_KEY` | Yes | Your WeatherAPI.com key. Server-only — **do not** prefix it with `NEXT_PUBLIC_`. |

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Lint with ESLint |
| `npm run typecheck` | Type-check with TypeScript |

## Deployment

The easiest way to deploy is Vercel:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fnathija-nimantha%2Fskyscope-weather&env=WEATHER_API_KEY&envDescription=Your%20WeatherAPI.com%20key%20(server-only)&envLink=https%3A%2F%2Fwww.weatherapi.com%2Fsignup.aspx)

Or deploy anywhere that runs Next.js — just set `WEATHER_API_KEY` in the host's environment settings.

## How it works

```
Browser ──► /api/weather?q=…  ──┐
        └─► /api/search?q=…   ──┼──► WeatherAPI.com   (key added on the server)
                                 │
            lib/weatherapi-server.ts
```

| Route | Purpose | Upstream |
| --- | --- | --- |
| `GET /api/weather?q=<city \| lat,lon \| id:N>` | Current conditions, hourly and 3-day forecast, air quality and alerts | `forecast.json` |
| `GET /api/search?q=<text>` | City suggestions for the search box | `search.json` |

Both routes validate the query, keep upstream error details private, and set CDN cache headers (5 minutes for weather, 1 day for search).

### Project structure

```
app/
├── api/
│   ├── search/route.ts      # City autocomplete proxy
│   └── weather/route.ts     # Forecast proxy
├── icon.svg                 # Favicon
├── opengraph-image.tsx      # Social share image
├── layout.tsx
└── page.tsx                 # Dashboard: data loading, layout, header
components/
├── ui/sheet.tsx             # Radix dialog-based side sheet
└── weather/                 # Hero, hourly, daily, day parts, tiles, search, settings, sky
hooks/
└── use-settings.ts          # Persisted user settings
lib/
├── weather-types.ts         # API and settings types
├── weather-utils.ts         # Icons, sky themes, units, time and descriptors
└── weatherapi-server.ts     # Server-only WeatherAPI client
```

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## License

Released under the [MIT License](LICENSE) © 2025 Nathija Nimantha.

## Acknowledgements

Weather data by [WeatherAPI.com](https://www.weatherapi.com/).

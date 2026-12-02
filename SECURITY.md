# Security Policy

## Supported versions

Only the latest version on the `main` branch (deployed at
[sky-scope-weather-intelligence.vercel.app](https://sky-scope-weather-intelligence.vercel.app))
receives security fixes.

## Reporting a vulnerability

Please **do not** open a public issue for security problems.

Report them privately through
[GitHub Security Advisories](https://github.com/nathija-nimantha/skyscope-weather/security/advisories/new).
Include steps to reproduce and the impact you expect. You can expect an initial
response within a few days.

## How API keys are handled

SkyScope never sends its WeatherAPI.com key to the browser. The key is read from the
server-only environment variable `WEATHER_API_KEY` inside the `/api/weather` and
`/api/search` route handlers, which proxy requests to WeatherAPI.com.

If you fork or deploy this project:

- Keep the key in `.env.local` locally and in your host's environment settings in production.
- **Never** rename it with a `NEXT_PUBLIC_` prefix — Next.js inlines those variables into the client bundle.
- Never commit `.env*` files (they are already in `.gitignore`; only `.env.example` is tracked).

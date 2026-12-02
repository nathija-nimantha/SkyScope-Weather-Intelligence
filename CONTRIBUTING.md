# Contributing to SkyScope

Thanks for your interest in improving SkyScope! Bug reports, ideas and pull requests are all welcome.

## Getting set up

1. Fork the repository and clone your fork.
2. Install dependencies with `npm install` (Node.js 18.18 or newer).
3. Copy `.env.example` to `.env.local` and add a free key from [WeatherAPI.com](https://www.weatherapi.com/signup.aspx).
4. Start the dev server with `npm run dev` and open http://localhost:3000.

## Making a change

1. Create a branch from `main`, e.g. `feat/hourly-wind` or `fix/search-keyboard`.
2. Keep pull requests focused on one change.
3. Before pushing, make sure these all pass — CI runs the same checks:

   ```bash
   npm run lint
   npm run typecheck
   npm run build
   ```

4. For UI changes, include before/after screenshots in the pull request, ideally for both desktop and mobile.

## Code guidelines

- **TypeScript** everywhere; avoid `any`.
- **Components** live in `components/weather/`, one focused component per file. Shared logic (formatting, unit conversion, condition mapping) belongs in `lib/weather-utils.ts`.
- **Styling** uses Tailwind CSS. Reuse the `glass` and `tile-label` classes from `app/globals.css` for consistency.
- **Accessibility:** interactive elements need a visible focus state and an accessible name; decorative icons get `aria-hidden`.
- **Motion:** new animations must stop when the "Sky animations" setting is off or the OS requests reduced motion.
- **Secrets:** never call WeatherAPI.com from client code or commit keys. Add server routes under `app/api/` instead.

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/) style, for example:

```
feat: add wind gusts to the hourly forecast
fix: keep search suggestions open while typing
docs: clarify Vercel setup
```

## Reporting bugs and security issues

- Bugs and feature ideas: [open an issue](https://github.com/nathija-nimantha/skyscope-weather/issues/new/choose).
- Security vulnerabilities: please follow [SECURITY.md](SECURITY.md) and report them privately.

# CLI Weather App

Simple Node.js CLI that fetches current weather for a city using Open‑Meteo.

Requirements

- Node.js 18+ (uses the built-in `fetch` API)

Install

```powershell
# run directly
node .\bin\cli.js "New York"

# or via npm script
npm run cli -- "New York"

# after `npm link` or installing globally, run
# cli-weather "New York"
```

Usage

```powershell
node .\bin\cli.js "London"
# Example output:
# London, United Kingdom: 7.3°C — Partly cloudy
```

Notes

- Uses Open‑Meteo geocoding (no API key required) to resolve a city name to latitude/longitude, then requests `current_weather`.
- The CLI prints temperature in °C and a human-readable weather condition.

Want more? I can add retries, pretty formatting, or an option to choose units (°C/°F). 


## Notes
Built as part of a CLI + GitHub Copilot assignment.

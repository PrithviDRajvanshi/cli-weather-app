#!/usr/bin/env node

const args = process.argv.slice(2);

if (!args.length) {
  console.error('Usage: cli-weather <city>');
  process.exit(1);
}

const city = args.join(' ');

const weatherCodes = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Depositing rime fog',
  51: 'Light drizzle',
  53: 'Moderate drizzle',
  55: 'Dense drizzle',
  56: 'Light freezing drizzle',
  57: 'Dense freezing drizzle',
  61: 'Slight rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  66: 'Light freezing rain',
  67: 'Heavy freezing rain',
  71: 'Slight snow fall',
  73: 'Moderate snow fall',
  75: 'Heavy snow fall',
  77: 'Snow grains',
  80: 'Slight rain showers',
  81: 'Moderate rain showers',
  82: 'Violent rain showers',
  85: 'Slight snow showers',
  86: 'Heavy snow showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with slight hail',
  99: 'Thunderstorm with heavy hail'
};

(async () => {
  try {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en`;
    const geoRes = await fetch(geoUrl);
    if (!geoRes.ok) throw new Error(`Geocoding failed (${geoRes.status})`);
    const geo = await geoRes.json();
    if (!geo.results || geo.results.length === 0) {
      console.error('City not found');
      process.exit(1);
    }
    const { latitude, longitude, name, country } = geo.results[0];

    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&timezone=auto`;
    const wRes = await fetch(weatherUrl);
    if (!wRes.ok) throw new Error(`Weather fetch failed (${wRes.status})`);
    const w = await wRes.json();
    const cw = w.current_weather;
    const temp = cw.temperature;
    const code = cw.weathercode;
    const cond = weatherCodes[code] || `Weather code ${code}`;

    console.log(`${name}, ${country}: ${temp}°C — ${cond}`);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
})();

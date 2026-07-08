# Weather App

A simple weather app that fetches current and upcoming weather data for any location and displays it in a clean, glassmorphism-style UI.

## Features

- Search weather by location
- Displays current conditions: temperature, condition, precipitation chance, wind speed
- Scrollable forecast strip showing upcoming days

## Tech Stack

- **JavaScript** (ES modules)
- **Webpack** — module bundling
- **Biome** — linting and formatting
- **Visual Crossing Weather API** — weather data source
- **HTML/CSS**

## Getting Started

1. Install dependencies:
   ```
   npm install
   ```
2. Run the Webpack dev server:
   ```
   npm run dev
   ```
3. Enter a location in the search bar and submit to see the forecast.

## Roadmap

Planned improvements:

- **Weather icons** — show an icon matching each day's/hour's condition (sunny, rainy, cloudy, snow, etc.) instead of just text
-  **Dynamic background images** — change the app's background to reflect the current weather/day (e.g. sunny sky, rainy scene, night sky) instead of the static pink background
- Possibly add hourly forecast view (data is already fetched via `include=hours`)


## Notes

- The Visual Crossing API key currently lives directly in `api.js` since this is a free key.
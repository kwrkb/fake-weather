# Fake Weather

[Open the app](https://kwrkb.github.io/fake-weather/) · [Japanese README](README_ja.md)

Fake Weather is a joke weather app that takes 800 milliseconds to analyze a handful of random numbers. The update time is real. The forecast is entirely fictional.

## Features

- Tap **Refresh** for a new forecast with animated weather effects and commentary in Japanese or English. The language follows your browser at first and can be changed in Settings.
- Explore the 24-hour temperature graph and seven-day forecast. The app calculates the feels-like temperature from simulated wind, humidity and air temperature.
- Watch fictional rain clouds drift across OpenStreetMap. Use the radar controls to pause or resume the animation.
- Get a notification in the app when the current temperature beats the previous record on your device.
- Share the current forecast as a PNG labeled as fictional. Browsers that cannot share files download the image instead.
- Pick a forecast model and accuracy setting for fun. All combinations use the same random generator. The update interval actually works. Choose 5, 15 or 30 minutes.

## Weather types

| Weather | Current temperature | Effect |
| --- | --- | --- |
| Clear | 25 to 38°C | Rotating sunbeams |
| Sunny | 20 to 30°C | Sunbeams and clouds |
| Cloudy | 10 to 25°C | Drifting clouds |
| Rain | 10 to 22°C | Falling raindrops |
| Snow | -10 to 5°C | Drifting snowflakes |
| Thunderstorms | 15 to 28°C | Rain and lightning flashes |
| Fog | 5 to 18°C | Moving mist |
| Extreme heat | 35 to 45°C | Rising heat shimmer |
| Extreme cold | -30 to -10°C | Sparkling ice crystals |

## Location and storage

With permission, the app sends coordinates to OpenStreetMap Nominatim for a place name. The embedded map uses a center rounded to one decimal place and defaults to Tokyo. The shared image includes the displayed place name.

The app saves settings and the last 100 observations in local storage. It also keeps the total count, first observation date and all-time high. Clearing site data resets the record.

## Installation and offline use

Open the app in Chrome on Android or Safari on iOS and choose **Add to Home Screen** from the menu or share sheet.

Forecasts work offline once the service worker has cached the app. The map and place lookup require a network connection. Automatic updates pause while the app is hidden. When you return, the app refreshes if an update is due.

## Run locally

From the repository root, start a local HTTP server and open [localhost](http://127.0.0.1:8000/). There is no build step.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Run the forecast tests with Node.js 24.

```sh
node --test forecast.test.mjs
```

## License

[MIT](LICENSE)

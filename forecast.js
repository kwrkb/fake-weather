export const weatherTypes = [
    { type: 'clear', icon: 'sun', range: [25, 38], colors: ['#ac481e', '#ec854e', '#ffcd84'] },
    { type: 'cloudy-sun', icon: 'cloud-sun', range: [20, 30], colors: ['#115fa1', '#3f98d2', '#91dbe6'] },
    { type: 'cloudy', icon: 'cloud', range: [10, 25], colors: ['#465b72', '#7e93a8', '#c5cdd7'] },
    { type: 'rain', icon: 'cloud-rain', range: [10, 22], colors: ['#122e56', '#365e86', '#7b95a9'] },
    { type: 'snow', icon: 'snowflake', range: [-10, 5], colors: ['#456180', '#91afcb', '#e3eef8'] },
    { type: 'thunder', icon: 'cloud-lightning', range: [15, 28], colors: ['#201d49', '#554485', '#9386b9'] },
    { type: 'fog', icon: 'cloud-fog', range: [5, 18], colors: ['#464e59', '#778694', '#bcc1c5'] },
    { type: 'heat', icon: 'thermometer-sun', range: [35, 45], colors: ['#a92629', '#eb5e28', '#ffb947'] },
    { type: 'cold', icon: 'thermometer-snowflake', range: [-30, -10], colors: ['#0b3154', '#214699', '#529aca'] }
];

function randomInt(min, max) {
    return min + Math.floor(Math.random() * (max - min + 1));
}

function sample() {
    const weather = weatherTypes[randomInt(0, weatherTypes.length - 1)];
    return { weather, temp: randomInt(...weather.range) };
}

// Apparent temperature in the shade, with wind in m/s and relative humidity in %.
export function apparentTemperature(temp, wind, humidity) {
    const vapourPressure = humidity / 100 * 6.105 * Math.exp(17.27 * temp / (237.7 + temp));
    return Math.round(temp + 0.33 * vapourPressure - 0.7 * wind - 4);
}

export function recordForecast(previous, { time, temp, weather }) {
    const valid = previous && Number.isFinite(previous.high) && Number.isFinite(previous.start)
        && Number.isInteger(previous.count) && Array.isArray(previous.recent);
    const history = valid ? previous : { start: time, count: 0, high: temp, recent: [] };
    return {
        newRecord: temp > history.high,
        history: {
            start: history.start,
            count: history.count + 1,
            high: Math.max(history.high, temp),
            recent: [{ time, temp, type: weather.type }, ...history.recent.slice(0, 99)]
        }
    };
}

export function generateForecast(time = Date.now()) {
    const current = sample();
    const wind = randomInt(0, 120) / 10;
    const humidity = randomInt(25, 100);
    const hourly = Array.from({ length: 24 }, (_, i) => ({
        ...(i === 0 ? current : sample()),
        time: time + i * 3600000
    }));
    const daily = Array.from({ length: 7 }, (_, i) => {
        const date = new Date(time);
        date.setDate(date.getDate() + i);
        const { weather, temp } = i === 0 ? current : sample();
        const temps = hourly.filter(hour => new Date(hour.time).toDateString() === date.toDateString())
            .map(hour => hour.temp);
        return {
            time: date.getTime(), weather,
            low: Math.min(temp - randomInt(2, 8), ...temps),
            high: Math.max(temp, ...temps)
        };
    });
    return {
        ...current, time, wind, humidity, hourly, daily,
        feelsLike: apparentTemperature(current.temp, wind, humidity),
        rain: (randomInt(0, 10000) / 100).toFixed(2)
    };
}

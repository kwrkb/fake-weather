import assert from 'node:assert/strict';
import test from 'node:test';
import { apparentTemperature, generateForecast, recordForecast, weatherTypes } from './forecast.js';
import { translations } from './translations.js';

test('hourly and daily forecasts agree at a year boundary', () => {
    const time = new Date(2026, 11, 31, 23, 55).getTime();
    const result = generateForecast(time);
    assert.equal(result.hourly.length, 24);
    assert.equal(result.daily.length, 7);
    assert.equal(result.hourly[0].temp, result.temp);
    assert.equal(result.hourly[0].weather, result.weather);
    assert.equal(result.daily[0].weather, result.weather);
    assert.match(result.rain, /^\d{1,3}\.\d{2}$/);
    assert.ok(Number(result.rain) <= 100);
    for (const [i, day] of result.daily.entries()) {
        assert.equal(day.time, new Date(2026, 11, 31 + i, 23, 55).getTime());
        assert.ok(day.low <= day.high);
    }
    for (const [i, hour] of result.hourly.entries()) {
        assert.equal(hour.time, time + i * 3600000);
        const [min, max] = hour.weather.range;
        assert.ok(min <= hour.temp && hour.temp <= max);
        const day = result.daily[i === 0 ? 0 : 1];
        assert.ok(day.low <= hour.temp && hour.temp <= day.high);
    }
});

test('apparent temperature accounts for wind and humidity', () => {
    assert.equal(apparentTemperature(30, 2, 60), 33);
    assert.ok(apparentTemperature(30, 8, 60) < apparentTemperature(30, 2, 60));
    assert.ok(apparentTemperature(30, 2, 90) > apparentTemperature(30, 2, 60));
});

test('only a strictly higher observation breaks the record, even after history rolls over', () => {
    const entry = (time, temp) => ({ time, temp, weather: { type: 'cold' } });
    const first = recordForecast(null, entry(1, -20));
    assert.equal(first.newRecord, false);
    const second = recordForecast(first.history, entry(2, -15));
    assert.equal(second.newRecord, true);
    let { history } = second;
    for (let i = 3; i <= 105; i++) {
        history = recordForecast(history, entry(i, -25)).history;
    }
    assert.equal(history.start, 1);
    assert.equal(history.high, -15);
    assert.equal(history.count, 105);
    assert.equal(history.recent.length, 100);
    assert.equal(recordForecast(history, entry(106, -15)).newRecord, false);
});

test('every weather type has a localized name and commentary', () => {
    for (const locale of Object.values(translations)) {
        for (const { type } of weatherTypes) {
            const [name, commentary] = locale.weather[type];
            assert.ok(name && commentary);
        }
    }
});

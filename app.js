import { generateForecast, recordForecast } from './forecast.js';
import { translations } from './translations.js';
import { shareForecast } from './share.js';

const $ = id => document.getElementById(id);
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const intervals = [5, 15, 30];

function read(key) {
    try {
        return JSON.parse(localStorage.getItem('fake-weather-' + key));
    } catch {
        return null;
    }
}

function save(key, value) {
    try {
        localStorage.setItem('fake-weather-' + key, JSON.stringify(value));
    } catch {
        // The app still works in memory when browser storage is unavailable.
    }
}

const settings = read('settings') || {};
// A saved choice wins; otherwise follow the browser's preferred language.
const browserLanguage = navigator.languages?.[0] || navigator.language || '';
let language = ['ja', 'en'].includes(settings.language)
    ? settings.language
    : browserLanguage.toLowerCase().startsWith('ja') ? 'ja' : 'en';
let t = translations[language];
let forecast;
let history;
let newRecord = false;
let city;
let cityLanguage;
let position;
let center;
let paused = motion.matches;
let timer;

function icon(name) {
    return '<i data-lucide="' + name + '" aria-hidden="true"></i>';
}

function renderLabels() {
    document.documentElement.lang = language;
    document.title = 'Fake Weather | ' + t.disclaimer;
    document.querySelectorAll('[data-text]').forEach(el => el.textContent = t[el.dataset.text]);
    document.querySelectorAll('[data-label]').forEach(el => {
        el.title = t[el.dataset.label];
        el.setAttribute('aria-label', el.title);
    });
    $('language').value = language;
    for (const [key, labels, fallback] of [
        ['accuracy', t.accuracies, 1], ['model', t.models, 0], ['interval', t.intervals, 1]
    ]) {
        $(key).replaceChildren(...labels.map((label, i) => new Option(label, i)));
        const index = settings[key];
        $(key).selectedIndex = Number.isInteger(index) && labels[index] ? index : fallback;
    }
    $('location-text').textContent = city || t.location;
    $('map-area').textContent = center ? t.nearby : t.tokyo;
    renderPlayback();
}

function renderPlayback() {
    $('map').classList.toggle('paused', paused);
    const button = $('toggle-radar');
    button.title = paused ? t.play : t.pause;
    button.setAttribute('aria-label', button.title);
    button.innerHTML = icon(paused ? 'play' : 'pause');
    window.lucide?.createIcons();
}

function renderHours() {
    const width = 64;
    const points = [];
    const hours = forecast.hourly.map(({ time, weather, temp }, i) => {
        points.push([width * (i + 0.5), 4 + (45 - temp) * 56 / 75]);
        const hour = new Date(time).getHours();
        const label = i === 0 ? t.now : language === 'ja' ? hour + '時' : String(hour).padStart(2, '0') + ':00';
        return `<div><span>${label}</span><span role="img" aria-label="${t.weather[weather.type][0]}">${icon(weather.icon)}</span><strong>${temp}°</strong></div>`;
    });
    const plot = `<svg class="plot" aria-hidden="true">
        <polyline points="${points.join(' ')}" stroke="#ffe69a" stroke-width="2" fill="none"/>
        ${points.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#ffe69a"/>`).join('')}
    </svg>`;
    $('hours').innerHTML = `<div class="chart" style="width:${hours.length * width}px">${hours.join('')}${plot}</div>`;
}

function renderDays() {
    const format = new Intl.DateTimeFormat(language, { month: 'numeric', day: 'numeric', weekday: 'short' });
    $('days').innerHTML = forecast.daily.map(({ time, weather, low, high }, i) =>
        `<li><span>${i === 0 ? t.today : format.format(time)}</span>${icon(weather.icon)}
            <span>${t.weather[weather.type][0]}</span><span class="low">${low}°</span><strong>${high}°</strong></li>`
    ).join('');
}

function renderForecast() {
    const { weather, temp, rain, feelsLike, wind, humidity, time } = forecast;
    const [name, commentary] = t.weather[weather.type];
    document.body.style.setProperty('--sky', weather.colors.join(','));
    document.querySelector('meta[name="theme-color"]').content = weather.colors[0];
    $('weather-icon-container').innerHTML = icon(weather.icon);
    $('weather-status').textContent = name;
    $('temperature').textContent = temp;
    $('rain').textContent = rain + '%';
    $('feels').textContent = feelsLike + '°C';
    $('wind').textContent = wind.toFixed(1) + ' m/s';
    $('humidity').textContent = humidity + '%';
    $('commentary').textContent = commentary;
    $('record').textContent = newRecord ? t.record(temp) : '';
    $('history').textContent = t.history(new Date(history.start).toLocaleDateString(language), history.count, history.high);
    $('updated').dateTime = new Date(time).toISOString();
    $('updated').title = new Date(time).toLocaleString(language);
    renderHours();
    renderDays();
    window.lucide?.createIcons();
    schedule();
}

function generate() {
    forecast = generateForecast();
    const stored = read('history');
    if (stored?.count > (history?.count ?? 0)) history = stored;
    ({ history, newRecord } = recordForecast(history, forecast));
    save('history', history);
    showEffects(forecast.weather);
    $('hours').scrollLeft = 0;
    renderForecast();
}

function schedule() {
    clearTimeout(timer);
    const elapsed = Math.max(0, Date.now() - forecast.time);
    const minutes = Math.floor(elapsed / 60000);
    $('updated').textContent = minutes ? t.minutes(minutes) : t.updated;
    if (document.hidden || $('refresh-btn').disabled) return;
    if (minutes >= intervals[$('interval').selectedIndex]) {
        refresh();
    } else {
        timer = setTimeout(schedule, 60000 - elapsed % 60000);
    }
}

function refresh() {
    if ($('refresh-btn').disabled) return;
    $('refresh-btn').disabled = true;
    $('analysis').hidden = false;
    setTimeout(() => {
        $('analysis').hidden = true;
        $('refresh-btn').disabled = false;
        generate();
    }, 800);
}

function updateMap() {
    const offline = !navigator.onLine;
    $('offline-indicator').hidden = !offline;
    $('map').querySelector('p').hidden = !offline;
    $('base-map').hidden = offline;
    $('map-area').textContent = center ? t.nearby : t.tokyo;
    if (offline) return;
    const [lat, lon] = center || [35.68, 139.76];
    const bounds = [lon - .3, lat - .2, lon + .3, lat + .2].map(n => n.toFixed(2));
    const src = 'https://www.openstreetmap.org/export/embed.html?bbox=' + bounds.join(',') + '&layer=mapnik';
    // Reassigning the same src reloads the iframe and makes the map flicker.
    if ($('base-map').src !== src) $('base-map').src = src;
}

function requestLocation() {
    if (center || !navigator.geolocation || !navigator.onLine) return;
    navigator.geolocation.getCurrentPosition(locate, () => {}, { timeout: 10000 });
}

function locate({ coords: { latitude, longitude } }) {
    // Kept in memory only, so the place name can be fetched again in another language.
    position = { latitude, longitude };
    // Only use a regional center for the embedded map.
    center = [latitude, longitude].map(n => Math.round(n * 10) / 10);
    updateMap();
    lookupPlace();
}

async function lookupPlace() {
    if (!position || !navigator.onLine) return;
    const requested = language;
    try {
        const { latitude, longitude } = position;
        const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&accept-language=${requested}&lat=${latitude}&lon=${longitude}`);
        if (!response.ok) return;
        const { address = {} } = await response.json();
        // The language changed while this request was in flight; a newer lookup will fill in.
        if (requested !== language) return;
        const area = address.city || address.ward || address.town || address.village;
        const region = address.province || address.state;
        const name = [...new Set([region, area].filter(Boolean))].join(' ');
        // The service worker answers a failed request with an empty address; keep the current label and retry later.
        if (!name) return;
        city = name;
        cityLanguage = requested;
        $('location-text').textContent = city;
    } catch {
        // Keep the current label; the place name is not essential.
    }
}

$('refresh-btn').addEventListener('click', refresh);
$('settings').addEventListener('click', () => $('preferences').showModal());
$('preferences').addEventListener('change', event => {
    const input = event.target;
    if (input.id === 'language') {
        settings.language = language = input.value;
        t = translations[language];
        renderLabels();
        renderForecast();
        lookupPlace();
    } else {
        settings[input.id] = input.selectedIndex;
        schedule();
    }
    save('settings', settings);
});
$('toggle-radar').addEventListener('click', () => {
    paused = !paused;
    renderPlayback();
});
$('share').addEventListener('click', async () => {
    try {
        const shared = await shareForecast(forecast, $('location-text').textContent, t);
        if (shared) return;
        $('message').textContent = t.saved;
    } catch (error) {
        if (error.name === 'AbortError') return;
        $('message').textContent = t.failed;
    }
    setTimeout(() => $('message').textContent = '', 3500);
});

document.addEventListener('visibilitychange', schedule);
window.addEventListener('online', () => {
    updateMap();
    requestLocation();
    // The language may have been switched while offline.
    if (cityLanguage !== language) lookupPlace();
});
window.addEventListener('offline', updateMap);
renderLabels();
generate();
// Show the Tokyo default right away; the permission prompt can stay open indefinitely.
updateMap();
requestLocation();
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(error => console.error('Service worker:', error));
}

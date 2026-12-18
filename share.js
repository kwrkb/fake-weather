async function drawIcon(ctx) {
    const icon = document.querySelector('#weather-icon-container svg')?.cloneNode(true);
    if (!icon) return;
    icon.setAttribute('stroke', 'white');
    icon.setAttribute('stroke-width', '1.3');
    icon.setAttribute('width', '320');
    icon.setAttribute('height', '320');
    const image = new Image();
    // onload/onerror instead of decode(): some WebKit versions reject decode() for SVG.
    const loaded = await new Promise(resolve => {
        image.onload = () => resolve(true);
        image.onerror = () => resolve(false);
        image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(icon));
    });
    // The icon is decoration; share the image without it rather than failing.
    if (!loaded) return;
    try {
        ctx.drawImage(image, 380, 200);
    } catch {
        // Skip the icon.
    }
}

// Sun rays and clouds live in CSS layers, outside the particle canvas.
function drawSky(ctx, type) {
    if (['clear', 'cloudy-sun', 'heat'].includes(type)) {
        const rays = ctx.createConicGradient(0, 540, 360);
        for (let i = 0; i <= 10; i++) {
            rays.addColorStop(i / 10, i % 2 ? '#ffffff00' : '#ffffff33');
        }
        ctx.fillStyle = rays;
        ctx.fillRect(0, 0, 1080, 1350);
    }
    if (['cloudy', 'cloudy-sun', 'fog'].includes(type)) {
        for (const [x, y] of [[80, 520], [980, 240], [860, 750]]) {
            const cloud = ctx.createRadialGradient(x, y, 0, x, y, 440);
            cloud.addColorStop(0, type === 'fog' ? '#ffffffaa' : '#ffffff66');
            cloud.addColorStop(1, '#ffffff00');
            ctx.fillStyle = cloud;
            ctx.fillRect(0, 0, 1080, 1350);
        }
    }
}

export async function shareForecast(forecast, location, t) {
    const { weather, temp, rain, feelsLike, time } = forecast;
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext('2d');
    const sky = ctx.createLinearGradient(0, 0, 850, 1350);
    weather.colors.forEach((color, i) => sky.addColorStop(i / 2, color));
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 1080, 1350);

    const glow = ctx.createRadialGradient(540, 360, 0, 540, 360, 550);
    glow.addColorStop(0, '#ffffff55');
    glow.addColorStop(1, '#ffffff00');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 1080, 1350);
    drawSky(ctx, weather.type);
    const effects = document.querySelector('#weather-effects-container canvas');
    if (effects) ctx.drawImage(effects, 0, 0, 1080, 1350);
    ctx.fillStyle = '#00142e44';
    ctx.fillRect(0, 0, 1080, 1350);
    await drawIcon(ctx);

    ctx.textAlign = 'center';
    ctx.fillStyle = 'white';
    function line(text, y, size) {
        ctx.font = 'bold ' + size + 'px "Noto Sans JP", sans-serif';
        ctx.fillText(text, 540, y, 960);
    }
    line('FAKE WEATHER', 114, 46);
    line(location, 640, 52);
    line(t.weather[weather.type][0], 751, 74);
    line(temp + '°C', 965, 210);
    line(`${t.rain}  ${rain}%     ${t.feels}  ${feelsLike}°C`, 1070, 40);
    line(new Date(time).toLocaleString(document.documentElement.lang), 1150, 34);
    ctx.fillStyle = '#0d203b';
    ctx.fillRect(0, 1210, 1080, 140);
    ctx.fillStyle = 'white';
    line(t.disclaimer, 1298, 48);

    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    if (!blob) throw new Error('PNG export failed');
    const file = new File([blob], 'fake-weather.png', { type: 'image/png' });
    if (navigator.share && navigator.canShare?.({ files: [file] })) {
        try {
            await navigator.share({ files: [file], title: 'Fake Weather', text: t.disclaimer });
            return true;
        } catch (error) {
            if (error.name === 'AbortError') throw error;
        }
    }
    const link = document.createElement('a');
    link.download = file.name;
    link.href = URL.createObjectURL(file);
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 60000);
    return false;
}

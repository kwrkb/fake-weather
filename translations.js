export const translations = {
    ja: {
        disclaimer: '架空の天気予報です', share: '予報画像を共有', settings: '設定', refresh: '天気を更新',
        location: '現在地', rain: '降水確率', feels: '体感温度', wind: '風速', humidity: '湿度',
        hourly: '24時間予報', weekly: '週間天気予報', radar: '雨雲レーダー', map: '地図',
        fakeRadar: '架空の雨雲・実際の雨とは無関係です', noMap: 'オフラインのため地図を表示できません',
        pause: '雨雲を一時停止', play: '雨雲を再生', tokyo: '東京周辺', nearby: '現在地周辺',
        language: '言語', accuracy: '予報精度', model: '使用モデル', interval: 'データ更新間隔',
        accuracies: ['高精度', '標準', '省電力'], models: ['日本モデル', '欧州モデル', '米国モデル'],
        intervals: ['5分', '15分', '30分'], done: '完了',
        joke: 'どの精度・モデルでも、予報は乱数で決まります。更新間隔だけは律儀に守ります。',
        analysis: '最新の気象データを解析しています…', now: '現在', today: '今日',
        updated: 'たった今更新', minutes: n => n + '分前に更新',
        record: t => '🏆 観測史上最高！ ' + t + '°C を記録しました！',
        history: (date, count, high) => date + ' 観測開始　全' + count + '回の最高気温 ' + high + '°C',
        failed: '画像を作成できませんでした。', saved: '予報画像をダウンロードしました。',
        weather: {
            clear: ['快晴', '雲ひとつない空が広がります。日差しは絶好調、影もくっきり残業しそうです。'],
            'cloudy-sun': ['晴れ', '雲の切れ間から日差しが届きます。洗濯物からは早くも歓声が上がっています。'],
            cloudy: ['曇り', '厚い雲が広がり、日差しは控えめです。太陽は本日、在宅勤務の見込みです。'],
            rain: ['雨', '広い範囲で雨が続くでしょう。傘の忘れ物前線が駅周辺に停滞しています。'],
            snow: ['雪', '上空の寒気で雪が舞うでしょう。雪だるまの人口は増加傾向です。'],
            thunder: ['雷雨', '大気が不安定で雷を伴う雨となるでしょう。雲の上でリハーサルが始まっています。'],
            fog: ['霧', '濃い霧で見通しが悪くなる見込みです。予報の先行きも見えません。'],
            heat: ['猛暑', '強い日差しで気温が上昇します。アイスの平均寿命は大幅に短くなるでしょう。'],
            cold: ['極寒', '強い寒気が居座る見込みです。布団からの脱出は明日以降にずれ込むでしょう。']
        }
    },
    en: {
        disclaimer: 'Fictional forecast for fun', share: 'Share forecast image', settings: 'Settings', refresh: 'Refresh weather',
        location: 'Current location', rain: 'Rain chance', feels: 'Feels like', wind: 'Wind', humidity: 'Humidity',
        hourly: '24-hour forecast', weekly: '7-day forecast', radar: 'Rain radar', map: 'Map',
        fakeRadar: 'Fictional rain · For fun only', noMap: 'Map unavailable offline',
        pause: 'Pause rain', play: 'Play rain', tokyo: 'Tokyo area', nearby: 'Local area',
        language: 'Language', accuracy: 'Accuracy', model: 'Forecast model', interval: 'Update interval',
        accuracies: ['High', 'Standard', 'Power saver'], models: ['Japan', 'Europe', 'US'],
        intervals: ['5 minutes', '15 minutes', '30 minutes'], done: 'Done',
        joke: 'Every model and accuracy level runs on random numbers. The timer is surprisingly reliable.',
        analysis: 'Analyzing the latest weather data…', now: 'Now', today: 'Today',
        updated: 'Updated just now', minutes: n => 'Updated ' + n + ' min ago',
        record: t => '🏆 A historic high! The mercury just hit ' + t + '°C!',
        history: (date, count, high) => count + ' forecasts since ' + date + ' · Record high ' + high + '°C',
        failed: 'Could not create the image.', saved: 'Forecast image downloaded.',
        weather: {
            clear: ['Clear', 'Clear skies all day. Shadows are expected to work overtime.'],
            'cloudy-sun': ['Sunny', 'Sunshine will break through the clouds. Laundry is already celebrating.'],
            cloudy: ['Cloudy', 'Thick clouds will linger. The sun is working from home today.'],
            rain: ['Rain', 'Widespread rain continues. A front of forgotten umbrellas is gathering at the station.'],
            snow: ['Snow', 'Cold air aloft will bring snow. Expect a boom in the local snowman population.'],
            thunder: ['Thunderstorms', 'Unstable air will bring thunder and rain. Sound check is underway in the clouds.'],
            fog: ['Fog', 'Dense fog will limit visibility. Even the outlook is hard to see.'],
            heat: ['Extreme heat', 'Temperatures will soar in the sunshine. Ice cream life expectancy is plummeting.'],
            cold: ['Extreme cold', 'Bitter cold will persist. Emerging from under the covers has been postponed until tomorrow.']
        }
    }
};

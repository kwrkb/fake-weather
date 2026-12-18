# 偽天気予報 | Fake Weather

ランダムな偽の天気予報を表示するジョークPWAアプリです。

🔗 **Demo**: [https://kwrkb.github.io/fake-weather/](https://kwrkb.github.io/fake-weather/)

![PWA Ready](https://img.shields.io/badge/PWA-Ready-5A0FC8?logo=pwa)

## 特徴

- 🎲 更新ボタンを押すと約0.8秒の解析演出を経て、ランダムな天気を表示
- 📈 24時間の気温グラフ、週間予報、降水確率、気温・風速・湿度から計算した体感温度を表示
- 📍 実際の地図に架空の雨雲を重ねて表示。再生・一時停止に対応
- 🏆 初回起動からの最高気温を更新するとお知らせ
- 🌏 日本語と英語に対応。初回はブラウザの言語に合わせ、設定で切り替え可能
- 🖼️ 地名と架空の予報である旨を含むPNG画像を共有。ファイル共有に非対応の環境では画像をダウンロード
- 📱 PWA対応 - ホーム画面に追加してアプリとして使用可能
- 🌐 初回キャッシュ後はオフラインで予報を生成可能。地図と地名の取得には通信が必要
- 🎨 天気に応じた美しいグラデーション背景
- ✨ フルスクリーン没入型エフェクト（雨・雪・雷・霧など）
- 🖼️ Lucideアイコンによるモダンなデザイン

## 設定・位置情報・保存データ

予報精度と使用モデルを変更しても天気はランダムに決まります。自動更新は5分・15分・30分から選べます。アプリを再表示すると、更新間隔を過ぎていれば予報を更新します。

位置情報を許可すると、地名取得のために座標をOpenStreetMap Nominatimへ送信します。地図の中心には小数第1位に丸めた座標を使い、位置情報がない場合は東京周辺を表示します。

設定、直近100回の観測履歴、観測開始時刻、総観測回数、歴代最高気温を端末のローカルストレージに保存します。サイトデータを消去すると記録もリセットされます。

## 天気パターン

| 天気 | Lucideアイコン | 気温範囲 | エフェクト |
|------|---------------|----------|-----------|
| 快晴 | sun | 25〜38°C | 太陽光線回転 |
| 晴れ | cloud-sun | 20〜30°C | 太陽光線 + 雲 |
| 曇り | cloud | 10〜25°C | 浮遊する雲 |
| 雨 | cloud-rain | 10〜22°C | 雨粒アニメーション |
| 雪 | snowflake | -10〜5°C | 雪降りエフェクト |
| 雷雨 | cloud-lightning | 15〜28°C | 雨 + 雷フラッシュ |
| 霧 | cloud-fog | 5〜18°C | 霧の浮遊エフェクト |
| 猛暑 | thermometer-sun | 35〜45°C | 陽炎パーティクル |
| 極寒 | thermometer-snowflake | -30〜-10°C | ダイヤモンドダスト |

## インストール方法

### Android
1. Chromeで[デモサイト](https://kwrkb.github.io/fake-weather/)を開く
2. メニュー（︙）→「ホーム画面に追加」または「アプリをインストール」

### iOS
1. Safariで[デモサイト](https://kwrkb.github.io/fake-weather/)を開く
2. 共有ボタン → 「ホーム画面に追加」

## 技術スタック

- HTML / CSS / JavaScript
- Lucide Icons（SVGアイコン）
- Noto Sans JP（Google Fonts）
- Canvas API（天気エフェクト描画）
- Web Animations API（CSSアニメーション）
- Service Worker（オフライン対応）
- OpenStreetMap（地図・Nominatimによる逆ジオコーディング）
- Web Share API（画像共有）

## ファイル構成

```
fake-weather/
├── index.html      # メインページ
├── weather.css     # レイアウトとアニメーション
├── app.js          # 表示、設定、位置情報、自動更新
├── forecast.js     # 予報の生成と記録
├── forecast.test.mjs
├── translations.js # 日本語・英語の表示文言
├── share.js        # 共有画像の生成
├── manifest.json   # PWAマニフェスト
├── sw.js           # Service Worker
├── icon-192.png    # アプリアイコン (192x192)
├── icon-512.png    # アプリアイコン (512x512)
├── README.md
└── README_ja.md
```

## ローカルでの確認

`python3 -m http.server 8000 --bind 127.0.0.1` を実行し、[ローカルのアプリ](http://127.0.0.1:8000/)を開きます。ビルドは不要です。予報ロジックのテストは Node.js 24 で `node --test forecast.test.mjs` を実行します。

## ライセンス

MIT

---

⚠️ **注意**: これはジョークアプリです。表示される天気情報は完全にランダムであり、実際の天気とは一切関係ありません。

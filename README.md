# 🌤️ SkyScope – Weather Intelligence App

**SkyScope** is a modern and responsive weather intelligence web app built with **Next.js**, **TypeScript**, and **Tailwind CSS**. It provides accurate real-time weather data along with rich visual and analytical features for users who want a deeper understanding of atmospheric conditions.

---

## 🚀 Features

### 🔎 Search & Location
- **City Autocomplete**: Suggestions appear as you type, with keyboard navigation.
- **Use My Location**: One tap to load the weather where you are.
- **Google Maps Link**: Open the current location on Google Maps.

### 📊 Forecasts & Conditions
- **Current Conditions**: Temperature, condition, today's high/low and feels-like at a glance.
- **24-Hour Forecast**: Hourly temperatures with a trend curve and rain chances.
- **3-Day Forecast**: Daily low/high range bars, colour-coded by temperature.
- **Today at a Glance**: Morning, afternoon, evening and overnight outlook.
- **Detail Tiles**: Wind compass, sunrise/sunset arc, air quality (US EPA), UV index, feels like, humidity & dew point, precipitation, visibility and a pressure gauge.
- **Weather Alerts**: Active government alerts shown on the main card.

### 🎨 Interface
- **Living Sky**: The background shifts with the condition and time of day, with rain, snow, stars and lightning effects.
- **Frosted-Glass Bento Layout**: Responsive grid that re-flows for mobile, tablet and desktop.
- **Settings That Stick**: Units (°C/°F, km/h · mph · m/s, hPa · inHg · kPa, metric/imperial), 12/24-hour time, auto-refresh, animations and default city — saved on your device.
- **Accessible Motion**: Animations can be switched off and respect the OS "reduce motion" setting.

### 🔐 Secure & Efficient
- **Server-side API Key**: The WeatherAPI key lives in a server-only env var (`WEATHER_API_KEY`) and is used by the `/api/weather` and `/api/search` routes, so it is never sent to the browser.
- **Weather API Integration**: Uses [WeatherAPI.com](https://www.weatherapi.com) for real-time data.

---

## 🧪 Tech Stack

- **Framework**: [Next.js](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **API**: [WeatherAPI.com](https://www.weatherapi.com)

---

## 📦 Getting Started

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/skyscope.git
cd skyscope
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Create a `.env.local` file in the root directory and add your WeatherAPI key:
```
WEATHER_API_KEY=your_weatherapi_key_here
```

### 4. Run the App
```bash
npm run dev
```

### 5. Build for Production
```bash
npm run build
npm start
```

---

## 📸 Screenshots

### 🌤️ Clear Day
![Clear day view](assets/screenshot-day.png)

### 🌧️ Rainy Night
![Rainy night view](assets/screenshot-rain-night.png)

### 📱 Mobile
<img src="assets/screenshot-mobile.png" alt="Mobile view" width="320" />

---

## 📄 License

MIT License

Copyright (c) 2025

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

---

> ## 🌐 Live Demo (Optional)
> [![Live Demo](https://img.shields.io/badge/Live-Demo-blue?style=for-the-badge&logo=vercel)](https://sky-scope-weather-intelligence.vercel.app/)
---

## 🙌 Contributions

Feel free to open issues or submit pull requests. Contributions are welcome!

---

## ⭐ Support

If you find this project helpful, give it a ⭐ on [GitHub](https://github.com/yourusername/skyscope)!

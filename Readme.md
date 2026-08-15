# 🌦️ Real-Time Weather Forecast

A responsive weather forecasting web application built using **HTML, CSS, and JavaScript**. The application allows users to search for a city and view current weather conditions, humidity, temperature, weather conditions, forecast information, and a temperature chart.

## 📌 Project Overview

**Real-Time Weather Forecast** fetches weather data from the **OpenWeather API** and presents it through a simple and interactive user interface.

The application also includes dynamic weather animations based on the current weather condition and a temperature forecast chart using **Chart.js**.

## ✨ Features

* 🔍 Search weather by city name
* 🌡️ Display current temperature
* 💧 Display humidity
* ☁️ Display current weather condition
* 📅 Display forecast information
* 📊 Display temperature forecast using a line chart
* ☀️ Dynamic sunny weather animation
* ☁️ Dynamic cloud animation
* 🌧️ Rain animation
* ⚡ Thunderstorm animation
* 🎨 Glassmorphism-based user interface
* 📱 Responsive design

## 🛠️ Technologies Used

* **HTML5** — Structure of the application
* **CSS3** — Styling, responsive design, animations, and glassmorphism UI
* **JavaScript** — Application logic and API integration
* **OpenWeather API** — Weather and forecast data
* **Chart.js** — Temperature forecast visualization
* **Google Fonts** — Poppins font

## 📂 Project Structure

```text
real-time-weather-forecast/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

### 📄 File Description

| File         | Description                                                         |
| ------------ | ------------------------------------------------------------------- |
| `index.html` | Contains the structure and elements of the weather application      |
| `style.css`  | Contains the styling, responsive design, and weather animations     |
| `script.js`  | Handles API requests, weather data, forecast, animations, and chart |
| `README.md`  | Contains project documentation                                      |

## 🔑 API Key Setup

This project uses the **OpenWeather API** to retrieve weather information.

For security reasons, the actual API key is **not included in this repository**.

In `script.js`, you will find:

```javascript
const apiKey = "<YOUR_API_KEY>";
```

Replace `<YOUR_API_KEY>` with your own OpenWeather API key.

### How to get an API key

1. Create an account on OpenWeather.
2. Generate an API key.
3. Copy your API key.
4. Open `script.js`.
5. Replace:

```javascript
const apiKey = "<YOUR_API_KEY>";
```

with:

```javascript
const apiKey = "YOUR_ACTUAL_API_KEY";
```

> ⚠️ **Important:** Never publish your actual API key in a public GitHub repository.

## ▶️ How to Run the Project

### Method 1 — Open Directly

1. Download or clone this repository.
2. Add your OpenWeather API key to `script.js`.
3. Open `index.html` in a web browser.
4. Enter a city name.
5. Click the **Search** button.

### Method 2 — Using VS Code

1. Open the project folder in **Visual Studio Code**.
2. Add your OpenWeather API key to `script.js`.
3. Install the **Live Server** extension if you don't already have it.
4. Right-click `index.html`.
5. Select **Open with Live Server**.
6. Search for a city to view its weather information.

## 🌐 External Libraries and APIs

### OpenWeather API

Used to retrieve current weather and forecast information.

### Chart.js

Used to create the temperature forecast line chart.

The Chart.js library is loaded through a CDN in `index.html`.

## 📊 Weather Information

The application displays information including:

* City name
* Country
* Current temperature
* Humidity
* Weather condition
* Forecast temperatures
* Forecast dates
* Temperature chart

## 🎨 Weather Animations

The application dynamically changes the background animation according to the weather condition.

| Weather Condition | Animation        |
| ----------------- | ---------------- |
| ☀️ Clear          | Sun and clouds   |
| ☁️ Clouds         | Moving clouds    |
| 🌧️ Rain          | Falling rain     |
| ⚡ Thunderstorm    | Lightning effect |

## 🚀 Future Improvements

The following features can be added in future versions:

* 📍 Current location-based weather
* 🌙 Dark/light theme
* 🌡️ Celsius/Fahrenheit conversion
* 💨 Wind speed and direction
* 👁️ Visibility information
* 🌅 Sunrise and sunset times
* 📱 Improved mobile experience
* 🔔 Weather alerts
* 🗺️ Weather map integration

## 📸 Screenshots

Add screenshots of your application here after uploading them to the repository.

Example:

```markdown
![Weather Application](screenshots/weather-app.png)
```

## 📚 What I Learned

Through this project, I practiced:

* Working with HTML, CSS, and JavaScript
* Fetching data from a REST API
* Working with asynchronous JavaScript
* Using `fetch()` and `async/await`
* Processing JSON API responses
* Dynamically updating HTML elements using JavaScript
* Creating dynamic weather animations
* Creating charts with Chart.js
* Building a responsive user interface
* Working with external APIs

---

⭐ If you find this project useful, consider giving the repository a star!

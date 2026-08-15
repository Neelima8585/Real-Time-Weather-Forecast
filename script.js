const apiKey = "<YOUR API KEY>";

async function getWeather() {
  const city = document.getElementById("city").value.trim();

  if (!city) {
    alert("Enter city name");
    return;
  }

  
  const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city},IN&appid=${apiKey}&units=metric`;

  const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city},IN&appid=${apiKey}&units=metric`;

  try {
  const weatherRes = await fetch(weatherUrl);
  const weatherData = await weatherRes.json();

  const forecastRes = await fetch(forecastUrl);
  const forecastData = await forecastRes.json();

  // ✅ FIXED HERE
  if (weatherData.cod !== 200) {
    alert("City not found!");
    return;
  }

  const temp = weatherData.main.temp;
  const humidity = weatherData.main.humidity;
  const weatherType = weatherData.weather[0].main;
  const country = weatherData.sys.country;

  document.getElementById("cityName").innerText =
    `${city.toUpperCase()}, ${country}`;

  document.getElementById("temp").innerText =
    `🌡️ ${temp}°C`;

  document.getElementById("condition").innerText =
    `💧 ${humidity}% | ${weatherType}`;

  setWeatherAnimation(weatherType);

  // ✅ Forecast works now
  displayForecast(forecastData);

} catch (error) {
  console.error(error); // 👈 important
  alert("Error fetching data");
}
}

/* 🎯 Animation Logic */
function setWeatherAnimation(weatherType) {
  const container = document.getElementById("weatherAnimation");
  container.innerHTML = "";

  // 🌧️ Rain
  if (weatherType === "Rain") {
    for (let i = 0; i < 100; i++) {
      const drop = document.createElement("div");
      drop.classList.add("raindrop");
      drop.style.left = Math.random() * 100 + "vw";
      drop.style.animationDuration = (0.5 + Math.random()) + "s";
      container.appendChild(drop);
    }
  }

  // ⚡ Thunderstorm
  else if (weatherType === "Thunderstorm") {
    const lightning = document.createElement("div");
    lightning.classList.add("lightning");
    container.appendChild(lightning);
  }

  // ☀️ Clear
  else if (weatherType === "Clear") {
  const sun = document.createElement("div");
  sun.classList.add("sun");
  container.appendChild(sun);

  // More clouds for better look
  for (let i = 0; i < 5; i++) {
    const cloud = document.createElement("div");
    cloud.classList.add("cloud");
    cloud.style.top = (50 + i * 60) + "px";
    cloud.style.left = (-200 - i * 100) + "px";
    container.appendChild(cloud);
  }
}

  // ☁️ Clouds
  else if (weatherType === "Clouds") {
    for (let i = 0; i < 5; i++) {
      const cloud = document.createElement("div");
      cloud.classList.add("cloud");
      cloud.style.top = (Math.random() * 300) + "px";
      container.appendChild(cloud);
    }
  }
}
// 🌤️ Default animation when page loads
window.onload = function () {
  setWeatherAnimation("Clear");
};
function displayForecast(data) {
  const forecastDiv = document.getElementById("forecast");
  forecastDiv.innerHTML = "";

  const temps = [];
  const labels = [];

  for (let i = 0; i < data.list.length; i += 8) {
    const item = data.list[i];

    const date = new Date(item.dt_txt).toLocaleDateString();
    const temp = item.main.temp;
    const weather = item.weather[0].main;

    temps.push(temp);
    labels.push(date);

    const card = document.createElement("div");
    card.classList.add("forecast-card");

    card.innerHTML = `
      <p>${date}</p>
      <p>🌡️ ${temp}°C</p>
      <p>${weather}</p>
    `;

    forecastDiv.appendChild(card);
  }

  drawChart(labels, temps);
}
function drawChart(labels, temps) {
  const ctx = document.getElementById("tempChart");

  if (window.chart) {
    window.chart.destroy();
  }

  window.chart = new Chart(ctx, {
    type: "line",
    data: {
      labels: labels,
      datasets: [{
        label: "Temperature (°C)",
        data: temps,
        borderColor: "rgba(255, 255, 255, 0.9)",
        backgroundColor: "rgba(255, 255, 255, 0.2)",
        fill: true,
        tension: 0.4,
        borderWidth: 2,
        pointBackgroundColor: "#ff9800",
        pointRadius: 4
      }]
    },
    options: {
      plugins: {
        legend: { labels: { color: "white", font: { family: 'Poppins' } } }
      },
      scales: {
        x: { ticks: { color: "white" }, grid: { display: false } },
        y: { ticks: { color: "white" }, grid: { color: "rgba(255, 255, 255, 0.1)" } }
      }
    }
  });
}

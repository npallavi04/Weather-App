const apiBase =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&appid=9613c4088c4aeda108e632a856199760";

const cityName = document.getElementById("cityName");

function convertUnixTime(timestamp) {
  return new Date(timestamp * 1000).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

const cities = [
  "Lucknow",
  "Gujarat",
  "Kolkata",
  "Bangalore",
  "Rajasthan",
  "Goa",
];

function updateCityTable(city, data) {
  const row = document.getElementById(city);
  row.innerHTML = `
    <th class="text-start">${city}</th>
    <td>${Math.round(data.main.feels_like)}</td>
<td>${Math.round(data.main.humidity)}</td>
<td>${Math.round(data.main.temp_max)}</td>
<td>${Math.round(data.main.temp_min)}</td>
<td>${Math.round(data.main.temp)}</td>

    <td>${convertUnixTime(data.sys.sunrise)}</td>
    <td>${convertUnixTime(data.sys.sunset)}</td>
   <td>${Math.round(data.wind.speed)}</td>
<td>${Math.round(data.wind.deg)}</td>
  `;
}

function loadCityWeather() {
  cities.forEach((city) => {
    fetch(`${apiBase}&q=${city}`)
      .then((res) => res.json())
      .then((data) => updateCityTable(city, data))
      .catch((err) => console.log("Error fetching:", city, err));
  });
}

function apifetching(city) {
  cityName.innerHTML = city;

  fetch(`${apiBase}&q=${city}`)
    .then((res) => res.json())
    .then((data) => {
      document.getElementById("temp").innerHTML = Math.round(data.main.temp);
      document.getElementById("temp2").innerHTML = Math.round(data.main.temp);
      document.getElementById("temp_min").innerHTML = Math.round(
        data.main.temp_min,
      );
      document.getElementById("temp_max").innerHTML = Math.round(
        data.main.temp_max,
      );

      document.getElementById("humidity").innerHTML = Math.round(
        data.main.humidity,
      );
      document.getElementById("humidity2").innerHTML = Math.round(
        data.main.humidity,
      );

      document.getElementById("feels_like").innerHTML = Math.round(
        data.main.feels_like,
      );

      document.getElementById("speed").innerHTML = Math.round(data.wind.speed);
      document.getElementById("speed2").innerHTML = Math.round(data.wind.speed);
      document.getElementById("deg").innerHTML = Math.round(data.wind.deg);
      document.getElementById("grnd_level").innerHTML = data.main.grnd_level
        ? Math.round(data.main.grnd_level) + " hPa"
        : "N/A";
      document.getElementById("sunrise").innerHTML = convertUnixTime(
        data.sys.sunrise,
      );
      document.getElementById("sunset").innerHTML = convertUnixTime(
        data.sys.sunset,
      );
      const icon = document.getElementById("img");
if (icon) {
  icon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
}
    })
    .catch((err) => console.log("API Error:", err));
}

// Event Listeners
document.getElementById("submit").addEventListener("click", (e) => {
  e.preventDefault();
  const city = document.getElementById("city").value.trim();
  if (city) apifetching(city);
});

document.querySelectorAll(".city-option").forEach((item) => {
  item.addEventListener("click", () => apifetching(item.textContent.trim()));
});

// Dark Mode Toggle
const toggleBtn = document.getElementById("darkToggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  toggleBtn.innerHTML = document.body.classList.contains("dark")
    ? "☀️ Light Mode"
    : "🌙 Dark Mode";
});

// Initial load
apifetching("Durg");
loadCityWeather();

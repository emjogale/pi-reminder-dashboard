import { getTrafficLightStatus } from "./trafficLight.js";

const priorityToColor = {
  high: "red",
  med: "amber",
  low: "green",
};

/* date / time card functions */
function updateTime() {
  const now = new Date();

  document.getElementById("date").textContent = now.toLocaleDateString(
    "en-GB",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    },
  );
  document.getElementById("time").textContent = now.toLocaleString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}
/* event card functions */
async function loadEvents() {
  const response = await fetch("/api/events", {
    method: "GET",
    cache: "no-store",
  });
  const events = await response.json();

  const list = document.getElementById("events-list");
  list.innerHTML = "";
  events.forEach((event) => {
    const li = document.createElement("li");
    li.classList.add("list-item", "event-item");

    const text = document.createElement("span");
    text.classList.add("event-title");
    text.textContent = event.title;

    const meta = document.createElement("div");
    meta.classList.add("event-meta");

    const timeSpan = document.createElement("span");
    timeSpan.textContent = event.time;

    meta.appendChild(timeSpan);

    li.appendChild(text);
    li.appendChild(meta);
    list.appendChild(li);
  });
}

/* reminder card functions */

async function loadReminders() {
  const response = await fetch("/api/reminders", {
    method: "GET",
    cache: "no-store",
  });
  const reminders = await response.json();

  const trafficLight = getTrafficLightStatus(reminders);

  const trafficLightDot = document.getElementById("traffic-dot");
  trafficLightDot.classList.remove("red", "amber", "green");
  trafficLightDot.classList.add(trafficLight);

  const categoryFilter = document.getElementById("category-filter");
  const categoryToShow = categoryFilter.value;
  categoryFilter.classList.toggle("active", categoryToShow !== "All");

  const priorityFilter = document.getElementById("priority-filter");
  const priorityToShow = priorityFilter.value;
  priorityFilter.classList.toggle("active", priorityToShow !== "All");

  let remindersToShow = reminders;
  if (categoryToShow !== "All") {
    remindersToShow = remindersToShow.filter(
      (reminder) => reminder.category === categoryToShow,
    );
  }
  if (priorityToShow !== "All") {
    remindersToShow = remindersToShow.filter(
      (reminder) => reminder.priority === priorityToShow,
    );
  }

  const list = document.getElementById("reminders-list");
  list.innerHTML = "";

  if (remindersToShow.length === 0) {
    if (categoryToShow === "All") {
      list.innerHTML = "<p>Currently no reminders</p>";
      return;
    }
    list.innerHTML = `<p>Currently no reminders in ${categoryToShow}</p>`;
    return;
  }
  remindersToShow.forEach((reminder) => {
    const li = document.createElement("li");
    li.classList.add("list-item", "reminder-item");

    const text = document.createElement("span");
    text.classList.add("reminder-text");
    text.textContent = reminder.text;

    const meta = document.createElement("div");
    meta.classList.add("reminder-meta");

    const priority = document.createElement("span");
    const priorityValue = reminder.priority.trim().toLowerCase();
    const colorClass = priorityToColor[priorityValue];

    priority.textContent = priorityValue;
    priority.classList.add("reminder-priority");

    const dot = document.createElement("span");
    dot.classList.add("priority-dot", "dot", colorClass);

    const categorySpan = document.createElement("span");
    categorySpan.textContent = reminder.category;
    categorySpan.classList.add("reminder-category");

    const del = document.createElement("button");
    del.textContent = "delete";
    del.addEventListener("click", () => {
      deleteReminder(reminder.id);
    });

    const doneBtn = document.createElement("button");
    doneBtn.textContent = "✔";
    doneBtn.addEventListener("click", () => {
      toggleReminderDone(reminder.id);
    });

    meta.append(categorySpan);
    meta.append(priority);
    meta.append(dot);
    meta.append(doneBtn);

    li.appendChild(text);
    li.append(meta);
    li.appendChild(del);

    list.appendChild(li);
  });
}

async function addReminder() {
  const input = document.getElementById("reminder-input");
  const priorityInput = document.getElementById("priority-select");
  const categoryInput = document.getElementById("category-select");

  const text = input.value.trim();
  const priority = priorityInput.value;
  const category = categoryInput.value;
  const reminder = { text, priority, category, id: Date.now(), done: false };

  if (!text) {
    return;
  }
  await fetch("/api/reminders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(reminder),
  });

  input.value = "";

  await loadReminders();
}

async function deleteReminder(id) {
  const response = await fetch(`/api/reminders/${id}`, {
    method: "DELETE",
  });

  await loadReminders();
}
async function toggleReminderDone(id) {
  const response = await fetch(`/api/reminders/${id}`, {
    method: "PATCH",
  });

  await loadReminders();
}

/* weather card functions */
function loadWeatherForCurrentLocation() {
  if (!navigator.geolocation) {
    console.log("Geolocation not supported");

    loadWeather(53.5228, -1.1285);
    return;
  }
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;
      loadWeather(latitude, longitude);
    },
    (error) => {
      console.error("Location failed", error);
      loadWeather(53.5228, -1.1285);
    },
  );
}

async function loadWeather(latitude, longitude) {
  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code,wind_speed_10m,precipitation_probability&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Europe%2FLondon`;

  function getWeatherLabel(code) {
    if (code === 0) return "Clear sky";
    if (code === 1 || code === 2 || code === 3) return "Partly cloudy";
    if (code === 45 || code === 48) return "Fog";
    if (code === 51 || code === 53 || code === 55) return "Drizzle";
    if (code === 61 || code === 63 || code === 65) return "Rain";
    if (code === 71 || code === 73 || code === 75) return "Snow";
    if (code === 95) return "Thunderstorm";
    return "Unknown";
  }

  function getWindLabel(speed) {
    if (speed < 10) return "Calm";
    if (speed < 20) return "Light breeze";
    if (speed < 30) return "Breezy";
    if (speed < 50) return "Windy";
    return "Very windy";
  }

  try {
    const response = await fetch(weatherUrl);

    if (!response.ok) {
      throw new Error("Weather request failed: " + response.status);
    }

    if (!response.ok) {
      document.getElementById("weather-summary").textContent =
        "Weather temporarily unavailable";
      return;
    }

    const data = await response.json();
    console.log("weather data:", data);
    const rainChance = data.daily.precipitation_probability_max[0];
    function getPrecipitationEmoji(rainChance) {
      if (rainChance >= 70) {
        return "☔";
      } else if (rainChance >= 40) {
        return "💧";
      } else if (rainChance >= 20) {
        return "🌦️";
      } else {
        return "☀️";
      }
    }

    document.getElementById("weather-location").textContent = data.timezone;
    document.getElementById("weather-summary").textContent = getWeatherLabel(
      data.current.weather_code,
    );
    document.getElementById("weather-wind").textContent = getWindLabel(
      data.current.wind_speed_10m,
    );
    document.getElementById("precipitation").textContent =
      `${getPrecipitationEmoji(rainChance)} ${rainChance}%`;
    document.getElementById("weather-temp").textContent =
      data.current.temperature_2m + "°C";
    document.getElementById("weather-range").textContent =
      "High: " +
      data.daily.temperature_2m_max[0] +
      "°C" +
      " Low: " +
      data.daily.temperature_2m_min[0] +
      "°C";
  } catch (error) {
    console.error("full weather error:", error);
  }
}

/* start up area */
updateTime();
setInterval(updateTime, 1000);
loadReminders();
loadEvents();
loadWeatherForCurrentLocation();
setInterval(loadWeatherForCurrentLocation, 30 * 60 * 1000);

document
  .getElementById("add-reminder-btn")
  .addEventListener("click", addReminder);

document
  .getElementById("category-filter")
  .addEventListener("change", loadReminders);

document
  .getElementById("priority-filter")
  .addEventListener("change", loadReminders);

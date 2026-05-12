export function getWeatherLabel(code) {
  if (code === 0) return "Clear sky";
  if (code === 1 || code === 2 || code === 3) return "Partly cloudy";
  if (code === 45 || code === 48) return "Fog";
  if (code === 51 || code === 53 || code === 55) return "Drizzle";
  if (code === 61 || code === 63 || code === 65) return "Rain";
  if (code === 71 || code === 73 || code === 75) return "Snow";
  if (code === 95) return "Thunderstorm";
  return "Unknown";
}

export function getWindLabel(speed) {
  if (speed < 10) return "Calm";
  if (speed < 20) return "Light breeze";
  if (speed < 30) return "Breezy";
  if (speed < 50) return "Windy";
  return "Very windy";
}

export function getPrecipitationEmoji(rainChance) {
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

export function getRainChance(chance) {
  if (chance < 20) return "Dry";
  if (chance < 40) return "Slight chance of rain";
  if (chance < 70) return "Possible rain";
  if (chance <= 100) return "Likely rain";
}

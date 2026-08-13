const API_KEY =
  import.meta.env.VITE_OPENWEATHER_API_KEY ||
  'f44563e05b7d08b6d02269031ca6cca6'

const WEATHER_BASE_URL = 'https://api.openweathermap.org/data/2.5'
const GEO_BASE_URL = 'https://api.openweathermap.org/geo/1.0'

const DEFAULT_LOCATION = { lat: 27.6746, lon: 54.3429 }

function buildQuery(params) {
  return new URLSearchParams(
    Object.entries(params).filter(([, value]) => value != null)
  ).toString()
}

async function request(baseUrl, path, params) {
  const query = buildQuery({ ...params, appid: API_KEY })
  const res = await fetch(`${baseUrl}${path}?${query}`)
  if (!res.ok) throw new Error(`Weather API error: ${res.status}`)
  return res.json()
}

export async function fetchCurrentWeather(lat, lon, units = 'metric') {
  return request(WEATHER_BASE_URL, '/weather', {
    lat: lat ?? DEFAULT_LOCATION.lat,
    lon: lon ?? DEFAULT_LOCATION.lon,
    units,
    lang: 'fa'
  })
}

export async function fetchForecast(lat, lon, units = 'metric') {
  return request(WEATHER_BASE_URL, '/forecast', {
    lat: lat ?? DEFAULT_LOCATION.lat,
    lon: lon ?? DEFAULT_LOCATION.lon,
    units,
    lang: 'fa'
  })
}

export async function searchCities(query, limit = 5) {
  return request(GEO_BASE_URL, '/direct', { q: query, limit })
}

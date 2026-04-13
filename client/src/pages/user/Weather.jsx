import {
  CloudRain,
  Sun,
  Wind,
  Thermometer,
  Droplets,
  AlertTriangle
} from 'lucide-react'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import axios from 'axios'
const Weather = () => {
  const [weatherData, setWeatherData] = useState(null)
  const [weekWeatherData, setWeekWeatherData] = useState([])
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const latitude = position.coords.latitude.toFixed(4)
        const longitude = position.coords.longitude.toFixed(4)

        console.log('Lat:', latitude)
        console.log('Long:', longitude)

        // Build API URL WITH NO SPACES
        const api = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,rain,wind_speed_10m,weather_code&timezone=auto&daily=weather_code,temperature_2m_max,wind_speed_10m_max,sunset,sunrise`

        try {
          const response = await axios.get(api)
          console.log('API Data:', response.data)
          setWeatherData(response.data?.current)
          setWeekWeatherData(response.data?.daily?.temperature_2m_max)
          console.log(
            'Api Week 2 Days',
            response.data?.daily?.temperature_2m_max
          )
        } catch (err) {
          console.error('API Error:', err)
        }
      },
      (error) => {
        console.error('Geolocation Error:', error)
      }
    )
  }, [])

  return (
    <div className="p-6 space-y-6 pt-28 pb-20 px-6 md:px-20 max-w-5xl mx-auto">
      {/* Today Summary */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card title="Temperature" icon={<Thermometer />}>
          <h2 className="text-4xl font-bold">
            {weatherData?.temperature_2m}°C
          </h2>
          <p className="text-gray-500 text-sm">Feels like 31°C</p>
        </Card>

        <Card title="Humidity" icon={<Droplets />}>
          <h2 className="text-4xl font-bold">
            {weatherData?.relative_humidity_2m}%
          </h2>
          <p className="text-gray-500 text-sm">High humidity</p>
        </Card>

        <Card title="Rain Chance" icon={<CloudRain />}>
          <h2 className="text-4xl font-bold">64%</h2>
          <p className="text-gray-500 text-sm">Possible light rain</p>
        </Card>
      </motion.div>

      {/* Highlights */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <Highlight
          title="Wind Speed"
          value={weatherData?.wind_speed_10m + ' km/h'}
          icon={<Wind />}
        />
        <Highlight title="UV Index" value="5 (Moderate)" icon={<Sun />} />
        <Highlight title="Visibility" value="8 km" icon={<Sun />} />
        <Highlight title="Cloud Cover" value="78%" icon={<CloudRain />} />
      </motion.div>

      {/* 10 Day Forecast */}
      <div>
        <h2 className="text-xl font-semibold mb-2">7-Day Forecast</h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {forecastData.map((day) => (
            <ForecastCard key={day.day} {...day} />
          ))}
          {weekWeatherData.map((temp, index) => (
            <ForecastCard key={index} temp={temp} />
          ))}
        </div>
      </div>

      {/* Alerts */}
      {/* <div>
        <h2 className="text-xl font-semibold mb-2">Alerts</h2>
        <div className="bg-yellow-100 border border-yellow-300 p-4 rounded-xl flex gap-3 items-center">
          <AlertTriangle className="text-yellow-600" />
          <p className="text-yellow-700">
            Possible heavy rain tonight. Avoid pesticide spraying.
            {weatherData?.temperature_2m}
            {weekWeatherData}
          </p>
        </div>
      </div> */}
    </div>
  )
}

/* Reusable Components */
const Card = ({ title, icon, children }) => (
  <div className="bg-white dark:bg-black rounded-xl p-5 shadow-sm border border-gray-200 dark:border-gray-800">
    <div className="flex justify-between items-center mb-3">
      <p className="text-gray-500">{title}</p>
      <span className="text-purple-500">{icon}</span>
    </div>
    {children}
  </div>
)

const Highlight = ({ title, value, icon }) => (
  <div className="bg-white dark:bg-black p-4 rounded-xl border shadow-sm border-gray-200 dark:border-gray-800">
    <div className="flex items-center justify-between">
      <p className="text-gray-500 text-sm">{title}</p>
      <span className="text-purple-500">{icon}</span>
    </div>
    <h3 className="text-2xl font-bold mt-3">{value}</h3>
  </div>
)

const ForecastCard = ({ day, icon, temp, rain }) => (
  <div className="bg-white dark:bg-black p-4 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 text-center">
    <p className="font-semibold">{day}</p>
    <div className="text-purple-500 flex justify-center my-2">{icon}</div>
    <p className="text-xl font-bold">{temp}°C</p>
    <p className="text-gray-500 text-sm">{rain}% rain</p>
  </div>
)

const forecastData = [
  { day: 'Mon', icon: <Sun />, temp: 27, rain: 20 },
  { day: 'Tue', icon: <CloudRain />, temp: 25, rain: 60 },
  { day: 'Wed', icon: <CloudRain />, temp: 24, rain: 70 },
  { day: 'Thu', icon: <Sun />, temp: 28, rain: 10 },
  { day: 'Fri', icon: <Sun />, temp: 29, rain: 5 }
]

export default Weather

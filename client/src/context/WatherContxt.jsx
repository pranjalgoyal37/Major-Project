import axios from 'axios'
import { createContext, useContext, useEffect, useState } from 'react'
import toast from 'react-hot-toast'

const weatherContext = createContext()

const WeatherProvider = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true)
  const [weatherData, setWeatherData] = useState(null)

  const fetchWeather = async () => {
    setIsLoading(true)
    navigator.geolocation.getCurrentPosition(async (position) => {
      const latitude = position.coords.latitude.toFixed(4)
      const longitude = position.coords.longitude.toFixed(4)

      if (!latitude || !longitude) {
        toast.error('Location access is required for weather data.')
        setIsLoading(false)
        return
      }

      try {
        const api_path = `https://api.open-meteo.com/v1/forecast?
latitude=${latitude}
&longitude=${longitude}
&current=temperature_2m,relative_humidity_2m,rain,wind_speed_10m,weather_code
&daily=weather_code,temperature_2m_max,wind_speed_10m_max,sunset,sunrise,rain_sum
&timezone=auto`

        const res = await axios.get(api_path)
        const resData = {
          current: res.data.current,
          daily: res.data.daily
        }
        setWeatherData({
          current: res.data.current,
          daily: res.data.daily
        })

        console.log(res)
        return resData
      } catch (error) {
        toast.error(error?.response || 'Failed to fetch weather data.')
      } finally {
        setIsLoading(false)
      }
      ;() => {
        toast.error('Location permission denied.')
        setIsLoading(false)
      }
    })
  }

  return (
    <weatherContext.Provider value={{ fetchWeather, weatherData, isLoading }}>
      {children}
    </weatherContext.Provider>
  )
}

export const useWeather = () => useContext(weatherContext)

export default WeatherProvider

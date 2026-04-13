import Sidebar from '../components/UserDashboard/Sidebar'
import Navbar from '../components/UserDashboard/Navbar'
import WeatherToday from '../components/UserDashboard/WeatherToday'
import WeeklyForecast from '../components/UserDashboard/WeeklyForecast'
import ToolCard from '../components/UserDashboard/ToolCard'
import AnalyticsCard from '../components/UserDashboard/AnalyticsCard'
import ActivityItem from '../components/UserDashboard/ActivityItem'
import { useEffect, useState } from 'react'
import {
  Sprout,
  Droplets,
  Bug,
  CloudRain,
  MessageSquare,
  Activity
} from 'lucide-react'
import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeProvider'
import Footer from '../components/Home/Footer'
// import { useWeather } from '../context/WatherContxt'
const Dashboard = () => {
  const { dark } = useContext(ThemeContext)
  // const { fetchWeather } = useWeather()
  // const [WeatherData, setWeatherData] = useState(null)
  // useEffect(() => {
  //   ;async () => {
  //     const res = await fetchWeather()
  //     setWeatherData(res)
  //   }
  // }, [])
  return (
    <div className="p-10 mt-10 space-y-12 max-w-7xl mx-auto">
      <WeatherToday />
      <WeeklyForecast />

      <h2 className="text-3xl font-bold mt-8">Quick Tools</h2>

      <div cla ssName="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <ToolCard
          title="Crop Recommendation"
          desc="AI-powered crop suggestions"
          icon={Sprout}
          color="bg-green-100 dark:bg-green-900/40"
          path="/dashboard/crop-recommendation"
        />
        <ToolCard
          title="Fertilizer Suggestion"
          desc="Balanced nutrients guide"
          icon={Droplets}
          color="bg-blue-100 dark:bg-blue-900/40"
          path="/dashboard/fertilizer"
        />
        <ToolCard
          title="Disease Detection"
          desc="Upload leaf image & detect"
          icon={Bug}
          color="bg-red-100 dark:bg-red-900/40"
          path="/dashboard/disease"
        />
        <ToolCard
          title="Weather Forecast"
          desc="7-day advanced prediction"
          icon={CloudRain}
          color="bg-purple-100 dark:bg-purple-900/40"
          path="/dashboard/weather"
        />
        <ToolCard
          title="AI Chatbot"
          desc="Ask anything"
          icon={MessageSquare}
          color="bg-orange-100 dark:bg-orange-900/40"
          path="/dashboard/chatbot"
        />
        <ToolCard
          title="Farm Analytics"
          desc="Performance tracking"
          icon={Activity}
          color="bg-yellow-100 dark:bg-yellow-900/40"
          path="/dashboard/analytics"
        />
      </div>

      <AnalyticsCard />

      <h2 className="text-3xl font-bold mt-10">Recent Activity</h2>

      <div className="space-y-4">
        <ActivityItem
          icon={Sprout}
          color="bg-green-100 dark:bg-green-900/40"
          title="Crop Recommendation Done"
          desc="Wheat recommended"
          time="2h ago"
        />
        <ActivityItem
          icon={CloudRain}
          color="bg-blue-100 dark:bg-blue-900/40"
          title="Weather Alert"
          desc="Rain expected in 3 days"
          time="1d ago"
        />
      </div>
    </div>
  )
}

export default Dashboard

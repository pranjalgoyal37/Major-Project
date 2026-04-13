import Sidebar from '../components/UserDashboard/Sidebar'
import Navbar from '../components/UserDashboard/Navbar'
import WeatherToday from '../components/UserDashboard/WeatherToday'
import WeeklyForecast from '../components/UserDashboard/WeeklyForecast'
import ToolCard from '../components/UserDashboard/ToolCard'
import AnalyticsCard from '../components/UserDashboard/AnalyticsCard'
import ActivityItem from '../components/UserDashboard/ActivityItem'
import { useContext } from 'react'
import Footer from '../components/Home/Footer'
import { ThemeContext } from '../context/ThemeProvider'
import { Outlet } from 'react-router-dom'
const DashboardLayout = () => {
  const { dark } = useContext(ThemeContext)

  return (
    <div
      className={`min-h-screen flex transition-all duration-300 ${
        dark ? 'bg-[#0a0f0a] text-white' : 'bg-gray-50'
      }`}
    >
      {/* SideBar */}
      <Sidebar />

      <div className="ml-64 flex-1">
        <Navbar />
        <div className="p-10  space-y-12 max-w-7xl mx-auto">
          <Outlet />
        </div>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  )
}

export default DashboardLayout

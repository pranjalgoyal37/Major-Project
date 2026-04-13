import {
  Home,
  CloudSun,
  Sprout,
  Droplets,
  Bug,
  MessageSquare,
  BarChart3,
  Settings,
  LogOut
} from 'lucide-react'
import { NavLink, Link } from 'react-router-dom'
import { useContext } from 'react'
import { ThemeContext } from '../../context/ThemeProvider'
import { useAuth } from '../../context/AuthProvider'
const Sidebar = () => {
  const { dark } = useContext(ThemeContext)
  const { logout } = useAuth()
  return (
    <aside
      className={`w-64 h-screen fixed top-0 left-0 z-30 p-6 border-r transition-all duration-300 ${
        dark
          ? 'bg-[#0d140e]/70 backdrop-blur-xl border-white/10'
          : 'bg-white/70 backdrop-blur-xl border-green-100'
      }`}
    >
      <h1
        className={`text-3xl font-extrabold mb-10 cursor-pointer ${
          dark ? 'text-green-300' : 'text-green-700'
        }`}
      >
        <Link to="/dashboard"> 🌱 AgriSense</Link>
      </h1>

      <nav className="space-y-3">
        {[
          { name: 'Dashboard', path: '/dashboard', icon: Home },
          { name: 'Weather', path: '/dashboard/weather', icon: CloudSun },
          {
            name: 'Crop Recommendation',
            path: 'crop',
            icon: Sprout
          },
          { name: 'Fertilizer', path: '/dashboard/fertilizer', icon: Droplets },
          { name: 'Disease Detection', path: '/dashboard/disease', icon: Bug },
          { name: 'Chatbot', path: '/dashboard/chatbot', icon: MessageSquare },
          { name: 'Analytics', path: '/dashboard/analytics', icon: BarChart3 }
        ].map((item, i) => (
          <NavLink
            key={i}
            to={item.path}
            end
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-xl font-medium transition-all ${
                isActive
                  ? dark
                    ? 'bg-green-900/40 text-green-300'
                    : 'bg-green-100 text-green-700'
                  : dark
                  ? 'hover:bg-white/10'
                  : 'hover:bg-green-50'
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="absolute bottom-6 left-6 right-6 space-y-3">
        <div
          className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer ${
            dark ? 'hover:bg-white/10' : 'hover:bg-green-50'
          }`}
        >
          <Settings className="w-5 h-5" /> Settings
        </div>
        {/* logout */}
        <div
          onClick={logout}
          className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer ${
            dark ? 'hover:bg-white/10' : 'hover:bg-green-50'
          }`}
        >
          <LogOut className="w-5 h-5" /> Logout
        </div>
      </div>
    </aside>
  )
}

export default Sidebar

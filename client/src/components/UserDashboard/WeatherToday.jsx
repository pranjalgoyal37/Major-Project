import { Sun, Wind, Droplets, CloudRain, Sunrise, Sunset } from 'lucide-react'
import { useContext } from 'react'
import { ThemeContext } from '../../context/ThemeProvider'
import { motion } from 'framer-motion'

const WeatherToday = () => {
  const { dark } = useContext(ThemeContext)
  // console.log(WeatherToday)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`rounded-3xl p-8 shadow-xl relative overflow-hidden transition ${
        dark
          ? 'bg-gradient-to-br from-green-900/50 to-emerald-800/30 border border-white/10'
          : 'bg-gradient-to-br from-green-100 to-emerald-200 border border-green-100'
      }`}
    >
      <h3
        className={`text-2xl font-semibold ${
          dark ? 'text-green-300' : 'text-green-800'
        }`}
      >
        Today’s Weather
      </h3>

      <div className="flex justify-between items-center mt-6">
        <div>
          <p className="text-6xl font-extrabold">{'29°C'}</p>
          <p className="opacity-80 text-lg">New Delhi, India</p>
        </div>
        <Sun className="w-20 h-20 text-yellow-300 animate-pulse" />
      </div>

      <div className="grid grid-cols-3 gap-6 mt-8">
        {[Wind, Droplets, CloudRain].map((Icon, i) => (
          <div
            key={i}
            className={`p-4 rounded-2xl text-center shadow ${
              dark ? 'bg-white/10' : 'bg-white'
            }`}
          >
            <Icon className="mx-auto text-green-500" />
            <p className="mt-1 font-semibold">
              {i === 0 && '12 km/h'}
              {i === 1 && '60%'}
              {i === 2 && '10%'}
            </p>
          </div>
        ))}
      </div>

      <div
        className={`flex justify-between mt-6 pt-4 border-t ${
          dark ? 'border-white/10' : 'border-green-200'
        }`}
      >
        <div className="flex items-center gap-2 opacity-80">
          <Sunrise /> 6:44 AM
        </div>
        <div className="flex items-center gap-2 opacity-80">
          <Sunset /> 5:28 PM
        </div>
      </div>
    </motion.div>
  )
}

export default WeatherToday

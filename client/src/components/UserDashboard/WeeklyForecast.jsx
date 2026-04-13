import { Sun, CloudSun, CloudRain } from 'lucide-react'
import { useContext } from 'react'
import { ThemeContext } from '../../context/ThemeProvider'
import { motion } from 'framer-motion'

const data = [
  ['Mon', Sun, 32, 23],
  ['Tue', CloudSun, 31, 22],
  ['Wed', CloudRain, 28, 21],
  ['Thu', Sun, 33, 24],
  ['Fri', CloudSun, 30, 22],
  ['Sat', CloudRain, 29, 21],
  ['Sun', Sun, 34, 25]
]

const WeeklyForecast = () => {
  const { dark } = useContext(ThemeContext)

  return (
    <div className="grid grid-cols-2 md:grid-cols-7 gap-4 mt-10">
      {data.map(([day, Icon, max, min], i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className={`p-5 rounded-2xl text-center shadow-md transition ${
            dark
              ? 'bg-white/5 border border-white/10 hover:bg-white/10'
              : 'bg-white border border-green-100 hover:shadow-xl'
          }`}
        >
          <p className="font-semibold">{day}</p>
          <Icon className="w-10 h-10 mx-auto text-green-500" />
          <p className="mt-1 text-sm">
            {max}° / {min}°
          </p>
        </motion.div>
      ))}
    </div>
  )
}

export default WeeklyForecast

import { motion } from 'framer-motion'
import { useContext } from 'react'
import { ThemeContext } from '../../context/ThemeProvider'

const ActivityItem = ({ icon: Icon, title, desc, time, color }) => {
  const { dark } = useContext(ThemeContext)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className={`flex items-center gap-4 p-5 rounded-2xl shadow-lg border transition ${
        dark ? 'bg-white/5 border-white/10' : 'bg-white border-green-100'
      }`}
    >
      <div
        className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center`}
      >
        <Icon className="w-6 h-6" />
      </div>

      <div className="flex-1">
        <p className="font-semibold">{title}</p>
        <p className="text-sm opacity-70">{desc}</p>
      </div>

      <span className="text-sm opacity-50">{time}</span>
    </motion.div>
  )
}

export default ActivityItem

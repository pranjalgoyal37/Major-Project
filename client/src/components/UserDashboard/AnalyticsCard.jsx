import { useContext } from 'react'
import { ThemeContext } from '../../context/ThemeProvider'
import { Activity } from 'lucide-react'
import { motion } from 'framer-motion'

const AnalyticsCard = () => {
  const { dark } = useContext(ThemeContext)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`p-8 rounded-3xl shadow-xl border mt-12 transition ${
        dark ? 'bg-white/5 border-white/10' : 'bg-white border-green-100'
      }`}
    >
      <h3 className="flex items-center gap-3 text-xl font-semibold">
        <Activity className="text-green-500" /> Farm Analytics
      </h3>

      <div className="grid grid-cols-3 gap-6 mt-6">
        <div className="p-4 bg-green-100 rounded-xl dark:bg-green-900/40">
          <p className="text-sm opacity-70">Soil Moisture</p>
          <p className="text-3xl font-bold mt-1">78%</p>
        </div>

        <div className="p-4 bg-blue-100 rounded-xl dark:bg-blue-900/40">
          <p className="text-sm opacity-70">Weekly Rainfall</p>
          <p className="text-3xl font-bold mt-1">12mm</p>
        </div>

        <div className="p-4 bg-yellow-100 rounded-xl dark:bg-yellow-900/40">
          <p className="text-sm opacity-70">Crop Health</p>
          <p className="text-3xl font-bold mt-1">Good</p>
        </div>
      </div>
    </motion.div>
  )
}

export default AnalyticsCard

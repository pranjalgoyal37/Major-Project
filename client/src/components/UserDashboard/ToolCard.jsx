import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { ThemeContext } from '../../context/ThemeProvider'

const ToolCard = ({ title, desc, icon: Icon, color, path }) => {
  const { dark } = useContext(ThemeContext)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <Link to={path}>
        <div
          className={`p-6 rounded-2xl shadow-lg border transition hover:shadow-2xl hover:scale-[1.02] ${
            dark ? 'bg-white/5 border-white/10' : 'bg-white border-green-100'
          }`}
        >
          <div
            className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center`}
          >
            <Icon className="w-8 h-8 text-gray-700" />
          </div>

          <h3 className="font-semibold text-lg mt-4">{title}</h3>
          <p className="text-sm opacity-80 mt-1">{desc}</p>
        </div>
      </Link>
    </motion.div>
  )
}

export default ToolCard

import { use, useContext } from 'react'
import { ThemeContext } from '../../context/ThemeProvider'
import { useAuth } from '../../context/AuthProvider'
const Navbar = () => {
  const { user } = useAuth()
  const { dark } = useContext(ThemeContext)

  return (
    <header
      className={`h-20 fixed left-64 right-0 top-0 px-10 flex items-center justify-between shadow-lg z-20 border-b transition-all duration-300 ${
        dark
          ? 'bg-[#0e150f]/60 backdrop-blur-xl border-white/10'
          : 'bg-white/70 backdrop-blur-xl border-green-100'
      }`}
    >
      <h2
        className={`text-2xl font-bold ${
          dark ? 'text-green-300' : 'text-green-700'
        }`}
      >
        Dashboard
      </h2>

      <img
        src={user?.profile_url || '/default-profile.png'}
        className="w-12 h-12 rounded-full border-2 border-green-400"
      />
    </header>
  )
}

export default Navbar

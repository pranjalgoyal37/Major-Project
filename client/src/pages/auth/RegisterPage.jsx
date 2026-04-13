import { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Lock, User, Leaf, Eye, EyeOff } from 'lucide-react'
import { ThemeContext } from '../../context/ThemeProvider'
import { axiosInstance } from '../../utils/axiosInstance'
import { API_PATH } from '../../utils/apiPath'
import toast from 'react-hot-toast'
const Register = () => {
  const { dark } = useContext(ThemeContext)
  const navigate = useNavigate()

  const [form, setForm] = useState({
    fullName: 'pranjal',
    email: 'farmer@gmail.com',
    password: 'Pranjal@123'
  })
  const [showPassword, setShowPassword] = useState(true)

  const [loading, setLoading] = useState(false)

  const handleRegister = async (e) => {
    e.preventDefault()
    setLoading(true)
    console.log(form)

    setTimeout(() => {
      setLoading(false)
    }, 1000)
    try {
      await axiosInstance.post(API_PATH.AUTH.REGISTER, form)

      toast.success('Registration successful! Please verify your email.')
      navigate('/login', { state: { email: form.email } })
    } catch (err) {
      console.log(err)
      toast.error(
        err.response?.data?.detail?.message ||
          'Registration failed. Please try again.'
      )
    } finally {
      setLoading(false)
    }

    // navigate('/verify-email', { state: { email: form.email } })
  }

  return (
    <div
      className={`min-h-screen flex items-center justify-center px-6 py-10 relative
      ${
        dark
          ? 'bg-[#0a0f0a] text-white'
          : 'bg-gradient-to-br from-green-50 to-emerald-100'
      }`}
    >
      {/* Soft background circles */}
      <div className="absolute w-72 h-72 rounded-full bg-green-300/20 blur-3xl top-10 left-10"></div>
      <div className="absolute w-72 h-72 rounded-full bg-green-400/20 blur-3xl bottom-10 right-10"></div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className={`w-full max-w-md p-10 rounded-2xl backdrop-blur-xl shadow-2xl border
        ${dark ? 'bg-white/5 border-white/10' : 'bg-white border-green-200'}`}
      >
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 rounded-2xl bg-green-600 flex items-center justify-center">
            <Leaf className="w-8 h-8 text-white" />
          </div>
        </div>

        <h2 className="text-3xl font-bold text-center text-green-700 mb-2">
          Create an Account
        </h2>

        <form onSubmit={handleRegister} className="space-y-5 mt-4">
          {/* Name */}
          <div>
            <label className="font-semibold text-green-700">Full Name</label>
            <div className="relative mt-1">
              <User className="absolute left-3 top-3 w-5 h-5 text-green-600" />
              <input
                value={form.fullName}
                type="text"
                required
                placeholder="John Doe"
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                className={`w-full p-3 pl-11 rounded-lg border focus:ring-2 
                ${
                  dark
                    ? 'bg-white/10 border-white/20'
                    : 'bg-white border-green-300'
                }`}
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="font-semibold text-green-700">Email</label>
            <div className="relative mt-1">
              <Mail className="absolute left-3 top-3 w-5 h-5 text-green-600" />
              <input
                value={form.email}
                type="email"
                required
                placeholder="farmer@example.com"
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={`w-full p-3 pl-11 rounded-lg border focus:ring-2 
                ${
                  dark
                    ? 'bg-white/10 border-white/20'
                    : 'bg-white border-green-300'
                }`}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="font-semibold text-green-700">Password</label>
            <div className="relative mt-1">
              <Lock className="absolute left-3 top-3 w-5 h-5 text-green-600" />
              <input
                value={form.password}
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="Create a password"
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className={`w-full p-3 pl-11 rounded-lg border focus:ring-2 
                ${
                  dark
                    ? 'bg-white/10 border-white/20'
                    : 'bg-white border-green-300'
                }`}
              />
              {showPassword ? (
                <EyeOff
                  className="absolute right-3 top-3 w-5 h-5 text-green-600 cursor-pointer"
                  onClick={() => setShowPassword(false)}
                />
              ) : (
                <Eye
                  className="absolute right-3 top-3 w-5 h-5 text-green-600 cursor-pointer"
                  onClick={() => setShowPassword(true)}
                />
              )}
            </div>
          </div>

          <button className="w-full p-3 rounded-xl bg-green-600 text-white font-bold hover:bg-green-700 transition">
            {loading ? 'Creating...' : 'Register'}
          </button>

          <p className="text-center text-sm text-green-700 mt-2">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold hover:underline">
              Login
            </Link>
          </p>
        </form>
      </motion.div>
    </div>
  )
}

export default Register

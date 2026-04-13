import { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Lock, Leaf, Eye, EyeOff } from 'lucide-react'
import { ThemeContext } from '../../context/ThemeProvider'
import { API_PATH } from '../../utils/apiPath'
import { axiosInstance } from '../../utils/axiosInstance'
import { useAuth } from '../../context/AuthProvider'
import toast from 'react-hot-toast'
const LoginPage = () => {
  const { dark } = useContext(ThemeContext)
  const { login } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('farmer@gmail.com')
  const [password, setPassword] = useState('Pranjal@123')
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(true)

  const handleLogin = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      setIsLoading(true)

      const res = await axiosInstance.post(API_PATH.AUTH.LOGIN, {
        email,
        password
      })
      console.log(res.data)

      // Extract properly from backend response
      const { tokens, user } = res.data
      console.log(tokens)

      // Send to context in your expected format
      login(tokens, user)

      toast.success('Login successful!')
      navigate('/dashboard')
    } catch (err) {
      console.log('LOGIN ERROR:', err)
      toast.error(err?.response?.data?.message || 'Login failed!')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div
      className={`min-h-screen flex items-center justify-center px-6 py-10 relative overflow-hidden
      ${
        dark
          ? 'bg-[#0a0f0a] text-white'
          : 'bg-gradient-to-br from-green-50 to-emerald-100'
      }`}
    >
      {/* Soft background circles */}
      <div className="absolute w-72 h-72 rounded-full bg-green-300/20 blur-3xl top-10 left-10"></div>
      <div className="absolute w-72 h-72 rounded-full bg-green-400/20 blur-3xl bottom-10 right-10"></div>

      {/* LOGIN CARD */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={`w-full max-w-md backdrop-blur-xl p-10 rounded-2xl shadow-2xl relative z-10 border
        ${dark ? 'bg-white/5 border-white/10' : 'bg-white border-green-200'}`}
      >
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-green-600 flex items-center justify-center shadow-lg">
            <Leaf className="text-white w-8 h-8" />
          </div>
        </div>

        <h1 className="text-4xl font-extrabold text-center text-green-700 mb-1">
          Welcome Back
        </h1>
        <p className="text-center text-green-600 mb-6 text-sm">
          Login to your farming dashboard
        </p>

        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email */}
          <div>
            <label className="font-semibold text-green-700">Email</label>
            <div className="relative mt-1">
              <Mail className="absolute left-3 top-3 w-5 h-5 text-green-600" />
              <input
                type="email"
                placeholder="farmer@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className={`w-full p-3 pl-11 rounded-lg border outline-none focus:ring-2 
                ${
                  dark
                    ? 'bg-white/10 border-white/20 focus:ring-green-400'
                    : 'bg-white border-green-300 focus:ring-green-600'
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
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className={`w-full p-3 pl-11 rounded-lg border outline-none focus:ring-2 
                ${
                  dark
                    ? 'bg-white/10 border-white/20 focus:ring-green-400'
                    : 'bg-white border-green-300 focus:ring-green-600'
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

          {/* Login Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full p-3 rounded-xl bg-gradient-to-r from-green-600 to-green-700
            hover:from-green-700 hover:to-green-800 text-white font-bold shadow-md hover:shadow-xl transition"
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </button>

          {/* Forgot Password */}
          <div className="flex justify-end -mt-2">
            <Link
              to="/forgot-password"
              className="text-sm text-green-700 hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          {/* Divider */}
          <div className="my-4 border-t border-green-300"></div>

          {/* Register Link */}
          <p className="text-center text-sm text-green-700">
            Don’t have an account?{' '}
            <Link to="/register" className="font-semibold hover:underline">
              Register here
            </Link>
          </p>
        </form>
      </motion.div>
    </div>
  )
}

export default LoginPage

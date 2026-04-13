import { useState, useContext } from 'react'
import { motion } from 'framer-motion'
import { Mail, Leaf } from 'lucide-react'
import { ThemeContext } from '../../context/ThemeProvider'
import { axiosInstance } from '../../utils/axiosInstance'
import { API_PATH } from '../../utils/apiPath'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
const ForgotPassword = () => {
  const { dark } = useContext(ThemeContext)
  const [email, setEmail] = useState('farmer@gmail.com')
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  const handleSend = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    try {
      const res = await axiosInstance.post(API_PATH.AUTH.FORGOT_PASSWORD, {
        email
      })
      toast.success(res.data?.message)
      navigate('/verify-email', { state: { email } })
    } catch (err) {
      toast.error(err.response?.data?.detail?.message || 'Something went wrong')
      console.log(err.response?.data)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div
      className={`min-h-screen flex items-center justify-center px-6 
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
        <div className="flex justify-center mb-3">
          <Leaf className="w-10 h-10 text-green-700" />
        </div>

        <h2 className="text-3xl font-bold text-center text-green-700">
          Forgot your Password?
        </h2>

        <p className="text-center text-green-600 mt-2 mb-6">
          Enter your email to receive reset instructions.
        </p>

        <form onSubmit={handleSend} className="space-y-5">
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

          <button className="w-full p-3 rounded-xl bg-green-600 text-white font-bold hover:bg-green-700 transition">
            {isLoading ? 'Send Reset Email...' : 'Send Reset Email'}
          </button>
        </form>
      </motion.div>
    </div>
  )
}

export default ForgotPassword

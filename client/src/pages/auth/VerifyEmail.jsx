import { useLocation, useNavigate } from 'react-router-dom'
import { useState, useContext } from 'react'
import { motion } from 'framer-motion'
import { MailCheck, Leaf } from 'lucide-react'
import { axiosInstance } from '../../utils/axiosInstance'
import { API_PATH } from '../../utils/apiPath'
import { ThemeContext } from '../../context/ThemeProvider'
import toast from 'react-hot-toast'
const VerifyEmail = () => {
  const { dark } = useContext(ThemeContext)
  const [otp, setOtp] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const location = useLocation()
  const email = location.state?.email
  const navigate = useNavigate()

  const handleVerify = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    try {
      await axiosInstance.post(API_PATH.AUTH.VERIFY_OTP, { email, otp })
      toast.success('Email verified successfully')
    } catch (err) {
      console.log(err.response)

      toast.error(err.response?.data?.detail?.message || 'Something went wrong')
      return
    } finally {
      setIsLoading(false)
    }

    navigate('/reset-password', { state: { email } })
  }

  return (
    <div
      className={`min-h-screen flex items-center justify-center px-6 
      ${
        dark ? 'bg-[#0a0f0a]' : 'bg-gradient-to-br from-green-50 to-emerald-100'
      }`}
    >
      {/* Soft background circles */}
      <div className="absolute w-72 h-72 rounded-full bg-green-300/20 blur-3xl top-10 left-10"></div>
      <div className="absolute w-72 h-72 rounded-full bg-green-400/20 blur-3xl bottom-10 right-10"></div>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className={`w-full max-w-md p-10 rounded-2xl shadow-xl border backdrop-blur-xl
        ${dark ? 'bg-white/5 border-white/10' : 'bg-white border-green-200'}`}
      >
        <div className="flex justify-center mb-4">
          <MailCheck className="w-12 h-12 text-green-700" />
        </div>

        <h2 className="text-3xl font-bold text-center text-green-700">
          Verify Your Email
        </h2>

        <p className="text-center text-green-600 mt-2 mb-6">
          Enter the 6-digit code sent to <b>{email}</b>
        </p>

        <form onSubmit={handleVerify} className="space-y-5">
          <input
            value={otp}
            type="text"
            maxLength={6}
            required
            placeholder="Enter OTP"
            onChange={(e) => setOtp(e.target.value)}
            className={`w-full p-3 text-center text-xl tracking-widest rounded-lg border outline-none focus:ring-2 
            ${
              dark
                ? 'bg-white/10 text-white border-white/20 focus:ring-green-400'
                : 'bg-white border-green-300 focus:ring-green-600'
            }`}
          />

          <button className="w-full p-3 rounded-xl bg-green-600 text-white font-bold hover:bg-green-700 transition">
            {isLoading ? 'VerifyEmail...' : 'Verify Email'}
          </button>
        </form>
      </motion.div>
    </div>
  )
}

export default VerifyEmail

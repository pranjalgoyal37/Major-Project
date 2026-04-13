import { useContext, useState } from 'react'
import { motion } from 'framer-motion'
import { Lock, Eye, EyeOff } from 'lucide-react'
import { ThemeContext } from '../../context/ThemeProvider'
import { axiosInstance } from '../../utils/axiosInstance'
import { API_PATH } from '../../utils/apiPath'
import { useNavigate, useLocation } from 'react-router-dom'
import toast from 'react-hot-toast'

const ResetPassword = () => {
  const { dark } = useContext(ThemeContext)
  const [password, setPassword] = useState('')
  const navigate = useNavigate()
  const email = useLocation().state?.email
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const handleReset = async (e) => {
    setIsLoading(true)
    e.preventDefault()
    try {
      await axiosInstance.post(API_PATH.AUTH.RESET_PASSWORD, {
        email,
        password
      })
      toast.success('Password reset successfully')
      navigate('/login')
    } catch (error) {
      toast.error(
        error.response?.data?.detail?.message || 'Something went wrong'
      )
      console.log(error.response?.data)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div
      className={`min-h-screen flex items-center justify-center px-6
      ${dark ? 'bg-[#0a0f0a] text-white' : 'bg-green-50'}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className={`max-w-md w-full p-10 rounded-2xl backdrop-blur-xl border shadow-xl
        ${dark ? 'bg-white/5 border-white/10' : 'bg-white border-green-200'}`}
      >
        <div className="flex justify-center mb-4">
          <Lock className="w-12 h-12 text-green-700" />
        </div>

        <h2 className="text-3xl font-bold text-center text-green-700">
          Reset Your Password
        </h2>

        <form onSubmit={handleReset} className="mt-6 space-y-4">
          <div className="relative mt-1 flex items-center ">
            <Lock className="absolute w-5 h-5 text-green-600 ml-3" />

            <input
              type={showPassword ? 'text' : 'password'}
              required
              placeholder="Enter new password"
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full p-3 pl-11 rounded-lg border outline-none focus:ring-2 
                ${
                  dark
                    ? 'bg-white/10 border-white/20 focus:ring-green-400'
                    : 'bg-white border-green-300 focus:ring-green-600'
                }`}
            />
            {showPassword ? (
              <EyeOff
                className="w-5 h-5 text-green-600 absolute right-3 cursor-pointer"
                onClick={() => setShowPassword(false)}
              />
            ) : (
              <Eye
                className="w-5 h-5 text-green-600 absolute right-3 cursor-pointer"
                onClick={() => setShowPassword(true)}
              />
            )}
          </div>

          <button className="w-full p-3 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition">
            {isLoading ? 'Reset Password...' : 'Reset Password'}
          </button>
        </form>
      </motion.div>
    </div>
  )
}

export default ResetPassword

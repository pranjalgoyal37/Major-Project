import { useState, useContext } from 'react'
import { motion } from 'framer-motion'
import { ThemeContext } from '../../context/ThemeProvider'
import { axiosInstance } from '../../utils/axiosInstance'
import { API_PATH } from '../../utils/apiPath'

const Crop = () => {
  const { dark } = useContext(ThemeContext)

  const [formData, setFormData] = useState({
    nitrogen: '',
    phosphorus: '',
    potassium: '',
    temperature: '',
    ph: '',
    rainfall: '',
    humidity: ''
  })

  const [result, setResult] = useState(null)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    console.log('Form Data:', formData)

    try {
      const formReqData = {
        N: Number(formData.nitrogen),
        P: Number(formData.phosphorus),
        K: Number(formData.potassium),
        temperature: Number(formData.temperature),
        ph: Number(formData.ph),
        rainfall: Number(formData.rainfall),
        humidity: Number(formData.humidity)
      }

      const res = await axiosInstance.post(
        API_PATH.CROP_PREDICTION,
        formReqData
      )

      const data = res?.data

      setResult({
        crop: data?.crop_name,
        confidence: data?.confidence,
        reason: `Based on soil nutrients, pH, and rainfall — ${data?.crop_name} is most suitable.`
      })
    } catch (err) {
      console.log(err.response?.data?.message)
    }
  }

  return (
    <div
      className={`min-h-screen transition-all duration-500 ${
        dark ? 'bg-[#0a0f0a] text-white' : 'bg-gray-50 text-gray-900'
      }`}
    >
      <div className="pt-28 pb-20 px-6 md:px-20 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={`p-10 rounded-3xl shadow-xl border backdrop-blur-xl ${
            dark ? 'bg-white/5 border-white/10' : 'bg-white border-green-100'
          }`}
        >
          <h2
            className={`text-2xl font-bold mb-6 ${
              dark ? 'text-green-300' : 'text-green-700'
            }`}
          >
            Enter Soil & Weather Details
          </h2>

          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
            {[
              ['nitrogen', 'Nitrogen (N)'],
              ['phosphorus', 'Phosphorus (P)'],
              ['potassium', 'Potassium (K)'],
              ['ph', 'Soil pH Value'],
              ['rainfall', 'Rainfall (mm)'],
              ['temperature', 'Temperature (°C)'],
              ['humidity', 'humidity']
            ].map(([name, label]) => (
              <div key={name}>
                <label
                  className={`block mb-2 font-semibold ${
                    dark ? 'text-gray-300' : 'text-gray-700'
                  }`}
                >
                  {label}
                </label>

                <input
                  type="number"
                  name={name}
                  value={formData[name]}
                  onChange={handleChange}
                  className={`w-full p-4 rounded-xl border outline-none transition ${
                    dark
                      ? 'bg-white/10 border-white/20 focus:border-green-400'
                      : 'bg-white border-green-200 focus:border-green-500'
                  }`}
                  placeholder={`Enter ${label}`}
                  required
                />
              </div>
            ))}

            <div className="md:col-span-2 flex justify-center mt-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                type="submit"
                className="px-10 py-4 bg-green-600 text-white rounded-xl font-semibold shadow-lg hover:bg-green-700 transition"
              >
                Get Recommendation
              </motion.button>
            </div>
          </form>
        </motion.div>

        {result && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={`mt-12 p-10 rounded-3xl shadow-xl border ${
              dark ? 'bg-white/5 border-white/10' : 'bg-white border-green-100'
            }`}
          >
            <h2
              className={`text-3xl font-bold mb-4 ${
                dark ? 'text-green-300' : 'text-green-700'
              }`}
            >
              🌱 Recommended Crop: {result.crop}
            </h2>

            <p className="text-lg opacity-90 mb-2">
              <strong>Confidence:</strong> {result.confidence}
            </p>

            <p className="opacity-80 text-base">{result.reason}</p>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default Crop

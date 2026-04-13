import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeProvider.jsx'
import AuthProvider from './context/AuthProvider'
import WeatherProvider from './context/WatherContxt.jsx'

createRoot(document.getElementById('root')).render(
  <ThemeProvider>
    <AuthProvider>
      <BrowserRouter>
        <WeatherProvider>
          <App />
        </WeatherProvider>
      </BrowserRouter>
    </AuthProvider>
  </ThemeProvider>
)

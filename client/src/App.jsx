<<<<<<< HEAD
import ForgotPassword from "./pages/auth/ForgotPassword";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Contact from "./components/Home/contatct";
import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import CropRecommendation from "./pages/CropRecommendation";
import PrivateRoutes from "./routes/PrivateRoutes";
import AuthProvider from "./context/AuthProvider";
import LanguageProvider from "./context/LanguageProvider";

import { Toaster } from "react-hot-toast";

import FertilizerGuide from "./pages/FertilizerGuide";
import Weather from "./pages/Weather";

function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 3000,
            style: {
              background: "#fff",
              color: "#333",
            },
          }}
        />
        <Routes>
          {/* public Routes */}
          <Route path="/" element={<Home />}></Route>
          <Route path="/login" element={<Login />}></Route>
          <Route path="/Register" element={<Register />}></Route>
          <Route path="/forget" element={<ForgotPassword />}></Route>

          {/* private Route */}
          <Route element={<PrivateRoutes allowedRoles={["admin", "farmer"]} />}>
            <Route path="/dashboard" element={<Dashboard />}></Route>
            <Route path="/crop-recommendation" element={<CropRecommendation />}></Route>
            <Route path="/fertilizer" element={<FertilizerGuide />}></Route>
            <Route path="/weather" element={<Weather />}></Route>
            <Route path="/contact" element={<Contact />}></Route>
          </Route>
        </Routes>
      </LanguageProvider>
    </AuthProvider>
  );
=======
import ForgotPassword from './pages/auth/ForgotPassword'
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'
import Contact from './components/Home/contatct'
import HomePage from './pages/HomePage'
import { Routes, Route } from 'react-router-dom'
import Dashboard from './layouts/Home'
import PrivateRoutes from './routes/PrivateRoutes'
import VerifyEmail from './pages/auth/VerifyEmail'
import ResetPassword from './pages/auth/ResetPassword'
import { Toaster } from 'react-hot-toast'
import Crop from './pages/user/Crop'
import Chatbot from './pages/user/Chatbot'
import Disease from './pages/user/Disease'
import Fertilizer from './pages/user/Fertilizer'

import Whether from './pages/user/Weather'
import DashboardLayout from './layouts/DashboardLayout'
import Home from './layouts/Home'
import Analytics from './pages/user/Analytics'
import WeatherProvider from './context/WatherContxt'
function App() {
  return (
    <>
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#fff',
            color: '#333',
            borderRadius: '10px',
            padding: '10px 16px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
          },
          // 🔥 Animation (slide + fade)
          animation: {
            enter: 'toast-slide-in-right',
            exit: 'toast-slide-out-right'
          }
        }}
      />

      <Routes>
        {/* public Routes */}
        <Route path="/" element={<HomePage />}></Route>
        <Route path="/login" element={<LoginPage />}></Route>
        <Route path="/register" element={<RegisterPage />}></Route>
        <Route path="/forgot-password" element={<ForgotPassword />}></Route>
        <Route path="/verify-email" element={<VerifyEmail />}></Route>
        <Route path="/reset-password" element={<ResetPassword />}></Route>

        {/* private Route */}

        <Route element={<PrivateRoutes allowedRoles={['admin']} />}>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Home />} />
            <Route path="crop" element={<Crop />} />
            <Route path="weather" element={<Whether />} />
            <Route path="fertilizer" element={<Fertilizer />} />
            <Route path="disease" element={<Disease />} />
            <Route path="chatbot" element={<Chatbot />} />
            <Route path="analytics" element={<Analytics />} />
          </Route>
        </Route>
      </Routes>
    </>
  )
>>>>>>> a4eae5b (feat: Add crop recomdendation model and weather forcasting)
}

export default App

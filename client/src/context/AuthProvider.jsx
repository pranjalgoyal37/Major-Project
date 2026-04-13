<<<<<<< HEAD
import { createContext, useContext, useState } from "react";
=======
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { axiosInstance } from '../utils/axiosInstance'
import { API_PATH } from '../utils/apiPath'
>>>>>>> a4eae5b (feat: Add crop recomdendation model and weather forcasting)

const AuthContext = createContext()

const AuthProvider = ({ children }) => {
  // 1) INIT TOKEN FROM LOCAL STORAGE
  const [tokens, setTokens] = useState(() => ({
    access_token: localStorage.getItem('access_token') || null,
    refresh_token: localStorage.getItem('refresh_token') || null
  }))

  // USER STATE
  const [user, setUser] = useState(null)

  // LOADING AUTH STATE
  const [loading, setLoading] = useState(true)

  // DERIVED STATE
  const isAuthenticated = useMemo(
    () => !!tokens.access_token,
    [tokens.access_token]
  )

  // 2) SYNC TOKENS TO LOCALSTORAGE
  useEffect(() => {
    if (tokens.access_token) {
      localStorage.setItem('access_token', tokens.access_token)
    } else {
      localStorage.removeItem('access_token')
    }

    if (tokens.refresh_token) {
      localStorage.setItem('refresh_token', tokens.refresh_token)
    } else {
      localStorage.removeItem('refresh_token')
    }
  }, [tokens])

  // 3) SET TOKEN TO AXIOS HEADERS FOR AUTH REQUESTS
  useEffect(() => {
    const interceptor = axiosInstance.interceptors.request.use((config) => {
      if (tokens.access_token) {
        config.headers.Authorization = `Bearer ${tokens.access_token}`
      }
      return config
    })

    return () => axiosInstance.interceptors.request.eject(interceptor)
  }, [tokens.access_token])

  // 4) FETCH PROFILE ON PAGE REFRESH
  useEffect(() => {
    const fetchProfile = async () => {
      if (!tokens.access_token) {
        setLoading(false)
        return
      }

      try {
        const res = await axiosInstance.get(API_PATH.AUTH.GET_PROFILE)

        setUser(res.data?.user || null)
      } catch (err) {
        console.log('❌ Invalid token, logging out...', err)

        logout() // clear token + redirect
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [tokens.access_token])

  // 5) LOGIN FUNCTION
  const login = (tokenData, userData) => {
    setTokens({
      access_token: tokenData?.access_token || null,
      refresh_token: tokenData?.refresh_token || null
    })

    setUser(userData || null)
  }

  // 6) LOGOUT FUNCTION
  const logout = () => {
<<<<<<< HEAD
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
=======
    setUser(null)
    setTokens({ access_token: null, refresh_token: null })

    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    localStorage.removeItem('user')

    window.location.replace('/login')
  }
>>>>>>> a4eae5b (feat: Add crop recomdendation model and weather forcasting)

  return (
    <AuthContext.Provider
      value={{
        user,
        tokens,
        isAuthenticated,
        loading,
        login,
        logout,
        setUser,
        setTokens
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
export const useAuth = () => useContext(AuthContext)

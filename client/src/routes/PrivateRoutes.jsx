import { Outlet, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthProvider'

const PrivateRoutes = ({ allowedRoles }) => {
  const { isAuthenticated, loading } = useAuth()
  if (loading) {
    return <div>Loading...</div>
  }
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />
}

export default PrivateRoutes

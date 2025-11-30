import { Navigate, useLocation } from 'react-router-dom'
import { useAppSelector } from '../hooks'
import type { JSX } from 'react'

interface ProtectedRouteProps {
  children: JSX.Element
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated)
  const location = useLocation()

  // If not logged in → redirect to /login and remember where user was trying to go
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  // If logged in → render the protected page
  return children
}
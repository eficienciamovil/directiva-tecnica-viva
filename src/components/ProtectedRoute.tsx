import { Navigate } from 'react-router-dom'
import type { ReactNode } from 'react'
import { useAuth } from '../context/AuthContext'
import type { UserRole } from '../types'
import { LoadingSpinner } from './ui/LoadingSpinner'

const roleOrder: UserRole[] = ['reader', 'proposer', 'admin']

interface ProtectedRouteProps {
  children: ReactNode
  requiredRole?: UserRole
}

export function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const { user, role, isLoading } = useAuth()

  if (isLoading) return <LoadingSpinner message="Verificando acceso..." />
  if (!user) return <Navigate to="/auth" replace />

  if (requiredRole && roleOrder.indexOf(role) < roleOrder.indexOf(requiredRole)) {
    return <Navigate to="/" replace />
  }

  return <>{children}</>
}

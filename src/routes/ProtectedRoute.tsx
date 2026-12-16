import type { ReactNode } from 'react'
import { Navigate } from 'react-router'
import { useAuth } from '../hooks/useAuth'

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()

  // Primero "cargando": si no, una recarga mandaría al login aunque haya sesión
  if (loading) return <p role="status">Comprobando sesión…</p>

  if (!user) return <Navigate to="/login" replace />

  return <>{children}</>
}

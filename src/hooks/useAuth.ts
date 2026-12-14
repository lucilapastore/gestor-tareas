import { useContext } from 'react'
import { AuthContext } from '../features/auth/AuthContext'
import type { AuthState } from '../types/auth'

export function useAuth(): AuthState {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth debe usarse dentro de <AuthProvider>')
  }

  return context
}

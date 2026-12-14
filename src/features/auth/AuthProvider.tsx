import { useEffect, useState, type ReactNode } from 'react'
import { subscribeToAuthChanges } from '../../services/authService'
import type { AuthState } from '../../types/auth'
import { AuthContext } from './AuthContext'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({ user: null, loading: true })

  useEffect(() => {
    // El valor que devuelve el efecto cancela la suscripción al desmontar
    return subscribeToAuthChanges((user) => setState({ user, loading: false }))
  }, [])

  return <AuthContext value={state}>{children}</AuthContext>
}

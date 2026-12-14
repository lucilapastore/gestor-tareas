import { Link, Navigate } from 'react-router'
import { AuthForm } from '../components/AuthForm'
import { useAuth } from '../hooks/useAuth'
import { loginWithGoogle, registerWithEmail } from '../services/authService'

export function RegisterPage() {
  const { user } = useAuth()

  if (user) return <Navigate to="/" replace />

  return (
    <section>
      <h2>Crear cuenta</h2>
      <AuthForm mode="register" onSubmit={registerWithEmail} onGoogle={loginWithGoogle} />
      <p>
        ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
      </p>
    </section>
  )
}

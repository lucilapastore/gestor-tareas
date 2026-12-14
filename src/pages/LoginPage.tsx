import { Link, Navigate } from 'react-router'
import { AuthForm } from '../components/AuthForm'
import { useAuth } from '../hooks/useAuth'
import { loginWithEmail, loginWithGoogle } from '../services/authService'

export function LoginPage() {
  const { user } = useAuth()

  if (user) return <Navigate to="/" replace />

  return (
    <section>
      <h2>Iniciar sesión</h2>
      <AuthForm mode="login" onSubmit={loginWithEmail} onGoogle={loginWithGoogle} />
      <p>
        ¿No tienes cuenta? <Link to="/register">Regístrate</Link>
      </p>
    </section>
  )
}

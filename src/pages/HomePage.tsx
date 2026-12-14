import { Link } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import { logout } from '../services/authService'

/** Provisoria: en los próximos hitos se reemplaza por la lista de tareas */
export function HomePage() {
  const { user } = useAuth()

  if (user) {
    return (
      <div>
        <p>Sesión iniciada: {user.email}</p>
        <button type="button" onClick={() => void logout()}>
          Cerrar sesión
        </button>
      </div>
    )
  }

  return (
    <p>
      No hay una sesión iniciada. <Link to="/login">Iniciar sesión</Link>
    </p>
  )
}

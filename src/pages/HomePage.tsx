import { Link } from 'react-router'
import { useAuth } from '../hooks/useAuth'

/** Provisoria: en los próximos hitos se reemplaza por la lista de tareas */
export function HomePage() {
  const { user } = useAuth()

  if (user) return <p>Sesión iniciada: {user.email}</p>

  return (
    <p>
      No hay una sesión iniciada. <Link to="/login">Iniciar sesión</Link>
    </p>
  )
}

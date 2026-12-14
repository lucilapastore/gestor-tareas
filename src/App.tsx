import { useAuth } from './hooks/useAuth'

function App() {
  const { user, loading } = useAuth()

  return (
    <main>
      <h1>Gestor de tareas</h1>
      {loading ? (
        <p role="status">Comprobando sesión…</p>
      ) : (
        <p>{user ? `Sesión iniciada: ${user.email}` : 'No hay una sesión iniciada'}</p>
      )}
    </main>
  )
}

export default App

import { useAuth } from './hooks/useAuth'
import { AppRouter } from './routes/AppRouter'

function App() {
  const { loading } = useAuth()

  return (
    <main>
      <h1>Gestor de tareas</h1>
      {loading ? <p role="status">Comprobando sesión…</p> : <AppRouter />}
    </main>
  )
}

export default App

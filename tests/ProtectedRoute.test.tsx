import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useAuth } from '../src/hooks/useAuth'
import { ProtectedRoute } from '../src/routes/ProtectedRoute'

// Mock del hook: controlamos el estado de sesión sin Firebase
vi.mock('../src/hooks/useAuth', () => ({ useAuth: vi.fn() }))

function renderProtected() {
  render(
    <MemoryRouter initialEntries={['/privada']}>
      <Routes>
        <Route
          path="/privada"
          element={
            <ProtectedRoute>
              <p>Contenido privado</p>
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<p>Pantalla de login</p>} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('ProtectedRoute', () => {
  beforeEach(() => vi.resetAllMocks())

  it('muestra la carga y NO redirige mientras se verifica la sesión', () => {
    vi.mocked(useAuth).mockReturnValue({ user: null, loading: true })

    renderProtected()

    expect(screen.getByRole('status')).toBeInTheDocument()
    expect(screen.queryByText('Pantalla de login')).not.toBeInTheDocument()
  })

  it('redirige al login si no hay sesión', () => {
    vi.mocked(useAuth).mockReturnValue({ user: null, loading: false })

    renderProtected()

    expect(screen.getByText('Pantalla de login')).toBeInTheDocument()
    expect(screen.queryByText('Contenido privado')).not.toBeInTheDocument()
  })

  it('muestra el contenido si hay sesión', () => {
    vi.mocked(useAuth).mockReturnValue({
      user: { uid: '1', email: 'ana@example.com', displayName: null },
      loading: false,
    })

    renderProtected()

    expect(screen.getByText('Contenido privado')).toBeInTheDocument()
  })
})

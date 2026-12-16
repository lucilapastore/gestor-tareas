import { act, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { MemoryRouter } from 'react-router'
import App from '../src/App'
import { AuthProvider } from '../src/features/auth/AuthProvider'
import { subscribeToAuthChanges } from '../src/services/authService'
import type { AppUser } from '../src/types/auth'

// Mock del servicio: los tests nunca llaman a Firebase
vi.mock('../src/services/authService', () => ({
  subscribeToAuthChanges: vi.fn(),
  loginWithEmail: vi.fn(),
  loginWithGoogle: vi.fn(),
  registerWithEmail: vi.fn(),
}))

const unsubscribe = vi.fn()
let emitUser: (user: AppUser | null) => void

function renderApp() {
  return render(
    <MemoryRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </MemoryRouter>,
  )
}

describe('sesión de usuario', () => {
  beforeEach(() => {
    vi.mocked(subscribeToAuthChanges).mockImplementation((onChange) => {
      emitUser = onChange
      return unsubscribe
    })
  })

  it('muestra un estado de carga hasta conocer la sesión', () => {
    renderApp()

    expect(screen.getByRole('status')).toHaveTextContent('Comprobando sesión')
  })

  it('muestra el email del usuario conectado', () => {
    renderApp()

    act(() => emitUser({ uid: '1', email: 'ana@example.com', displayName: null }))

    expect(screen.getByText('Sesión iniciada: ana@example.com')).toBeInTheDocument()
  })

  it('redirige al login cuando no hay sesión', () => {
    renderApp()

    act(() => emitUser(null))

    expect(screen.getByRole('heading', { name: 'Iniciar sesión' })).toBeInTheDocument()
  })

  it('cancela la suscripción al desmontarse', () => {
    const { unmount } = renderApp()

    unmount()

    expect(unsubscribe).toHaveBeenCalled()
  })
})

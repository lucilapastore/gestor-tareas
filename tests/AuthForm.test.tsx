import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { AuthForm } from '../src/components/AuthForm'

function renderForm(onSubmit = vi.fn().mockResolvedValue(undefined)) {
  const onGoogle = vi.fn().mockResolvedValue(undefined)
  render(<AuthForm mode="login" onSubmit={onSubmit} onGoogle={onGoogle} />)
  return { onSubmit, onGoogle, user: userEvent.setup() }
}

describe('AuthForm', () => {
  it('no envía el formulario si hay errores de validación', async () => {
    const { onSubmit, user } = renderForm()

    await user.click(screen.getByRole('button', { name: 'Iniciar sesión' }))

    expect(screen.getByText('Ingresa tu correo')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('envía el correo y la contraseña válidos', async () => {
    const { onSubmit, user } = renderForm()

    await user.type(screen.getByLabelText('Correo'), 'ana@example.com')
    await user.type(screen.getByLabelText('Contraseña'), '123456')
    await user.click(screen.getByRole('button', { name: 'Iniciar sesión' }))

    expect(onSubmit).toHaveBeenCalledWith('ana@example.com', '123456')
  })

  it('muestra un mensaje si el servicio falla', async () => {
    const { user } = renderForm(vi.fn().mockRejectedValue(new Error('fallo')))

    await user.type(screen.getByLabelText('Correo'), 'ana@example.com')
    await user.type(screen.getByLabelText('Contraseña'), '123456')
    await user.click(screen.getByRole('button', { name: 'Iniciar sesión' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('No pudimos iniciar sesión')
  })

  it('permite entrar con Google', async () => {
    const { onGoogle, user } = renderForm()

    await user.click(screen.getByRole('button', { name: 'Continuar con Google' }))

    expect(onGoogle).toHaveBeenCalled()
  })
})

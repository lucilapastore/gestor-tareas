import { describe, expect, it } from 'vitest'
import { validateCredentials } from '../src/utils/validation'

describe('validateCredentials', () => {
  it('acepta datos válidos', () => {
    expect(validateCredentials({ email: 'ana@example.com', password: '123456' })).toEqual({})
  })

  it('exige correo y contraseña', () => {
    const errors = validateCredentials({ email: '  ', password: '' })

    expect(errors.email).toBe('Ingresa tu correo')
    expect(errors.password).toBe('Ingresa tu contraseña')
  })

  it('rechaza un correo mal formado y una contraseña corta', () => {
    const errors = validateCredentials({ email: 'ana@', password: '12345' })

    expect(errors.email).toBeDefined()
    expect(errors.password).toBeDefined()
  })

  it('detecta contraseñas que no coinciden', () => {
    const errors = validateCredentials({
      email: 'ana@example.com',
      password: '123456',
      confirmPassword: '654321',
    })

    expect(errors.confirmPassword).toBe('Las contraseñas no coinciden')
  })
})

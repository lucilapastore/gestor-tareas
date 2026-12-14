import { FirebaseError } from 'firebase/app'
import { describe, expect, it } from 'vitest'
import { getAuthErrorMessage } from '../src/utils/authErrors'

describe('getAuthErrorMessage', () => {
  it('traduce un código conocido de Firebase', () => {
    const error = new FirebaseError('auth/email-already-in-use', 'mensaje interno')

    expect(getAuthErrorMessage(error)).toBe('Ese correo ya está registrado')
  })

  it('usa el mensaje genérico para un código desconocido', () => {
    const error = new FirebaseError('auth/otro-codigo', 'mensaje interno')

    expect(getAuthErrorMessage(error)).toBe('Ocurrió un error. Inténtalo de nuevo')
  })

  it('usa el mensaje genérico si el error no es de Firebase', () => {
    expect(getAuthErrorMessage(new Error('fallo'))).toBe('Ocurrió un error. Inténtalo de nuevo')
  })
})

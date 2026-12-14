export interface Credentials {
  email: string
  password: string
  /** Solo se usa en el registro */
  confirmPassword?: string
}

export type CredentialErrors = Partial<Record<keyof Credentials, string>>

/** Mínimo que exige Firebase Authentication */
export const MIN_PASSWORD_LENGTH = 6

export function validateCredentials({ email, password, confirmPassword }: Credentials): CredentialErrors {
  const errors: CredentialErrors = {}

  if (!email.trim()) {
    errors.email = 'Ingresa tu correo'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = 'El correo no tiene un formato válido'
  }

  if (!password) {
    errors.password = 'Ingresa tu contraseña'
  } else if (password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `La contraseña debe tener al menos ${MIN_PASSWORD_LENGTH} caracteres`
  }

  if (confirmPassword !== undefined && confirmPassword !== password) {
    errors.confirmPassword = 'Las contraseñas no coinciden'
  }

  return errors
}

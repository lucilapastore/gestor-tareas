import { FirebaseError } from 'firebase/app'

const messages: Record<string, string> = {
  'auth/email-already-in-use': 'Ese correo ya está registrado',
  'auth/invalid-email': 'Email inválido',
  // Un solo código para correo o contraseña: no revela cuál de los dos falló
  'auth/invalid-credential': 'Correo o contraseña incorrectos',
  'auth/too-many-requests': 'Demasiados intentos. Espera unos minutos',
  'auth/popup-closed-by-user': 'Cerraste la ventana de Google antes de terminar',
  'auth/popup-blocked': 'El navegador bloqueó la ventana de Google',
  'auth/network-request-failed': 'No hay conexión. Revisa tu internet',
}

const GENERIC_MESSAGE = 'Ocurrió un error. Inténtalo de nuevo'

export function getAuthErrorMessage(error: unknown): string {
  if (error instanceof FirebaseError) {
    return messages[error.code] ?? GENERIC_MESSAGE
  }

  return GENERIC_MESSAGE
}

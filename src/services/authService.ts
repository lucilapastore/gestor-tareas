import { onAuthStateChanged } from 'firebase/auth'
import type { AppUser } from '../types/auth'
import { auth } from './firebase'

/**
 * Avisa cada vez que cambia la sesión (patrón Observer).
 * Devuelve la función para cancelar la suscripción.
 */
export function subscribeToAuthChanges(onChange: (user: AppUser | null) => void): () => void {
  return onAuthStateChanged(auth, (firebaseUser) => {
    onChange(
      firebaseUser
        ? {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName,
          }
        : null,
    )
  })
}

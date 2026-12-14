import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from 'firebase/auth'
import type { AppUser } from '../types/auth'
import { auth, googleProvider } from './firebase'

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

// Ninguna función devuelve el usuario: la sesión llega por subscribeToAuthChanges

export async function registerWithEmail(email: string, password: string): Promise<void> {
  await createUserWithEmailAndPassword(auth, email, password)
}

export async function loginWithEmail(email: string, password: string): Promise<void> {
  await signInWithEmailAndPassword(auth, email, password)
}

export async function loginWithGoogle(): Promise<void> {
  await signInWithPopup(auth, googleProvider)
}

export async function logout(): Promise<void> {
  await signOut(auth)
}

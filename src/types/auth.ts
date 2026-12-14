export interface AppUser {
  uid: string
  email: string | null
  displayName: string | null
}

export interface AuthState {
  user: AppUser | null
  /** true mientras Firebase todavía no informó si hay una sesión guardada */
  loading: boolean
}

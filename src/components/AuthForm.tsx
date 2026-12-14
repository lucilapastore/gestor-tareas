import { useState, type SubmitEvent } from 'react'
import { validateCredentials, type CredentialErrors } from '../utils/validation'

interface AuthFormProps {
  mode: 'login' | 'register'
  onSubmit: (email: string, password: string) => Promise<void>
  onGoogle: () => Promise<void>
}

export function AuthForm({ mode, onSubmit, onGoogle }: AuthFormProps) {
  const isRegister = mode === 'register'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errors, setErrors] = useState<CredentialErrors>({})
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  async function run(action: () => Promise<void>) {
    setSubmitError(null)
    setSubmitting(true)
    try {
      await action()
    } catch {
      // Parte 3: traducir los códigos de Firebase a mensajes específicos
      setSubmitError(isRegister ? 'No pudimos crear la cuenta' : 'No pudimos iniciar sesión')
    } finally {
      setSubmitting(false)
    }
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()

    const found = validateCredentials({
      email,
      password,
      confirmPassword: isRegister ? confirmPassword : undefined,
    })
    setErrors(found)

    if (Object.keys(found).length === 0) {
      void run(() => onSubmit(email.trim(), password))
    }
  }

  return (
    <div className="auth">
      <form onSubmit={handleSubmit} noValidate>
        <label>
          Correo
          <input
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            aria-invalid={Boolean(errors.email)}
          />
        </label>
        {errors.email && <p className="error">{errors.email}</p>}

        <label>
          Contraseña
          <input
            type="password"
            autoComplete={isRegister ? 'new-password' : 'current-password'}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            aria-invalid={Boolean(errors.password)}
          />
        </label>
        {errors.password && <p className="error">{errors.password}</p>}

        {isRegister && (
          <>
            <label>
              Repetir contraseña
              <input
                type="password"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                aria-invalid={Boolean(errors.confirmPassword)}
              />
            </label>
            {errors.confirmPassword && <p className="error">{errors.confirmPassword}</p>}
          </>
        )}

        {submitError && (
          <p role="alert" className="error">
            {submitError}
          </p>
        )}

        <button type="submit" disabled={submitting}>
          {isRegister ? 'Crear cuenta' : 'Iniciar sesión'}
        </button>
      </form>

      <button type="button" disabled={submitting} onClick={() => void run(onGoogle)}>
        Continuar con Google
      </button>
    </div>
  )
}

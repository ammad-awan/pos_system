import { useMemo, useState } from 'react'

const initialForm = { name: '', email: '', password: '', confirm: '' }

export default function AuthPage({ onLogin, onSignup, status }) {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')

  const modeLabel = useMemo(() => (mode === 'login' ? 'Log in' : 'Sign up'), [mode])

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setError('')
  }

  async function handleLogin(event) {
    event.preventDefault()
    if (!form.email || !form.password) {
      setError('Please provide email and password.')
      return
    }
    try {
      await onLogin({ email: form.email.trim().toLowerCase(), password: form.password })
    } catch (err) {
      setError(err.message || 'Login failed.')
    }
  }

  async function handleSignup(event) {
    event.preventDefault()
    if (!form.name || !form.email || !form.password || !form.confirm) {
      setError('Please fill in every field.')
      return
    }
    if (form.password !== form.confirm) {
      setError('Passwords must match.')
      return
    }
    try {
      await onSignup({
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
      })
    } catch (err) {
      setError(err.message || 'Signup failed.')
    }
  }

  return (
    <main className="auth-screen">
      <section className="auth-box">
        <div className="auth-brand">
          <h1>Axorvian POS</h1>
          <p>Secure POS access for product, customer and sales management.</p>
        </div>

        <div className="auth-toggle">
          <button
            type="button"
            className={mode === 'login' ? 'active' : ''}
            onClick={() => {
              setMode('login')
              setError('')
              setForm(initialForm)
            }}
          >
            Login
          </button>
          <button
            type="button"
            className={mode === 'signup' ? 'active' : ''}
            onClick={() => {
              setMode('signup')
              setError('')
              setForm(initialForm)
            }}
          >
            Sign up
          </button>
        </div>

        <form className="auth-form" onSubmit={mode === 'login' ? handleLogin : handleSignup}>
          {mode === 'signup' && (
            <label>
              Full name
              <input name="name" value={form.name} onChange={handleChange} placeholder="Your full name" />
            </label>
          )}

          <label>
            Email address
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
            />
          </label>

          <label>
            Password
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter password"
            />
          </label>

          {mode === 'signup' && (
            <label>
              Confirm password
              <input
                name="confirm"
                type="password"
                value={form.confirm}
                onChange={handleChange}
                placeholder="Repeat password"
              />
            </label>
          )}

          {(error || status.message) && <div className="form-error">{error || status.message}</div>}
          <button type="submit" className="button primary" disabled={status.loading}>
            {status.loading ? 'Processing...' : modeLabel}
          </button>
        </form>
      </section>
    </main>
  )
}

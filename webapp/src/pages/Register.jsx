import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth.jsx'
import Icon from '../components/Icon.jsx'

export default function Register() {
  const { user, signUp } = useAuth()
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (user) return <Navigate to="/app" replace />

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    if (password.length < 8) {
      setError('Please use at least 8 characters for your password.')
      return
    }
    setBusy(true)
    try {
      await signUp({ name, email, password })
      navigate('/app', { replace: true })
    } catch (err) {
      setError(err.message || 'Could not create your account.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="auth section section--white">
      <div className="container">
        <div className="auth__card">
          <div className="auth__head">
            <span className="eyebrow">Saffron Consult Portal</span>
            <h1>Begin your journey</h1>
            <p>Book retreats, talk to consultants and manage every trip in one place.</p>
          </div>

          {error && <p className="auth__error" role="alert">{error}</p>}

          <form onSubmit={onSubmit} className="auth__form">
            <label className="field">
              <span className="field__label">Full name</span>
              <input
                className="field__input"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                autoComplete="name"
                required
              />
            </label>

            <label className="field">
              <span className="field__label">Email address</span>
              <input
                className="field__input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </label>

            <label className="field">
              <span className="field__label">Password</span>
              <input
                className="field__input"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 8 characters"
                autoComplete="new-password"
                required
              />
            </label>

            <button type="submit" className="btn btn--primary" disabled={busy}>
              {busy ? 'Creating account...' : 'Create account'}
              {!busy && <Icon name="arrowRight" size={18} />}
            </button>
          </form>

          <p className="auth__foot">
            Already have an account?{' '}
            <Link to="/login" className="auth__link">Sign in</Link>
          </p>
        </div>
      </div>
    </section>
  )
}

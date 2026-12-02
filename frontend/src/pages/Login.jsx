import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth.jsx'
import Icon from '../components/Icon.jsx'

export default function Login() {
  const { user, signIn, demoSignIn } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from || '/app'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  // Already signed in - go straight to the app.
  if (user) return <Navigate to={from} replace />

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      await signIn({ email, password })
      navigate(from, { replace: true })
    } catch (err) {
      setError(err.message || 'Could not sign you in.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="auth section section--white">
      <div className="container">
        <div className="auth__card">
          <div className="auth__head">
            <span className="eyebrow">The Saffron Sanctuary</span>
            <h1>Welcome back to your portal</h1>
            <p>Pick up your trips, messages and payments where you left off.</p>
          </div>

          {error && <p className="auth__error" role="alert">{error}</p>}

          <form onSubmit={onSubmit} className="auth__form">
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
                placeholder="Your password"
                autoComplete="current-password"
                required
              />
            </label>

            <button type="submit" className="btn btn--primary" disabled={busy}>
              {busy ? 'Signing in...' : 'Sign in'}
              {!busy && <Icon name="arrowRight" size={18} />}
            </button>
          </form>

          <div className="auth__divider"><span>or</span></div>
          <button type="button" className="btn btn--ghost auth__demo" onClick={demoSignIn}>
            Continue as a demo traveller
          </button>

          <p className="auth__foot">
            New to the Sanctuary?{' '}
            <Link to="/register" className="auth__link">Create an account</Link>
            <span className="auth__foot-sep">·</span>
            <Link to="/forgot-password" className="auth__link">Forgot password?</Link>
          </p>
        </div>
      </div>
    </section>
  )
}

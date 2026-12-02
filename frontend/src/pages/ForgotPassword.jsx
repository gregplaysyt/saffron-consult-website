import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import '../styles/account.css'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  function onSubmit(e) {
    e.preventDefault()
    if (!email.trim()) return
    setSent(true)
  }

  return (
    <section className="section auth section--white">
      <div className="container">
        <div className="acct-auth">
          <div className="acct-auth__head">
            <span className="eyebrow">The Saffron Sanctuary</span>
            <h1>We will get you back in.</h1>
            <p>Your journeys, your plan and your consultant conversations are all waiting.</p>
          </div>

          <div className="auth__card">
            <h2 className="acct-auth__title">Reset your password</h2>
            <p className="acct-auth__copy">
              Enter the email on your account and we will send a reset link that lasts 30 minutes.
            </p>

            {sent ? (
              <div className="acct-auth__success" role="status">
                <div className="acct-auth__success-icon">
                  <Icon name="check" size={20} />
                </div>
                <p>Check your inbox - we sent a reset link.</p>
              </div>
            ) : (
              <form className="auth__form" onSubmit={onSubmit}>
                <label className="field">
                  <span className="field__label">Email address</span>
                  <input
                    className="field__input"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nia.mensah@email.com"
                    autoComplete="email"
                    required
                  />
                </label>
                <button type="submit" className="btn btn--primary">
                  Send reset link <Icon name="arrowRight" size={18} />
                </button>
              </form>
            )}
          </div>

          <div className="acct-auth__foot">
            <Link to="/login" className="acct-auth__back">
              <Icon name="arrowLeft" size={16} /> Back to sign in
            </Link>
            <p className="acct-auth__note">
              No email after two minutes? Check spam, then message your consultant.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

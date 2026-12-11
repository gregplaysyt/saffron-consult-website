import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { createCustomRequest } from '../api.js'
import { useAuth } from '../auth.jsx'
import Icon from '../components/Icon.jsx'

// A custom retreat is a planning request: the traveller gives us a place and a
// rough length of stay, and a consultant shapes the details later. It requires
// an account, so this page only renders inside <RequireAuth>.
export default function CustomRetreat() {
  const { user } = useAuth()
  const [params] = useSearchParams()
  const [submitted, setSubmitted] = useState(null)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    destination: params.get('dest') || '',
    nights: Number.parseInt(params.get('nights') || '', 10) || '',
    start: '',
    travellers: 1,
    notes: '',
  })

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function onSubmit(e) {
    e.preventDefault()
    if (!form.destination.trim()) {
      setError('Tell us where you want to go.')
      return
    }
    if (!form.nights) {
      setError('Tell us how many nights you would like to stay.')
      return
    }
    setError('')

    const booking = await createCustomRequest({
      retreat_name: `Custom retreat in ${form.destination.trim()}`,
      check_in: form.start,
      party_size: Number(form.travellers) || 1,
      duration_nights: Number(form.nights),
      notes: form.notes.trim(),
      contact_name: user?.name || '',
      contact_email: user?.email || '',
    })
    setSubmitted(booking)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (submitted) {
    const place = submitted.retreat_name.replace('Custom retreat in ', '')
    return (
      <div className="auth">
        <div className="auth__card" style={{ maxWidth: 560 }}>
          <div className="auth__head">
            <span className="eyebrow">Request received</span>
            <h1>Your custom retreat is on its way</h1>
            <p>
              We have saved your request for {place} to{' '}
              <Link to="/app/trips">My trips</Link>. A consultant will reach out to shape the
              details with you.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/app/trips" className="btn btn--primary">
              View my trips <Icon name="arrowRight" size={18} />
            </Link>
            <Link to="/destinations" className="btn btn--navy">
              Browse destinations
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="auth">
      <div className="auth__card" style={{ maxWidth: 560 }}>
        <div className="auth__head">
          <span className="eyebrow">Custom retreat</span>
          <h1>Design your own escape</h1>
          <p>Tell us where and for how long. We take it from there.</p>
        </div>

        <form className="auth__form" onSubmit={onSubmit}>
          {error && <p className="auth__error" role="alert">{error}</p>}

          <label className="field">
            <span className="field__label">Where do you want to go?</span>
            <input
              className="field__input"
              type="text"
              value={form.destination}
              onChange={(e) => set('destination', e.target.value)}
              placeholder="A city, island or region, e.g. Santorini"
              autoComplete="off"
            />
          </label>

          <label className="field">
            <span className="field__label">How many nights?</span>
            <input
              className="field__input"
              type="number"
              min="1"
              max="30"
              value={form.nights}
              onChange={(e) => set('nights', e.target.value)}
              placeholder="e.g. 7"
            />
          </label>

          <label className="field">
            <span className="field__label">Ideal start date</span>
            <input
              className="field__input"
              type="date"
              value={form.start}
              onChange={(e) => set('start', e.target.value)}
            />
          </label>

          <label className="field">
            <span className="field__label">Travellers</span>
            <select
              className="field__input"
              value={form.travellers}
              onChange={(e) => set('travellers', e.target.value)}
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? 'traveller' : 'travellers'}
                </option>
              ))}
            </select>
          </label>

          <label className="field">
            <span className="field__label">Anything else we should know? (optional)</span>
            <textarea
              className="field__input"
              rows="4"
              value={form.notes}
              onChange={(e) => set('notes', e.target.value)}
              placeholder="Pace, spa preferences, budget, who is coming with you..."
            />
          </label>

          <button type="submit" className="btn btn--primary">
            Send my request <Icon name="arrowRight" size={18} />
          </button>
        </form>
      </div>
    </div>
  )
}

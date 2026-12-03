import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { createBooking, payBooking } from '../api.js'
import { useAuth } from '../auth.jsx'
import { useCart } from '../cart.jsx'
import Icon from '../components/Icon.jsx'
import { formatNgn } from './Retreats.jsx'

function formatDate(iso) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric',
  })
}

export default function Checkout() {
  const navigate = useNavigate()
  const { cart, clear } = useCart()
  const { user } = useAuth()
  // Prefill from the signed-in account so the booking is always matched back to
  // the right traveller in "My trips" (the backend matches by email or account).
  const [name, setName] = useState(user?.name || '')
  const [email, setEmail] = useState(user?.email || '')
  const [status, setStatus] = useState('idle') // idle | working | error
  const [error, setError] = useState('')

  const retreat = cart.retreat

  if (!retreat) {
    return (
      <section className="section section--white">
        <div className="container">
          <h1>Choose a retreat first</h1>
          <Link to="/retreats" className="btn btn--primary" style={{ marginTop: 20 }}>
            Browse retreats <Icon name="arrowRight" size={18} />
          </Link>
        </div>
      </section>
    )
  }

  const flights = cart.flights || []
  const party = retreat.partySize
  const retreatSubtotal = retreat.pricePerPerson * party
  const flightsSubtotal = flights.reduce((sum, f) => sum + (f.price_per_person || 0), 0) * party
  const total = retreatSubtotal + flightsSubtotal

  async function pay(e) {
    e.preventDefault()
    if (!name.trim() || !email.trim()) {
      setError('Please add your name and email so we can send your confirmation.')
      return
    }
    setError('')
    setStatus('working')
    try {
      const booking = await createBooking({
        retreat_slug: retreat.slug,
        retreat_name: retreat.name,
        check_in: retreat.date,
        party_size: party,
        price_per_person: retreat.pricePerPerson,
        flights,
        contact_name: name.trim(),
        contact_email: email.trim(),
      })
      // Small pause so the "processing" state reads as a real payment step.
      await new Promise((r) => setTimeout(r, 700))
      const confirmed = await payBooking(booking.reference)
      clear()
      navigate(`/confirmation/${confirmed.reference}`, { state: { booking: confirmed } })
    } catch (err) {
      setStatus('error')
      setError(err.message || 'Something went wrong while processing your booking.')
    }
  }

  return (
    <section className="section section--white">
      <div className="container">
        <div className="checkout">
          <div className="checkout__head">
            <p className="eyebrow">Checkout</p>
            <h1>Confirm and pay</h1>
            <p className="checkout__sub">Payment is in test mode, so no real money will move.</p>
          </div>

          <div className="checkout__grid">
            <div className="checkout__summary">
              <h2>Your trip</h2>
              <div className="checkout__line">
                <span>{retreat.name} · {formatDate(retreat.date)} · {party} traveller{party === 1 ? '' : 's'}</span>
                <span>{formatNgn(retreatSubtotal)}</span>
              </div>
              {flights.map((f) => (
                <div className="checkout__line" key={f.id || f.flight_number}>
                  <span>{f.carrier} {f.flight_number} ({f.departure_airport} → {f.arrival_airport})</span>
                  <span>{formatNgn(f.price_per_person * party)}</span>
                </div>
              ))}
              <div className="checkout__line checkout__line--total">
                <span>Total</span>
                <span>{formatNgn(total)}</span>
              </div>
            </div>

            <form className="checkout__form" onSubmit={pay}>
              <h2>Your details</h2>
              <label className="field">
                <span className="field__label">Full name</span>
                <input
                  className="field__input"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ada Obi"
                  autoComplete="name"
                />
              </label>
              <label className="field">
                <span className="field__label">Email</span>
                <input
                  className="field__input"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </label>

              {error && <p className="auth__error" role="alert">{error}</p>}

              <button type="submit" className="btn btn--primary checkout__pay" disabled={status === 'working'}>
                {status === 'working' ? 'Processing payment…' : `Pay ${formatNgn(total)}`}
                {status !== 'working' && <Icon name="arrowRight" size={18} />}
              </button>
              <p className="checkout__hint">
                Test mode: clicking pay confirms the booking instantly. Wire in Paystack here later for real payments.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

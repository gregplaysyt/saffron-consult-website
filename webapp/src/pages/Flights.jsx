import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getFlights } from '../api.js'
import { useCart } from '../cart.jsx'
import Icon from '../components/Icon.jsx'
import { formatNgn } from './Retreats.jsx'

export default function Flights() {
  const navigate = useNavigate()
  const { cart, setFlights } = useCart()
  const [flights, setFlightsList] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(cart.flights || [])

  useEffect(() => {
    let alive = true
    getFlights().then((data) => {
      if (!alive) return
      setFlightsList(data)
      setLoading(false)
    })
    return () => { alive = false }
  }, [])

  if (!cart.retreat) {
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

  const party = cart.retreat.partySize

  function toggle(flight) {
    const exists = selected.some((f) => f.id === flight.id)
    setSelected(exists ? selected.filter((f) => f.id !== flight.id) : [...selected, flight])
  }

  function continueToCheckout() {
    setFlights(selected)
    navigate('/checkout')
  }

  return (
    <section className="section section--white">
      <div className="container">
        <div className="flights">
          <div className="flights__head">
            <p className="eyebrow">Optional add-on</p>
            <h1>Choose your flights</h1>
            <p className="flights__sub">
              Flying in for {cart.retreat.name}. Flights are optional - skip this step if you would rather travel on your own.
            </p>
          </div>

          {loading ? (
            <p>Loading flights...</p>
          ) : (
            <div className="flights__list">
              {flights.map((f) => {
                const on = selected.some((x) => x.id === f.id)
                return (
                  <button
                    type="button"
                    key={f.id}
                    className={`flight ${on ? 'is-selected' : ''}`}
                    onClick={() => toggle(f)}
                    aria-pressed={on}
                  >
                    <span className="flight__route">
                      <strong>{f.departure_airport}</strong>
                      <span className="flight__arrow">
                        <Icon name="arrowRight" size={16} />
                      </span>
                      <strong>{f.arrival_airport}</strong>
                    </span>
                    <span className="flight__info">
                      {f.carrier} {f.flight_number} · {f.departure_time} - {f.arrival_time}
                    </span>
                    <span className="flight__price">{formatNgn(f.price_per_person)} <em>/ person</em></span>
                    <span className="flight__check" aria-hidden="true">{on ? '✓' : ''}</span>
                  </button>
                )
              })}
            </div>
          )}

          <div className="flights__actions">
            <button type="button" className="btn btn--ghost" onClick={continueToCheckout}>
              Skip flights
            </button>
            <button type="button" className="btn btn--primary" onClick={continueToCheckout}>
              Continue to checkout <Icon name="arrowRight" size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

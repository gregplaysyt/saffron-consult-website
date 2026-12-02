import { Link } from 'react-router-dom'
import { useCart } from '../cart.jsx'
import Icon from '../components/Icon.jsx'
import { formatNgn } from './Retreats.jsx'

function formatDate(iso) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric',
  })
}

export default function CartPage() {
  const { cart, clear } = useCart()
  const retreat = cart.retreat
  const flights = cart.flights || []

  if (!retreat) {
    return (
      <section className="section section--white">
        <div className="container">
          <h1>Your trip is empty</h1>
          <p style={{ marginTop: 12 }}>Choose a retreat to get started.</p>
          <Link to="/retreats" className="btn btn--primary" style={{ marginTop: 20 }}>
            Browse retreats <Icon name="arrowRight" size={18} />
          </Link>
        </div>
      </section>
    )
  }

  const retreatSubtotal = retreat.pricePerPerson * retreat.partySize
  const flightsPerPerson = flights.reduce((sum, f) => sum + (f.price_per_person || 0), 0)
  const flightsSubtotal = flightsPerPerson * retreat.partySize
  const total = retreatSubtotal + flightsSubtotal

  return (
    <section className="section section--white">
      <div className="container">
        <div className="cart">
          <div className="cart__head">
            <p className="eyebrow">Review your trip</p>
            <h1>Your selection</h1>
          </div>

          <div className="cart__card">
            <div className="cart__row">
              <div>
                <h3>{retreat.name}</h3>
                <p className="cart__meta">
                  {formatDate(retreat.date)} · {retreat.partySize} traveller{retreat.partySize === 1 ? '' : 's'}
                </p>
              </div>
              <div className="cart__amount">
                <span className="cart__label">Retreat</span>
                <span className="cart__value">{formatNgn(retreatSubtotal)}</span>
              </div>
            </div>

            {flights.length > 0 && (
              <div className="cart__flights">
                {flights.map((f) => (
                  <div className="cart__flight" key={f.id || f.flight_number}>
                    <div>
                      <strong>{f.carrier} {f.flight_number}</strong>
                      <span className="cart__meta"> {f.departure_airport} → {f.arrival_airport}</span>
                    </div>
                    <span className="cart__value">{formatNgn(f.price_per_person * retreat.partySize)}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="cart__row cart__row--total">
              <span className="cart__label">Total</span>
              <span className="cart__value cart__value--total">{formatNgn(total)}</span>
            </div>

            <div className="cart__note">
              Add or remove flights, then continue to checkout. Payment is in test mode, so no real money moves.
            </div>

            <div className="cart__actions">
              <button type="button" className="btn btn--navy" onClick={clear}>Start over</button>
              <Link to="/flights" className="btn btn--primary">
                Continue to flights <Icon name="arrowRight" size={18} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

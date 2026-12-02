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

  const subtotal = retreat.pricePerPerson * retreat.partySize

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
                <p className="cart__meta">{formatDate(retreat.date)} · {retreat.partySize} traveller{retreat.partySize === 1 ? '' : 's'}</p>
              </div>
              <div className="cart__amount">
                <span className="cart__label">Retreat subtotal</span>
                <span className="cart__value">{formatNgn(subtotal)}</span>
              </div>
            </div>

            <div className="cart__note">
              Flights and checkout arrive in the next step. Your retreat choice is saved.
            </div>

            <div className="cart__actions">
              <button type="button" className="btn btn--navy" onClick={clear}>Start over</button>
              <span className="cart__soon">Checkout coming soon</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

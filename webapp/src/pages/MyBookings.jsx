import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getMyBookings } from '../api.js'
import Icon from '../components/Icon.jsx'
import { formatNgn } from './Retreats.jsx'

function formatDate(iso) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric',
  })
}

export default function MyBookings() {
  const [bookings, setBookings] = useState(null)

  useEffect(() => {
    let alive = true
    getMyBookings()
      .then((list) => { if (alive) setBookings(list) })
      .catch(() => { if (alive) setBookings([]) })
    return () => { alive = false }
  }, [])

  return (
    <section className="section section--white">
      <div className="container">
        <Link to="/app" className="article-back">
          <Icon name="arrowLeft" size={16} /> Back to dashboard
        </Link>

        <div className="trips">
          <div className="trips__head">
            <p className="eyebrow">My trips</p>
            <h1>Your bookings</h1>
            <p className="trips__sub">
              Every retreat you have booked, with its status and next steps.
            </p>
          </div>

          {bookings === null ? (
            <p>Loading your bookings...</p>
          ) : bookings.length === 0 ? (
            <div className="trips__empty">
              <p>You have no bookings yet.</p>
              <Link to="/retreats" className="btn btn--primary" style={{ marginTop: 16 }}>
                Browse retreats <Icon name="arrowRight" size={18} />
              </Link>
            </div>
          ) : (
            <div className="trips__list">
              {bookings.map((b) => (
                <Link to={`/app/trips/${b.reference}/portal`} className="trip-card" key={b.reference}>
                  <div className="trip-card__top">
                    <span className={`trip-card__badge trip-card__badge--${b.status}`}>
                      {b.status === 'confirmed' ? 'Confirmed' : 'Pending'}
                    </span>
                    <span className="trip-card__ref">{b.reference}</span>
                  </div>
                  <h3>{b.retreat_name}</h3>
                  <p className="trip-card__meta">
                    Check-in {formatDate(b.check_in)} · {b.party_size} traveller{b.party_size === 1 ? '' : 's'}
                  </p>
                  <div className="trip-card__foot">
                    <span className="trip-card__total">{formatNgn(b.total)}</span>
                    <span className="trip-card__link">
                      View trip <Icon name="arrowRight" size={14} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

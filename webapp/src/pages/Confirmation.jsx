import { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { getBooking } from '../api.js'
import Icon from '../components/Icon.jsx'
import { formatNgn } from './Retreats.jsx'

function formatDate(iso) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric',
  })
}

export default function Confirmation() {
  const { reference } = useParams()
  const location = useLocation()
  const [booking, setBooking] = useState(location.state?.booking || null)
  const [missing, setMissing] = useState(false)

  useEffect(() => {
    if (booking) return
    let alive = true
    getBooking(reference)
      .then((b) => { if (alive) setBooking(b) })
      .catch(() => { if (alive) setMissing(true) })
    return () => { alive = false }
  }, [reference, booking])

  if (missing) {
    return (
      <section className="section section--white">
        <div className="container">
          <h1>Booking not found</h1>
          <p style={{ marginTop: 12 }}>We could not find a booking with that reference.</p>
          <Link to="/retreats" className="btn btn--primary" style={{ marginTop: 20 }}>Browse retreats</Link>
        </div>
      </section>
    )
  }

  if (!booking) {
    return (
      <section className="section section--white">
        <div className="container"><p>Loading your booking...</p></div>
      </section>
    )
  }

  const flights = booking.flights || []

  return (
    <section className="section section--white">
      <div className="container">
        <div className="confirm">
          <div className="confirm__badge" aria-hidden="true">
            <Icon name="check" size={34} />
          </div>
          <p className="eyebrow">Booking {booking.status}</p>
          <h1>You are all set, {booking.contact_name.split(' ')[0]}.</h1>
          <p className="confirm__lead">
            A confirmation email is on its way to {booking.contact_email}. Keep your reference handy.
          </p>

          <div className="confirm__ref">
            <span>Booking reference</span>
            <strong>{booking.reference}</strong>
          </div>

          <div className="confirm__card">
            <div className="confirm__row">
              <span>{booking.retreat_name}</span>
              <span>{formatNgn(booking.total)}</span>
            </div>
            <div className="confirm__row">
              <span>Check-in {formatDate(booking.check_in)} · {booking.party_size} traveller{booking.party_size === 1 ? '' : 's'}</span>
            </div>
            {flights.map((f) => (
              <div className="confirm__row" key={f.id || f.flight_number}>
                <span>{f.carrier} {f.flight_number} ({f.departure_airport} → {f.arrival_airport})</span>
              </div>
            ))}
          </div>

          <div className="confirm__actions">
            <Link to={`/app/trips/${booking.reference}/consultation`} className="btn btn--primary">
              Complete wellness questionnaire <Icon name="arrowRight" size={18} />
            </Link>
            <Link to="/app/trips" className="btn btn--navy">View my trips</Link>
            <Link to="/retreats" className="btn btn--ghost">Book another retreat</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

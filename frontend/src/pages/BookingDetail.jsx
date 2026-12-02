import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getBooking } from '../api.js'
import Icon from '../components/Icon.jsx'
import { formatNgn } from './Retreats.jsx'

function formatDate(iso) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric',
  })
}

const ACTIVITY_LABEL = {
  gentle: 'Gentle',
  moderate: 'Moderate',
  active: 'Active',
}

export default function BookingDetail() {
  const { reference } = useParams()
  const [booking, setBooking] = useState(null)
  const [missing, setMissing] = useState(false)

  useEffect(() => {
    let alive = true
    getBooking(reference)
      .then((b) => { if (alive) setBooking(b) })
      .catch(() => { if (alive) setMissing(true) })
    return () => { alive = false }
  }, [reference])

  if (missing) {
    return (
      <section className="section section--white">
        <div className="container">
          <h1>Booking not found</h1>
          <Link to="/app/trips" className="btn btn--primary" style={{ marginTop: 16 }}>
            Back to my trips
          </Link>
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
  const forms = booking.consultation_forms || []
  const consultationDone = booking.consultation_status === 'submitted'

  return (
    <section className="section section--white">
      <div className="container">
        <Link to="/app/trips" className="article-back">
          <Icon name="arrowLeft" size={16} /> Back to my trips
        </Link>

        <div className="trip-detail">
          <div className="trip-detail__head">
            <div>
              <p className="eyebrow">Booking {booking.status}</p>
              <h1>{booking.retreat_name}</h1>
              <p className="trip-detail__ref">Reference {booking.reference}</p>
            </div>
            <span className={`trip-card__badge trip-card__badge--${booking.status}`}>
              {booking.status === 'confirmed' ? 'Confirmed' : 'Pending'}
            </span>
          </div>

          <div className="checkout__summary">
            <h2>Trip details</h2>
            <div className="checkout__line">
              <span>Check-in · {booking.party_size} traveller{booking.party_size === 1 ? '' : 's'}</span>
              <span>{formatDate(booking.check_in)}</span>
            </div>
            {flights.map((f) => (
              <div className="checkout__line" key={f.id || f.flight_number}>
                <span>{f.carrier} {f.flight_number} ({f.departure_airport} → {f.arrival_airport})</span>
              </div>
            ))}
            <div className="checkout__line checkout__line--total">
              <span>Total</span>
              <span>{formatNgn(booking.total)}</span>
            </div>
          </div>

          <Link to={`/app/trips/${booking.reference}/portal`} className="btn btn--navy" style={{ marginBottom: 20 }}>
            Open trip portal <Icon name="arrowRight" size={18} />
          </Link>

          <div className="consult-card">
            <div className="consult-card__head">
              <div className="icon-tile icon-tile--navy">
                <Icon name="heart" size={22} />
              </div>
              <div>
                <h2>Wellness questionnaire</h2>
                <p>
                  {consultationDone
                    ? 'Your preferences are saved. Our consultant will tailor your trip to them.'
                    : 'Tell us a little about each traveller so we can shape the retreat around you.'}
                </p>
              </div>
            </div>

            {consultationDone && forms.length > 0 ? (
              <div className="consult-card__list">
                {forms.map((f) => (
                  <div className="consult-card__row" key={f.traveler_index}>
                    <strong>Traveller {f.traveler_index + 1}</strong>
                    <span>{ACTIVITY_LABEL[f.activity_level] || f.activity_level} activity</span>
                    <span>{f.dietary_requirements ? `Diet: ${f.dietary_requirements}` : 'No dietary notes'}</span>
                  </div>
                ))}
              </div>
            ) : (
              <Link to={`/app/trips/${booking.reference}/consultation`} className="btn btn--primary">
                Complete questionnaire <Icon name="arrowRight" size={18} />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

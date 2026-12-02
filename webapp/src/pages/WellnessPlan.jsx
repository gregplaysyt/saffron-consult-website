import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getMyBookings } from '../api.js'
import Icon from '../components/Icon.jsx'

function formatDate(iso) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric',
  })
}

const ACTIVITY_LABEL = {
  gentle: 'Gentle pace',
  moderate: 'Balanced movement',
  active: 'Energising and active',
}

export default function WellnessPlan() {
  const [bookings, setBookings] = useState(null)

  useEffect(() => {
    let alive = true
    getMyBookings()
      .then((list) => { if (alive) setBookings(list) })
      .catch(() => { if (alive) setBookings([]) })
    return () => { alive = false }
  }, [])

  const withPlan = (bookings || []).filter(
    (b) => b.consultation_status === 'submitted' && (b.consultation_forms || []).length > 0,
  )

  return (
    <section className="section section--white">
      <div className="container">
        <Link to="/app" className="article-back">
          <Icon name="arrowLeft" size={16} /> Back to dashboard
        </Link>

        <div className="wellness">
          <div className="wellness__head">
            <p className="eyebrow">Wellness plan</p>
            <h1>Your personalised rest plan</h1>
            <p className="wellness__sub">
              Built from the questionnaire, so each traveller gets a retreat shaped around them.
            </p>
          </div>

          {bookings === null ? (
            <p>Loading your plan...</p>
          ) : withPlan.length === 0 ? (
            <div className="trips__empty">
              <p>Your plan appears here once you complete a wellness questionnaire.</p>
              <Link to="/retreats" className="btn btn--primary" style={{ marginTop: 16 }}>
                Browse retreats <Icon name="arrowRight" size={18} />
              </Link>
            </div>
          ) : (
            <div className="wellness__list">
              {withPlan.map((b) => (
                <div className="wellness__card" key={b.reference}>
                  <div className="wellness__card-head">
                    <div className="icon-tile icon-tile--navy">
                      <Icon name="heart" size={22} />
                    </div>
                    <div>
                      <h2>{b.retreat_name}</h2>
                      <p>{b.reference} · check-in {formatDate(b.check_in)}</p>
                    </div>
                  </div>

                  <div className="wellness__travellers">
                    {(b.consultation_forms || []).map((f) => (
                      <div className="wellness__traveller" key={f.traveler_index}>
                        <strong>Traveller {f.traveler_index + 1}</strong>
                        <ul>
                          <li>
                            <Icon name="leaf" size={14} /> {ACTIVITY_LABEL[f.activity_level] || f.activity_level}
                          </li>
                          {f.dietary_requirements && (
                            <li>
                              <Icon name="check" size={14} /> Diet: {f.dietary_requirements}
                            </li>
                          )}
                          {f.preferred_spa_treatments && (
                            <li>
                              <Icon name="drop" size={14} /> Spa: {f.preferred_spa_treatments}
                            </li>
                          )}
                          {f.preferred_contact_time && (
                            <li>
                              <Icon name="clock" size={14} /> Reach me: {f.preferred_contact_time}
                            </li>
                          )}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <Link to={`/app/messages/${b.reference}`} className="btn btn--ghost">
                    Ask your consultant <Icon name="arrowRight" size={18} />
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

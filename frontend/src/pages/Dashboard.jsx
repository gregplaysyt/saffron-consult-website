import { useEffect, useState } from 'react'
import { Navigate, Link } from 'react-router-dom'
import { getMyBookings } from '../api.js'
import { useAuth } from '../auth.jsx'
import Icon from '../components/Icon.jsx'
import { formatNgn } from './Retreats.jsx'

function formatDate(iso) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric',
  })
}

const TILES = [
  { icon: 'compass', title: 'Discover retreats', text: 'Browse and book wellness retreats.', to: '/retreats' },
  { icon: 'document', title: 'My trips', text: 'See your bookings and itineraries.', to: '/app/trips' },
  { icon: 'mail', title: 'Messages', text: 'Chat with your consultant.', to: '/app/messages' },
  { icon: 'heart', title: 'Wellness plan', text: 'Your personalised rest plan.', to: '/app/wellness' },
  { icon: 'settings', title: 'Account settings', text: 'Update your profile and preferences.', to: '/app/settings' },
  { icon: 'bell', title: 'Notifications', text: 'Booking updates and reminders.', to: '/app/notifications' },
]

function nextStepFor(booking) {
  if (!booking) return null
  if (booking.consultation_status !== 'submitted') {
    return {
      label: 'Complete your wellness questionnaire',
      hint: 'Tell us how each traveller likes to rest, so we can tailor the retreat.',
      icon: 'heart',
      to: `/app/trips/${booking.reference}/consultation`,
    }
  }
  return {
    label: 'Message your consultant',
    hint: 'Your questionnaire is in. Ask anything as you get ready to travel.',
    icon: 'mail',
    to: `/app/messages/${booking.reference}`,
  }
}

export default function Dashboard() {
  const { user, loading, signOut } = useAuth()
  const [bookings, setBookings] = useState(null)

  useEffect(() => {
    let alive = true
    getMyBookings()
      .then((list) => { if (alive) setBookings(list) })
      .catch(() => { if (alive) setBookings([]) })
    return () => { alive = false }
  }, [])

  if (loading) {
    return (
      <section className="section section--white">
        <div className="container"><p>Loading your account...</p></div>
      </section>
    )
  }

  if (!user) return <Navigate to="/login" replace />

  const primary = bookings && bookings.length > 0 ? bookings[0] : null
  const next = nextStepFor(primary)
  const confirmed = (bookings || []).filter((b) => b.status === 'confirmed')

  return (
    <section className="section section--white">
      <div className="container">
        <div className="dashboard">
          <div className="dashboard__head">
            <div>
              <span className="eyebrow">The Saffron Sanctuary</span>
              <h1>Welcome back, {user.name?.split(' ')[0] || 'traveller'}.</h1>
              <p>Plan, book and manage your wellness travel here.</p>
            </div>
            <button type="button" className="btn btn--navy" onClick={signOut}>
              Sign out
            </button>
          </div>

          {primary && next ? (
            <div className="dashboard__next">
              <div className="dashboard__next-icon icon-tile icon-tile--navy">
                <Icon name={next.icon} size={24} />
              </div>
              <div className="dashboard__next-body">
                <span className="dashboard__next-kicker">Next step · {primary.retreat_name}</span>
                <h2>{next.label}</h2>
                <p>{next.hint}</p>
              </div>
              <Link to={next.to} className="btn btn--primary">
                {next.label.split(' ')[0] === 'Message' ? 'Open chat' : 'Get started'}
                <Icon name="arrowRight" size={18} />
              </Link>
            </div>
          ) : (
            <div className="dashboard__next">
              <div className="dashboard__next-icon icon-tile icon-tile--navy">
                <Icon name="compass" size={24} />
              </div>
              <div className="dashboard__next-body">
                <span className="dashboard__next-kicker">Your journey begins here</span>
                <h2>Book your first retreat</h2>
                <p>Browse our wellness escapes and start planning a calmer trip.</p>
              </div>
              <Link to="/retreats" className="btn btn--primary">
                Explore retreats <Icon name="arrowRight" size={18} />
              </Link>
            </div>
          )}

          <div className="dashboard__grid">
            {TILES.map((tile) => (
              <Link to={tile.to} className="dashboard__tile dashboard__tile--link" key={tile.title}>
                <div className="icon-tile icon-tile--navy">
                  <Icon name={tile.icon} size={22} />
                </div>
                <h3>{tile.title}</h3>
                <p>{tile.text}</p>
                <span className="dashboard__link">
                  Open <Icon name="arrowRight" size={14} />
                </span>
              </Link>
            ))}
          </div>

          {confirmed.length > 0 && (
            <div className="dashboard__trips">
              <h2>Upcoming trips</h2>
              <div className="dashboard__trips-list">
                {confirmed.map((b) => (
                  <Link to={`/app/trips/${b.reference}`} className="dashboard__trip" key={b.reference}>
                    <div className="icon-tile icon-tile--navy">
                      <Icon name="calendar" size={18} />
                    </div>
                    <div className="dashboard__trip-body">
                      <strong>{b.retreat_name}</strong>
                      <span>{formatDate(b.check_in)} · {b.party_size} traveller{b.party_size === 1 ? '' : 's'}</span>
                    </div>
                    <span className="dashboard__trip-total">{formatNgn(b.total)}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="dashboard__staff">
            <div className="icon-tile icon-tile--navy">
              <Icon name="shield" size={18} />
            </div>
            <div>
              <strong>Staff tools</strong>
              <p>Manage bookings, retreats and consultants.</p>
            </div>
            <Link to="/admin" className="btn btn--ghost">Admin console</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

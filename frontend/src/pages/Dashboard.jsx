import { Navigate, Link } from 'react-router-dom'
import { useAuth } from '../auth.jsx'
import Icon from '../components/Icon.jsx'

// The client area. A small welcome dashboard for now; the tiles below grow
// into the real features (trips, messages, payments) in later phases.
const TILES = [
  { icon: 'compass', title: 'Discover retreats', text: 'Browse and book wellness retreats.', to: '/retreats', ready: true },
  { icon: 'document', title: 'My trips', text: 'See your bookings and itineraries.', to: '/app/trips', ready: true },
  { icon: 'mail', title: 'Messages', text: 'Chat with your consultant.', to: '/app/messages', ready: true },
  { icon: 'heart', title: 'Wellness plan', text: 'Your personalised rest plan.', to: '/app', ready: false },
]

export default function Dashboard() {
  const { user, loading, signOut } = useAuth()

  if (loading) {
    return (
      <section className="section section--white">
        <div className="container"><p>Loading your account...</p></div>
      </section>
    )
  }

  if (!user) return <Navigate to="/login" replace />

  return (
    <section className="section section--white">
      <div className="container">
        <div className="dashboard">
          <div className="dashboard__head">
            <div>
              <span className="eyebrow">Your Saffron</span>
              <h1>Welcome back, {user.name?.split(' ')[0] || 'traveller'}.</h1>
              <p>Plan, book and manage your wellness travel here.</p>
            </div>
            <button type="button" className="btn btn--navy" onClick={signOut}>
              Sign out
            </button>
          </div>

          <div className="dashboard__grid">
            {TILES.map((tile) => (
              <div className="dashboard__tile" key={tile.title}>
                <div className="icon-tile icon-tile--navy">
                  <Icon name={tile.icon} size={22} />
                </div>
                <h3>{tile.title}</h3>
                <p>{tile.text}</p>
                {tile.ready ? (
                  <Link to={tile.to} className="dashboard__link">
                    Open <Icon name="arrowRight" size={14} />
                  </Link>
                ) : (
                  <span className="dashboard__soon">Coming soon</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getMyBookings } from '../api.js'
import Icon from '../components/Icon.jsx'

function formatDate(iso) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric',
  })
}

export default function Messages() {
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

        <div className="chat">
          <div className="chat__head">
            <p className="eyebrow">Messages</p>
            <h1>Chat with your consultant</h1>
            <p className="chat__sub">
              Pick a trip to see your conversation, or start a new one.
            </p>
          </div>

          {bookings === null ? (
            <p>Loading your conversations...</p>
          ) : bookings.length === 0 ? (
            <div className="trips__empty">
              <p>You have no trips yet, so there is no conversation to open.</p>
              <Link to="/retreats" className="btn btn--primary" style={{ marginTop: 16 }}>
                Browse retreats <Icon name="arrowRight" size={18} />
              </Link>
            </div>
          ) : (
            <div className="chat__list">
              {bookings.map((b) => (
                <Link to={`/app/messages/${b.reference}`} className="chat-row" key={b.reference}>
                  <div className="chat-row__avatar">
                    <Icon name="mail" size={20} />
                  </div>
                  <div className="chat-row__body">
                    <strong>{b.retreat_name}</strong>
                    <span>{b.reference} · {formatDate(b.check_in)}</span>
                  </div>
                  <Icon name="arrowRight" size={16} className="chat-row__arrow" />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

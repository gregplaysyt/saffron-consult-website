import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import '../styles/account.css'

const NOTIFICATIONS = [
  { icon: 'check', tone: 'green', title: 'Booking confirmed', text: 'Your Marrakech Hammam booking is confirmed.', time: '2 hours ago', unread: true },
  { icon: 'mail', tone: 'orange', title: 'New message from Yara', text: 'Your consultant replied to your conversation.', time: '5 hours ago', unread: true },
  { icon: 'wallet', tone: 'orange', title: 'Payment reminder', text: 'Your final balance is due on 2 March.', time: 'Yesterday', unread: false },
  { icon: 'leaf', tone: 'green', title: 'Wellness plan ready', text: 'Your personalised plan is ready to view.', time: '3 days ago', unread: false },
  { icon: 'calendar', tone: 'navy', title: 'Trip starts soon', text: 'Your retreat begins in 7 days.', time: '4 days ago', unread: false },
]

export default function Notifications() {
  return (
    <section className="section notif">
      <div className="container">
        <Link to="/app" className="article-back">
          <Icon name="arrowLeft" size={16} /> Back to dashboard
        </Link>

        <div className="notif__head">
          <h1>Notifications</h1>
          <p className="notif__sub">Updates about your journeys, messages and payments.</p>
        </div>

        <div className="notif-list">
          {NOTIFICATIONS.map((n) => (
            <div className={`notif-row ${n.unread ? 'is-unread' : ''}`} key={n.title}>
              <div className={`notif-row__icon notif-row__icon--${n.tone}`}>
                <Icon name={n.icon} size={18} />
              </div>
              <div className="notif-row__body">
                <div className="notif-row__top">
                  <strong className="notif-row__title">{n.title}</strong>
                  {n.unread && <span className="notif-row__dot" aria-label="Unread" />}
                </div>
                <p className="notif-row__text">{n.text}</p>
              </div>
              <span className="notif-row__time">{n.time}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

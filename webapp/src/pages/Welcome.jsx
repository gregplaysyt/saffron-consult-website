import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import logoWhite from '../assets/logo-white.png'

// The front door to the Sanctuary app. Shown when someone arrives from the
// marketing site ("Retreats" or "Sign in"), it explains what the app does and
// offers the main entry points before the sidebar shell takes over.
const FEATURES = [
  {
    icon: 'compass',
    title: 'Book a retreat',
    text: 'Browse hand-picked wellness retreats and reserve your dates in a few clicks.',
  },
  {
    icon: 'calendar',
    title: 'Track every trip',
    text: 'Itineraries, payments and travel documents, kept together for you.',
  },
  {
    icon: 'mail',
    title: 'Chat with your consultant',
    text: 'Message your consultant before, during and after your stay, any time.',
  },
]

export default function Welcome() {
  return (
    <>
      <section className="hero welcome">
        <div
          className="hero__bg"
          aria-hidden="true"
          style={{ backgroundImage: 'url(images/hero.jpg)' }}
        />
        <div className="hero__glow" aria-hidden="true" />
        <div className="container">
          <a href="../" className="welcome__back">
            <Icon name="arrowLeft" size={16} /> Back to website
          </a>

          <div className="welcome__head">
            <img src={logoWhite} alt="The Saffron Sanctuary" className="welcome__logo" />
            <p className="eyebrow">The Saffron Sanctuary</p>
            <h1>Your retreats, plans and messages, all in one calm place.</h1>
            <p className="hero__body">
              Sign in to book wellness retreats, keep track of your trips and talk to your
              consultant whenever you need.
            </p>
          </div>

          <div className="hero__actions">
            <Link to="/login" className="btn btn--primary">
              Sign in <Icon name="arrowRight" size={18} />
            </Link>
            <Link to="/register" className="btn btn--ghost">
              Create account
            </Link>
            <Link to="/retreats" className="btn btn--ghost">
              Browse retreats
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="grid grid-3">
            {FEATURES.map((f) => (
              <article className="service-card card" key={f.title}>
                <span className="icon-tile">
                  <Icon name={f.icon} size={22} />
                </span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

import { Link } from 'react-router-dom'
import { useAuth } from '../auth.jsx'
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
  const { user, signOut } = useAuth()
  const signedIn = Boolean(user)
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
            <img src={logoWhite} alt="Saffron Consult Portal" className="welcome__logo" />
            <p className="eyebrow">Saffron Consult Portal</p>
            <h1>Your retreats, plans and messages, all in one calm place.</h1>
            <p className="hero__body">
              {signedIn
                ? `Welcome back${user?.name ? `, ${user.name}` : ''}. Head to your portal to manage your trips and messages.`
                : 'Sign in to book wellness retreats, keep track of your trips and talk to your consultant whenever you need.'}
            </p>
          </div>

          <div className="hero__actions">
            {signedIn ? (
              <>
                <Link to="/app" className="btn btn--primary">
                  Open my portal <Icon name="arrowRight" size={18} />
                </Link>
                <Link to="/retreats" className="btn btn--ghost">
                  Browse retreats
                </Link>
                <button type="button" className="btn btn--ghost" onClick={signOut}>
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn--primary">
                  Sign in <Icon name="arrowRight" size={18} />
                </Link>
                <Link to="/register" className="btn btn--ghost">
                  Create account
                </Link>
                <Link to="/retreats" className="btn btn--ghost">
                  Browse retreats
                </Link>
              </>
            )}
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

      <section className="section section--light">
        <div className="container">
          <div className="stats-strip stats-strip--about">
            <div>
              <div className="stat__value">30+</div>
              <div className="stat__label">Hand-picked retreats</div>
            </div>
            <div>
              <div className="stat__value">2,400+</div>
              <div className="stat__label">Happy travellers</div>
            </div>
            <div>
              <div className="stat__value">4.9</div>
              <div className="stat__label">Average rating</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="section-head">
            <div className="section-head__body">
              <p className="eyebrow">How it works</p>
              <h2 className="section-head__title">How your sanctuary works</h2>
              <p className="section-head__intro">
                Three simple steps from arrival to a fully planned retreat.
              </p>
            </div>
          </div>
          <div className="grid grid-3">
            <div className="how-card card">
              <span className="how-card__number">01</span>
              <h3>Create your account</h3>
              <p>Sign up in under a minute and your private sanctuary is ready.</p>
            </div>
            <div className="how-card card">
              <span className="how-card__number">02</span>
              <h3>Book your retreat</h3>
              <p>Browse retreats, pick your dates and travellers, and reserve your spot.</p>
            </div>
            <div className="how-card card">
              <span className="how-card__number">03</span>
              <h3>Track and chat</h3>
              <p>Follow your itinerary, finish your wellness plan and message your consultant.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { submitEnquiry } from '../api.js'
import Icon from '../components/Icon.jsx'

const RESPONSE_CARDS = [
  { icon: 'mail', title: 'Enquiry by email', detail: 'same working day' },
  { icon: 'heart', title: 'Retreat shortlist', detail: 'within 2 working days' },
  { icon: 'drop', title: 'Spa booking check', detail: 'within 1 working day' },
]

const INITIAL_FORM = {
  name: '',
  email: '',
  destination: '',
  travellers: '',
  budget: '',
  message: '',
}

function formatDay(iso) {
  if (!iso) return ''
  const date = new Date(`${iso}T00:00:00`)
  if (Number.isNaN(date.getTime())) return iso
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function formatDateRange(checkIn, checkOut) {
  if (!checkIn && !checkOut) return ''
  if (checkIn && checkOut) return `${formatDay(checkIn)} - ${formatDay(checkOut)}`
  return formatDay(checkIn || checkOut)
}

// Turn the home page enquiry into the contact form's initial values so the
// user never has to type their destination or dates twice.
function buildPrefill(state) {
  const dates = formatDateRange(state?.checkIn, state?.checkOut)
  let destination = state?.destination || ''
  if (dates) {
    destination = destination ? `${destination} (${dates})` : dates
  }
  return {
    destination,
    travellers: state?.travellers || '',
  }
}

export default function Contact() {
  const location = useLocation()
  const [form, setForm] = useState(() => ({
    ...INITIAL_FORM,
    ...buildPrefill(location.state),
  }))
  const [consent, setConsent] = useState(false)
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [errorMessage, setErrorMessage] = useState('')

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()

    if (!consent) {
      setStatus('error')
      setErrorMessage('Please confirm you are happy for us to reply by email.')
      return
    }

    const required = ['name', 'email', 'destination', 'travellers', 'budget', 'message']
    if (required.some((field) => !String(form[field] || '').trim())) {
      setStatus('error')
      setErrorMessage('Please fill in every field so we can plan your retreat.')
      return
    }

    setStatus('sending')
    setErrorMessage('')

    try {
      await submitEnquiry(form)
      setStatus('success')
      setForm(INITIAL_FORM)
      setConsent(false)
    } catch (err) {
      setStatus('error')
      setErrorMessage(
        err.fieldErrors
          ? 'Please check the highlighted fields and try again.'
          : 'Something went wrong. Please email info@saffronconsult.com instead.'
      )
    }
  }

  return (
    <>
      <section className="page-header">
        <div
          className="page-header__bg"
          aria-hidden="true"
          style={{ backgroundImage: 'url(images/hero-contact.jpg)' }}
        />
        <div className="container">
          <p className="eyebrow">Contact</p>
          <h1>Tell us how you want to feel.</h1>
          <p className="sub">
            Tell our designers how you want to feel when you get home. A 30-minute call is free,
            and you leave it with a shortlist of retreats whether or not you book.
          </p>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="grid grid-3">
            {RESPONSE_CARDS.map((card) => (
              <article className="response-card card reveal" key={card.title}>
                <span className="icon-tile icon-tile--navy">
                  <Icon name={card.icon} size={22} />
                </span>
                <h3>{card.title}</h3>
                <p>{card.detail}</p>
              </article>
            ))}
          </div>
          <p className="response-note">
            Booked clients reach their designer on the number in their itinerary, at any hour.
          </p>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-form-wrap" id="contact-form">
              <h2>Tell us about the rest you need</h2>

              {status === 'success' && (
                <div className="notice notice--success" role="status">
                  Thank you, your enquiry has been received. We will reply within one working day.
                </div>
              )}
              {status === 'error' && (
                <div className="notice notice--error" role="alert">
                  {errorMessage}
                </div>
              )}

              <form className="form" onSubmit={handleSubmit} noValidate>
                <div className="form-field">
                  <label htmlFor="name">Full name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Amara Mensah"
                    required
                    value={form.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field form-field--full">
                  <label htmlFor="destination">Destination and rough dates</label>
                  <input
                    id="destination"
                    name="destination"
                    type="text"
                    placeholder="Ubud, a week, to truly switch off"
                    required
                    value={form.destination}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="travellers">Travellers</label>
                  <input
                    id="travellers"
                    name="travellers"
                    type="text"
                    placeholder="2 adults"
                    required
                    value={form.travellers}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="budget">Budget per person</label>
                  <input
                    id="budget"
                    name="budget"
                    type="text"
                    placeholder="₦4,200,000 to 7,300,000"
                    required
                    value={form.budget}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field form-field--full">
                  <label htmlFor="message">What should we know?</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Two adults, a slow pace, and we would rather wake up without an alarm than see everything."
                    required
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>

                <label className="consent">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                  />
                  <span>
                    Happy for Saffron to reply by email. We never add you to a mailing list.
                  </span>
                </label>

                <button type="submit" className="btn btn--primary" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending...' : 'Send enquiry'}
                </button>
              </form>
            </div>

            <aside className="office">
              <h3>Saffron office</h3>
              <ul>
                <li>
                  <Icon name="location" size={18} />
                  <span>Lagos, Nigeria</span>
                </li>
                <li>
                  <Icon name="phone" size={18} />
                  <a href="tel:07038392522">0703 839 2522</a>
                </li>
                <li>
                  <Icon name="mail" size={18} />
                  <a href="mailto:info@saffronconsult.com">info@saffronconsult.com</a>
                </li>
                <li>
                  <Icon name="clock" size={18} />
                  <span>Monday to Friday, 08:00 to 18:00 GMT</span>
                </li>
              </ul>
              <p>
                Consultations are by appointment, so our diary stays clear for the people on the
                other side of the desk.
              </p>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}

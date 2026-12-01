import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { submitEnquiry } from '../api.js'
import Icon from '../components/Icon.jsx'

const RESPONSE_CARDS = [
  { icon: 'mail', title: 'Enquiry by email', detail: 'same working day' },
  { icon: 'compass', title: 'Route outline', detail: 'within 2 working days' },
  { icon: 'document', title: 'Visa document check', detail: 'within 1 working day' },
]

const INITIAL_FORM = {
  name: '',
  email: '',
  destination: '',
  travellers: '',
  budget: '',
  message: '',
}

export default function Contact() {
  const location = useLocation()
  const [form, setForm] = useState({
    ...INITIAL_FORM,
    destination: location.state?.destination || '',
  })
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
        <div className="container">
          <p className="eyebrow">Contact</p>
          <h1>Start with a conversation.</h1>
          <p className="sub">
            Tell our consultants where you would like to go and what matters to you. A 30-minute
            call is free, and you leave it with a route outline whether or not you book.
          </p>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="grid grid-3">
            {RESPONSE_CARDS.map((card) => (
              <article className="response-card card" key={card.title}>
                <span className="icon-tile icon-tile--navy">
                  <Icon name={card.icon} size={22} />
                </span>
                <h3>{card.title}</h3>
                <p>{card.detail}</p>
              </article>
            ))}
          </div>
          <p className="response-note">
            Booked clients reach their consultant on the emergency number in their itinerary, at
            any hour.
          </p>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-form-wrap">
              <h2>Tell us about your trip</h2>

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
                    placeholder="Japan, late October, about 10 nights"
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
                    placeholder="Two adults, a slow pace, and we would rather take the train between cities than fly."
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
                    Happy for Saffron Consult to reply by email. We never add you to a mailing
                    list.
                  </span>
                </label>

                <button type="submit" className="btn btn--primary" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending...' : 'Send enquiry'}
                </button>

                <p className="privacy-note">
                  We reply within one working day. No mailing list, and we never resell your
                  details.
                </p>
              </form>
            </div>

            <aside className="office">
              <h3>Saffron Consult office</h3>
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

import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getDestinations } from '../api.js'
import SectionHeading from '../components/SectionHeading.jsx'
import DestinationCard from '../components/DestinationCard.jsx'
import CtaBand from '../components/CtaBand.jsx'
import Faq from '../components/Faq.jsx'
import Icon from '../components/Icon.jsx'
import HeroDropdown from '../components/HeroDropdown.jsx'

const EXPERIENCES = [
  {
    icon: 'sun',
    title: 'Mind & Body Experiences',
    body: 'Yoga, meditation and mindful movement that settle the mind and re-energise the body.',
  },
  {
    icon: 'drop',
    title: 'Spa & Thermal Escapes',
    body: 'Hot springs, hammams and resort spas, with the treatment time already built in.',
  },
  {
    icon: 'leaf',
    title: 'Nature & Adventure Getaways',
    body: 'Green landscapes and gentle outdoor journeys that reconnect you with nature.',
  },
  {
    icon: 'globe',
    title: 'Cultural & Wellness Journeys',
    body: 'Local traditions, food and rituals woven into a restorative, meaningful trip.',
  },
  {
    icon: 'moon',
    title: 'Rest & Digital Detox',
    body: 'Slow itineraries with long mornings, quiet stays and no packed schedules.',
  },
  {
    icon: 'users',
    title: 'Solo & Group Escapes',
    body: 'Curated trips whether you travel alone, with a partner, or in a group.',
  },
]

export default function Home() {
  const [destinations, setDestinations] = useState([])
  const [enquiry, setEnquiry] = useState({
    destination: '',
    checkIn: '',
    checkOut: '',
    travellers: '',
  })
  const navigate = useNavigate()

  useEffect(() => {
    getDestinations().then(setDestinations)
  }, [])

  const featured = destinations.slice(0, 3)
  const today = new Date().toISOString().split('T')[0]

  function handleEnquiryChange(e) {
    const { name, value } = e.target
    setEnquiry((prev) => ({ ...prev, [name]: value }))
  }

  // Carry the enquiry bar's answers over to the contact form so the user
  // never has to type their destination or dates twice.
  function startPlanning(e) {
    if (e) e.preventDefault()
    navigate('/contact#contact-form', { state: { ...enquiry } })
  }

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div
          className="hero__bg"
          aria-hidden="true"
          style={{ backgroundImage: "url(images/hero.jpg)" }}
        />
        <div className="hero__glow" aria-hidden="true" />
        <div className="hero__blob hero__blob--1" aria-hidden="true" />
        <div className="hero__blob hero__blob--2" aria-hidden="true" />
        <div className="hero__blob hero__blob--3" aria-hidden="true" />
        <div className="container">
          <div className="hero__copy">
            <p className="eyebrow hero__rise" style={{ '--d': '0ms' }}>
              Saffron Consult
            </p>
            <h1 className="hero__rise" style={{ '--d': '90ms' }}>
              Travel that helps you slow down, not speed up.
            </h1>
            <p className="hero__body hero__rise" style={{ '--d': '180ms' }}>
              We curate restorative escapes and wellness experiences, from peaceful retreats and
              spa getaways to tranquil stays. Every experience is thoughtfully designed to help
              you slow down, reconnect with yourself and return home feeling refreshed, renewed
              and restored.
            </p>
            <div className="hero__actions hero__rise" style={{ '--d': '270ms' }}>
              <a href="sanctuary/" className="btn btn--primary">
                Start your journey
                <Icon name="arrowRight" size={18} />
              </a>
              <Link to="/destinations" className="btn btn--ghost">
                Explore destinations
              </Link>
            </div>
          </div>

          <form className="enquiry-bar hero__rise" style={{ '--d': '360ms' }} onSubmit={startPlanning}>
            <HeroDropdown
              id="enq-destination"
              label="Destination"
              icon="location"
              placeholder="Where would you like to rest?"
              value={enquiry.destination}
              options={destinations.map((d) => ({ value: d.name, label: d.name }))}
              onChange={(value) => setEnquiry((prev) => ({ ...prev, destination: value }))}
            />
            <div className="enquiry-bar__field">
              <label htmlFor="enq-checkin">Start date</label>
              <div className="enquiry-bar__date">
                <Icon name="calendar" size={18} className="enquiry-bar__date-icon" />
                <input
                  id="enq-checkin"
                  name="checkIn"
                  type="date"
                  min={today}
                  value={enquiry.checkIn}
                  onChange={handleEnquiryChange}
                />
              </div>
            </div>
            <div className="enquiry-bar__field">
              <label htmlFor="enq-checkout">End date</label>
              <div className="enquiry-bar__date">
                <Icon name="calendar" size={18} className="enquiry-bar__date-icon" />
                <input
                  id="enq-checkout"
                  name="checkOut"
                  type="date"
                  min={enquiry.checkIn || today}
                  value={enquiry.checkOut}
                  onChange={handleEnquiryChange}
                />
              </div>
            </div>
            <HeroDropdown
              id="enq-travellers"
              label="Travellers"
              icon="users"
              placeholder="How many?"
              value={enquiry.travellers}
              options={[
                { value: '1 adult', label: '1 adult' },
                { value: '2 adults', label: '2 adults' },
                { value: '3 adults', label: '3 adults' },
                { value: '4 adults', label: '4 adults' },
                { value: '5+ adults', label: '5+ adults' },
              ]}
              onChange={(value) => setEnquiry((prev) => ({ ...prev, travellers: value }))}
            />
            <button type="submit" className="btn btn--primary">
              Start planning
            </button>
          </form>
        </div>
      </section>

      {/* Wellness experiences */}
      <section className="section section--white" id="retreats">
        <div className="container">
          <SectionHeading
            eyebrow="What we offer"
            title="Wellness Experiences"
            intro="One designer stays with your retreat from the first call to the flight home, so you never repeat yourself."
          />
          <div className="grid grid-3">
            {EXPERIENCES.map((service) => (
              <article className="service-card card reveal" key={service.title}>
                <span className="icon-tile">
                  <Icon name={service.icon} size={22} />
                </span>
                <h3>{service.title}</h3>
                <p>{service.body}</p>
                <Link to="/contact" className="link-more">
                  Learn more
                  <Icon name="arrowRight" size={16} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Featured destinations */}
      <section className="section section--light">
        <div className="container">
          <SectionHeading
            eyebrow="Destinations"
            title="Places we would send you to breathe."
            action={
              <Link to="/destinations" className="btn btn--navy">
                View all destinations
                <Icon name="arrowRight" size={16} />
              </Link>
            }
          />
          <div className="grid grid-3">
            {featured.map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>
        </div>
      </section>

      <Faq />
      <CtaBand />
    </>
  )
}

import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getDestinations } from '../api.js'
import SectionHeading from '../components/SectionHeading.jsx'
import DestinationCard from '../components/DestinationCard.jsx'
import CtaBand from '../components/CtaBand.jsx'
import Icon from '../components/Icon.jsx'

const RETREATS = [
  {
    icon: 'leaf',
    title: 'Yoga and meditation retreats',
    body: 'Teacher-led weeks and quiet hideaways chosen for calm, not crowds.',
  },
  {
    icon: 'drop',
    title: 'Spa and thermal getaways',
    body: 'Hot springs, hammams and resort spas, with the treatment time already built in.',
  },
  {
    icon: 'moon',
    title: 'Rest and digital detox',
    body: 'Slow itineraries with long mornings, quiet stays and no packed schedules.',
  },
]

export default function Home() {
  const [destinations, setDestinations] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    getDestinations().then(setDestinations)
  }, [])

  const featured = destinations.slice(0, 3)

  function handleEnquirySubmit(e) {
    e.preventDefault()
    const data = new FormData(e.target)
    // Hand the destination across to the contact form so the user does not
    // have to type it twice.
    navigate('/contact', { state: { destination: data.get('destination') || '' } })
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
        <div className="container">
          <div className="hero__copy">
            <p className="eyebrow hero__rise" style={{ '--d': '0ms' }}>
              Saffron Consult
            </p>
            <h1 className="hero__rise" style={{ '--d': '90ms' }}>
              Travel that helps you slow down, not speed up.
            </h1>
            <p className="hero__body hero__rise" style={{ '--d': '180ms' }}>
              We plan wellness retreats and restorative escapes - spa stays, yoga weeks, thermal
              baths and quiet places - so you come home rested instead of tired.
            </p>
            <div className="hero__actions hero__rise" style={{ '--d': '270ms' }}>
              <Link to="/contact" className="btn btn--primary">
                Plan my retreat
                <Icon name="arrowRight" size={18} />
              </Link>
              <Link to="/destinations" className="btn btn--ghost">
                Explore destinations
              </Link>
            </div>
          </div>

          <form className="enquiry-bar hero__rise" style={{ '--d': '360ms' }} onSubmit={handleEnquirySubmit}>
            <div className="enquiry-bar__field">
              <label htmlFor="enq-destination">Destination</label>
              <input
                id="enq-destination"
                name="destination"
                type="text"
                placeholder="Where would you like to rest?"
              />
            </div>
            <div className="enquiry-bar__field">
              <label htmlFor="enq-dates">Travel dates</label>
              <input id="enq-dates" name="dates" type="text" placeholder="Add dates" />
            </div>
            <div className="enquiry-bar__field">
              <label htmlFor="enq-travellers">Travellers</label>
              <input id="enq-travellers" name="travellers" type="text" placeholder="2 adults" />
            </div>
            <button type="submit" className="btn btn--primary">
              Start planning
            </button>
          </form>
        </div>
      </section>

      {/* Retreat styles */}
      <section className="section section--white" id="retreats">
        <div className="container">
          <SectionHeading
            eyebrow="What we plan"
            title="Retreats that put rest back in the plan."
            intro="One designer stays with your retreat from the first call to the flight home, so you never repeat yourself."
          />
          <div className="grid grid-3">
            {RETREATS.map((service) => (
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

      <CtaBand />
    </>
  )
}

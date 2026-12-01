import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getDestinations } from '../api.js'
import SectionHeading from '../components/SectionHeading.jsx'
import DestinationCard from '../components/DestinationCard.jsx'
import CtaBand from '../components/CtaBand.jsx'
import Icon from '../components/Icon.jsx'

const SERVICES = [
  {
    icon: 'compass',
    title: 'Trip planning',
    body: 'Route design built around how long you can travel and what you actually want to see.',
  },
  {
    icon: 'document',
    title: 'Visas and paperwork',
    body: 'Entry requirements, application timelines and document checks, handled before they become urgent.',
  },
  {
    icon: 'users',
    title: 'Groups and business travel',
    body: 'Family groups, school trips and small teams, with one point of contact and one clear itinerary per traveller.',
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
        <div className="container">
          <div className="hero__copy">
            <p className="eyebrow">Saffron Consult</p>
            <h1>Travel that is planned with care, not chance.</h1>
            <p className="hero__body">
              We are an independent travel consultancy. Tell us where you want to go and our
              consultants handle the route, the paperwork and the details in between, so the
              journey is ready before you leave.
            </p>
            <div className="hero__actions">
              <Link to="/contact" className="btn btn--primary">
                Plan my trip
                <Icon name="arrowRight" size={18} />
              </Link>
              <Link to="/destinations" className="btn btn--ghost">
                Explore destinations
              </Link>
            </div>
          </div>

          <form className="enquiry-bar" onSubmit={handleEnquirySubmit}>
            <div className="enquiry-bar__field">
              <label htmlFor="enq-destination">Destination</label>
              <input
                id="enq-destination"
                name="destination"
                type="text"
                placeholder="Where would you like to go?"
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
              Start enquiry
            </button>
          </form>
        </div>
      </section>

      {/* Services */}
      <section className="section section--white" id="services">
        <div className="container">
          <SectionHeading
            eyebrow="Consultancy services"
            title="Everything between the idea and the departure gate."
            intro="One consultant stays with your itinerary from the first call to the return flight, so you never repeat yourself."
          />
          <div className="grid grid-3">
            {SERVICES.map((service) => (
              <article className="service-card card" key={service.title}>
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
            title="Itineraries we know street by street."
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

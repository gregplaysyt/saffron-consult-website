import { useEffect, useState } from 'react'
import { getDestinations } from '../api.js'
import DestinationCard from '../components/DestinationCard.jsx'
import Icon from '../components/Icon.jsx'

// Order matters: continents are shown in this order and skipped when empty.
const CONTINENTS = ['Europe', 'Asia', 'Africa', 'Americas', 'Middle East']

export default function Destinations() {
  const [destinations, setDestinations] = useState([])

  useEffect(() => {
    getDestinations().then(setDestinations)
  }, [])

  return (
    <>
      <section className="page-header">
        <div
          className="page-header__bg"
          aria-hidden="true"
          style={{ backgroundImage: 'url(images/hero-destinations.jpg)' }}
        />
        <div className="container">
          <p className="eyebrow">Destinations</p>
          <h1>Places that make you breathe out when you arrive.</h1>
          <p className="sub">
            Every retreat below is one we have rested in ourselves. Choose a continent, pick a
            place, and your designer will shape it around your dates, your pace and your budget.
          </p>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="custom-banner">
            <div>
              <p className="eyebrow">Custom retreats</p>
              <h2>Design your own escape</h2>
              <p className="custom-banner__text">
                Tell us where you want to go and how long you want to stay. We shape the rest
                around you, one conversation at a time.
              </p>
            </div>
            <a href="sanctuary/#/custom" className="btn btn--primary">
              Design your own retreat <Icon name="arrowRight" size={18} />
            </a>
          </div>

          {CONTINENTS.map((continent) => {
            const items = destinations.filter((d) => d.region === continent)
            if (!items.length) return null
            return (
              <div className="region-group" key={continent}>
                <div className="region-group__head">
                  <h2>{continent}</h2>
                  <span className="region-group__count">
                    {items.length} {items.length === 1 ? 'destination' : 'destinations'}
                  </span>
                </div>
                <div className="grid grid-3">
                  {items.map((destination) => (
                    <DestinationCard key={destination.id} destination={destination} />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </>
  )
}

import { useEffect, useState } from 'react'
import { getDestinations } from '../api.js'
import DestinationCard from '../components/DestinationCard.jsx'

const REGIONS = ['All destinations', 'Europe', 'Asia', 'Africa', 'Americas', 'Middle East']

export default function Destinations() {
  const [destinations, setDestinations] = useState([])
  const [filter, setFilter] = useState('All destinations')

  useEffect(() => {
    getDestinations().then(setDestinations)
  }, [])

  const visible =
    filter === 'All destinations'
      ? destinations
      : destinations.filter((d) => d.region === filter)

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
            Every retreat below is one we have rested in ourselves. Choose a starting point and
            your designer will shape it around your dates, your pace and your budget.
          </p>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="chips" role="tablist" aria-label="Filter destinations">
            {REGIONS.map((region) => (
              <button
                key={region}
                type="button"
                role="tab"
                aria-selected={filter === region}
                className={`chip ${filter === region ? 'is-active' : ''}`}
                onClick={() => setFilter(region)}
              >
                {region}
              </button>
            ))}
          </div>

          {visible.length > 0 ? (
            <div className="grid grid-3">
              {visible.map((destination) => (
                <DestinationCard key={destination.id} destination={destination} />
              ))}
            </div>
          ) : (
            <p className="empty">No itineraries in this region yet. Try another filter.</p>
          )}
        </div>
      </section>
    </>
  )
}

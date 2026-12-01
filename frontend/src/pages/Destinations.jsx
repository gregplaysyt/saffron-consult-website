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
        <div className="container">
          <p className="eyebrow">Destinations</p>
          <h1>Places we know well, and where we would send you first.</h1>
          <p className="sub">
            Every itinerary below is one we have run ourselves. Choose a starting point and your
            consultant will shape it around your dates, your pace and your budget.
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

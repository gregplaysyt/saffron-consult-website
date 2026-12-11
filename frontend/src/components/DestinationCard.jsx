import Icon from './Icon.jsx'

// Deterministic placeholder gradients for regions without a photo, so cards
// stay on-brand even when image_url is empty.
const REGION_GRADIENTS = {
  Asia: 'linear-gradient(135deg, #1E2A5A 0%, #4A3D8A 100%)',
  Africa: 'linear-gradient(135deg, #1E2A5A 0%, #B4552D 100%)',
  Europe: 'linear-gradient(135deg, #1E2A5A 0%, #2C3868 60%, #A7AFCC 160%)',
  Americas: 'linear-gradient(135deg, #1E2A5A 0%, #2E6B8A 100%)',
  'Middle East': 'linear-gradient(135deg, #1E2A5A 0%, #C78B3C 100%)',
}

export default function DestinationCard({ destination }) {
  const gradient = REGION_GRADIENTS[destination.region] || REGION_GRADIENTS.Europe

  return (
    <article className="dest-card reveal reveal--side">
      <div
        className="dest-card__media"
        style={destination.image_url ? undefined : { background: gradient }}
      >
        {destination.image_url ? (
          <img
            src={destination.image_url}
            alt={`${destination.name}, ${destination.country}`}
            loading="lazy"
          />
        ) : (
          <div className="dest-card__placeholder">
            <Icon name="location" size={28} />
            <span>{destination.country}</span>
          </div>
        )}
        <span className="dest-card__region">{destination.region}</span>
      </div>

      <div className="dest-card__body">
        <p className="dest-card__country">{destination.country}</p>
        <h3 className="dest-card__name">{destination.name}</h3>
        {destination.description && <p className="dest-card__desc">{destination.description}</p>}
        <div className="dest-card__meta">
          <span>{destination.nights}</span>
          <span className="dest-card__price">{destination.price}</span>
        </div>
        <a
          className="btn btn--navy btn--sm dest-card__cta"
          href={`sanctuary/#/custom?dest=${encodeURIComponent(destination.name)}&nights=${encodeURIComponent(destination.nights)}`}
        >
          Plan this escape <Icon name="arrowRight" size={16} />
        </a>
      </div>
    </article>
  )
}

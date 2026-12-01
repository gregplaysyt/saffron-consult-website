import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'

// Reusable navy call-to-action band. Defaults carry the Home copy; other
// pages pass their own heading/body and drop the optional bits.
export default function CtaBand({
  eyebrow = 'Start here',
  heading = 'Tell us how you want to feel when you get home.',
  body = 'A 30-minute consultation is free, and you leave with a shortlist of retreats whether or not you book.',
  primaryLabel = 'Plan a retreat',
  primaryTo = '/contact',
  secondaryLabel = 'Or call 0703 839 2522',
  secondaryHref = 'tel:07038392522',
}) {
  return (
    <section className="section section--white">
      <div className="container">
        <div className="cta-band reveal">
          <div className="cta-band__copy">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h2>{heading}</h2>
            {body && <p>{body}</p>}
          </div>
          <div className="cta-band__actions">
            <Link to={primaryTo} className="btn btn--primary">
              {primaryLabel}
              <Icon name="arrowRight" size={18} />
            </Link>
            {secondaryLabel && (
              <a className="cta-band__call" href={secondaryHref}>
                {secondaryLabel}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

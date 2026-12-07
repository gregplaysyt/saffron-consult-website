import { Link } from 'react-router-dom'
import logoWhite from '../assets/logo-white.png'

const COLUMNS = [
  {
    title: 'Wellness Experiences',
    links: [
      { label: 'Mind & Body Experiences', href: '/#retreats' },
      { label: 'Spa & Thermal Escapes', href: '/#retreats' },
      { label: 'Nature & Adventure Getaways', href: '/#retreats' },
      { label: 'Cultural & Wellness Journeys', href: '/#retreats' },
      { label: 'Rest & Digital Detox', href: '/#retreats' },
      { label: 'Solo & Group Escapes', href: '/#retreats' },
    ],
  },
  {
    title: 'Destinations',
    links: ['Europe', 'Asia', 'Africa', 'Americas', 'Middle East'].map((region) => ({
      label: region,
      href: '/destinations',
    })),
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'Journal', href: '/travel-news' },
      { label: 'Forum', href: '/forum' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <div className="footer__logo">
              <img className="footer__logo-img" src={logoWhite} alt="Saffron" />
            </div>
            <p>Wellness travel and restorative experiences, planned with care since 2011.</p>
          </div>

          {COLUMNS.map((col) => (
            <div className="footer__col" key={col.title}>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith('/#') ? (
                      <Link to={{ pathname: '/', hash: link.href.slice(1) }}>{link.label}</Link>
                    ) : (
                      <Link to={link.href}>{link.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer__bottom">
          <span>© 2026 Saffron</span>
        </div>
      </div>
    </footer>
  )
}

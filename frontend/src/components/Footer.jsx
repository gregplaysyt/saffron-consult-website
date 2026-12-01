import { Link } from 'react-router-dom'
import logoWhite from '../assets/logo-white.png'

const COLUMNS = [
  {
    title: 'Retreats',
    links: [
      { label: 'Yoga and meditation', href: '/#retreats' },
      { label: 'Spa and thermal', href: '/#retreats' },
      { label: 'Rest and digital detox', href: '/#retreats' },
      { label: 'Solo rest', href: '/#retreats' },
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
            <p>Wellness travel and restorative retreats, planned with care since 2011.</p>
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
          <span>© 2025 Saffron</span>
        </div>
      </div>
    </footer>
  )
}

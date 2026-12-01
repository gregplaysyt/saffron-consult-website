import { Link } from 'react-router-dom'

const COLUMNS = [
  {
    title: 'Consultancy',
    links: [
      { label: 'Trip planning', href: '/#services' },
      { label: 'Visas and paperwork', href: '/#services' },
      { label: 'Groups and business', href: '/#services' },
      { label: 'Honeymoons', href: '/#services' },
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
      { label: 'Travel news', href: '/travel-news' },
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
              <span className="footer__mark" aria-hidden="true">S</span>
              <span className="footer__wordmark">Saffron Consult</span>
            </div>
            <p>
              Independent travel consultancy working with travellers and small teams since 2011.
            </p>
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
          <span>© 2025 Saffron Consult</span>
        </div>
      </div>
    </footer>
  )
}

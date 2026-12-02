import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'

function formatDate(iso) {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export default function NewsCard({ article }) {
  const to = `/travel-news/${article.slug || article.id}`

  return (
    <article className="news-card reveal reveal--side">
      {article.image_url && (
        <Link className="news-card__media" to={to} aria-hidden="true" tabIndex={-1}>
          <img src={article.image_url} alt="" loading="lazy" />
        </Link>
      )}

      <div className="news-card__content">
        <span className="tag">{article.category}</span>
        <h3 className="news-card__title">
          <Link to={to}>{article.title}</Link>
        </h3>
        <p className="news-card__excerpt">{article.excerpt}</p>

        <div className="news-card__meta">
          <time dateTime={article.date}>{formatDate(article.date)}</time>
          <span aria-hidden="true">-</span>
          <span>{article.read_time}</span>
        </div>

        <div className="news-card__footer">
          <span className="news-card__author">{article.author}</span>
          <Link className="link-more" to={to}>
            Read the briefing
            <Icon name="arrowRight" size={16} />
          </Link>
        </div>
      </div>
    </article>
  )
}

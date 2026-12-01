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
  return (
    <article className="news-card reveal">
      {article.image_url && (
        <div className="news-card__media">
          <img src={article.image_url} alt="" loading="lazy" />
        </div>
      )}

      <div className="news-card__content">
        <span className="tag">{article.category}</span>
        <h3 className="news-card__title">{article.title}</h3>
        <p className="news-card__excerpt">{article.excerpt}</p>

        <div className="news-card__meta">
          <time dateTime={article.date}>{formatDate(article.date)}</time>
          <span aria-hidden="true">-</span>
          <span>{article.read_time}</span>
        </div>

        <div className="news-card__footer">
          <span className="news-card__author">{article.author}</span>
          {/* Article detail pages are not part of this build; the link is kept as
              the spec requires the "Read the briefing" affordance. */}
          <a className="link-more" href="#top" onClick={(e) => e.preventDefault()}>
            Read the briefing
            <Icon name="arrowRight" size={16} />
          </a>
        </div>
      </div>
    </article>
  )
}

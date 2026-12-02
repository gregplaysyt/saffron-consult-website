export default function ThreadRow({ thread }) {
  return (
    <article className="thread reveal reveal--side">
      <div className="thread__avatar" aria-hidden="true">
        {thread.author_initials}
      </div>

      <div className="thread__body">
        <span className="tag tag--navy">{thread.category}</span>
        <h3 className="thread__title">{thread.title}</h3>
        <p className="thread__meta">
          <span>{thread.author_name}</span>
          <span aria-hidden="true">-</span>
          <span>{thread.last_activity}</span>
        </p>
      </div>

      <div className="thread__side">
        <div className="thread__replies">{thread.replies_count}</div>
        <div className="thread__replies-label">replies</div>
      </div>
    </article>
  )
}

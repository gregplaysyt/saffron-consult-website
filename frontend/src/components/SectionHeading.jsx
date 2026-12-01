// Shared heading block: eyebrow, title, optional intro line, and an optional
// action rendered on the right (e.g. a "View all destinations" button).
export default function SectionHeading({ eyebrow, title, intro, action }) {
  return (
    <div className="section-head reveal">
      <div className="section-head__body">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="section-head__title">{title}</h2>
        {intro && <p className="section-head__intro">{intro}</p>}
      </div>
      {action && <div className="section-head__action">{action}</div>}
    </div>
  )
}

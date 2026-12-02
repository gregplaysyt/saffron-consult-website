export default function TeamCard({ member }) {
  return (
    <article className="team-card card reveal reveal--side">
      <div className="team-card__avatar" aria-hidden="true">
        {member.avatar_url ? (
          <img src={member.avatar_url} alt="" loading="lazy" />
        ) : (
          member.initials
        )}
      </div>
      <h3 className="team-card__name">{member.name}</h3>
      <p className="team-card__role">{member.role}</p>
      <p className="team-card__focus">{member.focus}</p>
      <p className="team-card__languages">Speaks {member.languages}</p>
    </article>
  )
}

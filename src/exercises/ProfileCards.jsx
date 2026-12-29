export function ProfileCard({ name, email, designation, image }) {
  return (
    <article className="card profile-card">
      <img src={image} alt="" width="96" height="96" />
      <h3>{name}</h3>
      <p>{designation}</p>
      <a href={`mailto:${email}`}>{email}</a>
    </article>
  )
}

export default function ProfileCards({ profiles }) {
  return (
    <div className="card-grid">
      {profiles.map((profile) => <ProfileCard key={profile.email} {...profile} />)}
    </div>
  )
}

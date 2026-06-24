function ProfileCard({ name, profilePictureUrl, bio }) {
  return (
    <article className="profile-card">
      <img className="profile-image" src={profilePictureUrl} alt={`${name}'s profile`} />
      <div>
        <h1>{name}</h1>
        <p>{bio}</p>
      </div>
    </article>
  );
}

export default ProfileCard;

function MatchingCard({ user, onLike, onPoke }) {
  return (
    <article className="matching-card">

      <div className="card-top">
        <div className="profile-image">
          👤
        </div>

        <button
          className="like-button"
          onClick={() => onLike(user.id)}
        >
          ♡
        </button>
      </div>

      <div className="profile-label">
        익명 프로필
      </div>

      <h2>{user.profile.nickname}</h2>

      <p className="profile-description">
        취향이 비슷한 사람과 즐거운 시간을 보내고 싶어요.
      </p>

      <div className="tag-list">
        {user.profile.tags.map((tag) => (
          <span key={tag} className="profile-tag">
            {tag.replace("#", "")}
          </span>
        ))}
      </div>

      <button
        className="signal-button"
        onClick={() => onPoke(user.id)}
      >
        시그널 보내기
        <span>➤</span>
      </button>

    </article>
  )
}

export default MatchingCard
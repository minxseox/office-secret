function MatchingCard({ user, onLike, onPoke }) {
  return (
    <div className="matching-card">
      <h2>{user.profile.nickname}</h2>

      <p>{user.department}</p>

      <p>MBTI: {user.profile.mbti}</p>

      <p>좋아하는 간식: {user.profile.snack}</p>

      <div>
        {user.profile.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>

      <div>
        <button onClick={() => onLike(user.id)}>
          💗 호감 보내기
        </button>

        <button onClick={() => onPoke(user.id)}>
          👉 콕 찌르기
        </button>
      </div>
    </div>
  )
}

export default MatchingCard
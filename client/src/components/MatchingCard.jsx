import { useState } from 'react'

function MatchingCard({ user, onLike, onPoke }) {
  const [liked, setLiked] = useState(false)

  const handleLikeClick = () => {
    onLike(user.id)
    setLiked(true)
  }

  return (
    <div className="matching-card">
      <h2>{user.profile.nickname}</h2>

      <p>{user.department}</p>

      <p>MBTI: {user.profile.mbti}</p>

      <p>좋아하는 간식: {user.profile.snack}</p>

      <p>{user.profile.tags}</p>

      <div className="matching-card-buttons">
        <button
          className="like-button"
          onClick={handleLikeClick}
          disabled={liked}
        >
          {liked ? '💗 호감 보냄 ✓' : '💗 호감 보내기'}
        </button>

        <button
          className="poke-button"
          onClick={() => onPoke(user.id)}
        >
          👉 콕 찌르기
        </button>
      </div>
    </div>
  )
}

export default MatchingCard
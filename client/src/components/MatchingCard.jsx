import { useState } from "react";

function MatchingCard({ user, onLike, onPoke }) {
  const [isLiked, setIsLiked] = useState(false);

  const handleLikeClick = () => {
    setIsLiked((prev) => !prev);
    onLike?.(user.id);
  };

  return (
    <article className="matching-card">
      <div className="card-top">
        <div className="profile-image">👤</div>

        <button
          type="button"
          className={`like-button ${isLiked ? "active" : ""}`}
          onClick={handleLikeClick}
          style={{
            color: isLiked ? "#ef4444" : "#f87171",
            fontSize: "20px",
            lineHeight: 1,
            cursor: "pointer",
            transition: "transform 0.15s ease",
            transform: isLiked ? "scale(1.15)" : "scale(1)",
          }}
        >
          {isLiked ? "♥" : "♡"}
        </button>
      </div>

      <div className="profile-label">익명 프로필</div>

      <h2>{user?.profile?.nickname || "익명 사원"}</h2>

      <p className="profile-description">
        {user?.profile?.bio ||
          "취향이 비슷한 사람과 즐거운 시간을 보내고 싶어요."}
      </p>

      <div className="tag-list">
        {user?.profile?.tags?.map((tag) => (
          <span key={tag} className="profile-tag">
            {tag.replace("#", "")}
          </span>
        ))}
      </div>

      <button
        type="button"
        className="signal-button"
        onClick={() => onPoke?.(user.id)}
      >
        시그널 보내기
        <span>➤</span>
      </button>
    </article>
  );
}

export default MatchingCard;

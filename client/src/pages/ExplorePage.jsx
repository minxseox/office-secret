import { useEffect, useState } from "react";
import MatchingCard from "../components/MatchingCard";

function ExplorePage({ user, onMatchSuccess }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const currentUserId = user?.id || "user_1";

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/users/recommendations?userId=${currentUserId}`,
        );

        const data = await response.json();

        if (!data.success) {
          throw new Error("사용자 목록을 불러오지 못했습니다.");
        }

        setUsers(data.users);
      } catch (error) {
        console.error(error);
        setError("추천 사용자를 불러오지 못했습니다.");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [currentUserId]);

  // 호감 보내기 (하트 토글 시 실행)
  const handleLike = async (targetUserId) => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/interactions/like",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            fromUserId: currentUserId,
            toUserId: targetUserId,
          }),
        },
      );

      const data = await response.json();

      if (!data.success) {
        throw new Error("호감 보내기에 실패했습니다.");
      }

      if (data.isMatch) {
        alert("🎉 상호 호감 매칭 성공! 시크릿 라운지로 이동합니다.");
        onMatchSuccess?.(data.roomId);
      } else {
        alert("💗 호감을 전달했습니다!");
      }
    } catch (error) {
      console.error(error);
      alert("호감 보내기에 실패했습니다.");
    }
  };

  // 콕 찌르기
  const handlePoke = async (targetUserId) => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/interactions/poke",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            fromUserId: currentUserId,
            toUserId: targetUserId,
            pokeType: "☕ 탕비실 커피 한잔 어때요?",
          }),
        },
      );

      const data = await response.json();

      if (!data.success) {
        throw new Error("콕 찌르기에 실패했습니다.");
      }

      alert(data.message);
    } catch (error) {
      console.error(error);
      alert("콕 찌르기에 실패했습니다.");
    }
  };

  if (loading) {
    return (
      <p style={{ textAlign: "center", padding: "40px" }}>
        추천 상대를 찾고 있어요...
      </p>
    );
  }

  if (error) {
    return (
      <p style={{ textAlign: "center", padding: "40px", color: "#ef4444" }}>
        {error}
      </p>
    );
  }

  return (
    <main
      className="explore-page"
      style={{ maxWidth: "1000px", margin: "0 auto" }}
    >
      <section className="explore-header" style={{ marginBottom: "24px" }}>
        <div>
          <span
            className="section-label"
            style={{ fontSize: "12px", fontWeight: "bold", color: "#94a3b8" }}
          >
            RECOMMEND EXPLORE
          </span>
          <h1
            style={{
              fontSize: "24px",
              fontWeight: "800",
              color: "#0f172a",
              margin: "6px 0",
            }}
          >
            오늘의 추천 탐색
          </h1>
          <p style={{ color: "#64748b", fontSize: "14px", margin: 0 }}>
            취향이 닮은 사람들을 조심스럽게 둘러보세요.
          </p>
        </div>
      </section>

      <div
        className="matching-list"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "20px",
        }}
      >
        {users.map((targetUser) => (
          <MatchingCard
            key={targetUser.id}
            user={targetUser}
            onLike={handleLike}
            onPoke={handlePoke}
          />
        ))}
      </div>

      <p
        className="explore-notice"
        style={{
          textAlign: "center",
          color: "#94a3b8",
          fontSize: "13px",
          marginTop: "32px",
        }}
      >
        마음에 들지 않아도 괜찮아요. 상대방에게는 아무것도 전달되지 않습니다.
      </p>
    </main>
  );
}

export default ExplorePage;

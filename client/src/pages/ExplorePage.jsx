import { useEffect, useState } from "react";
import MatchingCard from "../components/MatchingCard";

function ExplorePage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/users/recommendations?userId=user_1",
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
  }, []);

  const handleLike = (userId) => {
    console.log("호감 보내기:", userId);
  };

  const handlePoke = (userId) => {
    console.log("콕 찌르기:", userId);
  };

  if (loading) {
    return <p>추천 상대를 찾고 있어요...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <main>
      <h1>오늘의 시크릿 매칭</h1>

      <div className="matching-list">
        {users.map((user) => (
          <MatchingCard
            key={user.id}
            user={user}
            onLike={handleLike}
            onPoke={handlePoke}
          />
        ))}
      </div>
    </main>
  );
}

export default ExplorePage;

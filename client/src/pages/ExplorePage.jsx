import { useEffect, useState } from 'react'
import MatchingCard from '../components/MatchingCard'

function ExplorePage({ onMatchSuccess }) {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(
          'http://localhost:5000/api/users/recommendations?userId=user_1'
        )

        const data = await response.json()

        if (!data.success) {
          throw new Error('사용자 목록을 불러오지 못했습니다.')
        }

        setUsers(data.users)
      } catch (error) {
        console.error(error)
        setError('추천 사용자를 불러오지 못했습니다.')
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [])

  // 호감 보내기
  const handleLike = async (userId) => {
    try {
      const response = await fetch(
        'http://localhost:5000/api/interactions/like',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            fromUserId: 'user_1',
            toUserId: userId,
          }),
        }
      )

      const data = await response.json()

      if (!data.success) {
        throw new Error('호감 보내기에 실패했습니다.')
      }

      if (data.isMatch) {
        alert('🎉 매칭 성공! 시크릿 라운지로 이동합니다.')
        console.log('방 ID:', data.roomId)

        onMatchSuccess(data.roomId)
      } else {
        alert('💗 호감을 보냈어요!')
      }
    } catch (error) {
      console.error(error)
      alert('호감 보내기에 실패했습니다.')
    }
  }

  // 콕 찌르기
  const handlePoke = async (userId) => {
    try {
      const response = await fetch(
        'http://localhost:5000/api/interactions/poke',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            fromUserId: 'user_1',
            toUserId: userId,
            pokeType: '☕ 탕비실 커피 한잔 어때요?',
          }),
        }
      )

      const data = await response.json()

      if (!data.success) {
        throw new Error('콕 찌르기에 실패했습니다.')
      }

      alert(data.message)
      console.log('콕 찌르기 결과:', data.poke)
    } catch (error) {
      console.error(error)
      alert('콕 찌르기에 실패했습니다.')
    }
  }

  // 로딩
  if (loading) {
    return <p>추천 상대를 찾고 있어요...</p>
  }

  // 에러
  if (error) {
    return <p>{error}</p>
  }

  return (
    <main className="explore-page">
      <section className="explore-header">
        <div>
          <span className="section-label">
            RECOMMEND EXPLORE
          </span>

          <h1>오늘의 추천 탐색</h1>

          <p>
            취향이 닮은 사람들을 조심스럽게 둘러보세요.
          </p>
        </div>

        <div className="preference-badge">
          🔍 취향 3개 반영됨
        </div>
      </section>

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

      <p className="explore-notice">
        마음에 들지 않아도 괜찮아요. 상대방에게는 아무것도 전달되지 않습니다.
      </p>
    </main>
  )
}

export default ExplorePage
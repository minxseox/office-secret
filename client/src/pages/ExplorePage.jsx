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

  const handleLike = async (userId) => {
  console.log('💗 호감 보내기 시작')
  console.log('내 ID:', 'user_1')
  console.log('상대 ID:', userId)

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
          toUserId: String(userId),
        }),
      }
    )

    const data = await response.json()

    console.log('💗 호감 API 응답:', data)

    if (!data.success) {
      throw new Error('호감 보내기에 실패했습니다.')
    }

    if (data.isMatch) {
      console.log('🎉 매칭 성공!')
      console.log('방 ID:', data.roomId)

      alert('🎉 매칭 성공! 시크릿 라운지로 이동합니다.')

      onMatchSuccess(data.roomId)
    } else {
      alert('💗 호감을 보냈어요!')
    }
  } catch (error) {
    console.error('❌ 호감 보내기 오류:', error)
    alert('호감 보내기에 실패했습니다.')
  }
}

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

  if (loading) {
    return <p>추천 상대를 찾고 있어요...</p>
  }

  if (error) {
    return <p>{error}</p>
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
  )
}

export default ExplorePage
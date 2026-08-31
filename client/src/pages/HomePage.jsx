function HomePage({ user, onNavigate }) {
  return (
    <main className="home-page">

      {/* 히어로 영역 */}
      <section className="home-hero">
        <span className="section-label">
          OFFICE SECRET
        </span>

        <h1>
          오늘도 비밀스럽게,
          <br />
          <span>작은 설렘</span>을 시작해요.
        </h1>

        <p>
          프로필을 완성하고, 나와 잘 맞는 사람을
          <br />
          조심스럽게 만나보세요.
        </p>
      </section>


      {/* 내 프로필 */}
      <section className="my-profile-card">

        <div className="profile-icon">
          👤
        </div>

        <div className="profile-info">

          <p>
            접속 계정:{" "}
            <strong>
              {user?.email || "이메일 정보 없음"}
            </strong>
          </p>

          <p>
            소속 부서:{" "}
            <strong>
              {user?.department || "개발팀"}
            </strong>
            <span className="divider">·</span>
            설명:{" "}
            <strong>
              {user?.profile?.nickname || "익명"}
            </strong>
          </p>

          <span className="private-text">
            🔒 이 정보는 나만 볼 수 있어요
          </span>

        </div>

      </section>


      {/* 주요 메뉴 */}
      <section className="home-actions">

        <button
          className="home-action profile-action"
          onClick={() => onNavigate("profile")}
        >
          <span className="action-icon">✨</span>

          <strong>내 프로필 설정</strong>

          <small>
            취향을 채워볼까요?
          </small>
        </button>


        <button
          className="home-action lounge-action"
          onClick={() => onNavigate("lounge")}
        >
          <span className="action-icon">💬</span>

          <strong>시크릿 라운지</strong>

          <small>
            채팅 공간으로 이동
          </small>
        </button>

      </section>


      {/* 추천 탐색 */}
      <button
        className="recommend-link"
        onClick={() => onNavigate("explore")}
      >
        나에게 맞는 사람 추천받기
        <span>→</span>
      </button>

    </main>
  );
}

export default HomePage;
import { useState, useRef } from "react";

function HomePage({ user, onNavigate }) {
  const cardRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: -500, y: -500 });

  // 화면 전체에서 마우스 좌표 추적 (핑크 조명 이동)
  const handleContainerMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  // 프로필 카드 3D 틸트 효과
  const handleCardMouseMove = (e) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleCardMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform =
      "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
  };

  return (
    <div className="home-page-wrapper" onMouseMove={handleContainerMouseMove}>
      {/* 몽환적인 핑크 오로라 배경 구름 */}
      <div className="bg-blob-pink-1" />
      <div className="bg-blob-pink-2" />

      {/* 마우스 커서를 따라다니는 핑크빛 설렘 광선 */}
      <div
        className="cursor-glow"
        style={{
          left: `${mousePos.x}px`,
          top: `${mousePos.y}px`,
        }}
      />

      <main className="home-page">
        {/* 히어로 영역 */}
        <section className="home-hero">
          <span className="section-label">OFFICE SECRET</span>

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

        {/* 내 프로필 카드 */}
        <section
          ref={cardRef}
          className="my-profile-card"
          onMouseMove={handleCardMouseMove}
          onMouseLeave={handleCardMouseLeave}
        >
          <div className="profile-icon">👤</div>

          <div className="profile-info">
            <p>
              접속 계정:{" "}
              <strong>{user?.email || "minsu031004@gmail.com"}</strong>
            </p>

            <p>
              소속 부서: <strong>{user?.department || "기획팀"}</strong>
              <span className="divider"> · </span>
              닉네임:{" "}
              <strong>
                {user?.profile?.nickname || user?.realName || "익명"}
              </strong>
            </p>

            <span className="private-text">🔒 이 정보는 나만 볼 수 있어요</span>
          </div>
        </section>

        {/* 주요 메뉴 버튼 */}
        <section className="home-actions">
          <button
            type="button"
            className="home-action profile-action"
            onClick={() => onNavigate?.("profile")}
          >
            <span className="action-icon">✨</span>
            <strong>내 프로필 설정</strong>
            <small>취향을 채워볼까요?</small>
          </button>

          <button
            type="button"
            className="home-action lounge-action"
            onClick={() => onNavigate?.("lounge")}
          >
            <span className="action-icon">💬</span>
            <strong>시크릿 라운지</strong>
            <small>채팅 공간으로 이동</small>
          </button>
        </section>

        {/* 추천 탐색 이동 링크 */}
        <button
          type="button"
          className="recommend-link"
          onClick={() => onNavigate?.("explore")}
        >
          나에게 맞는 사람 추천받기
          <span>→</span>
        </button>
      </main>
    </div>
  );
}

export default HomePage;

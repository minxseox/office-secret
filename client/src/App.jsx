import { useState } from "react";
import LoginPage from "./pages/Auth/LoginPage";

export default function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  // 로그인되지 않은 경우 -> 로그인/회원가입 화면
  if (!user) {
    return (
      <LoginPage onLoginSuccess={(loggedInUser) => setUser(loggedInUser)} />
    );
  }

  // 로그인 완료 시 -> 메인 대시보드 화면
  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "40px auto",
        padding: "24px",
        fontFamily: "sans-serif",
      }}
    >
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid #eee",
          paddingBottom: "16px",
        }}
      >
        <h2>🏢 오피스 시크릿 메인</h2>
        <button
          onClick={handleLogout}
          style={{
            padding: "6px 12px",
            background: "#eee",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          로그아웃
        </button>
      </header>

      <main style={{ marginTop: "24px" }}>
        <div
          style={{
            background: "#f8fafc",
            padding: "16px",
            borderRadius: "8px",
            border: "1px solid #e2e8f0",
          }}
        >
          <p>
            <strong>접속 계정:</strong> {user.email}
          </p>
          <p>
            <strong>소속 부서:</strong> {user.department}
          </p>
          <p>
            <strong>실명:</strong> {user.realName}
          </p>
        </div>

        <div style={{ marginTop: "24px", display: "flex", gap: "12px" }}>
          <button
            style={{
              flex: 1,
              padding: "16px",
              backgroundColor: "#4f46e5",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            ✨ 내 파편화 프로필 설정하기
          </button>
          <button
            style={{
              flex: 1,
              padding: "16px",
              backgroundColor: "#059669",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            💬 시크릿 라운지 (채팅)
          </button>
        </div>
      </main>
    </div>
  );
}

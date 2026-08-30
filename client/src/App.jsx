import { useState } from "react";
import LoginPage from "./pages/Auth/LoginPage";
import HomePage from "./pages/HomePage";
import ExplorePage from "./pages/ExplorePage";
import LoungePage from "./pages/LoungePage";
import "./App.css";

export default function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [currentTab, setCurrentTab] = useState("home");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  // 미로그인 시 로그인 화면 출력
  if (!user) {
    return (
      <LoginPage onLoginSuccess={(loggedInUser) => setUser(loggedInUser)} />
    );
  }

  // 로그인 시 헤더 및 탭 화면 출력
  return (
    <div className="app-container">
      <header
        className="global-header"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "16px 32px",
          borderBottom: "1px solid #f1f5f9",
        }}
      >
        <div style={{ fontWeight: "800", fontSize: "18px" }}>
          office<span style={{ color: "#f97316" }}>spark</span>*
        </div>
        <nav style={{ display: "flex", gap: "16px" }}>
          <button
            type="button"
            onClick={() => setCurrentTab("home")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontWeight: currentTab === "home" ? "bold" : "normal",
              color: currentTab === "home" ? "#4f46e5" : "#64748b",
            }}
          >
            홈
          </button>
          <button
            type="button"
            onClick={() => setCurrentTab("explore")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontWeight: currentTab === "explore" ? "bold" : "normal",
              color: currentTab === "explore" ? "#4f46e5" : "#64748b",
            }}
          >
            추천 탐색
          </button>
          <button
            type="button"
            onClick={() => setCurrentTab("lounge")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontWeight: currentTab === "lounge" ? "bold" : "normal",
              color: currentTab === "lounge" ? "#4f46e5" : "#64748b",
            }}
          >
            시크릿 라운지
          </button>
        </nav>
        <button
          type="button"
          onClick={handleLogout}
          style={{
            background: "#f1f5f9",
            border: "none",
            padding: "6px 12px",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "13px",
          }}
        >
          로그아웃
        </button>
      </header>

      <main style={{ padding: "24px" }}>
        {currentTab === "home" && <HomePage user={user} />}
        {currentTab === "explore" && <ExplorePage user={user} />}
        {currentTab === "lounge" && <LoungePage user={user} />}
      </main>
    </div>
  );
}

import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import LoginPage from "./pages/Auth/LoginPage";
import HomePage from "./pages/HomePage";
import ExplorePage from "./pages/ExplorePage";
import LoungePage from "./pages/LoungePage";
import BlockSetupPage from "./pages/Auth/BlockSetupPage";
import "./App.css";

export default function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [currentTab, setCurrentTab] = useState("home");
  const [roomId, setRoomId] = useState(null);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
  if (!user) return;

  const socket = io("http://localhost:5000");

  socket.on("match_success", (data) => {
    console.log("🔔 매칭 알림:", data);

    if (data.user1 === user.id || data.user2 === user.id) {
      setNotification(data.message);

      setTimeout(() => {
        setNotification(null);
      }, 3000);
    }
  });

  socket.on("receive_like", (data) => {
  console.log("💗 호감 알림:", data);

  if (String(data.toUserId) === String(user.id)) {
    setNotification(data.message);

    setTimeout(() => {
      setNotification(null);
    }, 3000);
  }
});

  socket.on("receive_poke", (data) => {
    console.log("👉 콕 찌르기 알림:", data);

    if (data.toUserId === user.id) {
      setNotification(
        `${data.senderNickname}님이 콕 찔렀습니다!`
      );

      setTimeout(() => {
        setNotification(null);
      }, 3000);
    }
  });

  return () => {
    socket.disconnect();
  };
}, [user]);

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

    {notification && (
      <div
        style={{
          position: "fixed",
          top: "20px",
          right: "20px",
          padding: "14px 20px",
          background: "#4f46e5",
          color: "white",
          borderRadius: "10px",
          zIndex: 9999,
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        }}
      >
        🔔 {notification}
      </div>
    )}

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
        {currentTab === "home" && (
  <HomePage
    user={user}
    onNavigate={setCurrentTab}
  />
)}

{currentTab === "explore" && (
  <ExplorePage
    user={user}
    onMatchSuccess={(roomId) => {
      setRoomId(roomId);
      setCurrentTab("lounge");
    }}
  />
)}
{currentTab === "lounge" && (
  <LoungePage
    user={user}
    roomId={roomId}
  />
)}
{currentTab === "profile" && (
  <BlockSetupPage />
)}
      </main>
    </div>
  );
}

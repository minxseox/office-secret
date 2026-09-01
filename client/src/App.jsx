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
  const [roomId, setRoomId] = useState("secret_lounge_room_1"); // 기본 룸 ID
  const [notification, setNotification] = useState(null);

  // 실시간 소켓 글로벌 알림 및 매칭 리스너
  useEffect(() => {
    if (!user) return;

    const socket = io("http://localhost:5000");

    // 1. 상호 호감 매칭 성공 시
    socket.on("match_success", (data) => {
      console.log("🔔 매칭 알림:", data);

      if (
        String(data.user1) === String(user.id) ||
        String(data.user2) === String(user.id)
      ) {
        setNotification(data.message);
        if (data.roomId) {
          setRoomId(data.roomId);
        }

        setTimeout(() => {
          setNotification(null);
        }, 4000);
      }
    });

    // 2. 호감 수신 시
    socket.on("receive_like", (data) => {
      console.log("💗 호감 알림:", data);

      if (String(data.toUserId) === String(user.id)) {
        setNotification(data.message || "누군가 회원님에게 호감을 보냈습니다!");

        setTimeout(() => {
          setNotification(null);
        }, 3000);
      }
    });

    // 3. 콕 찌르기 수신 시
    socket.on("receive_poke", (data) => {
      console.log("👉 콕 찌르기 알림:", data);

      if (String(data.toUserId) === String(user.id)) {
        setNotification(
          `${data.senderNickname || "어떤 동료"}님이 콕 찔렀습니다!`,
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

  // 네비게이션 핸들러 (홈 화면 버튼 등에서 사용)
  const handleNavigate = (tab, customRoomId = null) => {
    if (customRoomId) {
      setRoomId(customRoomId);
    }
    setCurrentTab(tab);
  };

  // 미로그인 시 로그인 화면 출력
  if (!user) {
    return (
      <LoginPage onLoginSuccess={(loggedInUser) => setUser(loggedInUser)} />
    );
  }

  // 로그인 시 메인 렌더링
  return (
    <div className="app-container">
      {/* 상단 토스트 알림 */}
      {notification && (
        <div
          style={{
            position: "fixed",
            top: "20px",
            right: "20px",
            padding: "14px 22px",
            background: "#4f46e5",
            color: "white",
            borderRadius: "12px",
            zIndex: 9999,
            fontWeight: "600",
            boxShadow: "0 6px 16px rgba(0,0,0,0.18)",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            animation: "fadeIn 0.3s ease",
          }}
        >
          <span>🔔</span>
          <span>{notification}</span>
        </div>
      )}

      {/* 글로벌 네비게이션 헤더 */}
      <header
        className="global-header"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "16px 32px",
          borderBottom: "1px solid #f1f5f9",
          backgroundColor: "#fff",
        }}
      >
        <div
          style={{ fontWeight: "800", fontSize: "18px", cursor: "pointer" }}
          onClick={() => setCurrentTab("home")}
        >
          office<span style={{ color: "#f97316" }}>spark</span>*
        </div>
        <nav style={{ display: "flex", gap: "20px" }}>
          <button
            type="button"
            onClick={() => setCurrentTab("home")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: "15px",
              fontWeight: currentTab === "home" ? "700" : "500",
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
              fontSize: "15px",
              fontWeight: currentTab === "explore" ? "700" : "500",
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
              fontSize: "15px",
              fontWeight: currentTab === "lounge" ? "700" : "500",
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
            padding: "8px 14px",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "13px",
            fontWeight: "600",
            color: "#475569",
          }}
        >
          로그아웃
        </button>
      </header>

      {/* 메인 화면 탭 영역 */}
      <main style={{ padding: "24px" }}>
        {currentTab === "home" && (
          <HomePage user={user} onNavigate={handleNavigate} />
        )}

        {currentTab === "explore" && (
          <ExplorePage
            user={user}
            onNavigate={handleNavigate}
            onMatchSuccess={(matchedRoomId) => {
              setRoomId(matchedRoomId);
              setCurrentTab("lounge");
            }}
          />
        )}

        {currentTab === "lounge" && <LoungePage user={user} roomId={roomId} />}

        {currentTab === "profile" && (
          <BlockSetupPage user={user} onNavigate={handleNavigate} />
        )}
      </main>
    </div>
  );
}

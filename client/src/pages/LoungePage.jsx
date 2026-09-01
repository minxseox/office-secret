import { useState, useEffect, useRef } from "react";
import { io } from "socket.io-client";

export default function LoungePage({ user, roomId = "secret_lounge_room_1" }) {
  const socketRef = useRef(null);
  const messagesEndRef = useRef(null);

  const [messages, setMessages] = useState([
    {
      senderId: "system",
      senderNickname: "시스템",
      text: "서로 호감이 연결되어 1:1 시크릿 라운지가 개설되었습니다.",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isRevealed, setIsRevealed] = useState(false);
  const [revealPending, setRevealPending] = useState(false);
  const [revealedUsers, setRevealedUsers] = useState([]);

  // 소켓 연결 및 리스너 등록
  useEffect(() => {
    const socket = io("http://localhost:5000");
    socketRef.current = socket;

    const activeRoom = roomId || "secret_lounge_room_1";

    if (user) {
      socket.emit("join_room", { roomId: activeRoom, userId: user.id });
    }

    // 실시간 메시지 수신
    socket.on("receive_message", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    // 실명 공개 대기 알림
    socket.on("reveal_pending", (data) => {
      alert(data.message);
      setRevealPending(true);
    });

    // 실명 공개 완료 수신
    socket.on("reveal_success", (data) => {
      alert("🎉 상호 동의가 완료되어 실명과 상세 정보가 공개되었습니다!");
      setIsRevealed(true);
      if (data.users) {
        setRevealedUsers(data.users);
      }
    });

    return () => {
      socket.disconnect();
    };
  }, [user, roomId]);

  // 자동 스크롤
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // 메시지 전송
  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputMessage.trim() || !socketRef.current) return;

    const payload = {
      roomId: roomId || "secret_lounge_room_1",
      senderId: user?.id,
      senderNickname: user?.profile?.nickname || user?.realName || "익명 동료",
      text: inputMessage,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    socketRef.current.emit("send_message", payload);
    setInputMessage("");
  };

  // 실명 공개 요청
  const handleRequestReveal = () => {
    if (!socketRef.current) return;
    socketRef.current.emit("request_reveal", {
      roomId: roomId || "secret_lounge_room_1",
      userId: user?.id,
    });
  };

  const partnerUser = revealedUsers.find(
    (u) => String(u.id) !== String(user?.id),
  );

  return (
    <div
      style={{ maxWidth: "1000px", margin: "0 auto", fontFamily: "sans-serif" }}
    >
      <div style={{ marginBottom: "20px" }}>
        <span
          style={{
            fontSize: "12px",
            fontWeight: "700",
            color: "#94a3b8",
            letterSpacing: "1px",
          }}
        >
          SECRET LOUNGE
        </span>
        <h2
          style={{
            fontSize: "24px",
            fontWeight: "800",
            margin: "4px 0",
            color: "#0f172a",
          }}
        >
          시크릿 라운지
        </h2>
        <p style={{ color: "#64748b", fontSize: "14px", margin: 0 }}>
          서로 호감이 연결된 사람들의 익명 메신저 공간입니다.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "280px 1fr",
          gap: "20px",
          minHeight: "560px",
        }}
      >
        {/* 대화 목록 */}
        <div
          style={{
            background: "#ffffff",
            border: "1px solid #f1f5f9",
            borderRadius: "18px",
            padding: "20px",
            boxShadow: "0 4px 6px -1px rgba(0,0,0,0.02)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "16px",
            }}
          >
            <span
              style={{ fontWeight: "700", fontSize: "14px", color: "#1e293b" }}
            >
              대화 목록
            </span>
            <span
              style={{
                background: "#ffedd5",
                color: "#ea580c",
                fontSize: "12px",
                padding: "2px 8px",
                borderRadius: "12px",
                fontWeight: "600",
              }}
            >
              1개
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "14px",
              background: "#f5f3ff",
              borderRadius: "14px",
              cursor: "pointer",
            }}
          >
            <div
              style={{
                width: "42px",
                height: "42px",
                borderRadius: "50%",
                background: "#ddd6fe",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "18px",
              }}
            >
              👤
            </div>
            <div style={{ overflow: "hidden", flex: 1 }}>
              <div
                style={{
                  fontWeight: "700",
                  fontSize: "14px",
                  color: "#1e293b",
                }}
              >
                {isRevealed && partnerUser
                  ? partnerUser.realName
                  : "오후의 책갈피"}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  color: "#6b7280",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  marginTop: "2px",
                }}
              >
                {messages[messages.length - 1]?.text || "대화를 시작하세요"}
              </div>
            </div>
          </div>
        </div>

        {/* 1:1 대화창 */}
        <div
          style={{
            background: "#ffffff",
            border: "1px solid #f1f5f9",
            borderRadius: "18px",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            boxShadow: "0 4px 6px -1px rgba(0,0,0,0.02)",
          }}
        >
          <div
            style={{
              padding: "16px 24px",
              borderBottom: "1px solid #f1f5f9",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <div
                style={{
                  fontWeight: "800",
                  fontSize: "16px",
                  color: "#1e293b",
                }}
              >
                {isRevealed && partnerUser
                  ? `${partnerUser.realName} (${partnerUser.department})`
                  : "오후의 책갈피"}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  color: "#10b981",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  marginTop: "2px",
                }}
              >
                <span
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: "#10b981",
                  }}
                ></span>
                {isRevealed
                  ? "실명 정보가 활성화되었습니다"
                  : "서로의 취향이 연결됐어요"}
              </div>
            </div>

            <button
              type="button"
              onClick={handleRequestReveal}
              disabled={isRevealed}
              style={{
                padding: "8px 16px",
                borderRadius: "20px",
                border: "1px solid",
                borderColor: isRevealed
                  ? "#a7f3d0"
                  : revealPending
                    ? "#fcd34d"
                    : "#e2e8f0",
                background: isRevealed
                  ? "#ecfdf5"
                  : revealPending
                    ? "#fffbeb"
                    : "#f8fafc",
                color: isRevealed
                  ? "#059669"
                  : revealPending
                    ? "#d97706"
                    : "#334155",
                fontSize: "13px",
                fontWeight: "600",
                cursor: isRevealed ? "default" : "pointer",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <span>{isRevealed ? "🔓" : "🔒"}</span>
              <span>
                {isRevealed
                  ? "공개 완료"
                  : revealPending
                    ? "상대 동의 대기중"
                    : "정보 공개"}
              </span>
            </button>
          </div>

          {isRevealed && (
            <div
              style={{
                background: "#f0fdf4",
                padding: "12px 24px",
                borderBottom: "1px solid #bbf7d0",
                fontSize: "13px",
                color: "#15803d",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span>
                🎉 <strong>상대방 실명:</strong>{" "}
                {partnerUser?.realName || "정아"} | 부서:{" "}
                {partnerUser?.department || "디자인팀"}
              </span>
              <span>접속 계정: {partnerUser?.email || "비공개"}</span>
            </div>
          )}

          <div
            style={{
              flex: 1,
              padding: "24px",
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              background: "#fafafa",
            }}
          >
            {messages.map((m, idx) => {
              const isMe = String(m.senderId) === String(user?.id);
              const isSystem = m.senderId === "system";

              if (isSystem) {
                return (
                  <div
                    key={idx}
                    style={{ textAlign: "center", margin: "8px 0" }}
                  >
                    <span
                      style={{
                        fontSize: "12px",
                        background: "#f1f5f9",
                        color: "#64748b",
                        padding: "4px 12px",
                        borderRadius: "12px",
                      }}
                    >
                      {m.text}
                    </span>
                  </div>
                );
              }

              return (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignSelf: isMe ? "flex-end" : "flex-start",
                    maxWidth: "70%",
                  }}
                >
                  {!isMe && (
                    <div
                      style={{
                        width: "34px",
                        height: "34px",
                        borderRadius: "50%",
                        background: "#ddd6fe",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "14px",
                      }}
                    >
                      👤
                    </div>
                  )}
                  <div>
                    <div
                      style={{
                        background: isMe ? "#4f46e5" : "#ffffff",
                        color: isMe ? "#ffffff" : "#1e293b",
                        padding: "12px 18px",
                        borderRadius: isMe
                          ? "18px 18px 4px 18px"
                          : "18px 18px 18px 4px",
                        fontSize: "14px",
                        lineHeight: "1.45",
                        boxShadow: "0 2px 4px rgba(0,0,0,0.04)",
                        wordBreak: "break-word",
                      }}
                    >
                      {m.text}
                    </div>
                    <div
                      style={{
                        fontSize: "11px",
                        color: "#94a3b8",
                        marginTop: "4px",
                        textAlign: isMe ? "right" : "left",
                      }}
                    >
                      {m.time}
                    </div>
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          <form
            onSubmit={handleSendMessage}
            style={{
              padding: "16px 20px",
              borderTop: "1px solid #f1f5f9",
              display: "flex",
              gap: "10px",
              background: "#ffffff",
            }}
          >
            <input
              type="text"
              placeholder="메시지를 입력하세요..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              style={{
                flex: 1,
                padding: "14px 20px",
                border: "1px solid #e2e8f0",
                borderRadius: "50px",
                background: "#f8fafc",
                fontSize: "14px",
                outline: "none",
              }}
            />
            <button
              type="submit"
              style={{
                background: "#4f46e5",
                border: "none",
                width: "46px",
                height: "46px",
                borderRadius: "50%",
                color: "#ffffff",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "16px",
                boxShadow: "0 4px 10px rgba(79, 70, 229, 0.3)",
              }}
            >
              ➤
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

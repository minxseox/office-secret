import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import dotenv from "dotenv";

// 라우터 및 DB 불러오기
import authRoutes from "./src/routes/authRoutes.js";
import { db } from "./src/config/db.js";

dotenv.config();

const app = express();
const server = http.createServer(app);

// Socket.io 초기화 및 CORS 설정
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

// 미들웨어 등록
app.use(cors());
app.use(express.json());

// 1. 기본 헬스 체크용 라우트
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "오피스 시크릿 서버 정상 작동 중" });
});

// 2. 인증 관련 라우트 (로그인/회원가입)
app.use("/api/auth", authRoutes);

// ==========================================
// 3. 팀원 요청 API (추천 목록, 호감, 콕 찌르기)
// ==========================================
const likes = []; // [{ fromUserId, toUserId, createdAt }]
const pokes = []; // [{ fromUserId, toUserId, senderNickname, pokeType, createdAt }]

// [API 1] 추천 사용자 조회 (파편화 프로필 목록)
app.get("/api/users/recommendations", (req, res) => {
  const { userId } = req.query;
  const me = db.users.find((u) => String(u.id) === String(userId));
  const blockedDepts = me?.blockedDepartments || [];

  const recommendations = db.users
    .filter((u) => {
      if (String(u.id) === String(userId)) return false; // 나 제외
      if (blockedDepts.includes(u.department)) return false; // 차단 부서 제외
      return true;
    })
    .map((u) => ({
      id: u.id,
      department: u.department,
      profile: u.profile || {
        nickname: "익명 사원",
        mbti: "비공개",
        snack: "간식 정보 없음",
        tags: ["#회사원"],
      },
    }));

  res.json({
    success: true,
    count: recommendations.length,
    users: recommendations,
  });
});

// [API 2] 호감 보내기 (상호 호감 시 매칭 성공 & 소켓 알림)
app.post("/api/interactions/like", (req, res) => {
  const { fromUserId, toUserId } = req.body;

  if (!fromUserId || !toUserId) {
    return res
      .status(400)
      .json({ message: "fromUserId와 toUserId가 필요합니다." });
  }

  const alreadyLiked = likes.some(
    (l) => l.fromUserId === fromUserId && l.toUserId === toUserId,
  );
  if (!alreadyLiked) {
    likes.push({ fromUserId, toUserId, createdAt: new Date() });
  }

  const isMutual = likes.some(
    (l) => l.fromUserId === toUserId && l.toUserId === fromUserId,
  );

  if (isMutual) {
    const roomId = `room_${[fromUserId, toUserId].sort().join("_")}`;

    io.emit("match_success", {
      user1: fromUserId,
      user2: toUserId,
      roomId,
      message: "🎉 서로 호감을 표시하여 1:1 대화방이 열렸습니다!",
    });

    return res.json({
      success: true,
      isMatch: true,
      roomId,
      message: "🎉 매칭 성공! 시크릿 라운지로 입장할 수 있습니다.",
    });
  }

  return res.json({
    success: true,
    isMatch: false,
    message: "호감을 전달했습니다.",
  });
});

// [API 3] 콕 찌르기
app.post("/api/interactions/poke", (req, res) => {
  const { fromUserId, toUserId, pokeType } = req.body;

  if (!fromUserId || !toUserId) {
    return res.status(400).json({ message: "유저 정보가 부족합니다." });
  }

  const sender = db.users.find((u) => String(u.id) === String(fromUserId));
  const senderNickname = sender?.profile?.nickname || "어떤 동료";

  const newPoke = {
    fromUserId,
    toUserId,
    senderNickname,
    pokeType: pokeType || "👉 콕 찔렀어요!",
    createdAt: new Date(),
  };
  pokes.push(newPoke);

  // 실시간 콕 찌르기 소켓 이벤트 전송
  io.emit("receive_poke", newPoke);

  res.json({
    success: true,
    message: `${senderNickname}님이 콕 찔렀습니다!`,
    poke: newPoke,
  });
});

// ==========================================
// 4. Socket.io 실시간 연결 이벤트
// ==========================================
io.on("connection", (socket) => {
  console.log(`[Socket] 유저 접속: ${socket.id}`);

  // 1:1 채팅방 입장
  socket.on("join_room", ({ roomId }) => {
    socket.join(roomId);
  });

  // 메시지 전송
  socket.on("send_message", (data) => {
    io.to(data.roomId).emit("receive_message", data);
  });

  socket.on("disconnect", () => {
    console.log(`[Socket] 유저 접속 종료: ${socket.id}`);
  });
});

// 서버 실행
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`========================================`);
  console.log(`🚀 Office Secret Server Running on Port: ${PORT}`);
  console.log(`🔗 Health Check: http://localhost:${PORT}/api/health`);
  console.log(`========================================`);
});

import jwt from "jsonwebtoken";
import { db } from "../config/db.js";

// 1. 회원가입
export const signup = (req, res) => {
  const { email, password, realName, department } = req.body;

  if (!email || !password) {
    return res
      .status(400)
      .json({ message: "이메일과 비밀번호를 모두 입력해주세요." });
  }

  const existingUser = db.users.find((u) => u.email === email);
  if (existingUser) {
    return res.status(400).json({ message: "이미 존재하는 이메일입니다." });
  }

  const newUser = {
    id: Date.now(),
    email,
    password, // 해커톤용 단순 저장
    realName: realName || "익명 사원",
    department: department || "개발팀",
    blockedDepartments: [],
    profile: null,
  };

  db.users.push(newUser);

  const token = jwt.sign(
    { userId: newUser.id, email: newUser.email },
    process.env.JWT_SECRET || "secret_key",
    { expiresIn: "7d" },
  );

  return res.json({
    success: true,
    token,
    user: {
      id: newUser.id,
      email: newUser.email,
      realName: newUser.realName,
      department: newUser.department,
    },
  });
};

// 2. 로그인
export const login = (req, res) => {
  const { email, password } = req.body;

  const user = db.users.find(
    (u) => u.email === email && u.password === password,
  );
  if (!user) {
    return res
      .status(401)
      .json({ message: "이메일 또는 비밀번호가 일치하지 않습니다." });
  }

  const token = jwt.sign(
    { userId: user.id, email: user.email },
    process.env.JWT_SECRET || "secret_key",
    { expiresIn: "7d" },
  );

  return res.json({
    success: true,
    token,
    user: {
      id: user.id,
      email: user.email,
      realName: user.realName,
      department: user.department,
    },
  });
};

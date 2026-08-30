import { useState } from "react";
import { loginApi, signupApi } from "../../api/authApi";
import "./LoginPage.css";

export default function LoginPage({ onLoginSuccess }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [realName, setRealName] = useState("");
  const [department, setDepartment] = useState("개발팀");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let res;
      if (isSignUp) {
        res = await signupApi({ email, password, realName, department });
        alert("회원가입이 완료되었습니다!");
      } else {
        res = await loginApi({ email, password });
      }

      localStorage.setItem("token", res.token);
      localStorage.setItem("user", JSON.stringify(res.user));
      if (onLoginSuccess) onLoginSuccess(res.user);
    } catch (err) {
      alert(err.response?.data?.message || "로그인/회원가입에 실패했습니다.");
    }
  };

  return (
    <div className="login-page-wrapper">
      {/* 상단 헤더 */}
      <header className="login-header">
        <div className="login-logo">
          <span style={{ fontSize: "20px" }}>🗣️</span>
          <span className="login-logo-text">
            office<span className="login-logo-highlight">spark</span>*
          </span>
        </div>
        <button
          type="button"
          onClick={() => alert("메인 랜딩 페이지로 이동합니다.")}
          className="header-back-btn"
        >
          ← 메인으로
        </button>
      </header>

      {/* 중앙 로그인 카드 */}
      <div className="login-card">
        <div className="login-icon-badge">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#5046e5"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect>
            <line x1="9" y1="22" x2="9" y2="22.01"></line>
            <line x1="15" y1="22" x2="15" y2="22.01"></line>
            <line x1="12" y1="18" x2="12" y2="18.01"></line>
            <line x1="8" y1="6" x2="16" y2="6"></line>
            <line x1="8" y1="10" x2="16" y2="10"></line>
            <line x1="8" y1="14" x2="16" y2="14"></line>
          </svg>
        </div>

        <h2 className="login-title">
          {isSignUp ? "오피스 시크릿 회원가입" : "오피스 시크릿 로그인"}
        </h2>
        <p className="login-subtitle">
          {isSignUp
            ? "새로운 계정으로 비밀스러운 대화를 시작해요."
            : "반가워요. 오늘도 비밀스럽게 시작해요."}
        </p>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="login-input-group">
            <label className="login-label">이메일 (아이디)</label>
            <div className="login-input-container">
              <span className="login-input-icon">✉️</span>
              <input
                type="email"
                placeholder="이메일을 입력하세요"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="login-input"
              />
            </div>
          </div>

          <div className="login-input-group">
            <label className="login-label">비밀번호</label>
            <div className="login-input-container">
              <span className="login-input-icon">🔒</span>
              <input
                type="password"
                placeholder="비밀번호를 입력하세요"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="login-input"
              />
            </div>
          </div>

          {isSignUp && (
            <>
              <div className="login-input-group">
                <label className="login-label">
                  실명 (상호 공개 시에만 노출)
                </label>
                <div className="login-input-container">
                  <span className="login-input-icon">👤</span>
                  <input
                    type="text"
                    placeholder="실명을 입력하세요"
                    value={realName}
                    onChange={(e) => setRealName(e.target.value)}
                    required
                    className="login-input"
                  />
                </div>
              </div>

              <div className="login-input-group">
                <label className="login-label">소속 부서</label>
                <div className="login-input-container">
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="login-input login-select"
                  >
                    <option value="개발팀">개발팀</option>
                    <option value="디자인팀">디자인팀</option>
                    <option value="기획팀">기획팀</option>
                    <option value="마케팅팀">마케팅팀</option>
                    <option value="인사팀">인사팀</option>
                  </select>
                </div>
              </div>
            </>
          )}

          <button type="submit" className="login-submit-btn">
            <span>{isSignUp ? "가입하고 시작하기" : "로그인"}</span>
            <span>→</span>
          </button>
        </form>

        {!isSignUp && (
          <button
            type="button"
            onClick={() => alert("비밀번호 재설정 기능은 준비 중입니다.")}
            className="forgot-password-btn"
          >
            비밀번호를 잊으셨나요?
          </button>
        )}
      </div>

      {/* 하단 전환 링크 */}
      <div className="login-bottom-container">
        <div>
          <span className="login-toggle-text">
            {isSignUp ? "이미 계정이 있으신가요?" : "아직 계정이 없으신가요?"}
          </span>
          <button
            type="button"
            onClick={() => setIsSignUp(!isSignUp)}
            className="login-toggle-btn"
          >
            {isSignUp ? "로그인하기" : "회원가입하기"}
          </button>
        </div>

        <div className="login-footer-notice">
          <span>✨</span>
          <span>이메일로 간편하게 이용할 수 있어요</span>
        </div>
      </div>
    </div>
  );
}

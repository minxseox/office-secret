import { useState, useRef } from "react";

function BlockSetupPage({ user, onNavigate }) {
  const fileInputRef = useRef(null);
  const [profileImage, setProfileImage] = useState(
    user?.profile?.image || null,
  );

  // 1. 프로필 사진 변경 버튼 클릭 -> 파일 탐색기 열기
  const handlePhotoClick = () => {
    fileInputRef.current?.click();
  };

  // 2. 파일 선택 시 이미지 미리보기 생성
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfileImage(imageUrl);
    }
  };

  return (
    <main className="profile-setup-page">
      <section className="profile-setup-header">
        <span className="section-label">MY PROFILE</span>

        <h1>내 프로필 설정</h1>

        <p>
          나를 조금 더 알려주세요.
          <br />
          나와 잘 맞는 사람을 찾는 데 활용돼요.
        </p>
      </section>

      <section className="profile-setup-card">
        {/* 숨겨진 파일 선택 Input */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          style={{ display: "none" }}
        />

        {/* 프로필 사진 영역 (사진 등록 시 이미지 표시) */}
        <div
          className="profile-photo"
          style={{
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {profileImage ? (
            <img
              src={profileImage}
              alt="프로필 미리보기"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : (
            "👤"
          )}
        </div>

        <button
          type="button"
          className="photo-button"
          onClick={handlePhotoClick}
        >
          프로필 사진 변경
        </button>

        <div className="profile-form">
          <label>
            닉네임
            <input
              type="text"
              placeholder="닉네임을 입력해주세요"
              defaultValue={user?.profile?.nickname || ""}
            />
          </label>

          <label>
            MBTI
            <select defaultValue={user?.profile?.mbti || ""}>
              <option value="" disabled>
                MBTI를 선택해주세요
              </option>
              <option>INTJ</option>
              <option>INTP</option>
              <option>ENTJ</option>
              <option>ENTP</option>
              <option>INFJ</option>
              <option>INFP</option>
              <option>ENFJ</option>
              <option>ENFP</option>
              <option>ISTJ</option>
              <option>ISFJ</option>
              <option>ESTJ</option>
              <option>ESFJ</option>
              <option>ISTP</option>
              <option>ISFP</option>
              <option>ESTP</option>
              <option>ESFP</option>
            </select>
          </label>

          <label>
            한 줄 소개
            <textarea
              placeholder="나를 소개하는 한마디를 적어주세요"
              rows="3"
              defaultValue={user?.profile?.bio || ""}
            />
          </label>

          <label>
            좋아하는 것
            <input
              type="text"
              placeholder="예: 러닝, 영화, 카페"
              defaultValue={user?.profile?.tags?.join(", ") || ""}
            />
          </label>
        </div>

        <button
          type="button"
          className="profile-save-button"
          onClick={() => {
            alert("프로필이 저장되었습니다.");
            onNavigate?.("home");
          }}
        >
          프로필 저장하기
        </button>
      </section>
    </main>
  );
}

export default BlockSetupPage;

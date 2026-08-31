function BlockSetupPage() {
  return (
    <main className="profile-setup-page">

      <section className="profile-setup-header">
        <span className="section-label">MY PROFILE</span>

        <h1>내 프로필 설정</h1>

        <p>
          나를 조금 더 알려주세요.<br />
          나와 잘 맞는 사람을 찾는 데 활용돼요.
        </p>
      </section>

      <section className="profile-setup-card">

        <div className="profile-photo">
          👤
        </div>

        <button
          type="button"
          className="photo-button"
        >
          프로필 사진 변경
        </button>

        <div className="profile-form">

          <label>
            닉네임
            <input
              type="text"
              placeholder="닉네임을 입력해주세요"
            />
          </label>

          <label>
            MBTI
            <select defaultValue="">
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
            />
          </label>

          <label>
            좋아하는 것
            <input
              type="text"
              placeholder="예: 러닝, 영화, 카페"
            />
          </label>

        </div>

        <button
          type="button"
          className="profile-save-button"
        >
          프로필 저장하기
        </button>

      </section>

    </main>
  );
}

export default BlockSetupPage;
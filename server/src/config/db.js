// 메모리 DB (서버 재실행 시 초기화됨)
export const db = {
  users: [
    {
      id: 1,
      email: "tester@company.com",
      realName: "김테스트",
      phone: "010-1234-5678",
      department: "인사팀",
      blockedDepartments: ["인사팀"],
      profile: {
        nickname: "야근하는 판다",
        mbti: "ENFP",
        snack: "카스타드 & 믹스커피",
        tags: ["#얼죽아", "#퇴근후러닝", "#헬스"],
      },
    },
  ],
  otpCodes: {}, // { 'email': '123456' } 형태로 임시 저장
};

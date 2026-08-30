function LoungePage({ roomId }) {
  return (
    <div>
      <h1>Secret Lounge</h1>
      <p>서로 호감이 연결된 사람들의 공간입니다.</p>

      {roomId && <p>방 ID: {roomId}</p>}
    </div>
  );
}

export default LoungePage;

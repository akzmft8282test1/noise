// index.js
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

// JSON 파싱 미들웨어
app.use(express.json());

// 기본 라우트
app.get("/", (req, res) => {
  res.json({ message: "Noise backend (Node.js) is running 🚀" });
});

// 서버 실행
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

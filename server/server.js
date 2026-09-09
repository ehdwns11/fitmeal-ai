const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
const db = mysql.createConnection({
  host: process.env.MYSQLHOST || process.env.DB_HOST,
  port: process.env.MYSQLPORT || 3306,
  user: process.env.MYSQLUSER || process.env.DB_USER,
  password: process.env.MYSQLPASSWORD || process.env.DB_PASSWORD,
  database: process.env.MYSQLDATABASE || process.env.DB_NAME,
});

db.connect((err) => {
  if (err) {
    console.error("MySQL 연결 실패:", err);
  } else {
    console.log("MySQL 연결 성공!");
  }
});

app.get("/", (req, res) => {
  res.send("백엔드 서버 정상 실행!");
});




app.post("/register", async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({
      message: "모든 정보를 입력해주세요.",
    });
  }

  try {
    const [existingUsers] = await db
      .promise()
      .query(
        "SELECT id FROM users WHERE email = ?",
        [email]
      );

    if (existingUsers.length > 0) {
      return res.status(409).json({
        message: "이미 가입된 이메일입니다.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await db
      .promise()
      .query(
        "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
        [username, email, hashedPassword]
      );

    res.status(201).json({
      message: "회원가입이 완료되었습니다!",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "회원가입 중 오류가 발생했습니다.",
    });
  }
});

// 로그인
app.post("/login", async (req, res) => {
    


  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email = ?";

  db.query(sql, [email], async (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({
        message: "서버 오류가 발생했습니다."
      });
    }

    if (results.length === 0) {
      return res.status(401).json({
        message: "이메일 또는 비밀번호가 올바르지 않습니다."
      });
    }

    const user = results[0];

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "이메일 또는 비밀번호가 올바르지 않습니다."
      });
    }

    res.json({
      message: "로그인 성공!",
      user: {
        id: user.id,
        username: user.username,
        email: user.email
      }
    });
  });
});

// 추천 정보 MySQL 저장
app.post("/recommendations", (req, res) => {
  const {
  user_id,
  age,
  gender,
  height,
  weight,
  goal,
  breakfast,
  lunch,
  dinner,
  preference,
  allergy
} = req.body;

  if (!user_id || !age || !gender || !height || !weight || !goal) {
    return res.status(400).json({
      message: "추천 정보를 모두 입력해주세요."
    });
  }

  const sql = `
    INSERT INTO recommendations
(user_id, age, gender, height, weight, goal, breakfast, lunch, dinner, preference, allergy)
VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
   [
  user_id,
  age,
  gender,
  height,
  weight,
  goal,
  breakfast,
  lunch,
  dinner,
  preference,
  allergy
],
    (err, result) => {
      if (err) {
        console.error("추천 정보 저장 실패:", err);
        return res.status(500).json({
          message: "추천 정보 저장에 실패했습니다."
        });
      }

      res.json({
        message: "추천 정보 저장 성공!",
        recommendationId: result.insertId
      });
    }
  );
});

// 로그인한 사용자의 가장 최근 추천 기록 가져오기
app.get("/recommendations/:userId/latest", (req, res) => {
  const userId = req.params.userId;

  const sql = `
    SELECT *
    FROM recommendations
    WHERE user_id = ?
    ORDER BY created_at DESC, id DESC
    LIMIT 1
  `;

  db.query(sql, [userId], (err, results) => {
    if (err) {
      console.error("추천 기록 조회 실패:", err);
      return res.status(500).json({
        message: "추천 기록을 불러오지 못했습니다."
      });
    }

    if (results.length === 0) {
      return res.status(404).json({
        message: "저장된 추천 기록이 없습니다."
      });
    }

    res.json(results[0]);
  });
});


// 가장 최근 추천 기록에 식단 메뉴 저장
app.put("/recommendations/:userId/meals", (req, res) => {
  const userId = req.params.userId;
  const { breakfast, lunch, dinner } = req.body;

  const sql = `
    UPDATE recommendations
    SET breakfast = ?, lunch = ?, dinner = ?
    WHERE user_id = ?
    ORDER BY created_at DESC, id DESC
    LIMIT 1
  `;

  db.query(
    sql,
    [breakfast, lunch, dinner, userId],
    (err, result) => {
      if (err) {
        console.error("식단 저장 실패:", err);
        return res.status(500).json({
          message: "식단 저장에 실패했습니다."
        });
      }

      res.json({
        message: "식단 저장 성공!"
      });
    }
  );
});

app.listen(5000, () => {
  console.log("서버 실행 중: http://localhost:5000");
});
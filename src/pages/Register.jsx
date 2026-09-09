
import { useState } from "react";
import { Link } from "react-router-dom";

function Register() {
const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");

const handleRegister = async () => {
  if (!username || !email || !password || !passwordConfirm) {
    alert("모든 항목을 입력해주세요.");
    return;
  }

  if (password !== passwordConfirm) {
    alert("비밀번호가 일치하지 않습니다.");
    return;
  }

  try {
    const response = await fetch("https://fitmeal-ai-production.up.railway.app/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        email,
        password,
      }),
    });

    const data = await response.json();

    if (response.ok) {
      alert(data.message);
    } else {
      alert(data.message);
    }
  } catch (error) {
    console.error(error);
    alert("서버 연결에 실패했습니다.");
  }
};

  return (
    <div className="auth-page">

      <div className="auth-left">
        <h1>🥗 FitMeal AI</h1>

        <h2>
          나만의 건강 관리를
          시작해보세요
        </h2>

        <p>
          회원가입 후 맞춤형 식단과
          건강 리포트를 받아보세요.
        </p>
      </div>

      <div className="auth-card">

        <h2>회원가입</h2>

        <input
          type="text"
          placeholder="이름"
          value={username}
  onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="email"
          placeholder="이메일"
          value={email}
  onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="비밀번호"
          value={password}
  onChange={(e) => setPassword(e.target.value)}
        />

        <input
          type="password"
          placeholder="비밀번호 확인"
          value={passwordConfirm}
  onChange={(e) => setPasswordConfirm(e.target.value)}
        />

        <button onClick={handleRegister}>
  회원가입
</button>

        <p>
          이미 회원이신가요?
          <Link to="/login">
            로그인
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Register;
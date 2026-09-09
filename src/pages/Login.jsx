import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const navigate = useNavigate();

const handleLogin = async () => {
  if (!email || !password) {
    alert("이메일과 비밀번호를 입력해주세요.");
    return;
  }

  try {
    const response = await fetch("https://fitmeal-ai-production.up.railway.app/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await response.json();

    if (response.ok) {
      alert(data.message);

      localStorage.setItem("user", JSON.stringify(data.user));

     window.location.href = "/";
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
          건강한 식습관의
          시작
        </h2>

        <p>
          AI가 사용자의 건강 상태와 목표를 분석하여
          맞춤형 식단을 추천합니다.
        </p>
      </div>

      <div className="auth-card">

        <h2>로그인</h2>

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

        <button onClick={handleLogin}>
          로그인
        </button>

        <p>
          아직 회원이 아니신가요?
          <Link to="/register">
            회원가입
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Login;
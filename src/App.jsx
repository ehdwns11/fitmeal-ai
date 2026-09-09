import { Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Recommend from "./pages/Recommend";
import Result from "./pages/Result";
import MyPage from "./pages/MyPage";

import "./App.css";

function App() {
  const user = JSON.parse(localStorage.getItem("user"));


  return (
    <>
      <nav className="navbar">

        <div className="logo">
          🥗 FitMeal AI
        </div>

        <ul className="nav-links">
  <li>
    <Link to="/">홈</Link>
  </li>

  {!user ? (
    <>
      <li>
        <Link to="/login">로그인</Link>
      </li>

      <li>
        <Link to="/register">회원가입</Link>
      </li>
    </>
  ) : (
    <>
      <li>
        <Link to="/mypage">마이페이지</Link>
      </li>

      <li>
        <button
          onClick={() => {
            localStorage.removeItem("user");
            window.location.href = "/";
          }}
        >
          로그아웃
        </button>
      </li>
    </>
  )}
</ul>

      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/result" element={<Result />} />
        <Route path="/mypage" element={<MyPage />} />

        <Route
  path="/recommend"
  element={<Recommend />}
/>
      </Routes>
    </>
  );
}

export default App;
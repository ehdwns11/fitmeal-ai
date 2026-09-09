import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <section className="main-hero">
        <div className="hero-text">
         

          <h1>
            AI 기반 맞춤형
      <br />
      건강 식단 관리 서비스
    </h1>

    <p>
      사용자의 신체정보와 목표를 분석하여
      개인 맞춤 식단을 추천합니다.
    </p>

    <button onClick={() => navigate("/recommend")}>
      식단 추천 시작하기
          </button>
        </div>

        
      </section>

      <section className="feature-section">
        <div className="feature-card">
          <h3>📊 BMI 분석</h3>
          <p>키와 몸무게를 기반으로 건강 상태를 분석합니다.</p>
        </div>

        <div className="feature-card">
          <h3>🥗 맞춤 식단</h3>
          <p>목표와 선호 음식에 맞는 식단을 추천합니다.</p>
        </div>

        <div className="feature-card">
          <h3>🏃 운동 추천</h3>
          <p>감량·증량·유지 목표별 운동 루틴을 제공합니다.</p>
        </div>

        <div className="feature-card">
          <h3>📈 건강 리포트</h3>
          <p>추천 결과를 마이페이지에서 확인할 수 있습니다.</p>
        </div>
      </section>
    </div>
  );
}

export default Home;
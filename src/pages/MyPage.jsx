import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

function MyPage() {
   const location = useLocation();
   const data = location.state;
   const user = JSON.parse(localStorage.getItem("user"));


   const [latestRecommendation, setLatestRecommendation] = useState(null);

   const bmi = latestRecommendation
  ? (
      latestRecommendation.weight /
      ((latestRecommendation.height / 100) ** 2)
    ).toFixed(1)
  : "";

  let bmiStatus = "";

if (bmi) {
  if (bmi < 18.5) {
    bmiStatus = "저체중";
  } else if (bmi < 23) {
    bmiStatus = "정상";
  } else if (bmi < 25) {
    bmiStatus = "과체중";
  } else {
    bmiStatus = "비만";
  }
}

let exercise = "";

if (latestRecommendation) {
  if (latestRecommendation.goal === "감량") {
    exercise = "🚶 걷기 30분 + 러닝 20분";
  } else if (latestRecommendation.goal === "증량") {
    exercise = "🏋 스쿼트 + 벤치프레스";
  } else {
    exercise = "🚴 자전거 20분 + 스트레칭";
  }
}

let healthReport = "";

if (bmiStatus === "저체중") {
  healthReport = "현재 BMI가 낮은 편입니다. 균형 잡힌 식사와 충분한 영양 섭취를 권장합니다.";
} else if (bmiStatus === "정상") {
  healthReport = "현재 BMI가 정상 범위입니다. 규칙적인 식사와 운동 습관을 유지해보세요.";
} else if (bmiStatus === "과체중") {
  healthReport = "현재 BMI가 다소 높은 편입니다. 식사량을 조절하고 꾸준한 유산소 운동을 권장합니다.";
} else if (bmiStatus === "비만") {
  healthReport = "현재 BMI가 높은 편입니다. 균형 잡힌 식단과 규칙적인 운동으로 체중 관리를 시작해보세요.";
}


let meals = {
  breakfast: "",
  lunch: "",
  dinner: "",
};

if (latestRecommendation?.goal === "감량") {
  meals = {
    breakfast: "그릭요거트 + 바나나",
    lunch: "닭가슴살 샐러드 + 현미밥",
    dinner: "두부구이 + 채소",
  };
} else if (latestRecommendation?.goal === "증량") {
  meals = {
    breakfast: "계란 + 바나나 + 우유",
    lunch: "닭가슴살 + 현미밥 + 계란",
    dinner: "소고기 + 고구마 + 채소",
  };
} else if (latestRecommendation?.goal === "유지") {
  meals = {
    breakfast: "계란 + 통밀빵 + 과일",
    lunch: "닭가슴살 + 현미밥 + 채소",
    dinner: "생선구이 + 밥 + 채소",
  };
}

   useEffect(() => {
  if (!user) return;

 fetch(`https://fitmeal-ai-production.up.railway.app/recommendations/${user.id}/latest`)
    .then((response) => {
      if (!response.ok) {
        throw new Error("추천 기록을 불러오지 못했습니다.");
      }

      return response.json();
    })
    .then((result) => {
      setLatestRecommendation(result);
    })
    .catch((error) => {
      console.error(error);
    });
}, [user?.id]);

  return (
    <div className="mypage-container">

      <div className="mypage-card">

        <h1>👤 마이페이지</h1>

        <div className="profile-box">
          <h2>내 정보</h2>

          <p>이름 : {user?.username}</p>
<p>이메일 : {user?.email}</p>
          <p>키 : {latestRecommendation?.height}cm</p>
<p>몸무게 : {latestRecommendation?.weight}kg</p>
<p>목표 : {latestRecommendation?.goal}</p>
         <p>BMI : {bmi}</p>
          <p>건강 상태 : {bmiStatus}</p>
         <p>추천 운동 : {exercise}</p>
        </div>

        <div className="profile-box">
          <h2>최근 추천 식단</h2>

          <p>🍎 아침 : {latestRecommendation?.breakfast}</p>
<p>🥗 점심 : {latestRecommendation?.lunch}</p>
<p>🐟 저녁 : {latestRecommendation?.dinner}</p>
        </div>

        <div className="profile-box">
  <h2>📈 건강 리포트</h2>

<p>{healthReport}</p>

  

  <p>
    목표에 맞는 식단과 운동을
    꾸준히 유지하는 것을 추천합니다.
  </p>
</div>

      </div>

    </div>
  );
}

export default MyPage;
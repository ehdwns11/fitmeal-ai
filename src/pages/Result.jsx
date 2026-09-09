import { useLocation, useNavigate } from "react-router-dom";

function Result() {
    const location = useLocation();
    const navigate = useNavigate();
    const data = location.state;
    const today = new Date().toLocaleDateString();
    const user = JSON.parse(localStorage.getItem("user"));

    const heightM = Number(data.height) / 100;

const bmi =
  Number(data.weight) /
  (heightM * heightM);

  let bmiStatus = "";

if (bmi < 18.5) {
  bmiStatus = "저체중";
} else if (bmi < 23) {
  bmiStatus = "정상";
} else if (bmi < 25) {
  bmiStatus = "과체중";
} else {
  bmiStatus = "비만";
}

let healthReport = "";

if (bmi < 18.5) {
  healthReport =
    "현재 저체중 상태입니다. 균형 잡힌 식사와 충분한 단백질 섭취가 필요합니다.";
} else if (bmi < 23) {
  healthReport =
    "현재 정상 체중입니다. 지금의 식습관과 운동 습관을 유지하는 것이 좋습니다.";
} else if (bmi < 25) {
  healthReport =
    "과체중 단계입니다. 규칙적인 운동과 칼로리 조절이 필요합니다.";
} else {
  healthReport =
    "비만 단계입니다. 체중 감량을 위한 식단 관리와 유산소 운동을 권장합니다.";
}

let healthScore = 0;

if (bmi >= 18.5 && bmi < 23) {
  healthScore = 95;
} else if (bmi >= 23 && bmi < 25) {
  healthScore = 80;
} else if (bmi < 18.5) {
  healthScore = 75;
} else {
  healthScore = 65;
}

const goal = data.goal;



let breakfast = "";
let lunch = "";
let dinner = "";
let exercise = "";
let reason = "";
let calories = 0;

const preference = data.preference || "";
const allergy = data.allergy || "";

if (goal === "감량") {
  
 

breakfast = "🍎 그릭요거트 + 바나나";
  lunch = "🥗 닭가슴살 샐러드";
  dinner = "🐟 연어 + 현미밥";

 


  calories = 1800;

  exercise = "🚶 걷기 30분 + 러닝 20분";

  reason =
    "체중 감량 목표에 맞춰 칼로리는 낮추고 단백질 위주의 식단으로 구성했습니다.";

} else if (goal === "증량") {
  breakfast = "🥚 계란 + 바나나";
  lunch = "🍗 닭가슴살 + 현미밥";
  dinner = "🍠 고구마 + 소고기";

  calories = 2800;

  exercise = "🏋️ 스쿼트 + 벤치프레스";

  reason =
    "근육 증가를 위해 단백질과 탄수화물 섭취를 강화한 식단입니다.";

} else {
  breakfast = "🥣 오트밀";
  lunch = "🍚 현미밥 + 생선";
  dinner = "🥗 샐러드 + 닭가슴살";

  exercise = "🚴 자전거 20분 + 스트레칭";

  calories = 2200;

  reason =
    "건강 유지를 위해 탄수화물, 단백질, 채소를 균형 있게 구성했습니다.";

}

if (
  preference.trim() !== "" &&
  preference.trim() !== allergy.trim()
) {
  lunch = `${lunch} + ❤️ 선호 음식: ${preference}`;
}

let allergyKeywords = [allergy.trim()];

if (allergy.trim() === "우유") {
  allergyKeywords = ["우유", "요거트", "그릭요거트", "치즈"];
} else if (allergy.trim() === "견과류") {
  allergyKeywords = ["견과류", "땅콩", "아몬드", "호두"];
} else if (allergy.trim() === "계란") {
  allergyKeywords = ["계란", "달걀"];
}

if (allergy.trim() !== "") {
 if (allergyKeywords.some((food) => breakfast.includes(food))) {
    breakfast = "🍌 바나나 + 오트밀";
  }

if (allergyKeywords.some((food) => lunch.includes(food))) {
    lunch = "🥗 채소 샐러드 + 두부";
  }

 if (allergyKeywords.some((food) => dinner.includes(food))) {
    dinner = "🍚 현미밥 + 채소구이";
  }
}




const saveMeals = async () => {
  if (!user) return;

  try {
    await fetch(`https://fitmeal-ai-production.up.railway.app/recommendations/${user.id}/meals`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        breakfast,
        lunch,
        dinner,
      }),
    });
  } catch (error) {
    console.error("식단 저장 오류:", error);
  }
};

saveMeals();

  return (
    <div className="result-page">

      <div className="result-card">

        <h1>🥗 AI 추천 결과</h1>

   <div className="meal-grid">

        <div className="meal-card">

  <img
    src="https://images.unsplash.com/photo-1494597564530-871f2b93ac55?w=600"
    alt="아침식단"
    className="meal-image"
  />

  <h2>🌅 아침</h2>

  <p>{breakfast}</p>

</div>

        <div className="meal-card">

  <img
    src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600"
    alt="점심식단"
    className="meal-image"
  />

  <h2>☀️ 점심</h2>

  <p>{lunch}</p>

</div>

        <div className="meal-card">

  <img
    src="https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600"
    alt="저녁식단"
    className="meal-image"
  />

  <h2>🌙 저녁</h2>

  <p>{dinner}</p>

   </div>

</div>

        <div className="summary-grid">
 

  <div className="summary-card">
    <span>BMI</span>
    <strong>{bmi.toFixed(1)}</strong>
  </div>


<div className="summary-card">
  <span>건강 점수</span>
  <strong>{healthScore}점</strong>
</div>

  <div className="summary-card">
    <span>건강 상태</span>
    <strong className={bmiStatus}>{bmiStatus}</strong>
  </div>

  <div className="summary-card">
    <span>권장 칼로리</span>
    <strong>{calories} kcal</strong>
  </div>
</div>

<div className="info-box">
  <p>키 : {data.height} cm</p>
  <p>몸무게 : {data.weight} kg</p>
  <p>목표 : {data.goal}</p>
  <p>추천 운동 : {exercise}</p>
  <p>추천 이유 : {reason}</p>
  <p>선호 음식 : {preference || "없음"}</p>
<p>알레르기 음식 : {allergy || "없음"}</p>

  <p>
  <strong>건강 리포트</strong>
</p>

<p>{healthReport}</p>
</div>

<button
  className="mypage-btn"
  onClick={() =>
    navigate("/mypage", {
      state: {
        height: data.height,
        weight: data.weight,
        goal: data.goal,
        bmi: bmi.toFixed(1),
        bmiStatus: bmiStatus,
        breakfast: breakfast,
        lunch: lunch,
        dinner: dinner,
        exercise: exercise,
        healthReport: healthReport,
      },
    })
  }
>
  마이페이지로 이동
</button>

<button
  className="retry-btn"
  onClick={() => navigate("/recommend")}
>
  다시 추천받기
</button>

      </div>

    </div>
  );
}

export default Result;
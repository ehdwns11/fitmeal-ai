import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Recommend() {
  const [form, setForm] = useState({
    age: "",
    gender: "",
    height: "",
    weight: "",
    goal: "",
    preference: "",
    allergy: "",
   
   
  });

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

const handleRecommend = async () => {
  if (!user) {
    alert("로그인 후 이용해주세요.");
    navigate("/login");
    return;
  }

  if (!form.age || !form.gender || !form.height || !form.weight || !form.goal) {
    alert("모든 정보를 입력해주세요.");
    return;
  }

  try {
   const response = await fetch("https://fitmeal-ai-production.up.railway.app/recommendations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
       user_id: user.id,
        ...form,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message);
      return;
    }

    navigate("/result", {
      state: form,
    });
  } catch (error) {
    console.error(error);
    alert("추천 정보 저장 중 서버 오류가 발생했습니다.");
  }
};

  

  return (
    <div className="recommend-page">

      <div className="recommend-card">

        <h1>🥗 맞춤 식단 추천</h1>

        <p>
          정보를 입력하면 AI가 식단을 추천합니다.
        </p>

        <input
          name="age"
          placeholder="나이"
          onChange={handleChange}
        />

        <select
          name="gender"
          onChange={handleChange}
        >
          <option value="">성별 선택</option>
          <option value="남성">남성</option>
          <option value="여성">여성</option>
        </select>

        <input
          name="height"
          placeholder="키(cm)"
          onChange={handleChange}
        />

        <input
          name="weight"
          placeholder="몸무게(kg)"
          onChange={handleChange}
        />

        <select
          name="goal"
          onChange={handleChange}
        >
          <option value="">목표 선택</option>
          <option value="감량">체중 감량</option>
          <option value="증량">근육 증가</option>
          <option value="유지">건강 유지</option>
        </select>


        <input
  name="preference"
  placeholder="선호 음식 (예: 닭가슴살, 연어)"
  onChange={handleChange}
/>

<input
  name="allergy"
  placeholder="알레르기 음식 (예: 우유, 땅콩)"
  onChange={handleChange}
/>

       

       

        <button onClick={handleRecommend}>
          AI 식단 추천받기
        </button>

      </div>

    </div>
  );
}

export default Recommend;
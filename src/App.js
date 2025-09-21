// import Header from "./comp/Header";
// import ProfileCard from "./comp/ProfileCard";
// import Counter from "./comp/Counter";
// import LikeToggle from "./comp/LikeToggle";
// import Footer from "./comp/Footer";

// export default function App() {
//  return (
//     <div className="container">
//       <Header />
//       <ProfileCard 
//         name="홍길동"
//         major="인공지능"
//         interests={["ML","Web","Music"]}
//       />
//       <Counter />
//       <LikeToggle />
//     </div>
//   );
//  }

// import React from "react";
// import IntroCard from "./comp/IntroCard";

// function App() {
//   return (
//     <div>
//       <IntroCard name="강나경" studentId="2022105050" major="인공지능학과" />
//     </div>
//   );
// }

// export default App;

// useState Hook 불러오기

import "./App.css";
import { useState } from "react";
import Display from "./comp/Display";
import Button from "./comp/Button";

function App() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]); // 계산 기록 state

  // 버튼 클릭 이벤트 처리 함수
  const handleClick = (value) => {
    if (value === "=") {
      try {
        const result = eval(input).toString();
        setInput(result);

        // 기록 업데이트 (최신이 위로, 5개 제한)
        const newRecord = `${input} = ${result}`;
        setHistory((prev) => [newRecord, ...prev].slice(0, 5));
      } catch {
        setInput("Error");
      }
      return;
    }

    if (value === "C") {
      setInput("");
      return;
    }

    if (value === "←")  {
      setInput( prev => prev.slice(0,-1));
      return;
    }

    if (value === "CH") {
      setHistory([]);
      return;
    }

    // 일반 숫자/연산자일 경우
    setInput((prev) => prev + value);
  };

  const buttons = [
    "7", "8", "9", "+",
    "4", "5", "6", "-",
    "1", "2", "3", "*",
    "0", "C", "=", "/",
    "%", "←", "CH"
  ];

  return (
    <div className="calculator">
      {/* 입력값 표시 */}
      <h1 className="title">연산계산기</h1>

      <Display value={input} />

      {/* 버튼들 */}
      <div className="buttons">
        {buttons.map((b, idx) => (
          <Button
            key={idx}
            label={b}
            onClick={() => handleClick(b)}
          />
        ))}
      </div>

      {/* 계산 기록 */}
      <div className="history">
        <h3>계산 기록 (최대 5개)</h3>
        <ul>
          {history.map((record, idx) => (
            <li key={idx}>{record}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;

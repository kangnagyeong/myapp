import React, { useState } from "react";

console.log("IntroCard loaded");

export default function IntroCard({ name, studentId, major }) {
  const [likes, setLikes] = useState(0);

  return (
    <div>
      <h1>{name}</h1>
      <p>학번: {studentId}</p>
      <p>전공: {major}</p>
      <button onClick={() => setLikes(likes + 1)}>👍 좋아요 {likes}</button>
    </div>
  );
}

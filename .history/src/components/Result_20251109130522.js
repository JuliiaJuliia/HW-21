import React from "react";
import { useSelector } from "react-redux";

function Result() {
  const answers = useSelector((state) => state.questionnaire.answers);

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Your Score / Answers:</h2>
      {answers.map((ans, idx) => (
        <p key={idx}>
          Question {idx + 1}: {ans || "-"}
        </p>
      ))}
    </div>
  );
}

export default Result;

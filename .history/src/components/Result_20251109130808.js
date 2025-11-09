import React from "react";
import { useSelector } from "react-redux";

function Result() {
  const answers = useSelector((state) => state.questionnaire.answers);

  // Підрахунок кількості заповнених відповідей
  const answeredCount = answers.filter((a) => a).length;

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Submitted Data: Name & Description</h2>
      {answers.map((ans, idx) => (
        <p key={idx}>
          Question {idx + 1}: {ans || "-"}
        </p>
      ))}
      <p>Total answered: {answeredCount} / {answers.length}</p>
    </div>
  );
}

export default Result;

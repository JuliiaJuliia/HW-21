import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { answerQuestion } from "../features/questionnaire/questionnaireSlice";

function Question() {
  const dispatch = useDispatch();
  const questions = useSelector((state) => state.questionnaire.questions);

  // Локальний стан для вибраних відповідей перед Submit
  const [localAnswers, setLocalAnswers] = useState({});

  const handleOptionClick = (questionId, option) => {
    setLocalAnswers({
      ...localAnswers,
      [questionId]: option,
    });
  };

  const handleSubmit = () => {
    // Відправляємо всі відповіді в Redux
    Object.entries(localAnswers).forEach(([questionId, answer]) => {
      dispatch(answerQuestion({ questionId: Number(questionId), answer }));
    });
  };

  return (
    <div>
      {questions.map((q) => (
        <div key={q.id} style={{ marginBottom: "10px" }}>
          <p>{q.question}</p>
          {q.options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => handleOptionClick(q.id, option)}
              style={{
                marginRight: "5px",
                backgroundColor:
                  localAnswers[q.id] === option ? "#4caf50" : "#e0e0e0",
              }}
            >
              {option}
            </button>
          ))}
        </div>
      ))}

      <button
        onClick={handleSubmit}
        style={{
          marginTop: "10px",
          padding: "5px 15px",
          fontWeight: "bold",
        }}
      >
        Submit
      </button>
    </div>
  );
}

export default Question;

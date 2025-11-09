import React from "react";
import { useDispatch } from "react-redux";
import { answerQuestion } from "../../features/questionnaire/questionnaireSlice";

const Question = ({ question }) => {
  const dispatch = useDispatch();

  return (
    <div style={{ marginBottom: "10px" }}>
      <p>{question.text}</p>
      {question.options.map((opt, index) => (
        <div key={index}>
          <label>
            <input
              type="radio"
              name={`question-${question.id}`}
              onChange={() => dispatch(answerQuestion({ id: question.id, answer: opt }))}
            />
            {opt}
          </label>
        </div>
      ))}
    </div>
  );
};

export default Question;

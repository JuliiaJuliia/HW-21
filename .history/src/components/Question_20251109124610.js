import React from "react";
import { useDispatch } from "react-redux";
import { selectAnswer } from "../features/questionnaire/questionnaireSlice";

const Question = ({ question }) => {
  const dispatch = useDispatch();

  return (
    <div>
      <h3>{question.text}</h3>
      {question.answers.map((ans) => (
        <button
          key={ans}
          onClick={() => dispatch(selectAnswer({ questionId: question.id, answer: ans }))}
          disabled={question.selected !== null}
        >
          {ans}
        </button>
      ))}
      {question.selected && <p>Selected: {question.selected}</p>}
    </div>
  );
};

export default Question;

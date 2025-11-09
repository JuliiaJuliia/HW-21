import React from "react";
import { useSelector } from "react-redux";
import { selectQuestions, selectSubmitted } from "../features/questionnaire/questionnaireSlice";

const Result = () => {
  const submitted = useSelector(selectSubmitted);
  const questions = useSelector(selectQuestions);

  if (!submitted) return null;

  return (
    <div>
      <h2>Submitted Answers</h2>
      <ul>
        {questions.map((q) => (
          <li key={q.id}>
            {q.text} — {q.selected || "No answer"}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Result;

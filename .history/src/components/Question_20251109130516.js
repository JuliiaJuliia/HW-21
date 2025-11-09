import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { answerQuestion } from "../features/questionnaire/questionnaireSlice";

function Question() {
  const dispatch = useDispatch();
  const questions = useSelector((state) => state.questionnaire.questions);

  const handleAnswer = (questionId, option) => {
    dispatch(answerQuestion({ questionId, answer: option }));
  };

  return (
    <div>
      {questions.map((q) => (
        <div key={q.id}>
          <p>{q.question}</p>
          {q.options.map((option, idx) => (
            <button key={idx} onClick={() => handleAnswer(q.id, option)}>
              {option}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}

export default Question;

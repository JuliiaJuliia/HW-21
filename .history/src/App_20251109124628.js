import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { selectQuestions, submitAnswers } from "./features/questionnaire/questionnaireSlice";
import Question from "./components/Question";
import Result from "./components/Result";

function App() {
  const questions = useSelector(selectQuestions);
  const dispatch = useDispatch();

  return (
    <div className="App">
      <h1>Questionnaire</h1>
      {questions.map((q) => (
        <Question key={q.id} question={q} />
      ))}
      <button onClick={() => dispatch(submitAnswers())}>Submit</button>
      <Result />
    </div>
  );
}

export default App;

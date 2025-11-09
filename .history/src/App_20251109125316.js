import React from "react";
import { useSelector, useDispatch } from "react-redux";
import Question from "./components/Question";
import Result from "./components/Result";
import { submitQuiz } from "./features/questionnaire/questionnaireSlice";

function App() {
  const questions = useSelector(state => state.questionnaire.questions);
  const dispatch = useDispatch();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Questionnaire</h1>
      {questions.map(q => <Question key={q.id} question={q} />)}
      <button onClick={() => dispatch(submitQuiz())}>Submit</button>
      <Result />
    </div>
  );
}

export default App;

import React from "react";
import Question from "./components/Question";
import Result from "./components/Result";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Questionnaire</h1>
      <Question />
      <Result />
    </div>
  );
}

export default App;

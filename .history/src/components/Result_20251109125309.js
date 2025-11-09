import React from "react";
import { useSelector } from "react-redux";

const Result = () => {
  const score = useSelector(state => state.questionnaire.score);
  return <h3>Your Score: {score}</h3>;
};

export default Result;

import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { answerQuestion } from "../features/questionnaire/questionnaireSlice";

function Question() {
  const dispatch = useDispatch();
  const questions = useSelector((state) => state.questionnaire.questions);

  const [localAnswers, setLocalAnswers] = useState({});

  const handleOptionClick = (questionId, option) => {
    setLocalAnswers({
      ...localAnswers,
      [questionId]: option,
    });
  };

  const handleSubmit = () => {
    /

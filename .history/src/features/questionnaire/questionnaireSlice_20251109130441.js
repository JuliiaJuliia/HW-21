import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  questions: [
    { id: 1, question: "Question 1?", options: ["Option 1", "Option 2"] },
    { id: 2, question: "Question 2?", options: ["Option 1", "Option 2"] },
    { id: 3, question: "Question 3?", options: ["Option 1", "Option 2"] },
    { id: 4, question: "Question 4?", options: ["Option 1", "Option 2"] },
    { id: 5, question: "Question 5?", options: ["Option 1", "Option 2"] },
  ],
  answers: [],
};

export const questionnaireSlice = createSlice({
  name: "questionnaire",
  initialState,
  reducers: {
    answerQuestion: (state, action) => {
      const { questionId, answer } = action.payload;
      state.answers[questionId - 1] = answer;
    },
    resetAnswers: (state) => {
      state.answers = [];
    },
  },
});

export const { answerQuestion, resetAnswers } = questionnaireSlice.actions;
export default questionnaireSlice.reducer;

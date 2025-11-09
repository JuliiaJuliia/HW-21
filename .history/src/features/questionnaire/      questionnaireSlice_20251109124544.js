import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  questions: [
    { id: 1, text: "What is your favorite color?", answers: ["Red", "Blue"], selected: null },
    { id: 2, text: "Do you like React?", answers: ["Yes", "No"], selected: null },
  ],
  submitted: false,
};

const questionnaireSlice = createSlice({
  name: "questionnaire",
  initialState,
  reducers: {
    selectAnswer: (state, action) => {
      const { questionId, answer } = action.payload;
      const question = state.questions.find(q => q.id === questionId);
      if (question) question.selected = answer;
    },
    submitAnswers: (state) => {
      state.submitted = true;
    },
  },
});

export const { selectAnswer, submitAnswers } = questionnaireSlice.actions;
export const selectQuestions = (state) => state.questionnaire.questions;
export const selectSubmitted = (state) => state.questionnaire.submitted;
export default questionnaireSlice.reducer;

// src/store.js
import { configureStore } from "@reduxjs/toolkit";
import questionnaireReducer from "./features/questionnaire/questionnaireSlice"; // <- тут ./ замість ../../

export const store = configureStore({
  reducer: {
    questionnaire: questionnaireReducer
  }
});

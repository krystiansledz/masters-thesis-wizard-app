import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { StepKey, WizardConfig } from "@/config/types";

export type WizardState = {
  currentStepKey: StepKey | undefined;
  history: { key: StepKey; answer?: string }[];
  config: WizardConfig | null;
};

const initialState: WizardState = {
  currentStepKey: undefined,
  history: [],
  config: null,
};

const wizardSlice = createSlice({
  name: "wizard",
  initialState,
  reducers: {
    answer: (state, action: PayloadAction<string>) => {
      const { currentStepKey, history, config } = state;

      if (currentStepKey === undefined) return;

      const currentIndex = history.findIndex(
        step => step.key === currentStepKey
      );

      const currentQuestion = config?.questions.find(
        step => step.key === currentStepKey
      );

      if (!currentQuestion) return;

      const newHistory = history.slice(0, currentIndex); // Keep history up to the current question
      newHistory.push({ key: currentStepKey, answer: action.payload }); // Save the answer

      const nextStep =
        currentQuestion.goto.rules?.find(rule =>
          Object.entries(rule.if).every(
            ([key, val]) =>
              newHistory.find(step => step.key === key)?.answer === val
          )
        )?.next ?? currentQuestion.goto.default;

      newHistory.push({
        key: nextStep.key,
        answer: undefined,
      }); // Add the next step to history

      state.history = newHistory;
      state.currentStepKey = nextStep.key;
    },
    back: state => {
      const { currentStepKey, history } = state;
      const currentIndex = history.findIndex(
        step => step.key === currentStepKey
      );

      if (currentIndex > 0) {
        const previousStep = history[currentIndex - 1];
        state.currentStepKey = previousStep.key;
      }
    },
    goto: (state, action: PayloadAction<StepKey>) => {
      state.currentStepKey = action.payload;
    },
    setInitialState: (state, action: PayloadAction<WizardConfig>) => {
      const config = action.payload;
      const firstQuestion = config.questions.find(
        step => step.key === config.firstQuestion
      );
      if (firstQuestion) {
        state.currentStepKey = firstQuestion.key;
        state.history = [{ key: firstQuestion.key, answer: undefined }];
        state.config = config;
      }
    },
    reset: state => {
      const { config } = state;
      if (!config) return;

      const firstQuestion = config.questions.find(
        step => step.key === config.firstQuestion
      );
      if (firstQuestion) {
        state.currentStepKey = firstQuestion.key;
        state.history = [{ key: firstQuestion.key, answer: undefined }];
      }
    },
  },
});

export const { answer, back, goto, setInitialState, reset } =
  wizardSlice.actions;
export default wizardSlice.reducer;

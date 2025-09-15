import { create } from "zustand";
import type { StepKey, WizardConfig } from "@/config/types";

export type WizardState = {
  currentStepKey: StepKey | undefined;
  history: { key: StepKey; answer?: string }[];
  config: WizardConfig | null;
};

type WizardActions = {
  answer: (value: string) => void;
  back: () => void;
  reset: () => void;
  goto: (stepKey: StepKey) => void;
  setInitialState: (config: WizardConfig) => void;
};

type WizardStore = WizardState & WizardActions;

const initialState: WizardState = {
  currentStepKey: undefined,
  history: [],
  config: null,
};

export const useWizardStore = create<WizardStore>((set, get) => ({
  ...initialState,
  answer: value => {
    const { currentStepKey, history, config } = get();

    if (currentStepKey === undefined) return;

    const currentIndex = history.findIndex(step => step.key === currentStepKey);

    const currentQuestion = config?.questions.find(
      step => step.key === currentStepKey
    );

    if (!currentQuestion) return;

    const newHistory = history.slice(0, currentIndex); // Keep history up to the current question
    newHistory.push({ key: currentStepKey, answer: value }); // Save the answer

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

    set({
      history: newHistory,
      currentStepKey: nextStep.key,
    });
  },
  back: () => {
    const { currentStepKey, history } = get();
    const currentIndex = history.findIndex(step => step.key === currentStepKey);

    if (currentIndex > 0) {
      const previousStep = history[currentIndex - 1];

      set({
        currentStepKey: previousStep.key,
      });
    }
  },
  goto: stepKey => {
    set({
      currentStepKey: stepKey,
    });
  },
  setInitialState: config => {
    const firstQuestion = config.questions.find(
      step => step.key === config.firstQuestion
    );
    if (firstQuestion) {
      set({
        currentStepKey: firstQuestion.key,
        history: [{ key: firstQuestion.key, answer: undefined }],
        config,
      });
    }
  },
  reset: () => {
    const { config, setInitialState } = get();
    if (!config) return;
    setInitialState(config);
  },
}));

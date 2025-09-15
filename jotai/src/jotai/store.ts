import { atom } from "jotai";
import type { StepKey, WizardConfig } from "@/config/types";

export type WizardState = {
  currentStepKey: StepKey | undefined;
  history: { key: StepKey; answer?: string }[];
  config: WizardConfig | null;
};

// Base atoms
export const currentStepKeyAtom = atom<StepKey | undefined>(undefined);
export const historyAtom = atom<{ key: StepKey; answer?: string }[]>([]);
export const configAtom = atom<WizardConfig | null>(null);

// Derived atoms
export const wizardStateAtom = atom(get => ({
  currentStepKey: get(currentStepKeyAtom),
  history: get(historyAtom),
  config: get(configAtom),
}));

// Action atoms
export const answerAtom = atom(null, (get, set, value: string) => {
  const currentStepKey = get(currentStepKeyAtom);
  const history = get(historyAtom);
  const config = get(configAtom);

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

  set(historyAtom, newHistory);
  set(currentStepKeyAtom, nextStep.key);
});

export const backAtom = atom(null, (get, set) => {
  const currentStepKey = get(currentStepKeyAtom);
  const history = get(historyAtom);
  const currentIndex = history.findIndex(step => step.key === currentStepKey);

  if (currentIndex > 0) {
    const previousStep = history[currentIndex - 1];
    set(currentStepKeyAtom, previousStep.key);
  }
});

export const gotoAtom = atom(null, (_, set, stepKey: StepKey) => {
  set(currentStepKeyAtom, stepKey);
});

export const setInitialStateAtom = atom(
  null,
  (_, set, config: WizardConfig) => {
    const firstQuestion = config.questions.find(
      step => step.key === config.firstQuestion
    );
    if (firstQuestion) {
      set(currentStepKeyAtom, firstQuestion.key);
      set(historyAtom, [{ key: firstQuestion.key, answer: undefined }]);
      set(configAtom, config);
    }
  }
);

export const resetAtom = atom(null, (get, set) => {
  const config = get(configAtom);
  if (!config) return;

  const firstQuestion = config.questions.find(
    step => step.key === config.firstQuestion
  );
  if (firstQuestion) {
    set(currentStepKeyAtom, firstQuestion.key);
    set(historyAtom, [{ key: firstQuestion.key, answer: undefined }]);
  }
});

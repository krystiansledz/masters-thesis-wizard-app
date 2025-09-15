import { makeAutoObservable } from "mobx";
import type { StepKey, WizardConfig } from "@/config/types";

export type WizardState = {
  currentStepKey: StepKey | undefined;
  history: { key: StepKey; answer?: string }[];
  config: WizardConfig | null;
};

export class WizardStore {
  currentStepKey: StepKey | undefined = undefined;
  history: { key: StepKey; answer?: string }[] = [];
  config: WizardConfig | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  answer = (value: string) => {
    if (this.currentStepKey === undefined) return;

    const currentIndex = this.history.findIndex(
      step => step.key === this.currentStepKey
    );

    const currentQuestion = this.config?.questions.find(
      step => step.key === this.currentStepKey
    );

    if (!currentQuestion) return;

    const newHistory = this.history.slice(0, currentIndex); // Keep history up to the current question
    newHistory.push({ key: this.currentStepKey, answer: value }); // Save the answer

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

    this.history = newHistory;
    this.currentStepKey = nextStep.key;
  };

  back = () => {
    const currentIndex = this.history.findIndex(
      step => step.key === this.currentStepKey
    );

    if (currentIndex > 0) {
      const previousStep = this.history[currentIndex - 1];
      this.currentStepKey = previousStep.key;
    }
  };

  goto = (stepKey: StepKey) => {
    this.currentStepKey = stepKey;
  };

  setInitialState = (config: WizardConfig) => {
    const firstQuestion = config.questions.find(
      step => step.key === config.firstQuestion
    );
    if (firstQuestion) {
      this.currentStepKey = firstQuestion.key;
      this.history = [{ key: firstQuestion.key, answer: undefined }];
      this.config = config;
    }
  };

  reset = () => {
    if (!this.config) return;
    this.setInitialState(this.config);
  };
}

// Create a singleton instance
export const wizardStore = new WizardStore();

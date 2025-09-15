import { useAtomValue, useSetAtom } from "jotai";
import {
  currentStepKeyAtom,
  historyAtom,
  answerAtom,
  backAtom,
  resetAtom,
  gotoAtom,
  setInitialStateAtom,
} from "../jotai/store";
import { Button } from "@/components/ui/button";
import type { WizardConfig } from "@/config/types";
import React from "react";
import { Stepper } from "./stepper";
import { WizardQuestionStep } from "./question-step";
import { WizardResultStep } from "./result-step";

type Props = {
  config: WizardConfig;
};

export const Wizard = ({ config }: Props) => {
  useSetInitialWizardStoreState(config);
  const currentStepKey = useAtomValue(currentStepKeyAtom);
  const history = useAtomValue(historyAtom);
  const answer = useSetAtom(answerAtom);
  const back = useSetAtom(backAtom);
  const reset = useSetAtom(resetAtom);
  const goto = useSetAtom(gotoAtom);

  if (!currentStepKey) return;

  const step =
    config.questions.find(step => step.key === currentStepKey) ||
    config.results.find(step => step.key === currentStepKey);

  if (!step) return;

  const isResultStep = step.type === "result";
  const isFirstStep = currentStepKey === config.firstQuestion;

  return (
    <div className="space-y-6">
      <Stepper
        currentStepKey={currentStepKey}
        history={history}
        config={config}
        onClick={goto}
      />

      {step.type === "question" && (
        <WizardQuestionStep step={step} onAnswer={answer} history={history} />
      )}
      {step.type === "result" && (
        <WizardResultStep step={step} history={history} />
      )}

      {!isResultStep && (
        <div className="flex justify-between">
          {!isFirstStep && (
            <Button className="cursor-pointer" variant="outline" onClick={back}>
              Back
            </Button>
          )}

          <Button
            className="cursor-pointer ml-auto"
            variant="outline"
            onClick={reset}
          >
            Reset
          </Button>
        </div>
      )}
      {isResultStep && (
        <div className="flex justify-end">
          <Button variant="outline" onClick={reset}>
            Start Over
          </Button>
        </div>
      )}
    </div>
  );
};

const useSetInitialWizardStoreState = (config: WizardConfig) => {
  const setInitialState = useSetAtom(setInitialStateAtom);

  // Set initial state
  React.useLayoutEffect(() => {
    setInitialState(config);
  }, [config, setInitialState]);
};

import { useAppSelector, useAppDispatch } from "../redux/hooks";
import { answer, back, reset, goto, setInitialState } from "../redux/store";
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
  const dispatch = useAppDispatch();
  const { currentStepKey, history } = useAppSelector(state => state.wizard);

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
        onClick={stepKey => dispatch(goto(stepKey))}
      />

      {step.type === "question" && (
        <WizardQuestionStep
          step={step}
          onAnswer={value => dispatch(answer(value))}
          history={history}
        />
      )}
      {step.type === "result" && (
        <WizardResultStep step={step} history={history} />
      )}

      {!isResultStep && (
        <div className="flex justify-between">
          {!isFirstStep && (
            <Button
              className="cursor-pointer"
              variant="outline"
              onClick={() => dispatch(back())}
            >
              Back
            </Button>
          )}

          <Button
            className="cursor-pointer ml-auto"
            variant="outline"
            onClick={() => dispatch(reset())}
          >
            Reset
          </Button>
        </div>
      )}
      {isResultStep && (
        <div className="flex justify-end">
          <Button variant="outline" onClick={() => dispatch(reset())}>
            Start Over
          </Button>
        </div>
      )}
    </div>
  );
};

const useSetInitialWizardStoreState = (config: WizardConfig) => {
  const dispatch = useAppDispatch();

  // Set initial state
  React.useLayoutEffect(() => {
    dispatch(setInitialState(config));
  }, [config, dispatch]);
};

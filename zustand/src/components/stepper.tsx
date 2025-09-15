import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { StepKey, WizardConfig } from "@/config/types";

type Props = {
  config: WizardConfig;
  currentStepKey: StepKey;
  history: { key: StepKey; answer?: string }[];
  onClick: (stepKey: StepKey) => void;
};

export const Stepper = ({
  config,
  currentStepKey,
  history,
  onClick,
}: Props) => {
  const hasResult = history.some(historyStep =>
    config.results.some(step => step.key === historyStep.key)
  );
  const isResultStep = config.results.some(step => step.key === currentStepKey);

  return (
    <div className="flex justify-between overflow-x-auto pb-2">
      {config.questions.map(question => {
        const answered = history.some(
          step => step.key === question.key && step.answer !== undefined
        );
        const active = currentStepKey === question.key;
        const future =
          history.find(step => step.key === question.key) === undefined;

        return (
          <Button
            key={question.key}
            size="icon"
            className={getClassName(answered, active, future)}
            onClick={() => onClick(question.key)}
          >
            {question.icon}
          </Button>
        );
      })}
      <Button
        size="icon"
        className={getClassName(hasResult, isResultStep, !hasResult)}
        onClick={() => onClick(config.results[0].key)}
      >
        🎉
      </Button>
    </div>
  );
};

const getClassName = (previous: boolean, current: boolean, future: boolean) =>
  cn(
    "size-20 text-4xl cursor-pointer bg-gray-50 hover:bg-gray-300",
    previous && "bg-gray-100",
    current && "bg-gray-200 hover:bg-gray-300 border-2 border-gray-400",
    future && "opacity-20 pointer-events-none bg-gray-200"
  );
